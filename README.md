# Python for Data Engineering — Interactive Study Guide & Playground

An interactive, step-by-step Python curriculum built specifically for **Data Engineering interviews** and **PySpark / Databricks prerequisites** — complete with an in-browser Python 3 WebAssembly runtime (**Pyodide**) and a **line-by-line execution & variable state visualizer**.

- **Live Website (GitHub Pages):** https://rajahari1998.github.io/python-data-engineering-prep/
- **Master Markdown Notes:** [python_de_interview_notes.md](./python_de_interview_notes.md)

---

## Features

- **In-Browser Python 3 Execution (Pyodide):** Run Python scripts directly in your browser without installing anything locally.
- **Step-by-Step Code Visualizer:** Uses Python `sys.settrace` inside Pyodide to trace lines, highlight active statements, inspect variable types/values at every iteration, and view cumulative output.
- **Beginner & DE Interview Modes:** Toggle between Beginner hints/walkthroughs and DE Interview focus (complexity, edge cases, and optimization patterns).
- **Clean Study Workspace:** Light/Dark themes, collapsible curriculum sidebar (`Main Topic -> Subtopic -> Question`), draggable split panes, and Immersive Focus Reader mode.

---

## Topic Progress Tracker

| # | Topic | Status | Practice Progress | Focus Areas |
| :-: | :--- | :--- | :---: | :--- |
| 1 | Python Foundations | Completed | 8 / 8 | Variables, casting, truthiness, operators, f-strings |
| 2 | Conditional Statements | Completed | 8 / 8 | `if/elif/else`, `is None` guards, ternary, intervals |
| 3 | Loops & Iteration | Completed | 8 / 8 | `for`, `while`, `range`, `enumerate`, `zip`, `break/continue` |
| 4 | Strings & Text Cleaning | In Progress | 6 / 8 | Slicing, `.strip()`, `.split()`, `.isalnum()`, normalization *(Q7 next)* |
| 5 | Regular Expressions (`re`) | Upcoming | 0 / 8 | Log parsing, capture groups, PII masking |
| 6 | Lists & Tuples | Upcoming | 0 / 8 | Unpacking, mutations, sorting, nested rows |
| 7 | Dictionaries & Sets | Upcoming | 0 / 8 | Hash lookups, `Counter`, `defaultdict`, deduplication |
| 8 | Comprehensions | Upcoming | 0 / 8 | List, dict, set comprehensions |
| 9 | Functions & Scope | Upcoming | 0 / 8 | `*args`, `**kwargs`, type hints, modular ETL |
| 10 | Lambda & Generators | Upcoming | 0 / 8 | `lambda`, `sorted()`, `yield` streaming |
| 11 | Files, CSV & JSON | Upcoming | 0 / 8 | Context managers, `csv`, `json`, JSONL flattening |
| 12 | Exceptions & Logging | Upcoming | 0 / 8 | `try/except`, quarantine pattern, `logging` |
| 13 | Modules, `venv` & OOP | Upcoming | 0 / 8 | Packaging, classes, `@dataclass` |
| 14 | REST APIs & Pagination | Upcoming | 0 / 8 | `requests`, cursor/offset pagination, backoff |
| 15 | NumPy | Upcoming | 0 / 8 | `ndarray`, vectorization, broadcasting, `np.nan` |
| 16 | Pandas Part 1 | Upcoming | 0 / 8 | DataFrames, filtering, nulls, memory optimization |
| 17 | Pandas Part 2 | Upcoming | 0 / 8 | `groupby`, `merge`, window-style ops |
| 18 | Concurrency & PySpark Bridge | Upcoming | 0 / 8 | Threads vs processes, DBs, Pandas-to-PySpark |

---

## Local Development

```bash
npm install
npm run dev
```

To create a production build (outputs to `./dist`, configured with `base: './'` for GitHub Pages):

```bash
npm run build
```
