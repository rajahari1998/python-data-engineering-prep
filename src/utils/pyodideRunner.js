const PYODIDE_CDN = 'https://cdn.jsdelivr.net/pyodide/v0.27.2/full/pyodide.js'

let pyodidePromise = null

function loadScript(src) {
  return new Promise((resolve, reject) => {
    const existing = document.querySelector(`script[src="${src}"]`)
    if (existing) {
      if (window.loadPyodide) {
        resolve()
        return
      }
      existing.addEventListener('load', () => resolve(), { once: true })
      existing.addEventListener('error', () => reject(new Error('Failed to load Pyodide script')), { once: true })
      return
    }
    const script = document.createElement('script')
    script.src = src
    script.async = true
    script.onload = () => resolve()
    script.onerror = () => reject(new Error('Failed to load Pyodide from CDN. Check internet connection.'))
    document.head.appendChild(script)
  })
}

export async function getPyodide(onStatus) {
  if (!pyodidePromise) {
    pyodidePromise = (async () => {
      onStatus?.('Downloading Python 3 WebAssembly runtime...')
      await loadScript(PYODIDE_CDN)
      onStatus?.('Initializing Python interpreter...')
      const py = await window.loadPyodide({
        indexURL: 'https://cdn.jsdelivr.net/pyodide/v0.27.2/full/',
      })
      onStatus?.('Ready')
      return py
    })().catch((err) => {
      pyodidePromise = null
      throw err
    })
  }
  return pyodidePromise
}

const TRACE_HELPER_PY = `
import sys, io, json, traceback

def _run_direct(code_str):
    buf = io.StringIO()
    err_buf = io.StringIO()
    old_out, old_err = sys.stdout, sys.stderr
    sys.stdout, sys.stderr = buf, err_buf
    ns = {"__name__": "__main__"}
    error_msg = None
    try:
        compiled = compile(code_str, "<playground>", "exec")
        exec(compiled, ns, ns)
    except Exception:
        error_msg = traceback.format_exc()
    finally:
        sys.stdout, sys.stderr = old_out, old_err
    return json.dumps({
        "output": buf.getvalue(),
        "stderr": err_buf.getvalue(),
        "error": error_msg,
    })

def _snapshot_vars(ns):
    out = {}
    for k, v in ns.items():
        if k.startswith("__"):
            continue
        tname = type(v).__name__
        if tname in ("module", "function"):
            continue
        try:
            r = repr(v)
        except Exception:
            r = "<unprintable>"
        if len(r) > 120:
            r = r[:117] + "..."
        out[k] = {"value": r, "type": tname}
    return out

def _run_traced(code_str, max_steps=350):
    buf = io.StringIO()
    old_out = sys.stdout
    sys.stdout = buf
    ns = {"__name__": "__main__"}
    steps = []
    state = {"prev_line": None, "truncated": False}
    error_msg = None

    def tracer(frame, event, arg):
        if frame.f_code.co_filename != "<playground>":
            return None
        if event == "line":
            if state["prev_line"] is not None:
                if len(steps) >= max_steps:
                    state["truncated"] = True
                    raise RuntimeError(f"Step trace limit ({max_steps} steps) reached.")
                steps.append({
                    "step": len(steps) + 1,
                    "line": state["prev_line"],
                    "nextLine": frame.f_lineno,
                    "vars": _snapshot_vars(ns),
                    "stdout": buf.getvalue(),
                })
            state["prev_line"] = frame.f_lineno
        elif event == "return" and frame.f_code.co_name == "<module>":
            if state["prev_line"] is not None and len(steps) < max_steps:
                steps.append({
                    "step": len(steps) + 1,
                    "line": state["prev_line"],
                    "nextLine": None,
                    "vars": _snapshot_vars(ns),
                    "stdout": buf.getvalue(),
                })
            state["prev_line"] = None
        return tracer

    try:
        compiled = compile(code_str, "<playground>", "exec")
        sys.settrace(tracer)
        exec(compiled, ns, ns)
    except Exception:
        if not state["truncated"]:
            error_msg = traceback.format_exc()
    finally:
        sys.settrace(None)
        sys.stdout = old_out

    return json.dumps({
        "steps": steps,
        "output": buf.getvalue(),
        "error": error_msg,
        "truncated": state["truncated"],
    })
`

let helpersInstalled = false

async function ensureHelpers(py) {
  if (!helpersInstalled) {
    await py.runPythonAsync(TRACE_HELPER_PY)
    helpersInstalled = true
  }
}

export async function runPythonDirect(code, onStatus) {
  const py = await getPyodide(onStatus)
  await ensureHelpers(py)
  py.globals.set('_user_code_arg', code)
  const t0 = performance.now()
  const raw = await py.runPythonAsync('_run_direct(_user_code_arg)')
  const durationMs = Math.round(performance.now() - t0)
  const parsed = JSON.parse(raw)
  return {
    output: parsed.output || '',
    stderr: parsed.stderr || '',
    error: parsed.error || null,
    durationMs,
  }
}

export async function tracePythonSteps(code, onStatus) {
  const py = await getPyodide(onStatus)
  await ensureHelpers(py)
  py.globals.set('_user_code_arg', code)
  const t0 = performance.now()
  const raw = await py.runPythonAsync('_run_traced(_user_code_arg)')
  const durationMs = Math.round(performance.now() - t0)
  const parsed = JSON.parse(raw)
  return {
    steps: parsed.steps || [],
    output: parsed.output || '',
    error: parsed.error || null,
    truncated: Boolean(parsed.truncated),
    durationMs,
  }
}
