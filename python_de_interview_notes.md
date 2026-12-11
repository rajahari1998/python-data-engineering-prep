# Python for Data Engineering — Interview Prep & Study Notes

> **Goal:** Master Python from scratch for Data Engineering interviews, PySpark, and Databricks.  
> **Format:** Topic Intro → Syntax & Examples → Beginner-to-Hard Practice Questions (with user solutions & optimized versions).

---

## Study Roadmap (Flexible 18-Topic Curriculum)

1. **Topic 1:** Python Foundations — Variables, Data Types, Type Casting & Operators *(Completed — 8/8)*
2. **Topic 2:** Conditional Statements (`if` / `elif` / `else`, truthiness) *(Completed — 8/8)*
3. **Topic 3:** Loops (`for`, `while`, `range`, `enumerate`, `zip`) *(Completed — 8/8)*
4. **Topic 4:** Strings & Text Cleaning *(Completed — 8/8)*
5. **Topic 5:** Regular Expressions (`re`) for Log & PII Parsing *(In Progress)*
6. **Topic 6:** Lists & Tuples
7. **Topic 7:** Dictionaries & Sets
8. **Topic 8:** Comprehensions (List, Dict & Set)
9. **Topic 9:** Functions, Arguments, Scope & Type Hints
10. **Topic 10:** `lambda`, `map`/`filter`, Iterators & Generators (`yield`)
11. **Topic 11:** File Handling & Data Formats (CSV, JSON, JSONL, context managers)
12. **Topic 12:** Exception Handling & Production Logging
13. **Topic 13:** Modules, `venv` & OOP Basics (`@dataclass`)
14. **Topic 14:** Working with REST APIs, Pagination & Rate Limits
15. **Topic 15:** NumPy (Arrays, Broadcasting & Vectorization)
16. **Topic 16:** Pandas Part 1 (DataFrames, Filtering, Nulls, Memory Optimization)
17. **Topic 17:** Pandas Part 2 (`groupby`, `merge`, Window-Style Ops)
18. **Topic 18:** Concurrency, Databases & PySpark/Databricks Bridge

---

## Topic 1: Python Foundations — Variables, Data Types, Casting & Operators

### 1.1 What Is It & Why Does It Matter?
* **What it is:** Variables are named containers in memory that hold values. Data types (`int`, `float`, `str`, `bool`, `None`) define what kind of data a value represents and what operations can be done on it. Operators perform math, comparisons, and logical checks.
* **Purpose:** Before transforming, filtering, or loading any dataset, Python needs a way to store individual fields, understand their types (number vs. text vs. missing), and safely convert between types.

### 1.2 How Data Engineers Use It Daily
* **Pipeline Configuration & Metadata:** Storing table names, batch sizes, S3 paths, row counts, runtimes, and success flags.
* **Schema & Type Casting:** Raw data from CSVs, logs, and APIs often arrives as text (`"199.95"`). DEs cast strings into `int`, `float`, or `bool` before calculations or writing to typed tables (Parquet/Delta Lake).
* **Null / Missing Value Handling:** Identifying `None` (Python's equivalent of SQL `NULL`) before loading data into warehouses.
* **Batch & Partition Math:** Calculating batch counts, leftover records, or target file sizes using integer division and remainder operators.

### 1.3 Core Syntax

#### Variables & Data Types
```python
table_name = "orders_raw"     # str (text)
batch_size = 1000             # int (whole number)
load_time_sec = 12.45         # float (decimal)
is_incremental = True         # bool (True or False)
error_msg = None              # NoneType (missing / NULL)

print(type(batch_size))       # <class 'int'>
```

#### Type Casting
```python
int("500")      # -> 500
float("19.95")  # -> 19.95
str(100)        # -> "100"
bool(1)         # -> True  (0, "", None are False; non-empty values are True)
```

#### Operators
* **Arithmetic:** `+`, `-`, `*`, `/` (float division), `//` (floor/integer division), `%` (remainder), `**` (power)
* **Comparison:** `==`, `!=`, `<`, `<=`, `>`, `>=` (return `True` or `False`)
* **Identity:** `is` / `is not` (use for `None`, e.g. `error_msg is None`)
* **Logical:** `and`, `or`, `not`

#### Formatted Output (`f-string`)
```python
print(f"Loaded {batch_size} rows in {load_time_sec:.1f}s")
```

### 1.4 Data Engineering Examples

#### Example 1: Raw CSV Config Casting & Batch Calculation
```python
raw_records = "1240"
raw_batch_size = "500"

records = int(raw_records)
batch_size = int(raw_batch_size)

full_batches = records // batch_size       # 2
leftover_records = records % batch_size    # 240

print(f"Full batches: {full_batches}, Leftover: {leftover_records}")
# Output: Full batches: 2, Leftover: 240
```

#### Example 2: Record Validation Flag (Without Conditionals)
```python
order_id = 1045
amount = 249.50
deleted_at = None

is_valid_order = (order_id > 0) and (amount > 0) and (deleted_at is None)
print(f"Order {order_id} valid? {is_valid_order}")
# Output: Order 1045 valid? True
```

### 1.5 Practice Questions & Solutions

#### Q1 (Beginner): Pipeline Run Metadata
* **Problem:** You are setting up logging variables for a daily ETL job. Create variables with these exact names and values:
  * `pipeline_name` → `"customer_orders_etl"`
  * `records_processed` → `15000`
  * `runtime_seconds` → `42.75`
  * `is_successful` → `True`
  * `error_message` → `None`

  Then print each variable's **value** and its **data type** (using `type()`).
* **Your Code:**
```python
pipeline_name = "customer_orders_etl"
records_processed = 15000
runtime_seconds = 42.75
is_successful = True
error_message = None

print(type(pipeline_name))
print(type(records_processed))
print(type(runtime_seconds))
print(type(is_successful))
print(type(error_message))
```
* **Review & Optimized Version:** Good job on variable names and types! Note two small fixes: include the **value** alongside `type()`, and use underscores (`15_000`) for large numbers in Python for readability.
```python
pipeline_name = "customer_orders_etl"
records_processed = 15_000
runtime_seconds = 42.75
is_successful = True
error_message = None

print(f"pipeline_name: {pipeline_name} | {type(pipeline_name)}")
print(f"records_processed: {records_processed} | {type(records_processed)}")
print(f"runtime_seconds: {runtime_seconds} | {type(runtime_seconds)}")
print(f"is_successful: {is_successful} | {type(is_successful)}")
print(f"error_message: {error_message} | {type(error_message)}")
```

#### Q2 (Beginner): Ingestion Throughput & Batching
* **Problem:** An ETL job processed `125000` rows in `45` seconds. Write Python code using arithmetic operators and an f-string to compute and print:
  1. **Throughput** in rows per second (rounded to **2 decimal places**)
  2. **Complete `1000`-row batches** processed
  3. **Leftover rows** remaining after those complete batches
* **Your Code:**
```python
etl_jobs_processed = 125000
runtime_seconds = 45

print(f"Throughput in rows per second: {etl_jobs_processed / runtime_seconds:.2f}")
print(f"complete 1000 row batches: {etl_jobs_processed // 1000}")
print(f"Leftover rows: {etl_jobs_processed % 1000}")
```
* **Review & Optimized Version:** Avoid magic numbers (`batch_size = 1_000`), use `rows_processed` for clarity, and separate calculation from printing.
```python
rows_processed = 125_000
runtime_seconds = 45
batch_size = 1_000

throughput = rows_processed / runtime_seconds
full_batches = rows_processed // batch_size
leftover_rows = rows_processed % batch_size

print(f"Throughput: {throughput:.2f} rows/sec")
print(f"Complete {batch_size}-row batches: {full_batches}")
print(f"Leftover rows: {leftover_rows}")
```

#### Q3 (Beginner): Dirty CSV Numeric Casting
* **Problem:** Values read from a CSV file always arrive as strings: `raw_price = "199.95"`, `raw_quantity = "4"`, `raw_discount_pct = "10"`. Convert these strings into the right numeric types (`float` / `int`), calculate the **final total after applying the 10% discount**, and print the final amount formatted to **2 decimal places**.
* **Your Code:**
```python
raw_price = "199.95"
raw_quantity = "4"
raw_discount_pct = "10"

price = float(raw_price)
quantity = int(raw_quantity)
discount_pct = float(raw_discount_pct)

Total_amount = price * quantity
After_discount = Total_amount - (Total_amount * (discount_pct / 100))
```
* **Review & Optimized Version:** Use `snake_case` naming (PEP 8) and simplify the discount math directly via `1 - discount_pct / 100`.
```python
raw_price = "199.95"
raw_quantity = "4"
raw_discount_pct = "10"

price = float(raw_price)
quantity = int(raw_quantity)
discount_pct = float(raw_discount_pct)

final_total = price * quantity * (1 - discount_pct / 100)
print(f"Final Total: ${final_total:.2f}")  # $719.82
```

#### Q4 (Medium): Data Quality Gate (Boolean Expression)
* **Problem:** Given `user_id = 104`, `country = "IN"`, `transaction_amount = 450.0`, and `is_fraud_flagged = False`, without using `if/else`, write a **single boolean expression** stored in `is_clean_record` that evaluates to `True` **only when ALL of the following hold**:
  1. `user_id` is strictly greater than `0`
  2. `country` is not `None` AND not an empty string `""`
  3. `transaction_amount` is between `1` and `10000` (inclusive)
  4. `is_fraud_flagged` is `False`

  Print `is_clean_record`.
* **Your Code:**
```python
is_clean_record = (user_id>0) and (country is not None and country != "") and (transaction_amount >= 1 and transaction_amount <= 10000) and (is_fraud_flagged is False)
```
* **Review & Optimized Version:** Use chained comparison (`1 <= transaction_amount <= 10_000`), `bool(country)` for truthiness, and `not is_fraud_flagged`.
```python
user_id = 104
country = "IN"
transaction_amount = 450.0
is_fraud_flagged = False

is_clean_record = (
    user_id > 0
    and bool(country)
    and 1 <= transaction_amount <= 10_000
    and not is_fraud_flagged
)
print(f"Is clean record: {is_clean_record}")
```

#### Q5 (Medium): Parquet File Partition Sizing (Ceiling Division)
* **Problem:** An S3 data lake receives `total_mb = 5370` MB of data per hour. Each Parquet output file has a strict maximum limit of `max_file_mb = 128` MB. Without using `if/else`, loops, or `import math`, write a **single arithmetic expression** for `num_files` that calculates the **exact minimum number of Parquet files** needed so no file exceeds `128` MB. *(Must work for both `total_mb = 5370` -> `42` and an exact multiple like `total_mb = 256` -> `2`.)*
* **Initial Attempt:** `total_mb // max_file_mb` → `41` (misses the leftover `122` MB).
* **Solution (Idea 1 — Remainder Check):**
```python
total_mb = 5370
max_file_mb = 128

num_files = (total_mb // max_file_mb) + (total_mb % max_file_mb > 0)
print(f"Number of Parquet files: {num_files}")  # 42 (and for 256 -> 2)
```
* **Optimized / Classic Interview Formula (Idea 2 — Integer Ceiling Division):**
```python
total_mb = 5370
max_file_mb = 128

# Standard ceiling division formula: (a + b - 1) // b
num_files = (total_mb + max_file_mb - 1) // max_file_mb
print(f"Number of Parquet files: {num_files}")  # 42 (and for 256 -> 2)
```
*(Why it's preferred: single division operation `//` instead of both `//` and `%`, standard across Python/SQL/Spark partition sizing.)*

#### Q6 (Medium): One-Line Swap & `==` vs `is`
* **Problem:**
  1. Given `source_table = "raw_events"` and `target_table = "clean_events"`, swap their values in **one single line** without creating a temporary 3rd variable, and print both.
  2. Run `a = 256; b = 256; x = 10000; y = 10000; print(a == b, a is b); print(x == y, x is y)` and in **1–2 sentences** explain what `==` vs `is` checks and the golden rule for when to use `is` in Data Engineering code.
* **Your Code & Observation:**
```python
source_table = "raw_events"
target_table = "clean_events"

source_table, target_table = target_table, source_table

print("Source Table:", source_table)
print("Target Table:", target_table)
# Part 2 output: True True / True False
```
* **Review & Optimized Version:** Your swap (`a, b = b, a`) is already the optimal Pythonic idiom (no temp variable needed). Use f-strings for cleaner printing:
```python
source_table, target_table = "raw_events", "clean_events"
source_table, target_table = target_table, source_table
print(f"Source Table: {source_table} | Target Table: {target_table}")
```
* **Interview Takeaway (`==` vs `is`):** `==` compares **values**, while `is` compares **memory identity (`id()`)**. Python caches small integers (`-5` to `256`), so `is` can behave unpredictably on numbers/strings. **Golden Rule:** use `is` / `is not` **only for `None`**, and `==` for value comparisons.

#### Q7 (Hard): Unix Job Duration Breakdown
* **Problem:** A monitoring system logs a job's total uptime in seconds: `total_seconds = 93784`. Without using loops, `if/else`, or the `datetime` module, break `total_seconds` down into `days`, `hours`, `minutes`, and `seconds`, and print it in the **exact format**: `"1d 2h 3m 4s"`.
* **Your Code:**
```python
total_seconds = 93784
days = total_seconds // 86400
hours = (total_seconds % 86400) // 3600
minutes = (total_seconds % 3600) // 60
seconds = total_seconds % 60
print(f"{days}d {hours:01d}h {minutes:01d}m {seconds:01d}s")
```
* **Review & Optimized Version:** Logic is 100% correct! Use named constants (instead of magic numbers `86400`, `3600`) and peel off `rem` step-by-step, and simplify `{hours}` (no `:01d` needed unless zero-padding like `:02d`).
```python
total_seconds = 93_784
SECONDS_PER_MIN = 60
SECONDS_PER_HOUR = 60 * SECONDS_PER_MIN
SECONDS_PER_DAY = 24 * SECONDS_PER_HOUR

days = total_seconds // SECONDS_PER_DAY
rem = total_seconds % SECONDS_PER_DAY

hours = rem // SECONDS_PER_HOUR
rem %= SECONDS_PER_HOUR

minutes = rem // SECONDS_PER_MIN
seconds = rem % SECONDS_PER_MIN

print(f"{days}d {hours}h {minutes}m {seconds}s")  # 1d 2h 3m 4s
```

#### Q8 (Hard): Truthiness & Casting Gotchas
* **Problem:** Suppose an external API returns `f1 = "0"`, `f2 = 0`, `f3 = "False"`, `f4 = ""`, `f5 = None`.
  * **Part A:** What does `bool(f1)`..`bool(f5)` evaluate to, and in 1–2 sentences explain **why `bool("False")` and `bool("0")` cause silent bugs** in data pipelines.
  * **Part B:** What happens if you run `int("42.5")` directly in Python? Write a **2-step type conversion** that safely turns `"42.5"` into the integer `42`.
* **Your Code:**
```python
# Part A
bool("0")      # True (non-empty string)
bool(0)        # False
bool("False")  # True (non-empty string)
bool("")       # False
bool(None)     # False

# Part B
a = "42.5"
b = float(a)
c = int(b)
print("The value of a is:", c)  # 42
```
* **Review & Optimized Version:**
  * **String-to-Bool Pitfall:** Never use `bool(raw_str)` on `"True"` / `"False"` or `"1"` / `"0"` from APIs/CSVs — compare explicitly (e.g., `raw_flag == "True"`).
  * **Chained Casting:** Combine into a single readable step (`int(float(raw_value))`). Note `int()` truncates decimals toward zero (use `round()` if rounding is desired).
```python
raw_val = "42.5"
clean_int = int(float(raw_val))
print(f"Clean integer: {clean_int}")  # 42

raw_flag = "False"
is_active = (raw_flag == "True")     # False (safe!)
```

---

## Topic 2: Conditional Statements (`if` / `elif` / `else`)

### 2.1 What Is It & Why Does It Matter?
* **What it is:** Control-flow statements (`if`, `elif`, `else`) that let Python execute different blocks of code depending on whether a condition evaluates to `True` or `False`.
* **Purpose:** Real-world data is messy and unpredictable — pipelines must make decisions at runtime (accept vs. quarantine a record, retry vs. fail a job, route events to different tables).

### 2.2 How Data Engineers Use It Daily
* **Data Validation & Quarantine:** Checking if mandatory fields (`user_id`, `timestamp`) are missing or invalid, and routing bad rows to a Dead Letter Queue (DLQ) / error table instead of crashing the entire pipeline.
* **Incremental vs. Full Load Branching:** Deciding whether a job should run a full backfill or only load yesterday's partition based on a config flag or watermark value.
* **Data Categorization / Tiering (Like SQL `CASE WHEN`):** Bucketing values into categories (e.g., classifying order amounts into `"Small"`, `"Medium"`, `"Large"`, or mapping HTTP status codes `200`, `429`, `500` to actions).
* **Alerting & Guard Clauses:** Raising warnings or skipping processing if a file is empty (`row_count == 0`).

### 2.3 Core Syntax

#### 1. `if` / `elif` / `else` (Indentation = 4 spaces, `:` at end of condition)
```python
if condition_1:
    # runs if condition_1 is True
elif condition_2:
    # runs if condition_1 is False and condition_2 is True
else:
    # runs if all above are False
```

#### 2. Safe Null Check & Short-Circuiting
Always check `is None` **before** comparing numbers, otherwise Python throws a `TypeError`:
```python
if amount is None:
    print("Missing amount")
elif amount > 0:
    print("Valid positive amount")
```

#### 3. Ternary Conditional Expression (One-Liner)
```python
# Syntax: <value_if_true> if <condition> else <value_if_false>
status = "PASS" if error_count == 0 else "FAIL"
```

### 2.4 Data Engineering Examples

#### Example 1: API Ingestion Status Router
```python
status_code = 429

if status_code == 200:
    action = "PARSE_JSON"
elif status_code == 429:
    action = "BACKOFF_AND_RETRY"
elif 500 <= status_code <= 599:
    action = "SERVER_ERROR_RETRY"
else:
    action = "ABORT_AND_ALERT"

print(f"HTTP {status_code} -> {action}")
# Output: HTTP 429 -> BACKOFF_AND_RETRY
```

#### Example 2: Safe Null Handling + Order Tiering (SQL `CASE WHEN`)
```python
raw_country = None
order_amount = 750.0

# Ternary fallback for missing country (like SQL COALESCE)
clean_country = raw_country if raw_country is not None else "UNKNOWN"

if order_amount >= 1000:
    tier = "HIGH"
elif order_amount >= 250:
    tier = "MEDIUM"
elif order_amount > 0:
    tier = "LOW"
else:
    tier = "INVALID"

print(f"Country: {clean_country} | Tier: {tier}")
# Output: Country: UNKNOWN | Tier: MEDIUM
```

### 2.5 Practice Questions & Solutions

#### Q1 (Beginner): Daily File Ingestion Guard Check
* **Problem:** Before loading a CSV file into a warehouse, your script receives a `row_count` value (e.g., `0`, `None`, or `1250`). Write an `if / elif / else` block that:
  1. If `row_count` is `None` **or** `row_count < 0`, prints `"ERROR: Invalid row count"`
  2. Else if `row_count == 0`, prints `"SKIP: File is empty"`
  3. Otherwise, prints `"LOAD: Processing <row_count> rows"` (using an f-string)
* **Your Code:**
```python
raw_count = 1250

if raw_count is None or raw_count < 0:
    print("ERROR: Invalid row count.")
elif raw_count == 0:
    print("SKIP: File is empty")
else: 
    print(f"LOAD: Processing {raw_count} rows.")
```
* **Review & Optimized Version:** Great job putting `is None` **before** `< 0` (short-circuit evaluation prevents `TypeError` when `row_count` is `None`). Fix variable typo `raw_count` -> `row_count`.
```python
row_count = 1250

if row_count is None or row_count < 0:
    print("ERROR: Invalid row count")
elif row_count == 0:
    print("SKIP: File is empty")
else:
    print(f"LOAD: Processing {row_count} rows")
```

#### Q2 (Beginner): Customer Spend Tiering (`if / elif / else`)
* **Problem:** You are transforming a customer record with `annual_spend = 7200.0`. Using `if / elif / else`, assign `segment`:
  * Negative (`< 0`) → `"INVALID"`
  * `0` to `< 1000` → `"BRONZE"`
  * `1000` to `< 5000` → `"SILVER"`
  * `5000` to `< 10000` → `"GOLD"`
  * `10000` or more → `"PLATINUM"`

  Then print `f"Customer Segment: {segment}"`.
* **Your Code:**
```python
if annual_spend < 0:
    segment = "INVALID"
elif 0 <= annual_spend < 1000:
    segment = "Bronze"
elif 1000 <= annual_spend < 5000:
    segment = "Silver"
elif 5000 <= annual_spend < 10000:
    segment = "Gold"
else:
    segment = "Platinum"
```
* **Review & Optimized Version:** Good catch adding `else` (prevents `NameError` for values `>= 10000`). Since `elif` executes top-to-bottom and stops at the first match, you don't need to repeat lower bounds (`0 <=`, `1000 <=`, etc.) — fewer comparisons and zero risk of boundary gaps.
```python
annual_spend = 7200.0

if annual_spend < 0:
    segment = "INVALID"
elif annual_spend < 1000:
    segment = "BRONZE"
elif annual_spend < 5000:
    segment = "SILVER"
elif annual_spend < 10000:
    segment = "GOLD"
else:
    segment = "PLATINUM"

print(f"Customer Segment: {segment}")
```

#### Q3 (Beginner): Pipeline Config Defaults (Ternary Expressions)
* **Problem:** A pipeline reads `env_region = ""` and `retry_count = 3`. Using **one-line ternary expressions** (`<val_if_true> if <condition> else <val_if_false>`):
  1. Set `region` to `env_region` if it is non-empty, otherwise fall back to `"us-east-1"`.
  2. Set `run_mode` to `"RETRY"` if `retry_count > 0`, otherwise `"FRESH_RUN"`.

  Print both variables in one f-string.
* **Your Code:**
```python
env_region = ""
retry_count = 3

region = env_region if env_region else "us-east-1"
print(f"Region: {region}")

run_mode = "Retry" if retry_count > 0 else "FRESH_RUN"
print(f"Run Mode: {run_mode}")
```
* **Review & Optimized Version:** Great fix! In Python, `x if x else default` can be shortened to the **`or` fallback idiom**: `env_region or "us-east-1"`.
```python
env_region = ""
retry_count = 3

region = env_region or "us-east-1"
run_mode = "RETRY" if retry_count > 0 else "FRESH_RUN"

print(f"Region: {region} | Run Mode: {run_mode}")
```

#### Q4 (Medium): Date Partition Validation (Leap Year)
* **Problem:** In Data Engineering, S3/Delta Lake partition paths like `.../year=2024/month=02/day=29/` are only valid in a **leap year**. Given `year = 2024`, write an `if / elif / else` block to set `is_leap_year` (`True` or `False`) using exact rules (`400` → `True`, else `100` → `False`, else `4` → `True`, else `False`) and print `f"{year} is leap year? {is_leap_year}"`. *(Must work for `1900` → `False`, `2000` → `True`, `2024` → `True`, `2025` → `False`.)*
* **Your Code:**
```python
if year % 400 == 0:
    is_leap_year = True
elif year % 100 == 0:
    is_leap_year = False
elif year % 4 == 0:
    is_leap_year = True
else:
    is_leap_year = False
```
* **Review & Optimized Version:** Ordering `400 -> 100 -> 4` is spot-on (handles `1900` = `False` and `2000` = `True`). In interviews, this can also be simplified into a single branchless boolean expression:
```python
year = 2024
is_leap_year = (year % 400 == 0) or (year % 4 == 0 and year % 100 != 0)
print(f"{year} is leap year? {is_leap_year}")
```

#### Q5 (Medium): API Retry Decision (Nested Conditionals)
* **Problem:** Your API ingestion job has `status_code = 503`, `attempt_num = 3`, `max_retries = 3`. Write an `if / elif / else` block to set `next_step`:
  1. `status_code == 200` → `"SUCCESS"`
  2. `status_code == 429` **or** `500 <= status_code <= 599`: `"RETRY"` if `attempt_num < max_retries` else `"FAIL_MAX_RETRIES"`
  3. Else (e.g., `400`, `401`, `404` client errors) → `"FAIL_CLIENT_ERROR"`

  Print `f"Status {status_code} (Attempt {attempt_num}) -> {next_step}"`.
* **Your Code:**
```python
status_code = 503
attempt_num = 3
max_retries = 3

if status_code == 200:
        next_step = "SUCCESS"
elif (status_code == 429) or (500 <= status_code <= 599):
    if attempt_num < max_retries:
        next_step = "RETRY"
    else:
        next_step = "FAIL_MAX_RETRIES"
else:
    next_step = "FAIL_CLIENT_ERROR"

print(f"Status {status_code} (Attempt {attempt_num}) -> {next_step}")
```
* **Review & Optimized Version:** Logic is completely right! Keep indentation strictly at 4 spaces (PEP 8), and flatten the inner `if/else` with a ternary expression for cleaner readability:
```python
status_code = 503
attempt_num = 3
max_retries = 3

if status_code == 200:
    next_step = "SUCCESS"
elif status_code == 429 or 500 <= status_code <= 599:
    next_step = "RETRY" if attempt_num < max_retries else "FAIL_MAX_RETRIES"
else:
    next_step = "FAIL_CLIENT_ERROR"

print(f"Status {status_code} (Attempt {attempt_num}) -> {next_step}")
```

#### Q6 (Medium): Warehouse vs. Quarantine Routing
* **Problem:** You are routing a single payment event (`event_id = 9001`, `amount = -50.0`, `currency = "USD"`, `is_test_account = False`) using these **priority rules** (first match wins):
  1. If `event_id` is `None`, **or** `amount` is `None`, **or** `currency` is empty/missing → `"QUARANTINE_MISSING_FIELDS"`
  2. Else if `is_test_account` is `True` → `"DROP_TEST_EVENT"`
  3. Else if `amount <= 0` → `"QUARANTINE_INVALID_AMOUNT"`
  4. Else if `currency` is not `"USD"`, `"EUR"`, or `"INR"` → `"QUARANTINE_UNSUPPORTED_CURRENCY"`
  5. Else → `"LOAD_TO_WAREHOUSE"`

  Print `f"Event {event_id} -> {destination}"`.
* **Your Code:**
```python
if (event_id is None) or (amount is None) or (currency is None) or (currency == ""):
    destination = "QUARANTINE_MISSING_FIELDS"
elif is_test_account:
    destination = "DROP_TEST_EVENT"
elif amount <= 0:
    destination = "QUARANTINE_INVALID_AMOUNT"
elif currency not in ["USD", "EUR", "INR"]:
    destination = "QUARANTINE_UNSUPPORTED_CURRENCY"
else:
    destination = "LOAD_TO_WAREHOUSE"
```
* **Review & Optimized Version:** Great fix catching `currency is None`! Notice an important DE rule: use `not currency` (catches both `None` and `""`), **but keep `amount is None`** (because `not amount` would wrongly treat `amount = 0.0` as missing instead of invalid amount!).
```python
event_id = 9001
amount = -50.0
currency = "USD"
is_test_account = False

if event_id is None or amount is None or not currency:
    destination = "QUARANTINE_MISSING_FIELDS"
elif is_test_account:
    destination = "DROP_TEST_EVENT"
elif amount <= 0:
    destination = "QUARANTINE_INVALID_AMOUNT"
elif currency != "USD" and currency != "EUR" and currency != "INR":
    destination = "QUARANTINE_UNSUPPORTED_CURRENCY"
else:
    destination = "LOAD_TO_WAREHOUSE"

print(f"Event {event_id} -> {destination}")
```

#### Q7 (Hard): Incremental Watermark & Late-Arriving Data
* **Problem:** Given `watermark_date = 20261125`, `event_date = 20261120`, `max_lookback_days = 3`, and `is_backfill_mode = False`, write an `if / elif / else` block to set `ingest_action`:
  1. If `watermark_date` is `None` **or** `event_date` is `None` → `"ERROR_MISSING_DATE"`
  2. Else if `event_date > watermark_date` → `"LOAD_NEW_DATA"`
  3. Else if `event_date == watermark_date` → `"UPSERT_CURRENT_DAY"`
  4. Else (`event_date < watermark_date`, late-arriving data): `"LATE_ARRIVAL_UPSERT"` if `is_backfill_mode` is `True` **or** `(watermark_date - event_date) <= max_lookback_days`, else `"QUARANTINE_TOO_OLD"`

  Print `f"Event {event_date} -> {ingest_action}"`.
* **Your Code:**
```python
if (watermark_date is None) or (event_date is None) :
    ingest_action = "ERROR_MISSING_DATE"
elif event_date > watermark_date:
    ingest_action = "LOAD_NEW_DATA"
elif event_date == watermark_date:
    ingest_action = "UPSERT_CURRENT_DAY"
elif event_date < watermark_date:
    if is_backfill_mode or (watermark_date - event_date) <= max_lookback_days:
        ingest_action = "LATE_ARRIVAL_UPSERT"
    else:
        ingest_action = "QUARANTINE_TOO_OLD"
```
* **Review & Optimized Version:** Logic is 100% right! Since `<` is the only remaining case after `is None`, `>`, and `==`, replace `elif event_date < watermark_date:` and flatten the nested `if/else` into a single flat `elif/else` chain:
```python
watermark_date = 20261125
event_date = 20261120
max_lookback_days = 3
is_backfill_mode = False

if watermark_date is None or event_date is None:
    ingest_action = "ERROR_MISSING_DATE"
elif event_date > watermark_date:
    ingest_action = "LOAD_NEW_DATA"
elif event_date == watermark_date:
    ingest_action = "UPSERT_CURRENT_DAY"
elif is_backfill_mode or (watermark_date - event_date) <= max_lookback_days:
    ingest_action = "LATE_ARRIVAL_UPSERT"
else:
    ingest_action = "QUARANTINE_TOO_OLD"

print(f"Event {event_date} -> {ingest_action}")
```

#### Q8 (Hard): Job Schedule Conflict Check (Interval Overlap)
* **Problem:** Two ETL jobs share a cluster: Job A runs `[start_a, end_a)` (`9, 12`) and Job B runs `[start_b, end_b)` (`11, 14`) — touching endpoints (`9..12` and `12..14`) do **NOT** overlap. Write an `if / elif / else` block that:
  1. Checks if any of the 4 values is `None`, or `start_a >= end_a`, or `start_b >= end_b` → prints `"ERROR: Invalid schedule"`.
  2. Otherwise sets `has_conflict` (`True`/`False`) and prints `f"Schedule conflict? {has_conflict}"`.
* **Key Traps Found During Practice:**
  1. `(a or b) is None` fails if `a` is truthy (`9`) — always check `a is None or b is None`.
  2. Touching boundaries require strict `<` (`start_a < end_b and start_b < end_a`), not `<=`.
  3. Placing `print(..., has_conflict)` outside the `if/else` causes `NameError` when the schedule is invalid; putting `print` only inside a final `else` skips printing when `has_conflict` is `True`.
* **Optimized Solution:**
```python
start_a, end_a = 9, 12
start_b, end_b = 11, 14

if (
    start_a is None
    or end_a is None
    or start_b is None
    or end_b is None
    or start_a >= end_a
    or start_b >= end_b
):
    print("ERROR: Invalid schedule")
else:
    has_conflict = start_a < end_b and start_b < end_a
    print(f"Schedule conflict? {has_conflict}")
```

---

## Topic 3: Loops (`for`, `while`, `range`, `enumerate`, `zip`)

### 3.1 What Is It & Why Does It Matter?
* **What it is:** Loops allow Python to **repeat** a block of code automatically — either a fixed number of times / across every item in a dataset (`for` loop), or until a condition becomes false (`while` loop).
* **Purpose:** Data Engineers never process just 1 record at a time — pipelines process thousands or millions of rows, API pages, and files. Loops let you write logic once and apply it across entire datasets or retry operations until they succeed.

### 3.2 How Data Engineers Use It Daily
* **Row-by-Row / Record Processing (`for`):** Cleaning, validating, and transforming batches of records or filenames.
* **API Pagination & Retries (`while`):** Fetching pages (`next_page` cursor) until no more pages exist, or retrying failed network/database calls with backoff up to `max_retries`.
* **Batch / Chunk Generation (`range`):** Splitting `100,000` rows into `1,000`-row chunks (`range(0, total, batch_size)`).
* **Row Indexing & Column Pairing (`enumerate`, `zip`):** Tracking line numbers in error logs (`enumerate`) and pairing CSV column headers with row values (`zip`).

### 3.3 Core Syntax

#### 1. `for` Loop with `range()`
```python
# range(stop) -> 0 to stop-1
# range(start, stop, step) -> start up to stop-1, jumping by step
for batch_start in range(0, 1000, 250):
    print(batch_start)  # 0, 250, 500, 750
```

#### 2. `while` Loop (Condition-Based Repetition)
```python
attempt = 1
while attempt <= 3:
    print(f"Trying connection... attempt {attempt}")
    attempt += 1        # IMPORTANT: update condition variable to avoid infinite loop!
```

#### 3. `break` & `continue`
* **`break`:** Exit the loop immediately (e.g., connection succeeded, stop retrying).
* **`continue`:** Skip the rest of the current iteration and move to the next one (e.g., skip empty/bad rows).

#### 4. `enumerate()` & `zip()`
```python
# enumerate(seq, start=1) -> gives (index, value)
for row_num, code in enumerate(("OK", "ERR", "OK"), start=1):
    print(f"Row {row_num}: {code}")

# zip(seq1, seq2) -> pairs items from two sequences side by side
for col, val in zip(("id", "amount"), (101, 49.99)):
    print(f"{col} = {val}")
```

### 3.4 Data Engineering Examples

#### Example 1: Batch Offset Generator (`for` + `range`)
```python
total_rows = 550
batch_size = 200

for start in range(0, total_rows, batch_size):
    end = min(start + batch_size, total_rows)  # min() caps the final partial batch
    print(f"Loading rows {start} to {end - 1}")
# Output:
# Loading rows 0 to 199
# Loading rows 200 to 399
# Loading rows 400 to 549
```

#### Example 2: API Retry Loop with Exponential Backoff (`while` + `break`)
```python
max_retries = 4
attempt = 1
wait_sec = 2
api_succeeded = False

while attempt <= max_retries:
    print(f"Attempt {attempt}: calling API...")
    if attempt == 3:              # simulate API succeeding on 3rd try
        api_succeeded = True
        print("API call succeeded!")
        break
    print(f"Failed. Waiting {wait_sec}s before retry...")
    wait_sec *= 2                 # exponential backoff: 2s -> 4s -> 8s
    attempt += 1
```

### 3.5 Practice Questions & Solutions

#### Q1 (Beginner): Daily Partition Loading (`for` + `range`)
* **Problem:** You are loading 5 days of daily partitions (`day` from `1` to `5`), where each day has `day * 100` records. Using a `for` loop and `range()`:
  1. Print each day's path and row count, e.g. `Loading s3://lake/sales/day=1/ (100 rows)`
  2. Keep a running `total_rows` variable and after the loop finishes, print `Total rows loaded: 1500`.
* **Your Code:**
```python
total_rows = 0
for days in range(1,6):
    rows_count = days * 100
    print(f"Loading s3://lake/sales/day={days}/ ({rows_count} rows)")
    total_rows += rows_count
print(f"Total rows loaded: {total_rows}")
```
* **Review & Optimized Version:** Accumulator pattern (`total_rows = 0` + `+=`) is spot-on! Use singular loop variable (`day`) and named config variables instead of magic numbers (`6`, `100`).
```python
num_days = 5
base_rows = 100
total_rows = 0

for day in range(1, num_days + 1):
    rows_count = day * base_rows
    print(f"Loading s3://lake/sales/day={day}/ ({rows_count} rows)")
    total_rows += rows_count

print(f"Total rows loaded: {total_rows}")  # 1500
```

#### Q2 (Beginner): REST API Pagination (`while` Loop)
* **Problem:** An API endpoint has `remaining_records = 110` rows and returns at most `page_size = 25` rows per request, starting from `page = 1`. Using a **`while` loop** while `remaining_records > 0`:
  1. Compute `fetched = min(page_size, remaining_records)`
  2. Print `f"Page {page}: fetched {fetched} records"`
  3. Subtract `fetched` from `remaining_records`, and increment `page` by `1`
  4. After the loop finishes, print `f"Done! Total pages fetched: {page - 1}"` *(5 pages: 25, 25, 25, 25, 10)*.
* **Your Code:**
```python
remaining_records = 110
page_size = 25
page = 1

while remaining_records > 0:
    fetched = min(page_size, remaining_records)
    print(f"Page {page}: Fetched {fetched} records")
    remaining_records -= fetched
    page += 1
print(f"Done! Total pages fetched: {page - 1}")
```
* **Review & Optimized Version:** Logic is 100% right! Starting `pages_fetched = 0` and incrementing at the top of the loop avoids needing `page - 1` at the end.
```python
remaining_records = 110
page_size = 25
pages_fetched = 0

while remaining_records > 0:
    pages_fetched += 1
    fetched = min(page_size, remaining_records)
    print(f"Page {pages_fetched}: Fetched {fetched} records")
    remaining_records -= fetched

print(f"Done! Total pages fetched: {pages_fetched}")
```

#### Q3 (Beginner): Corrupted Log Line Detector (`enumerate`)
* **Problem:** You are monitoring a nightly ingestion job that records one status code per row into a stream. Healthy rows log `"200"`, while corrupted rows log `"ERR"`. Given a sequence of status codes, scan through the stream, print an alert with the 1-based row number for every corrupted row, and print the total error count after scanning the entire batch.
  * *Sample Input:* `("200", "200", "ERR", "200", "ERR", "200")`
  * *Expected Output:* `Alert: Error at row 3`, `Alert: Error at row 5`, `Total errors found: 2`
* **Key Trap Found:** Writing `enumerate(("ERR"), start=1)` loops over characters `'E'`, `'R'`, `'R'` of the string `"ERR"` instead of the full `statuses` sequence.
* **Optimized Solution:**
```python
statuses = ("200", "200", "ERR", "200", "ERR", "200")
error_count = 0

for row_num, status in enumerate(statuses, start=1):
    if status == "ERR":
        print(f"Alert: Error at row {row_num}")
        error_count += 1

print(f"Total errors found: {error_count}")
# Output:
# Alert: Error at row 3
# Alert: Error at row 5
# Total errors found: 2
```

#### Q4 (Medium): Schema Drift & Column Mismatch Detector (`zip` + `enumerate`)
* **Problem:** Before loading a CSV file into a warehouse table, compare two equal-length sequences of column names — the **expected schema** and the **incoming headers** — column by column (1-based). Report every position where they differ, then print `"Schema valid!"` if zero mismatches or `"Schema drift detected: <k> mismatch(es)"`.
  * *Sample Input:* `("user_id", "signup_date", "country", "plan_type")` vs `("user_id", "created_at", "country", "plan")`
* **Your Code:**
```python
expected = ("user_id", "signup_date", "country", "plan_type")
incoming = ("user_id", "created_at", "country", "plan")

mismatches = 0
col_numm = 1

for exp_col, inc_col in zip(expected, incoming):
    if exp_col != inc_col:
        print(f"Mismatch at col {col_numm}: expected '{exp_col}', got '{inc_col}")
        mismatches += 1
    col_numm += 1

if mismatches == 0:
    print("Schema valid")
else:
    print(f"Schema drift detected: {mismatches} mismathes")
```
* **Review & Optimized Version:** Great placement of `col_numm += 1` outside the `if`! Fix minor typos (`col_num`, closing `'`, `"Schema valid!"`), and combine `enumerate(zip(...), start=1)` so you don't need manual counter updates:
```python
expected = ("user_id", "signup_date", "country", "plan_type")
incoming = ("user_id", "created_at", "country", "plan")

mismatches = 0

for col_num, (exp_col, inc_col) in enumerate(zip(expected, incoming), start=1):
    if exp_col != inc_col:
        print(f"Mismatch at col {col_num}: expected '{exp_col}', got '{inc_col}'")
        mismatches += 1

if mismatches == 0:
    print("Schema valid!")
else:
    print(f"Schema drift detected: {mismatches} mismatch(es)")
```

#### Q5 (Medium): Poison-Pill Stream Aggregator (`break` & `continue`)
* **Problem:** A real-time billing stream sends transaction amounts one by one, containing missing values (`None`), invalid `<= 0` amounts, and occasionally a sentinel `"STOP"` signal. Scan the stream and compute the count of valid transactions and total valid revenue (2 decimal places). Skip `None` and `<= 0` without stopping; halt **immediately** at `"STOP"` so values after `"STOP"` are never touched.
  * *Sample Input:* `(120.5, None, -40.0, 250.0, 0.0, "STOP", 500.0)` → `Valid transactions: 2`, `Total revenue: 370.50`
* **Your Code:**
```python
stream = (120.5, None, -40.0, 250.0, 0.0, "STOP", 500.0)
valid_transactions = 0
total_revenue = 0.0

for transaction in stream:
    if transaction =="STOP":
        break
    if transaction is None or transaction <= 0:
        continue
    valid_transactions += 1
    total_revenue += transaction

print(f"Valid transactions: {valid_transactions}")
print(f"Total revenue: ${total_revenue:.2f}")
```
* **Review & Optimized Version:** Guard-clause style (`break` -> `continue` -> happy path) is already super clean and flat! Pro DE tip: checking `not isinstance(transaction, (int, float))` safely skips both `None` and unexpected bad strings (e.g. `"N/A"`) in one guard.
```python
stream = (120.5, None, -40.0, 250.0, 0.0, "STOP", 500.0)
valid_transactions = 0
total_revenue = 0.0

for transaction in stream:
    if transaction == "STOP":
        break
    if not isinstance(transaction, (int, float)) or transaction <= 0:
        continue
    valid_transactions += 1
    total_revenue += transaction

print(f"Valid transactions: {valid_transactions}")
print(f"Total revenue: {total_revenue:.2f}")
```

#### Q6 (Medium): Peak Traffic Day Detector (`enumerate` + Running Max)
* **Problem:** Analyze daily event counts from a Kafka topic over a week (Day 1 = first number). **Without using `max()` or `sum()`**, find: (1) total events across the week, (2) highest single-day event count, and (3) which 1-based day hit that peak (reporting the **first** day on ties).
  * *Sample Input:* `(1200, 3450, 2100, 5800, 4900, 5800, 1750)` → `Total events: 25000`, `Peak events: 5800 on Day 4`
* **Key Traps Covered:** Avoid shadowing built-ins (`input`), use distinct singular/plural loop names (`daily_counts` vs `count`), and use strict `>` (not `>=`) so ties keep the **first** peak day.
* **Optimized Solution:**
```python
daily_counts = (1200, 3450, 2100, 5800, 4900, 5800, 1750)

total_events = 0
peak_events = None
peak_day = 0

for day, count in enumerate(daily_counts, start=1):
    total_events += count
    if peak_events is None or count > peak_events:
        peak_events = count
        peak_day = day

print(f"Total events: {total_events}")            # 25000
print(f"Peak events: {peak_events} on Day {peak_day}")  # 5800 on Day 4
```

#### Q7 (Hard): Longest Consecutive Failure Streak (LeetCode 485 Adapted to DE)
* **Problem:** An alerting system monitors hourly pipeline runs (`"PASS"` or `"FAIL"`). To prevent alert fatigue, find and print the **maximum consecutive `"FAIL"` streak** in a single $O(n)$ pass with $O(1)$ extra variables (must also handle trailing streaks and zero failures).
  * *Sample Input:* `("PASS", "FAIL", "FAIL", "PASS", "FAIL", "FAIL", "FAIL", "PASS")` → `Longest failure streak: 3`
* **Your Code:**
```python
sample_input = ("PASS", "FAIL", "FAIL", "PASS", "FAIL", "FAIL", "FAIL", "PASS")
current_streak = 0
max_streak = 0

for status in sample_input:
    if status == "FAIL":
        current_streak += 1
        if current_streak > max_streak:
            max_streak = current_streak
    else:
        current_streak = 0

print(f"Longest failure streak: {max_streak}")  # 3
```
* **Review & Optimized Version:** Already optimal ($O(n)$ time, $O(1)$ space)! Use a descriptive name (`statuses`) and optionally `max()` for conciseness (though your `if >` avoids function call overhead and is equally great):
```python
statuses = ("PASS", "FAIL", "FAIL", "PASS", "FAIL", "FAIL", "FAIL", "PASS")
current_streak = 0
max_streak = 0

for status in statuses:
    if status == "FAIL":
        current_streak += 1
        max_streak = max(max_streak, current_streak)
    else:
        current_streak = 0

print(f"Longest failure streak: {max_streak}")
```

#### Q8 (Hard): Consecutive Duplicate Event Deduplicator (CDC Stream)
* **Problem:** In Change Data Capture (CDC) pipelines, retries often send identical events back-to-back. In one $O(n)$ pass ($O(1)$ extra memory), print `KEEP: <event>` whenever an event differs from the immediately preceding event (non-consecutive repeats like `"VIEW"` later ARE kept), drop consecutive duplicates, and print kept vs. dropped counts.
  * *Sample Input:* `("LOGIN", "LOGIN", "VIEW", "CLICK", "CLICK", "CLICK", "VIEW", "LOGOUT")` → `Kept: 5 | Dropped duplicates: 3`
* **Your Code:**
```python
sample_input = ("LOGIN", "LOGIN", "VIEW", "CLICK", "CLICK", "CLICK", "VIEW", "LOGOUT")
current_event =0
prev_event = 0
duplicate_count = 0
kept_count = 0

for status in sample_input:
    current_event = status
    if current_event != prev_event:
        print(f"Keep: {current_event}")
        kept_count += 1
    if current_event == prev_event:
        duplicate_count += 1

    prev_event = current_event

print(f"kept: {kept_count}, dropped duplicates: {duplicate_count}")
```
* **Review & Optimized Version:** Great job solving this in $O(n)$ time and $O(1)$ space! Key optimizations:
  1. Initialize `prev_event = None` instead of `0` (so numeric event `0` wouldn't falsely match on the first step).
  2. Use `else:` instead of a second `if` (only one comparison per iteration, and `prev_event = event` only needs updating when `event != prev_event`).
  3. Loop directly with `for event in events:` instead of copying `status` into `current_event`.
```python
events = ("LOGIN", "LOGIN", "VIEW", "CLICK", "CLICK", "CLICK", "VIEW", "LOGOUT")

prev_event = None
kept_count = 0
dropped_count = 0

for event in events:
    if event != prev_event:
        print(f"KEEP: {event}")
        kept_count += 1
        prev_event = event
    else:
        dropped_count += 1

print(f"Kept: {kept_count} | Dropped duplicates: {dropped_count}")
```

---

## Topic 4: Strings & Regular Expressions (`re`)

### 4.1 What Is It & Why Does It Matter?
* **What it is:** Strings (`str`) are immutable sequences of characters. Python gives you built-in string methods (`.strip()`, `.split()`, `.replace()`, `.lower()`, slicing) for cleaning text, plus the **`re` (Regular Expressions)** module for pattern matching inside messy text.
* **Purpose:** Real-world data is overwhelmingly messy text — whitespace, inconsistent casing, delimiters, nested paths, phone numbers, emails, and unstructured server logs. Strings & `re` turn dirty text into clean, structured columns.

### 4.2 How Data Engineers Use It Daily
* **Data Standardization & Cleaning:** Trimming trailing spaces (`.strip()`), fixing uppercase/lowercase inconsistencies (`.lower()` / `.upper()`), and removing currency symbols (`"$1,250.00"` -> `"1250.00"`).
* **Parsing Paths & Delimited Records:** Splitting S3/ADLS paths (`"s3://bucket/sales/year=2026/file.parquet"`) or CSV lines into columns using `.split("/")` or slicing.
* **Log & Unstructured Text Extraction (`re`):** Extracting timestamps, error codes, IP addresses, or order IDs from raw application logs.
* **Data Quality Pattern Validation (`re`):** Validating emails, dates (`YYYY-MM-DD`), or PII masking (e.g., hiding phone/card digits before writing to analytics tables).

### 4.3 Core Syntax

#### 1. Indexing & Slicing (`s[start:stop:step]`)
Strings are **immutable** (methods return a *new* string rather than editing in place):
```python
code = "ORD-2026-991"
code[0]       # 'O' (first character)
code[-1]      # '1' (last character)
code[4:8]     # '2026' (index 4 up to 7)
code[::-1]    # '199-6202-DRO' (reversed)
```

#### 2. Essential String Methods
```python
raw = "  $1,250.50  "
raw.strip()                        # "$1,250.50" (removes outer whitespace)
raw.strip().replace("$", "").replace(",", "")  # "1250.50"

"Orders_US".lower()                # "orders_us"
"file.parquet".endswith(".parquet") # True
"ERROR" in "2026 ERROR timeout"    # True
"12345".isdigit()                  # True

# Splitting & joining
"a,b,c".split(",")                 # ['a', 'b', 'c']
"-".join(("2026", "11", "30"))     # "2026-11-30"
```

#### 3. Regular Expressions (`import re`)
Always use **raw strings `r"..."`** for regex patterns:
* **Tokens:** `\d` (digit `0-9`), `\w` (letter/digit/`_`), `\s` (space/tab), `.` (any char)
* **Quantifiers:** `+` (1 or more), `*` (0 or more), `?` (0 or 1), `{n}` (exactly `n` times)
* **Groups:** `(...)` captures a specific piece to extract with `.group(1)`
* **Key Functions:**
  * `re.search(pattern, text)` -> returns match object (or `None` if not found)
  * `re.findall(pattern, text)` -> returns all matching substrings
  * `re.sub(pattern, repl, text)` -> replaces/masks matches

### 4.4 Data Engineering Examples

#### Example 1: Cleaning Messy CSV Fields & Extracting S3 Filename
```python
raw_email = "  Jane.Doe@GMAIL.com \n"
raw_amount = " $1,499.95 "
s3_path = "s3://raw-lake/orders/year=2026/part-001.parquet"

clean_email = raw_email.strip().lower()                          # "jane.doe@gmail.com"
clean_amount = float(raw_amount.strip().replace("$", "").replace(",", ""))  # 1499.95
filename = s3_path.split("/")[-1]                                # "part-001.parquet"

print(f"{clean_email} | {clean_amount} | {filename}")
```

#### Example 2: Extracting Fields from Logs & Masking PII (`re`)
```python
import re

log_line = "[2026-11-30] ERROR user_id=4092 message='DB timeout'"

# Extract date and user_id using capture groups (...)
match = re.search(r"\[(\d{4}-\d{2}-\d{2})\].*user_id=(\d+)", log_line)
if match:
    log_date = match.group(1)   # "2026-11-30"
    user_id = match.group(2)    # "4092"
    print(f"Date: {log_date} | User: {user_id}")

# Mask the first 3 groups of digits in a card number
raw_card = "4111-2222-3333-4444"
masked = re.sub(r"\d{4}-", "****-", raw_card)   # "****-****-****-4444"
print(f"Masked: {masked}")
```

### 4.5 Practice Questions & Solutions

#### Q1 (Beginner): Dirty CSV Field Cleaner
* **Problem:** When ingesting raw CSV exports, text columns arrive with outer whitespace, mixed capitalization, and currency formatting. Clean the email (`"  Alice.Johnson@GMAIL.com  \n"`) by trimming and lowercasing, convert the price (`"  $1,450.75 "`) to `float`, print double the price formatted to 2 decimal places (`2901.50`), and check whether the cleaned email ends with `".com"`. *(No `re`.)*
* **Your Code:**
```python
raw_email = "  Alice.Johnson@GMAIL.com  \n"
price = "  $1,450.75 "

cleaned_email = raw_email.strip().lower()
double_price = float(price.strip().replace("$","").replace(",",""))
is_com = cleaned_email.endswith(".com")
```
* **Review & Optimized Version:** Great method chaining! Use `clean_price` (not `double_price`) and `:.2f` when printing `clean_price * 2`:
```python
raw_email = "  Alice.Johnson@GMAIL.com  \n"
raw_price = "  $1,450.75 "

cleaned_email = raw_email.strip().lower()
clean_price = float(raw_price.strip().replace("$", "").replace(",", ""))
is_com = cleaned_email.endswith(".com")

print(f"Email: {cleaned_email}")
print(f"Double Price: {clean_price * 2:.2f}")
print(f"Is .com email? {is_com}")
```

#### Q2 (Beginner): S3 Partition Key Extractor
* **Problem:** In Data Lakes, files live in Hive-style partitioned folders (`year=2026/month=11/day=30`). Parse an S3 path **without using `re`** to extract `year`, `month`, `day`, and `filename`, ensuring it works even if bucket/table folder depth changes.
  * *Sample Input:* `"s3://prod-lake/events/year=2026/month=11/day=30/part-004.parquet"` → `2026`, `11`, `30`, `part-004.parquet`
* **Your Code:**
```python
sample_input = "s3://prod-lake/events/year=2026/month=11/day=30/part-004.parquet"

year = sample_input.split("year=")[1].split("/")[0]
month = sample_input.split("month=")[1].split("/")[0]
day = sample_input.split("day=")[1].split("/")[0]
file_name = sample_input.split("/")[-1]
```
* **Review & Optimized Version:** Very clever approach (works regardless of bucket/folder depth!). For millions of S3 paths, splitting by `"/"` **once** and indexing from the right (`parts[-4]`, `parts[-3]`, `parts[-2]`, `parts[-1]`) avoids scanning the full string 7 times:
```python
s3_path = "s3://prod-lake/events/year=2026/month=11/day=30/part-004.parquet"
parts = s3_path.split("/")

year = parts[-4].split("=")[1]
month = parts[-3].split("=")[1]
day = parts[-2].split("=")[1]
file_name = parts[-1]

print(f"Year: {year}\nMonth: {month}\nDay: {day}\nFilename: {file_name}")
```

#### Q3 (Beginner): Log Batch Severity Counter
* **Problem:** A monitoring script receives raw log lines inside a multi-line string with outer spaces, blank lines, and mixed casing (`"error"`, `"ERROR"`, `"Error"`, `"WARN"`). Split into lines, skip blank lines, trim outer spaces, print every line containing `"ERROR"` (case-insensitive) in its original casing, and report total `"ERROR"` and `"WARN"` counts.
* **Your Code:**
```python
error_count = 0
warn_count = 0

for line in raw_logs.splitlines():
    clean_line = line.strip()
    if not clean_line: 
        continue
    if "ERROR" in clean_line.upper():
        print(clean_line)
        error_count +=1
    elif "WARN" in clean_line.upper():
        warn_count +=1

print(f"Errors: {error_count} | Warnings: {warn_count}")
```
* **Review & Optimized Version:** Clean guard clause (`if not clean_line: continue`)! Optimization: compute `upper_line = clean_line.upper()` **once** per iteration instead of calling `.upper()` twice.
```python
error_count = 0
warn_count = 0

for line in raw_logs.splitlines():
    clean_line = line.strip()
    if not clean_line:
        continue

    upper_line = clean_line.upper()
    if "ERROR" in upper_line:
        print(clean_line)
        error_count += 1
    elif "WARN" in upper_line:
        warn_count += 1

print(f"Errors: {error_count} | Warnings: {warn_count}")
```

#### Q4 (Medium): CamelCase to `snake_case` Column Normalizer
* **Problem:** REST APIs return JSON column names in `camelCase` or `PascalCase` (`"totalOrderAmount"`, `"OrderDate"`), whereas SQL warehouses expect `snake_case`. Without using `re`, convert a column name to `snake_case` by inserting `"_"` before uppercase letters **after the very first character** (so `"OrderDate"` → `"order_date"`, not `"_order_date"`).
* **Solution (Optimized Topic 4 Level):**
```python
col_name = "totalOrderAmount"
result = ""

for idx, ch in enumerate(col_name):
    if idx > 0 and ch.isupper():
        result += "_"
    result += ch.lower()

print(result)  # total_order_amount
```
* **Key Takeaway:** `idx > 0` prevents `"OrderDate"` from becoming `"_order_date"`, and adding `ch.lower()` unconditionally after the `if` avoids repeating `ch.lower()` in an `else` branch.

#### Q5 (Medium): HTTP Server Log 5xx Extractor (Pure Strings)
* **Problem:** Web servers write log lines containing a timestamp in square brackets, `status=...`, and `path=...`. Parse each line **using only built-in string methods (`.split()`, slicing — no `re`)** to extract timestamp, `int` status code, and path, printing only 5xx server errors (`500`–`599`).
  * *Sample Input:* `("[2026-11-30 10:01:12] status=200 path=/api/orders", "[2026-11-30 10:02:45] status=503 path=/api/payments", ...)`
* **Optimized Solution:**
```python
logs = (
    "[2026-11-30 10:01:12] status=200 path=/api/orders",
    "[2026-11-30 10:02:45] status=503 path=/api/payments",
    "[2026-11-30 10:03:10] status=404 path=/api/users",
    "[2026-11-30 10:04:00] status=500 path=/api/checkout",
)

for line in logs:
    left, right = line.split("] ")
    status_part, path_part = right.split()

    status = int(status_part.split("=")[1])
    if not (500 <= status <= 599):
        continue   # skip healthy/non-5xx lines before parsing timestamp & path!

    timestamp = left[1:]
    path = path_part.split("=")[1]
    print(f"{timestamp} | {status} | {path}")
```
* **Optimization Takeaway:** Using `if not (500 <= status <= 599): continue` filters out healthy `200`/`4xx` rows *before* parsing `timestamp` and `path`, saving work on millions of log lines.

#### Q6 (Medium): Symmetric Record Tag Validator (LeetCode 125 Style)
* **Problem:** A warehouse check tests whether incoming tracking tags are palindromes after stripping formatting noise (`"A-12 21_a"`, `"Race-car"`). Keep **only alphanumeric characters** (`.isalnum()`), ignore case, and print both the cleaned string and whether it reads the same forwards and backwards (`True` / `False`).
* **Your Code:**
```python
sample_input = "A-12 21_a"
cleaned_data = ""

for ch in sample_input:
    if ch.isalnum():        
        cleaned_data += ch.lower()

print("Cleaned: ", cleaned_data)
plaindrome = cleaned_data == cleaned_data[::-1]
print("Is palindrome?", plaindrome)
```
* **Review & Optimized Version:** Clean accumulator + slice reversal (`O(n)` time, `O(n)` space). For strict `O(1)` extra space in LeetCode interviews, use a **two-pointer** `while left < right:` scan moving inward:
```python
raw_tag = "A-12 21_a"

# Approach 1 (Clean & Pythonic - O(n) space)
cleaned = ""
for ch in raw_tag:
    if ch.isalnum():
        cleaned += ch.lower()
is_palindrome = cleaned == cleaned[::-1]

# Approach 2 (Interview Optimal - O(1) extra space, two pointers)
left, right = 0, len(raw_tag) - 1
is_pal_o1 = True
while left < right:
    if not raw_tag[left].isalnum():
        left += 1
        continue
    if not raw_tag[right].isalnum():
        right -= 1
        continue
    if raw_tag[left].lower() != raw_tag[right].lower():
        is_pal_o1 = False
        break
    left += 1
    right -= 1

print(f"Cleaned: {cleaned}\nIs palindrome? {is_pal_o1}")
```

#### Q7 (Hard): Pipeline Version Comparator (LeetCode 165 Style)
* **Problem:** Data platforms tag schemas with version strings like `"2.10"` or `"1.02.0"`. Directly comparing `"2.10" > "2.2"` returns `False` alphabetically. Compare two version strings numerically segment by segment (treating missing trailing segments as `0`), printing `1` if `version1 > version2`, `-1` if `version1 < version2`, or `0` if equal.
  * *Sample Input:* `version1 = "2.10"`, `version2 = "2.2.1"` → `Comparison result: 1`
* **Optimized Solution:**
```python
version1 = "2.10"
version2 = "2.2.1"

v1_parts = version1.split(".")
v2_parts = version2.split(".")
max_len = max(len(v1_parts), len(v2_parts))

result = 0
for i in range(max_len):
    num1 = int(v1_parts[i]) if i < len(v1_parts) else 0
    num2 = int(v2_parts[i]) if i < len(v2_parts) else 0

    if num1 > num2:
        result = 1
        break
    elif num1 < num2:
        result = -1
        break

print(f"Comparison result: {result}")
```
* **Key Takeaway:** `int("02")` strips leading zeros automatically, `else 0` pads unequal lengths (avoiding `zip()` truncation), and `break` exits on the first differing segment in $O(n + m)$ time.

#### Q8 (Hard): Log Event Stream Compression (Run-Length Encoding / LeetCode 443 Style)
* **Problem:** Telemetry and sensor pipelines emit repeated characters back-to-back (e.g., `"AAAABBBCCDAA"`). Using **one single `for` loop** ($O(n)$ time) and Topics 1–4 only, compress consecutive runs into `<char><count>` (so `"AAABBAA"` → `"A3B2A2"`, `"X"` → `"X1"`), without forgetting the final group after the loop.
* **Your Code:**
```python
sample_input = "AAAABBBCCDAA"

count = 1
previous = sample_input[0]
compressed = ""

for ch in sample_input[1:]:
    if ch == previous:
        count += 1
    else:
        compressed += f"{previous}{count}"
        previous = ch
        count = 1
compressed += f"{previous}{count}"

print(f"Compressed: {compressed}")  # A4B3C2D1A2
```
* **Review & Optimized Version:** Logic is spot-on! Pro DE upgrade: add an **empty-string guard (`if not raw_text:`)** before accessing `raw_text[0]` so an empty log line never crashes with `IndexError`.
```python
raw_text = "AAAABBBCCDAA"

if not raw_text:
    compressed = ""
else:
    previous = raw_text[0]
    count = 1
    compressed = ""

    for ch in raw_text[1:]:
        if ch == previous:
            count += 1
        else:
            compressed += f"{previous}{count}"
            previous = ch
            count = 1

    compressed += f"{previous}{count}"

print(f"Compressed: {compressed}")  # A4B3C2D1A2
```

---

## Topic 5: Regular Expressions (`re`) for Log & PII Parsing

### 5.1 What Is It & Why Does It Matter?
* **What it is:** Regular Expressions (`import re`) are a mini pattern-matching language inside Python used to search, validate, extract, or mask text patterns (such as dates, user IDs, emails, or IP addresses).
* **Purpose:** Built-in `.split()` works great on predictable delimiters, but real-world application logs, free-text fields, and compliance scrubbing need flexible patterns (`\d+`, `\w+`, capture groups `()`) to pull or mask data reliably.

### 5.2 How Data Engineers Use It Daily
* **Unstructured Log Extraction:** Pulling timestamps, `user_id`s, error codes, and latencies out of messy server log lines.
* **Data Quality Pattern Validation:** Checking whether emails, phone numbers, or `YYYY-MM-DD` date strings conform to expected formats before loading into warehouse tables.
* **PII Masking & Redaction:** Hiding credit card digits, SSNs, or emails with `re.sub()` before exposing datasets to analytics or downstream teams.


































