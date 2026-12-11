export const CURRICULUM_TOPICS = [
  {
    id: 'topic-1',
    number: 1,
    shortTitle: 'Python Foundations',
    title: 'Python Foundations — Variables, Data Types, Casting & Operators',
    status: 'completed',
    solvedCount: 8,
    targetCount: 8,
    subtopics: [
      {
        title: 'Variables & Dynamic Typing',
        items: ['snake_case naming', 'int, float, str, bool, NoneType', 'type() inspection'],
      },
      {
        title: 'Type Casting & Truthiness',
        items: ['int(), float(), str(), bool()', 'Chained int(float(...))', 'Falsy values (0, "", None)'],
      },
      {
        title: 'Operators & Formatted Output',
        items: ['Arithmetic (/, //, %, **)', 'is None vs == identity trap', 'f-strings & :.2f'],
      },
    ],
    intro: {
      whatIsIt:
        'Variables are named labels in memory that store data. Data types (int, float, str, bool, NoneType) define what kind of value is stored, type casting converts between them, and operators perform math, comparisons, and logical checks.',
      purpose:
        'Before transforming, filtering, or loading any dataset, Python needs a way to hold individual fields, distinguish numbers from text or missing (NULL) values, and run calculations or validation checks.',
      deUsage: [
        {
          title: 'Pipeline Configuration & Metrics',
          detail: 'Storing table names, batch sizes, S3 paths, row counts, runtimes, and success flags.',
        },
        {
          title: 'Schema & Type Casting',
          detail: 'Raw CSV/API values arrive as strings ("199.95") and must be cast to int, float, or bool before writing to Parquet/Delta tables.',
        },
        {
          title: 'Null / Missing Value Handling',
          detail: 'Detecting None (Python equivalent of SQL NULL) before downstream loads.',
        },
        {
          title: 'Batch & Partition Math',
          detail: 'Calculating full batches, leftover rows, and file partition counts using // and %.',
        },
      ],
    },
    syntax: [
      {
        heading: 'Variables, Data Types & Type Casting',
        code: `table_name = "orders_raw"     # str
batch_size = 1_000            # int (underscores improve readability)
load_time_sec = 12.45         # float
is_incremental = True         # bool (True or False)
error_msg = None              # NoneType (NULL)

print(type(batch_size))       # <class 'int'>
print(int("500"), float("19.95"), bool(1))`,
      },
      {
        heading: 'Operators & f-strings',
        code: `records = 1240
batch_size = 500
print(f"Full batches: {records // batch_size}, Leftover: {records % batch_size}")
print(f"Is error missing? {error_msg is None}")`,
      },
    ],
    examples: [
      {
        title: 'Example 1: Raw CSV Config Casting & Batch Calculation',
        code: `raw_records = "1240"
raw_batch_size = "500"

records = int(raw_records)
batch_size = int(raw_batch_size)

full_batches = records // batch_size
leftover_records = records % batch_size

print(f"Full batches: {full_batches}, Leftover: {leftover_records}")`,
      },
      {
        title: 'Example 2: Record Validation Flag (Boolean Expression)',
        code: `order_id = 1045
amount = 249.50
deleted_at = None

is_valid_order = (order_id > 0) and (amount > 0) and (deleted_at is None)
print(f"Order {order_id} valid? {is_valid_order}")`,
      },
    ],
    questions: [
      {
        id: 't1-q1',
        number: 1,
        difficulty: 'Beginner',
        title: 'Pipeline Run Metadata',
        prompt: `You are setting up logging variables for a daily ETL job. Create variables with these exact names and values:
• pipeline_name -> "customer_orders_etl"
• records_processed -> 15000
• runtime_seconds -> 42.75
• is_successful -> True
• error_message -> None

Then print each variable's value and its data type (using type()).`,
        beginnerHint: 'Use f-strings like print(f"name: {pipeline_name} | {type(pipeline_name)}") to show both value and type cleanly.',
        interviewFocus: 'PEP 8 snake_case naming, numeric underscore separators (15_000), and explicit None representation.',
        starterCode: `pipeline_name = "customer_orders_etl"
records_processed = 15_000
runtime_seconds = 42.75
is_successful = True
error_message = None

# Print each variable's value and type()`,
        userCode: `pipeline_name = "customer_orders_etl"
records_processed = 15000
runtime_seconds = 42.75
is_successful = True
error_message = None

print(type(pipeline_name))
print(type(records_processed))
print(type(runtime_seconds))
print(type(is_successful))
print(type(error_message))`,
        optimizedCode: `pipeline_name = "customer_orders_etl"
records_processed = 15_000
runtime_seconds = 42.75
is_successful = True
error_message = None

print(f"pipeline_name: {pipeline_name} | {type(pipeline_name)}")
print(f"records_processed: {records_processed} | {type(records_processed)}")
print(f"runtime_seconds: {runtime_seconds} | {type(runtime_seconds)}")
print(f"is_successful: {is_successful} | {type(is_successful)}")
print(f"error_message: {error_message} | {type(error_message)}")`,
        explanation:
          'Include both the value and type() when logging metadata, and use underscores (15_000) for large numbers.',
      },
      {
        id: 't1-q2',
        number: 2,
        difficulty: 'Beginner',
        title: 'Ingestion Throughput & Batching',
        prompt: `An ETL job processed 125000 rows in 45 seconds.
Write Python code using arithmetic operators and an f-string to compute and print:
1. Throughput in rows per second (rounded to 2 decimal places)
2. Complete 1000-row batches processed
3. Leftover rows remaining after those complete batches`,
        beginnerHint: 'Use / for throughput (with :.2f), // for complete batches, and % for leftover rows.',
        interviewFocus: 'Avoid magic numbers by storing batch_size = 1_000 in a named variable; separate computation from display.',
        starterCode: `rows_processed = 125_000
runtime_seconds = 45
batch_size = 1_000

# Compute throughput, full_batches, and leftover_rows`,
        userCode: `etl_jobs_processed = 125000
runtime_seconds = 45

print(f"Throughput in rows per second: {etl_jobs_processed / runtime_seconds:.2f}")
print(f"complete 1000 row batches: {etl_jobs_processed // 1000}")
print(f"Leftover rows: {etl_jobs_processed % 1000}")`,
        optimizedCode: `rows_processed = 125_000
runtime_seconds = 45
batch_size = 1_000

throughput = rows_processed / runtime_seconds
full_batches = rows_processed // batch_size
leftover_rows = rows_processed % batch_size

print(f"Throughput: {throughput:.2f} rows/sec")
print(f"Complete {batch_size}-row batches: {full_batches}")
print(f"Leftover rows: {leftover_rows}")`,
        explanation:
          'Avoid repeating magic numbers like 1000; store batch_size = 1_000 once and compute values before printing.',
      },
      {
        id: 't1-q3',
        number: 3,
        difficulty: 'Beginner',
        title: 'Dirty CSV Numeric Casting',
        prompt: `Values read from a CSV file always arrive as strings:
raw_price = "199.95"
raw_quantity = "4"
raw_discount_pct = "10"

Convert these strings into the right numeric types (float / int), calculate the final total after applying the 10% discount, and print the final amount formatted to 2 decimal places.`,
        beginnerHint: 'Cast price & discount to float, quantity to int, compute subtotal = price * quantity, then subtract discount.',
        interviewFocus: 'Use snake_case naming and simplify discount math to price * quantity * (1 - discount_pct / 100).',
        starterCode: `raw_price = "199.95"
raw_quantity = "4"
raw_discount_pct = "10"

# Cast and print final discounted total`,
        userCode: `raw_price = "199.95"
raw_quantity = "4"
raw_discount_pct = "10"

price = float(raw_price)
quantity = int(raw_quantity)
discount_pct = float(raw_discount_pct)

Total_amount = price * quantity
After_discount = Total_amount - (Total_amount * (discount_pct / 100))
print(f"Final Total: \${After_discount:.2f}")`,
        optimizedCode: `raw_price = "199.95"
raw_quantity = "4"
raw_discount_pct = "10"

price = float(raw_price)
quantity = int(raw_quantity)
discount_pct = float(raw_discount_pct)

final_total = price * quantity * (1 - discount_pct / 100)
print(f"Final Total: \${final_total:.2f}")`,
        explanation:
          'Use lowercase snake_case (PEP 8) and multiply once by (1 - discount_pct / 100).',
      },
      {
        id: 't1-q4',
        number: 4,
        difficulty: 'Medium',
        title: 'Data Quality Gate (Boolean Expression)',
        prompt: `You receive a record with these fields:
user_id = 104, country = "IN", transaction_amount = 450.0, is_fraud_flagged = False.

Without using if/else, write a single boolean expression stored in is_clean_record that evaluates to True only when ALL of the following hold:
1. user_id is strictly greater than 0
2. country is not None AND not an empty string ""
3. transaction_amount is between 1 and 10000 (inclusive)
4. is_fraud_flagged is False

Print is_clean_record.`,
        beginnerHint: 'Remember inclusive bounds use >= 1 and <= 10000, and bool(country) checks both None and "" at once.',
        interviewFocus: 'Python chained comparisons (1 <= x <= 10_000), strict bool(country) truthiness, and not is_fraud_flagged.',
        starterCode: `user_id = 104
country = "IN"
transaction_amount = 450.0
is_fraud_flagged = False

is_clean_record = False  # Replace with boolean expression
print(f"Is clean record: {is_clean_record}")`,
        userCode: `user_id = 104
country = "IN"
transaction_amount = 450.0
is_fraud_flagged = False

is_clean_record = (user_id>0) and (country is not None and country != "") and (transaction_amount >= 1 and transaction_amount <= 10000) and (is_fraud_flagged is False)
print(f"Is clean record: {is_clean_record}")`,
        optimizedCode: `user_id = 104
country = "IN"
transaction_amount = 450.0
is_fraud_flagged = False

is_clean_record = (
    user_id > 0
    and bool(country)
    and 1 <= transaction_amount <= 10_000
    and not is_fraud_flagged
)
print(f"Is clean record: {is_clean_record}")`,
        explanation:
          'Chained comparisons (1 <= amount <= 10_000) read like SQL BETWEEN, and bool(country) safely guarantees a strict True/False.',
      },
      {
        id: 't1-q5',
        number: 5,
        difficulty: 'Medium',
        title: 'Parquet Partition Sizing (Ceiling Division)',
        prompt: `An S3 data lake receives total_mb = 5370 MB of data per hour. Each Parquet output file has a strict maximum limit of max_file_mb = 128 MB.

Without using if/else, loops, or import math, write a single arithmetic expression for num_files that calculates the exact minimum number of Parquet files needed so no file exceeds 128 MB.

Make sure your formula works for BOTH total_mb = 5370 (42) AND an exact multiple like total_mb = 256 (2)!`,
        beginnerHint: 'Adding (max_file_mb - 1) before floor division // pushes any non-zero remainder up by 1 without affecting exact multiples.',
        interviewFocus: 'O(1) single-division ceiling formula (a + b - 1) // b used across Spark/SQL partitioning.',
        starterCode: `total_mb = 5370
max_file_mb = 128

num_files = 0  # Replace with ceiling division expression
print(f"Number of Parquet files: {num_files}")`,
        userCode: `total_mb = 5370
max_file_mb = 128

num_files = (total_mb // max_file_mb) + (total_mb % max_file_mb > 0)
print(f"Number of Parquet files: {num_files}")`,
        optimizedCode: `total_mb = 5370
max_file_mb = 128

num_files = (total_mb + max_file_mb - 1) // max_file_mb
print(f"Number of Parquet files: {num_files}")`,
        explanation:
          '(total_mb + max_file_mb - 1) // max_file_mb uses only one integer division (//) and handles exact multiples cleanly.',
      },
      {
        id: 't1-q6',
        number: 6,
        difficulty: 'Medium',
        title: 'One-Line Swap & == vs is Trap',
        prompt: `1. Given source_table = "raw_events" and target_table = "clean_events", swap their values in one single line without creating a temporary 3rd variable, and print both.
2. Run these two checks in Python and see what they print:
   a = 256; b = 256
   x = 10000; y = 10000
   print(a == b, a is b)
   print(x == y, x is y)

In 1–2 sentences, explain what == vs is checks, and the golden rule for when to use is in Data Engineering code.`,
        beginnerHint: 'Use comma-separated tuple unpacking: a, b = b, a.',
        interviewFocus: '== checks value equality; is checks memory identity (id()). CPython interns small ints (-5..256), so always use is only for None.',
        starterCode: `source_table = "raw_events"
target_table = "clean_events"

# Swap in 1 line, then print both`,
        userCode: `source_table = "raw_events"
target_table = "clean_events"

source_table, target_table = target_table, source_table

print("Source Table:", source_table)
print("Target Table:", target_table)`,
        optimizedCode: `source_table, target_table = "raw_events", "clean_events"
source_table, target_table = target_table, source_table
print(f"Source Table: {source_table} | Target Table: {target_table}")

a, b = int("256"), int("256")
x, y = int("10000"), int("10000")
print(f"256 -> ==: {a == b}, is: {a is b}")
print(f"10000 -> ==: {x == y}, is: {x is y}")`,
        explanation:
          'Python evaluates the right side before assigning left, making a, b = b, a O(1) with no temp variable. Use == for values and is only for None.',
      },
      {
        id: 't1-q7',
        number: 7,
        difficulty: 'Hard',
        title: 'Unix Job Duration Breakdown',
        prompt: `A monitoring system logs a job's total uptime in seconds:
total_seconds = 93784

Without using loops, if/else, or the datetime module, break total_seconds down into days, hours, minutes, and seconds, and print it in the exact format:
1d 2h 3m 4s`,
        beginnerHint: 'Peel off largest units first: 1 day = 86400s, 1 hour = 3600s, 1 min = 60s, updating the remaining seconds each step.',
        interviewFocus: 'Named unit constants and step-by-step remainder reduction generalize cleanly to non-multiple hierarchies.',
        starterCode: `total_seconds = 93_784

# Compute days, hours, minutes, seconds and print "1d 2h 3m 4s"`,
        userCode: `total_seconds = 93784
days = total_seconds // 86400
hours = (total_seconds % 86400) // 3600
minutes = (total_seconds % 3600) // 60
seconds = total_seconds % 60
print(f"{days}d {hours:01d}h {minutes:01d}m {seconds:01d}s")`,
        optimizedCode: `total_seconds = 93_784
SECONDS_PER_MIN = 60
SECONDS_PER_HOUR = 60 * SECONDS_PER_MIN
SECONDS_PER_DAY = 24 * SECONDS_PER_HOUR

days = total_seconds // SECONDS_PER_DAY
rem = total_seconds % SECONDS_PER_DAY

hours = rem // SECONDS_PER_HOUR
rem %= SECONDS_PER_HOUR

minutes = rem // SECONDS_PER_MIN
seconds = rem % SECONDS_PER_MIN

print(f"{days}d {hours}h {minutes}m {seconds}s")`,
        explanation:
          'Peeling off rem step-by-step with named constants avoids repeating magic numbers like 86400 and 3600.',
      },
      {
        id: 't1-q8',
        number: 8,
        difficulty: 'Hard',
        title: 'Truthiness & Casting Gotchas',
        prompt: `Suppose an external API returns these raw values:
f1 = "0", f2 = 0, f3 = "False", f4 = "", f5 = None

• Part A: What does bool(f1), bool(f2), bool(f3), bool(f4), and bool(f5) evaluate to? In 1–2 sentences, explain why bool("False") and bool("0") cause silent bugs in data pipelines.
• Part B: What happens if you run int("42.5") directly in Python? Write a 2-step type conversion that safely turns "42.5" into the integer 42.`,
        beginnerHint: 'Any non-empty string is truthy. For "42.5", cast str -> float -> int in two steps.',
        interviewFocus: 'Never call bool(raw_str) on CSV/API flags ("False" is True!); compare raw_flag == "True" explicitly.',
        starterCode: `raw_flag = "False"
raw_val = "42.5"

# Safely parse raw_flag to bool and raw_val to int 42`,
        userCode: `a = "42.5"
b = float(a)
c = int(b)
print("The value of a is:", c)`,
        optimizedCode: `raw_val = "42.5"
clean_int = int(float(raw_val))
print(f"Clean integer: {clean_int}")

raw_flag = "False"
is_active = (raw_flag == "True")
print(f"bool('False')={bool(raw_flag)}, explicit check={is_active}")`,
        explanation:
          'int("42.5") raises ValueError; chain int(float("42.5")). Compare string booleans explicitly (raw_flag == "True").',
      },
    ],
  },
  {
    id: 'topic-2',
    number: 2,
    shortTitle: 'Conditionals',
    title: 'Conditional Statements (if / elif / else & Truthiness)',
    status: 'completed',
    solvedCount: 8,
    targetCount: 8,
    subtopics: [
      {
        title: 'Branching & Indentation',
        items: ['if / elif / else flow', '4-space indentation', 'Exhaustive else safety'],
      },
      {
        title: 'Guard Clauses & Null Safety',
        items: ['is None before numeric comparisons', 'Short-circuit evaluation', 'Flat vs nested branches'],
      },
      {
        title: 'Ternary & Fallback Idioms',
        items: ['x if cond else y', 'or short-circuit default', 'Interval overlap checks'],
      },
    ],
    intro: {
      whatIsIt:
        'Conditional statements (if, elif, else) control execution flow so Python runs different code blocks depending on whether conditions evaluate to True or False.',
      purpose:
        'Real-world pipeline inputs are unpredictable — conditionals let code make runtime decisions such as accepting vs. quarantining records, retrying vs. failing jobs, and bucketing values.',
      deUsage: [
        {
          title: 'Data Validation & Quarantine',
          detail: 'Routing rows with missing or invalid keys to an error table instead of crashing the batch.',
        },
        {
          title: 'Tiering & Bucketing (SQL CASE WHEN)',
          detail: 'Mapping spend levels or HTTP codes (200, 429, 500) to categories and actions.',
        },
        {
          title: 'Incremental vs Full Load',
          detail: 'Branching based on watermark dates, backfill flags, or empty-file checks.',
        },
      ],
    },
    syntax: [
      {
        heading: 'if / elif / else & Short-Circuit Null Guard',
        code: `amount = None

if amount is None:
    print("Missing amount")
elif amount > 0:
    print("Valid positive amount")
else:
    print("Non-positive amount")`,
      },
      {
        heading: 'Ternary One-Liner & or Fallback',
        code: `error_count = 0
status = "PASS" if error_count == 0 else "FAIL"

env_region = ""
region = env_region or "us-east-1"
print(status, region)`,
      },
    ],
    examples: [
      {
        title: 'Example 1: API Ingestion Status Router',
        code: `status_code = 429

if status_code == 200:
    action = "PARSE_JSON"
elif status_code == 429:
    action = "BACKOFF_AND_RETRY"
elif 500 <= status_code <= 599:
    action = "SERVER_ERROR_RETRY"
else:
    action = "ABORT_AND_ALERT"

print(f"HTTP {status_code} -> {action}")`,
      },
      {
        title: 'Example 2: Null Fallback + Order Tiering',
        code: `raw_country = None
order_amount = 750.0

clean_country = raw_country if raw_country is not None else "UNKNOWN"

if order_amount >= 1000:
    tier = "HIGH"
elif order_amount >= 250:
    tier = "MEDIUM"
elif order_amount > 0:
    tier = "LOW"
else:
    tier = "INVALID"

print(f"Country: {clean_country} | Tier: {tier}")`,
      },
    ],
    questions: [
      {
        id: 't2-q1',
        number: 1,
        difficulty: 'Beginner',
        title: 'Daily File Ingestion Guard Check',
        prompt: `Before loading a CSV file into a warehouse, your script receives a row_count value (for example, row_count = 0 or row_count = None or row_count = 1250).

Write an if / elif / else block that:
1. If row_count is None or row_count < 0, prints "ERROR: Invalid row count"
2. Else if row_count == 0, prints "SKIP: File is empty"
3. Otherwise, prints "LOAD: Processing <row_count> rows" (using an f-string)

Test it with row_count = 1250 (and mentally verify None and 0 too!).`,
        beginnerHint: 'Check row_count is None BEFORE row_count < 0 so Python short-circuits safely.',
        interviewFocus: 'Guard-clause ordering prevents TypeError when comparing None < 0.',
        starterCode: `row_count = 1250
# Write guard check`,
        userCode: `raw_count = 1250

if raw_count is None or raw_count < 0:
    print("ERROR: Invalid row count.")
elif raw_count == 0:
    print("SKIP: File is empty")
else: 
    print(f"LOAD: Processing {raw_count} rows.")`,
        optimizedCode: `row_count = 1250

if row_count is None or row_count < 0:
    print("ERROR: Invalid row count")
elif row_count == 0:
    print("SKIP: File is empty")
else:
    print(f"LOAD: Processing {row_count} rows")`,
        explanation: 'Putting is None before < 0 avoids TypeError on missing row counts.',
      },
      {
        id: 't2-q2',
        number: 2,
        difficulty: 'Beginner',
        title: 'Customer Spend Tiering',
        prompt: `You are transforming a customer record with annual_spend = 7200.0.
Using if / elif / else, assign a variable segment based on these rules:
• Negative (< 0) -> "INVALID"
• 0 to < 1000 -> "BRONZE"
• 1000 to < 5000 -> "SILVER"
• 5000 to < 10000 -> "GOLD"
• 10000 or more -> "PLATINUM"

Then print f"Customer Segment: {segment}".`,
        beginnerHint: 'Use a final else: branch so values like 25000 never cause NameError.',
        interviewFocus: 'Because elif short-circuits top-to-bottom, omitting redundant lower bounds prevents boundary gaps.',
        starterCode: `annual_spend = 7200.0
# Classify segment`,
        userCode: `annual_spend = 7200.0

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

print(f"Customer Segment: {segment}")`,
        optimizedCode: `annual_spend = 7200.0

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

print(f"Customer Segment: {segment}")`,
        explanation: 'Ordered elif branches eliminate redundant lower bounds and a final else prevents unbound variables.',
      },
      {
        id: 't2-q3',
        number: 3,
        difficulty: 'Beginner',
        title: 'Pipeline Config Defaults (Ternary)',
        prompt: `A pipeline reads two config settings:
env_region = ""
retry_count = 3

Using one-line ternary expressions (<val_if_true> if <condition> else <val_if_false>):
1. Set region to env_region if it is non-empty, otherwise fall back to "us-east-1".
2. Set run_mode to "RETRY" if retry_count > 0, otherwise "FRESH_RUN".

Print both variables in one f-string.`,
        beginnerHint: 'Remember empty string "" is not None — test truthiness directly with if env_region.',
        interviewFocus: 'The env_region or "us-east-1" idiom is standard Python config fallback.',
        starterCode: `env_region = ""
retry_count = 3
# Compute region and run_mode`,
        userCode: `env_region = ""
retry_count = 3

region = env_region if env_region else "us-east-1"
run_mode = "Retry" if retry_count > 0 else "FRESH_RUN"
print(f"Region: {region} | Run Mode: {run_mode}")`,
        optimizedCode: `env_region = ""
retry_count = 3

region = env_region or "us-east-1"
run_mode = "RETRY" if retry_count > 0 else "FRESH_RUN"

print(f"Region: {region} | Run Mode: {run_mode}")`,
        explanation: 'x or default returns the first truthy operand, replacing verbose x if x else default.',
      },
      {
        id: 't2-q4',
        number: 4,
        difficulty: 'Medium',
        title: 'Date Partition Validation (Leap Year)',
        prompt: `In Data Engineering, S3/Delta Lake partition paths like .../year=2024/month=02/day=29/ are only valid in a leap year.

Given year = 2024, write an if / elif / else block to set is_leap_year (True or False) using the exact rules:
• Divisible by 400 -> Leap year (True)
• Otherwise, if divisible by 100 -> NOT a leap year (False)
• Otherwise, if divisible by 4 -> Leap year (True)
• Otherwise -> NOT a leap year (False)

Print f"{year} is leap year? {is_leap_year}".
(Make sure your logic works for 1900 -> False, 2000 -> True, 2024 -> True, and 2025 -> False!)`,
        beginnerHint: 'Check most specific divisor first: 400 -> 100 -> 4 -> else.',
        interviewFocus: 'Branchless boolean form (year % 400 == 0) or (year % 4 == 0 and year % 100 != 0) is concise and filter-ready.',
        starterCode: `year = 2024
# Determine is_leap_year`,
        userCode: `year = 2024
if year % 400 == 0:
    is_leap_year = True
elif year % 100 == 0:
    is_leap_year = False
elif year % 4 == 0:
    is_leap_year = True
else:
    is_leap_year = False
print(f"{year} is leap year? {is_leap_year}")`,
        optimizedCode: `year = 2024
is_leap_year = (year % 400 == 0) or (year % 4 == 0 and year % 100 != 0)
print(f"{year} is leap year? {is_leap_year}")`,
        explanation: 'Most specific rule (400) comes before 100 and 4; the 1-line expression captures the exact logic without branches.',
      },
      {
        id: 't2-q5',
        number: 5,
        difficulty: 'Medium',
        title: 'API Retry Decision',
        prompt: `Your API ingestion job has these variables:
status_code = 503, attempt_num = 3, max_retries = 3.

Write an if / elif / else block to set next_step:
1. If status_code == 200 -> "SUCCESS"
2. Else if status_code == 429 (rate limit) or status_code is between 500 and 599 (inclusive, server error):
   • If attempt_num < max_retries -> "RETRY"
   • Else -> "FAIL_MAX_RETRIES"
3. Else (e.g., 400, 401, 404 client errors that won't succeed on retry) -> "FAIL_CLIENT_ERROR"

Print f"Status {status_code} (Attempt {attempt_num}) -> {next_step}".`,
        beginnerHint: 'Check status_code == 200, then retryable status codes, then client errors.',
        interviewFocus: 'Flattening nested if/else using a ternary keeps indentation shallow (4 spaces, PEP 8).',
        starterCode: `status_code = 503
attempt_num = 3
max_retries = 3
# Decide next_step`,
        userCode: `status_code = 503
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

print(f"Status {status_code} (Attempt {attempt_num}) -> {next_step}")`,
        optimizedCode: `status_code = 503
attempt_num = 3
max_retries = 3

if status_code == 200:
    next_step = "SUCCESS"
elif status_code == 429 or 500 <= status_code <= 599:
    next_step = "RETRY" if attempt_num < max_retries else "FAIL_MAX_RETRIES"
else:
    next_step = "FAIL_CLIENT_ERROR"

print(f"Status {status_code} (Attempt {attempt_num}) -> {next_step}")`,
        explanation: 'Flattening the retry check with a ternary removes an extra nesting level.',
      },
      {
        id: 't2-q6',
        number: 6,
        difficulty: 'Medium',
        title: 'Warehouse vs Quarantine Routing',
        prompt: `You are routing a single payment event:
event_id = 9001, amount = -50.0, currency = "USD", is_test_account = False.

Write an if / elif / else block to assign destination using these priority rules (first matching rule wins):
1. If event_id is None, or amount is None, or currency is empty/missing -> "QUARANTINE_MISSING_FIELDS"
2. Else if is_test_account is True -> "DROP_TEST_EVENT"
3. Else if amount <= 0 -> "QUARANTINE_INVALID_AMOUNT"
4. Else if currency is not "USD", "EUR", or "INR" -> "QUARANTINE_UNSUPPORTED_CURRENCY"
5. Else -> "LOAD_TO_WAREHOUSE"

Print f"Event {event_id} -> {destination}".`,
        beginnerHint: 'Use not currency for None or "", but keep amount is None explicit so 0.0 is not treated as missing.',
        interviewFocus: 'Falsy numeric 0.0 vs None distinction is a frequent DE data-quality bug.',
        starterCode: `event_id = 9001
amount = -50.0
currency = "USD"
is_test_account = False
# Compute destination`,
        userCode: `event_id = 9001
amount = -50.0
currency = "USD"
is_test_account = False

if (event_id is None) or (amount is None) or (currency is None) or (currency == ""):
    destination = "QUARANTINE_MISSING_FIELDS"
elif is_test_account:
    destination = "DROP_TEST_EVENT"
elif amount <= 0:
    destination = "QUARANTINE_INVALID_AMOUNT"
elif currency != "USD" and currency != "EUR" and currency != "INR":
    destination = "QUARANTINE_UNSUPPORTED_CURRENCY"
else:
    destination = "LOAD_TO_WAREHOUSE"

print(f"Event {event_id} -> {destination}")`,
        optimizedCode: `event_id = 9001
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

print(f"Event {event_id} -> {destination}")`,
        explanation: 'not currency catches both None and "", while amount is None ensures amount=0.0 hits <= 0 rather than missing-field quarantine.',
      },
      {
        id: 't2-q7',
        number: 7,
        difficulty: 'Hard',
        title: 'Incremental Watermark & Late-Arriving Data',
        prompt: `A watermark is the latest date your pipeline has already loaded into the warehouse; UPSERT updates existing records or inserts new ones; Backfill reloads older historical data on purpose.

You have these variables (dates formatted as YYYYMMDD integers):
watermark_date = 20261125, event_date = 20261120, max_lookback_days = 3, is_backfill_mode = False.

Write an if / elif / else block to set ingest_action:
1. If watermark_date is None or event_date is None -> "ERROR_MISSING_DATE"
2. Else if event_date > watermark_date -> "LOAD_NEW_DATA"
3. Else if event_date == watermark_date -> "UPSERT_CURRENT_DAY"
4. Else (event_date < watermark_date — late-arriving data):
   • If is_backfill_mode is True or (watermark_date - event_date) <= max_lookback_days -> "LATE_ARRIVAL_UPSERT"
   • Else -> "QUARANTINE_TOO_OLD"

Print f"Event {event_date} -> {ingest_action}".`,
        beginnerHint: 'After checking None, >, and ==, any remaining record has event_date < watermark_date automatically.',
        interviewFocus: 'Flatten nested elif/else chains so late-arrival rules stay flat and readable.',
        starterCode: `watermark_date = 20261125
event_date = 20261120
max_lookback_days = 3
is_backfill_mode = False
# Compute ingest_action`,
        userCode: `watermark_date = 20261125
event_date = 20261120
max_lookback_days = 3
is_backfill_mode = False

if (watermark_date is None) or (event_date is None):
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

print(f"Event {event_date} -> {ingest_action}")`,
        optimizedCode: `watermark_date = 20261125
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

print(f"Event {event_date} -> {ingest_action}")`,
        explanation: 'Eliminating the redundant < branch flattens the conditional chain with zero nesting.',
      },
      {
        id: 't2-q8',
        number: 8,
        difficulty: 'Hard',
        title: 'Job Schedule Conflict Check (Interval Overlap)',
        prompt: `Two ETL jobs share a cluster:
• Job A runs from start_a to end_a (9, 12)
• Job B runs from start_b to end_b (11, 14)
(Note: Just touching at an endpoint like 9..12 and 12..14 does NOT count as an overlap!)

Write an if / elif / else block that:
1. First checks if any of the 4 values is None, or if start_a >= end_a, or if start_b >= end_b — if so, prints "ERROR: Invalid schedule".
2. Otherwise sets has_conflict to True if Job A and Job B overlap, or False if they don't, and prints f"Schedule conflict? {has_conflict}".

Test mentally on all 3 cases: (9, 12) & (11, 14) -> True, (9, 12) & (12, 14) -> False, and (9, 15) & (10, 12) -> True!`,
        beginnerHint: 'Check each variable is None individually — never (a or b) is None! Use strict < for touching intervals.',
        interviewFocus: 'Standard O(1) interval overlap formula: start_a < end_b and start_b < end_a.',
        starterCode: `start_a, end_a = 9, 12
start_b, end_b = 11, 14
# Validate and check overlap`,
        userCode: `start_a, end_a = 9, 12
start_b, end_b = 11, 14

if (start_a is None or end_a is None or start_b is None or end_b is None) or (start_a >= end_a) or (start_b >= end_b):
    print("ERROR: Invalid schedule")
else:
    has_conflict = start_a < end_b and start_b < end_a
    print("Schedule conflict?", has_conflict)`,
        optimizedCode: `start_a, end_a = 9, 12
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
    print(f"Schedule conflict? {has_conflict}")`,
        explanation:
          'Never write (a or b) is None; check each variable explicitly, use strict < so endpoints do not conflict, and print inside else to prevent NameError on invalid schedules.',
      },
    ],
  },
  {
    id: 'topic-3',
    number: 3,
    shortTitle: 'Loops & Iteration',
    title: 'Loops (for, while, range, enumerate, zip)',
    status: 'completed',
    solvedCount: 8,
    targetCount: 8,
    subtopics: [
      {
        title: 'for Loops & range()',
        items: ['Accumulators', 'Batch offset slicing', 'min() cap on final chunk'],
      },
      {
        title: 'while Loops, break & continue',
        items: ['Pagination loops', 'Exponential backoff', 'Poison-pill guard clauses'],
      },
      {
        title: 'enumerate() & zip()',
        items: ['1-based row tracking', 'Parallel schema comparison', 'Single-pass O(n) streaks & dedup'],
      },
    ],
    intro: {
      whatIsIt:
        'Loops repeat blocks of code automatically — for loops iterate over items or numeric ranges, while loops run until a condition becomes False, and enumerate()/zip() attach indices or pair parallel sequences.',
      purpose:
        'Data Engineers process thousands or millions of rows, API pages, and partitions rather than single records. Loops automate repetition and state tracking.',
      deUsage: [
        {
          title: 'Batch & Partition Processing (for + range)',
          detail: 'Generating start/end offsets in chunks of 1,000 or iterating over daily partitions.',
        },
        {
          title: 'API Pagination & Retries (while)',
          detail: 'Pulling pages until remaining_records == 0 or retrying failed calls with backoff.',
        },
        {
          title: 'Row Tracking & Schema Checks (enumerate, zip)',
          detail: 'Reporting 1-based bad line numbers and comparing expected vs incoming column names.',
        },
      ],
    },
    syntax: [
      {
        heading: 'for + range() and while Loops',
        code: `for batch_start in range(0, 1000, 250):
    print("Batch starts at:", batch_start)

attempt = 1
while attempt <= 3:
    print(f"Attempt {attempt}")
    attempt += 1`,
      },
      {
        heading: 'enumerate() & zip()',
        code: `for row_num, code in enumerate(("OK", "ERR", "OK"), start=1):
    print(f"Row {row_num}: {code}")

for col, val in zip(("id", "amount"), (101, 49.99)):
    print(f"{col} = {val}")`,
      },
    ],
    examples: [
      {
        title: 'Example 1: Batch Offset Generator (for + range)',
        code: `total_rows = 550
batch_size = 200

for start in range(0, total_rows, batch_size):
    end = min(start + batch_size, total_rows)
    print(f"Loading rows {start} to {end - 1}")`,
      },
      {
        title: 'Example 2: API Retry Loop with Exponential Backoff',
        code: `max_retries = 4
attempt = 1
wait_sec = 2

while attempt <= max_retries:
    print(f"Attempt {attempt}: calling API...")
    if attempt == 3:
        print("API call succeeded!")
        break
    print(f"Failed. Waiting {wait_sec}s before retry...")
    wait_sec *= 2
    attempt += 1`,
      },
    ],
    questions: [
      {
        id: 't3-q1',
        number: 1,
        difficulty: 'Beginner',
        title: 'Daily Partition Loading',
        prompt: `You are loading 5 days of daily partitions (day from 1 to 5).
Assume each day has day * 100 records (so Day 1 has 100, Day 2 has 200, ..., Day 5 has 500).

Using a for loop and range():
1. Print each day's path and row count, e.g. Loading s3://lake/sales/day=1/ (100 rows)
2. Keep a running total_rows variable and after the loop finishes, print Total rows loaded: 1500.`,
        beginnerHint: 'Initialize total_rows = 0 before the loop and add each day using +=.',
        interviewFocus: 'Singular loop variable (day) and config constants avoid magic numbers.',
        starterCode: `num_days = 5
base_rows = 100
# Loop and accumulate total_rows`,
        userCode: `total_rows = 0
for days in range(1,6):
    rows_count = days * 100
    print(f"Loading s3://lake/sales/day={days}/ ({rows_count} rows)")
    total_rows += rows_count
print(f"Total rows loaded: {total_rows}")`,
        optimizedCode: `num_days = 5
base_rows = 100
total_rows = 0

for day in range(1, num_days + 1):
    rows_count = day * base_rows
    print(f"Loading s3://lake/sales/day={day}/ ({rows_count} rows)")
    total_rows += rows_count

print(f"Total rows loaded: {total_rows}")`,
        explanation: 'Initialize accumulator to 0 before the loop and use += inside.',
      },
      {
        id: 't3-q2',
        number: 2,
        difficulty: 'Beginner',
        title: 'REST API Pagination (while)',
        prompt: `An API endpoint has remaining_records = 110 rows and returns at most page_size = 25 rows per request, starting from page = 1.

Using a while loop that runs while remaining_records > 0:
1. Compute fetched = min(page_size, remaining_records)
2. Print f"Page {page}: fetched {fetched} records"
3. Subtract fetched from remaining_records, and increment page by 1
4. After the loop finishes, print f"Done! Total pages fetched: {page - 1}" (should be 5 pages: 25, 25, 25, 25, 10).`,
        beginnerHint: 'Increment pages_fetched at the top of the while loop so you do not need page - 1 at the end.',
        interviewFocus: 'Clean loop invariant: always decrement remaining_records so the while loop terminates.',
        starterCode: `remaining_records = 110
page_size = 25
# Paginate until 0 remain`,
        userCode: `remaining_records = 110
page_size = 25
page = 1

while remaining_records > 0:
    fetched = min(page_size, remaining_records)
    print(f"Page {page}: Fetched {fetched} records")
    remaining_records -= fetched
    page += 1
print(f"Done! Total pages fetched: {page - 1}")`,
        optimizedCode: `remaining_records = 110
page_size = 25
pages_fetched = 0

while remaining_records > 0:
    pages_fetched += 1
    fetched = min(page_size, remaining_records)
    print(f"Page {pages_fetched}: Fetched {fetched} records")
    remaining_records -= fetched

print(f"Done! Total pages fetched: {pages_fetched}")`,
        explanation: 'Counting pages_fetched at the top of the loop avoids off-by-one adjustments afterward.',
      },
      {
        id: 't3-q3',
        number: 3,
        difficulty: 'Beginner',
        title: 'Corrupted Log Line Detector (enumerate)',
        prompt: `You are monitoring a nightly ingestion job that records one status code per row into a stream. Healthy rows log "200", while corrupted rows log "ERR". Before escalating to the on-call engineer, the pipeline needs to know the exact row numbers (counting from 1) where errors occurred, along with the total number of errors in the batch.

Given a sequence of status codes, scan through the stream, print an alert for every corrupted row, and print the final error count after scanning the entire batch.`,
        sampleInput: '("200", "200", "ERR", "200", "ERR", "200")',
        expectedOutput: 'Alert: Error at row 3\nAlert: Error at row 5\nTotal errors found: 2',
        constraints: ['Row numbering starts at 1 (not 0).', 'Your code should also work cleanly if there are 0 errors or if every row is "ERR".'],
        beginnerHint: 'Pass the full statuses sequence into enumerate(statuses, start=1).',
        interviewFocus: 'Avoid passing a single parenthesized string ("ERR") which iterates character-by-character.',
        starterCode: `statuses = ("200", "200", "ERR", "200", "ERR", "200")
# Find ERR rows and count total errors`,
        userCode: `statuses = ("200", "200", "ERR", "200", "ERR", "200")
total_err = 0
for row_num, status in enumerate(statuses, start=1):
    if status == "ERR":
        print(f"Alert: Error at row {row_num}")
        total_err += 1
print(f"Total errors found: {total_err}")`,
        optimizedCode: `statuses = ("200", "200", "ERR", "200", "ERR", "200")
error_count = 0

for row_num, status in enumerate(statuses, start=1):
    if status == "ERR":
        print(f"Alert: Error at row {row_num}")
        error_count += 1

print(f"Total errors found: {error_count}")`,
        explanation: 'enumerate(statuses, start=1) yields (row_num, status) automatically without manual counters.',
      },
      {
        id: 't3-q4',
        number: 4,
        difficulty: 'Medium',
        title: 'Schema Drift & Column Mismatch Detector',
        prompt: `Before loading a CSV file into a warehouse table, a Data Engineer checks whether the incoming file's column headers match the expected table schema in exact order.

You are given two sequences of column names of equal length: the expected schema and the incoming headers. Compare them column by column (numbered starting at 1). For every position where the incoming column name differs from the expected column name, print a mismatch report. After checking all columns, print "Schema valid!" if there were zero mismatches, or print the total mismatch count.`,
        sampleInput: 'expected = ("user_id", "signup_date", "country", "plan_type")\nincoming = ("user_id", "created_at", "country", "plan")',
        expectedOutput: "Mismatch at col 2: expected 'signup_date', got 'created_at'\nMismatch at col 4: expected 'plan_type', got 'plan'\nSchema drift detected: 2 mismatch(es)",
        constraints: ['Column numbering starts at 1.', 'If all columns match, print only Schema valid!.', 'Note: zip() stops at shorter length; in production also check len().'],
        beginnerHint: 'You can wrap zip(expected, incoming) inside enumerate(..., start=1).',
        interviewFocus: 'Nested unpacking col_num, (exp_col, inc_col) plus awareness of zip() length truncation.',
        starterCode: `expected = ("user_id", "signup_date", "country", "plan_type")
incoming = ("user_id", "created_at", "country", "plan")
# Compare schemas`,
        userCode: `expected = ("user_id", "signup_date", "country", "plan_type")
incoming = ("user_id", "created_at", "country", "plan")

mismatches = 0
col_numm = 1

for exp_col, inc_col in zip(expected, incoming):
    if exp_col != inc_col:
        print(f"Mismatch at col {col_numm}: expected '{exp_col}', got '{inc_col}'")
        mismatches += 1
    col_numm += 1

if mismatches == 0:
    print("Schema valid!")
else:
    print(f"Schema drift detected: {mismatches} mismatch(es)")`,
        optimizedCode: `expected = ("user_id", "signup_date", "country", "plan_type")
incoming = ("user_id", "created_at", "country", "plan")

mismatches = 0

for col_num, (exp_col, inc_col) in enumerate(zip(expected, incoming), start=1):
    if exp_col != inc_col:
        print(f"Mismatch at col {col_num}: expected '{exp_col}', got '{inc_col}'")
        mismatches += 1

if mismatches == 0:
    print("Schema valid!")
else:
    print(f"Schema drift detected: {mismatches} mismatch(es)")`,
        explanation: 'Combining enumerate(zip(...), start=1) eliminates manual counter management.',
      },
      {
        id: 't3-q5',
        number: 5,
        difficulty: 'Medium',
        title: 'Poison-Pill Stream Aggregator',
        prompt: `A real-time billing stream sends transaction amounts one by one. Because upstream systems aren't always clean, the stream can contain missing values (None), invalid zero/negative amounts (<= 0), and occasionally a sentinel signal "STOP" indicating an emergency shutdown.

Write a program that scans the stream and calculates the count of valid transactions and the total valid revenue (formatted to 2 decimal places). Any None or non-positive (<= 0) amount must be skipped without stopping the pipeline, whereas encountering "STOP" must immediately halt processing so nothing after "STOP" is touched.`,
        sampleInput: '(120.5, None, -40.0, 250.0, 0.0, "STOP", 500.0)',
        expectedOutput: 'Valid transactions: 2\nTotal revenue: 370.50',
        constraints: ['Watch out for type crashes ("STOP" <= 0 throws a TypeError!).', 'Values after "STOP" (such as 500.0) must never be included.'],
        beginnerHint: 'Use break on "STOP" and continue on None or <= 0.',
        interviewFocus: 'Flat guard clauses (break -> continue -> happy path) and isinstance(x, (int, float)) safety.',
        starterCode: `stream = (120.5, None, -40.0, 250.0, 0.0, "STOP", 500.0)
# Aggregate valid transactions`,
        userCode: `stream = (120.5, None, -40.0, 250.0, 0.0, "STOP", 500.0)
valid_transactions = 0
total_revenue = 0.0

for transaction in stream:
    if transaction == "STOP":
        break
    if transaction is None or transaction <= 0:
        continue
    valid_transactions += 1
    total_revenue += transaction

print(f"Valid transactions: {valid_transactions}")
print(f"Total revenue: \${total_revenue:.2f}")`,
        optimizedCode: `stream = (120.5, None, -40.0, 250.0, 0.0, "STOP", 500.0)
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
print(f"Total revenue: {total_revenue:.2f}")`,
        explanation: 'Guard clauses keep the loop flat, and checking isinstance(x, (int, float)) protects against unexpected bad strings too.',
      },
      {
        id: 't3-q6',
        number: 6,
        difficulty: 'Medium',
        title: 'Peak Traffic Day Detector',
        prompt: `You are analyzing daily event counts from a Kafka topic over a week to identify the peak load day for cluster autoscaling. You are given a sequence of daily event counts where Day 1 is the first number, Day 2 is the second, and so on.

Write a program — without using Python's built-in max() or sum() functions — to find:
1. The total events across the week
2. The highest single-day event count
3. Which day number (starting from 1) reached that peak. If there is a tie for the highest count, report the first day that reached it.`,
        sampleInput: '(1200, 3450, 2100, 5800, 4900, 5800, 1750)',
        expectedOutput: 'Total events: 25000\nPeak events: 5800 on Day 4',
        constraints: ['Do not use max() or sum().', 'Day numbering starts at 1.', 'Notice 5800 appears on both Day 4 and Day 6 — your code must report Day 4.'],
        beginnerHint: 'Use strict > (not >=) when updating peak_events so ties keep the earlier day.',
        interviewFocus: 'Single-pass O(n) time, O(1) space; avoid shadowing built-in input().',
        starterCode: `daily_counts = (1200, 3450, 2100, 5800, 4900, 5800, 1750)
# Find total and first peak day without max() or sum()`,
        optimizedCode: `daily_counts = (1200, 3450, 2100, 5800, 4900, 5800, 1750)

total_events = 0
peak_events = None
peak_day = 0

for day, count in enumerate(daily_counts, start=1):
    total_events += count
    if peak_events is None or count > peak_events:
        peak_events = count
        peak_day = day

print(f"Total events: {total_events}")
print(f"Peak events: {peak_events} on Day {peak_day}")`,
        explanation: 'Strict > preserves the first day on ties, and computing total + peak in one loop is O(n) time, O(1) space.',
      },
      {
        id: 't3-q7',
        number: 7,
        difficulty: 'Hard',
        title: 'Longest Consecutive Failure Streak (LeetCode 485)',
        prompt: `An alerting system monitors hourly pipeline runs. Each hour produces either "PASS" or "FAIL". To prevent alert fatigue, the on-call team only cares about the longest streak of consecutive failures (back-to-back "FAIL" runs without a "PASS" in between).

Given a sequence of hourly job statuses, find and print the maximum consecutive "FAIL" streak in a single pass.`,
        sampleInput: '("PASS", "FAIL", "FAIL", "PASS", "FAIL", "FAIL", "FAIL", "PASS")',
        expectedOutput: 'Longest failure streak: 3',
        constraints: ['Solve it in one single for loop (O(n) time, O(1) extra variables).', 'Your code must also work if the streak is at the very end (e.g., ("PASS", "FAIL", "FAIL") -> 2) or if there are zero "FAIL" runs (0).'],
        beginnerHint: 'Track current_streak and max_streak; increment and update max_streak on FAIL, reset current_streak = 0 on PASS.',
        interviewFocus: 'Updating max_streak inside the FAIL branch ensures trailing streaks at the end are never missed.',
        starterCode: `statuses = ("PASS", "FAIL", "FAIL", "PASS", "FAIL", "FAIL", "FAIL", "PASS")
# Find longest consecutive FAIL streak`,
        userCode: `sample_input = ("PASS", "FAIL", "FAIL", "PASS", "FAIL", "FAIL", "FAIL", "PASS")
current_streak = 0
max_streak = 0

for status in sample_input:
    if status == "FAIL":
        current_streak += 1
        if current_streak > max_streak:
            max_streak = current_streak
    else:
        current_streak = 0

print(f"Longest failure streak: {max_streak}")`,
        optimizedCode: `statuses = ("PASS", "FAIL", "FAIL", "PASS", "FAIL", "FAIL", "FAIL", "PASS")
current_streak = 0
max_streak = 0

for status in statuses:
    if status == "FAIL":
        current_streak += 1
        max_streak = max(max_streak, current_streak)
    else:
        current_streak = 0

print(f"Longest failure streak: {max_streak}")`,
        explanation: 'Already optimal O(n) time and O(1) space.',
      },
      {
        id: 't3-q8',
        number: 8,
        difficulty: 'Hard',
        title: 'Streaming CDC Consecutive Deduplicator',
        prompt: `In Change Data Capture (CDC) and clickstream pipelines, network retries often send the exact same event multiple times back-to-back (for example, "LOGIN" followed immediately by "LOGIN"). To save downstream warehouse storage, your pipeline needs to drop consecutive duplicate events while keeping every genuine state change — and count how many duplicates were dropped.

Given a sequence of event names, scan through the stream in one single pass. Whenever an event is different from the previous event (including the very first event), print KEEP: <event> and count it as kept. Whenever an event is identical to the immediately preceding event, drop it and count it as a dropped duplicate. Finally, print the kept count and dropped duplicate count.`,
        sampleInput: '("LOGIN", "LOGIN", "VIEW", "CLICK", "CLICK", "CLICK", "VIEW", "LOGOUT")',
        expectedOutput: 'KEEP: LOGIN\nKEEP: VIEW\nKEEP: CLICK\nKEEP: VIEW\nKEEP: LOGOUT\nKept: 5 | Dropped duplicates: 3',
        constraints: ['Notice "VIEW" appears twice (VIEW -> CLICK -> ... -> VIEW) — the second "VIEW" IS kept because it is not back-to-back with the first "VIEW".', 'Solve it in one for loop (O(n) time, O(1) extra memory).'],
        beginnerHint: 'Compare each event against prev_event (initialized to None) and update prev_event only when it changes.',
        interviewFocus: 'Initialize prev_event = None (never 0!) so numeric event IDs like 0 are not wrongly dropped.',
        starterCode: `events = ("LOGIN", "LOGIN", "VIEW", "CLICK", "CLICK", "CLICK", "VIEW", "LOGOUT")
# Deduplicate consecutive duplicates`,
        userCode: `sample_input = ("LOGIN", "LOGIN", "VIEW", "CLICK", "CLICK", "CLICK", "VIEW", "LOGOUT")
current_event = 0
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

print(f"kept: {kept_count}, dropped duplicates: {duplicate_count}")`,
        optimizedCode: `events = ("LOGIN", "LOGIN", "VIEW", "CLICK", "CLICK", "CLICK", "VIEW", "LOGOUT")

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

print(f"Kept: {kept_count} | Dropped duplicates: {dropped_count}")`,
        explanation: 'Using prev_event = None and if/else eliminates redundant comparisons and avoids colliding with numeric 0.',
      },
    ],
  },
  {
    id: 'topic-4',
    number: 4,
    shortTitle: 'Strings & Text Cleaning',
    title: 'Strings & Text Cleaning (Built-in Methods & Parsing)',
    status: 'completed',
    solvedCount: 8,
    targetCount: 8,
    subtopics: [
      {
        title: 'Indexing, Slicing & Immutability',
        items: ['s[0], s[-1]', 's[start:stop:step]', 's[::-1] reversal', 'Immutable return values'],
      },
      {
        title: 'Core Cleaning & Splitting',
        items: ['.strip(), .lower(), .upper()', '.replace(), .split(), .splitlines()', '.isalnum(), .isupper(), .isdigit()'],
      },
      {
        title: 'Algorithmic String Patterns',
        items: ['CamelCase -> snake_case', 'Palindrome two-pointer', 'Version comparison (Q7)', 'String compression (Q8)'],
      },
    ],
    intro: {
      whatIsIt:
        'Strings (str) are immutable sequences of text characters. Python provides built-in slicing and string methods (.strip(), .split(), .replace(), .lower(), .isalnum()) to clean, split, and reshape messy text.',
      purpose:
        'Real-world raw data contains trailing spaces, mixed casing, currency formatting, S3 paths, and noisy identifiers. String operations turn messy text into clean, structured values. (Pattern matching with re is separated cleanly into Topic 5.)',
      deUsage: [
        {
          title: 'Data Standardization',
          detail: 'Trimming whitespace, normalizing email casing, and stripping "$" or "," before casting to float.',
        },
        {
          title: 'Path & Delimited Parsing',
          detail: 'Extracting Hive partition keys (year=2026/month=11) and filenames from S3/ADLS paths.',
        },
        {
          title: 'Schema & Log Normalization',
          detail: 'Converting camelCase JSON keys to snake_case warehouse columns and parsing structured log lines.',
        },
      ],
    },
    syntax: [
      {
        heading: 'Indexing, Slicing & Immutability',
        code: `code = "ORD-2026-991"
print(code[0], code[-1])   # O 1
print(code[4:8])           # 2026
print(code[::-1])          # 199-6202-DRO`,
      },
      {
        heading: 'Essential Cleaning & Splitting Methods',
        code: `raw = "  $1,250.50  "
cleaned = raw.strip().replace("$", "").replace(",", "")
print(float(cleaned))

s3_path = "s3://lake/orders/part-01.parquet"
print(s3_path.split("/")[-1])`,
      },
    ],
    examples: [
      {
        title: 'Example 1: Cleaning Messy CSV Fields & Extracting S3 Filename',
        code: `raw_email = "  Jane.Doe@GMAIL.com \\n"
raw_amount = " $1,499.95 "
s3_path = "s3://raw-lake/orders/year=2026/part-001.parquet"

clean_email = raw_email.strip().lower()
clean_amount = float(raw_amount.strip().replace("$", "").replace(",", ""))
filename = s3_path.split("/")[-1]

print(f"{clean_email} | {clean_amount} | {filename}")`,
      },
      {
        title: 'Example 2: Pure-String Structured Log Splitting',
        code: `log_line = "[2026-12-08 10:15:00] level=ERROR service=billing"
left, right = log_line.split("] ")
timestamp = left[1:]
level_part, service_part = right.split()

print(timestamp, "|", level_part.split("=")[1], "|", service_part.split("=")[1])`,
      },
    ],
    questions: [
      {
        id: 't4-q1',
        number: 1,
        difficulty: 'Beginner',
        title: 'Dirty CSV Field Cleaner',
        prompt: `When ingesting raw CSV exports from third-party vendors, text columns frequently arrive with leading/trailing spaces, inconsistent capitalization, and currency formatting symbols like $ and commas.

You are given two raw fields from a customer order row: a messy email address and a formatted price string. Clean the email by removing outer whitespace and converting it to lowercase, convert the price string into a proper decimal number (float), and check whether the cleaned email ends with ".com". Print the cleaned email, the numeric price multiplied by 2 (to verify math works), and the .com check result.`,
        sampleInput: 'Email: "  Alice.Johnson@GMAIL.com  \\n"\nPrice: "  $1,450.75 "',
        expectedOutput: 'Email: alice.johnson@gmail.com\nDouble Price: 2901.50\nIs .com email? True',
        constraints: ['Use only built-in string methods (strip, lower, replace, endswith) and type casting — no re needed here.', 'Make sure Double Price prints to 2 decimal places (2901.50).'],
        beginnerHint: 'Chain .strip().lower() on email and .strip().replace("$", "").replace(",", "") before float().',
        interviewFocus: 'Format monetary output explicitly with :.2f and keep variable names accurate (clean_price).',
        starterCode: `raw_email = "  Alice.Johnson@GMAIL.com  \\n"
raw_price = "  $1,450.75 "
# Clean and print`,
        userCode: `raw_email = "  Alice.Johnson@GMAIL.com  \\n"
price = "  $1,450.75 "

cleaned_email = raw_email.strip().lower()
print(f"Email: {cleaned_email}")

double_price = float(price.strip().replace("$","").replace(",",""))
print(f"Doubled Price: {double_price*2}")

is_com = cleaned_email.endswith(".com")
print(f"Is .com email? {is_com}")`,
        optimizedCode: `raw_email = "  Alice.Johnson@GMAIL.com  \\n"
raw_price = "  $1,450.75 "

cleaned_email = raw_email.strip().lower()
clean_price = float(raw_price.strip().replace("$", "").replace(",", ""))
is_com = cleaned_email.endswith(".com")

print(f"Email: {cleaned_email}")
print(f"Double Price: {clean_price * 2:.2f}")
print(f"Is .com email? {is_com}")`,
        explanation: 'Method chaining keeps cleaning concise; use :.2f so 2901.5 prints as 2901.50.',
      },
      {
        id: 't4-q2',
        number: 2,
        difficulty: 'Beginner',
        title: 'S3 Partition Key Extractor',
        prompt: `In Data Lakes (S3 / ADLS / Databricks), files are stored in Hive-style partitioned folders where folder names encode metadata such as year=2026, month=11, and day=30.

Given an S3 file path string, parse it without using re (Regex) to extract the year, month, day, and filename, and print them cleanly.`,
        sampleInput: '"s3://prod-lake/events/year=2026/month=11/day=30/part-004.parquet"',
        expectedOutput: 'Year: 2026\nMonth: 11\nDay: 30\nFilename: part-004.parquet',
        constraints: ['Use only built-in string methods (such as .split() and/or slicing) — do not use re.', 'Your solution should still extract the right values even if the bucket name (prod-lake) or table folder (events) has a different length!'],
        beginnerHint: 'Split once on "/" and index from the right (-4, -3, -2, -1).',
        interviewFocus: 'Splitting once instead of 7 times saves CPU across millions of S3 object keys.',
        starterCode: `s3_path = "s3://prod-lake/events/year=2026/month=11/day=30/part-004.parquet"
# Extract year, month, day, filename`,
        userCode: `sample_input = "s3://prod-lake/events/year=2026/month=11/day=30/part-004.parquet"

year = sample_input.split("year=")[1].split("/")[0]
month = sample_input.split("month=")[1].split("/")[0]
day = sample_input.split("day=")[1].split("/")[0]
file_name = sample_input.split("/")[-1]

print(f"Year: {year} \\nMonth: {month} \\nDay: {day}")
print(f"File Name: {file_name}")`,
        optimizedCode: `s3_path = "s3://prod-lake/events/year=2026/month=11/day=30/part-004.parquet"
parts = s3_path.split("/")

year = parts[-4].split("=")[1]
month = parts[-3].split("=")[1]
day = parts[-2].split("=")[1]
file_name = parts[-1]

print(f"Year: {year}\\nMonth: {month}\\nDay: {day}\\nFilename: {file_name}")`,
        explanation: 'Splitting by "/" once and indexing from the right handles variable folder depths with minimal allocations.',
      },
      {
        id: 't4-q3',
        number: 3,
        difficulty: 'Beginner',
        title: 'Log Batch Severity Counter',
        prompt: `A monitoring script receives a batch of raw log lines inside a single multi-line string. Some lines have extra outer spaces, blank lines appear in between, and severity labels have mixed casing ("error", "ERROR", "Error", "WARN").

Write a program that breaks the text into individual lines, ignores blank lines, cleans outer spaces from each line, prints every line that contains an error (regardless of uppercase/lowercase), and reports the total count of "ERROR" and "WARN" lines at the end.`,
        sampleInput: `raw_logs = """
  2026-11-30 INFO Pipeline started
  2026-11-30 error Connection timeout on node-2

  2026-11-30 WARN Slow query detected (4.2s)
  2026-11-30 Error Failed to write partition day=30
"""`,
        expectedOutput: '2026-11-30 error Connection timeout on node-2\n2026-11-30 Error Failed to write partition day=30\nErrors: 2 | Warnings: 1',
        constraints: ['Use string methods (such as .splitlines() or .split("\\n"), .strip(), .upper() / .lower(), in) and a for loop.', 'Blank/whitespace-only lines must be skipped cleanly.'],
        beginnerHint: 'Use raw_logs.splitlines(), skip empty clean_line = line.strip() with continue, and check .upper().',
        interviewFocus: 'Compute upper_line = clean_line.upper() once per line instead of twice.',
        starterCode: `raw_logs = """
  2026-11-30 INFO Pipeline started
  2026-11-30 error Connection timeout on node-2

  2026-11-30 WARN Slow query detected (4.2s)
  2026-11-30 Error Failed to write partition day=30
"""`,
        userCode: `raw_logs = """
  2026-11-30 INFO Pipeline started
  2026-11-30 error Connection timeout on node-2

  2026-11-30 WARN Slow query detected (4.2s)
  2026-11-30 Error Failed to write partition day=30
"""

error_count = 0
warn_count = 0

for line in raw_logs.splitlines():
    clean_line = line.strip()
    if not clean_line:
        continue
    if "ERROR" in clean_line.upper():
        print(clean_line)
        error_count += 1
    elif "WARN" in clean_line.upper():
        warn_count += 1

print(f"Errors: {error_count} | Warnings: {warn_count}")`,
        optimizedCode: `raw_logs = """
  2026-11-30 INFO Pipeline started
  2026-11-30 error Connection timeout on node-2

  2026-11-30 WARN Slow query detected (4.2s)
  2026-11-30 Error Failed to write partition day=30
"""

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

print(f"Errors: {error_count} | Warnings: {warn_count}")`,
        explanation: 'Caching upper_line avoids calling .upper() twice on every log line.',
      },
      {
        id: 't4-q4',
        number: 4,
        difficulty: 'Medium',
        title: 'CamelCase to snake_case Column Normalizer',
        prompt: `REST APIs frequently return JSON column names in camelCase or PascalCase (like "firstName", "totalOrderAmount", "OrderDate"), whereas SQL data warehouses (Snowflake, BigQuery, Databricks) expect snake_case ("first_name", "total_order_amount", "order_date").

Write a program — without using re (Regex) — that converts a column name string into snake_case: whenever an uppercase letter appears after the very first character, insert an underscore "_" before it and convert all letters to lowercase.`,
        sampleInput: '"totalOrderAmount"',
        expectedOutput: 'total_order_amount',
        constraints: ['Do not use re.', 'Make sure if the input starts with a capital letter (e.g., "OrderDate"), it outputs "order_date" — not "_order_date"!'],
        beginnerHint: 'Loop with enumerate(col_name) and prepend "_" only when idx > 0 and ch.isupper().',
        interviewFocus: 'Adding ch.lower() unconditionally after the if avoids duplicating it in an else branch.',
        starterCode: `col_name = "totalOrderAmount"
# Convert to snake_case`,
        optimizedCode: `col_name = "totalOrderAmount"
result = ""

for idx, ch in enumerate(col_name):
    if idx > 0 and ch.isupper():
        result += "_"
    result += ch.lower()

print(result)`,
        explanation: 'idx > 0 prevents PascalCase inputs like "OrderDate" from turning into "_order_date".',
      },
      {
        id: 't4-q5',
        number: 5,
        difficulty: 'Medium',
        title: 'HTTP Server Log 5xx Extractor (Pure Strings)',
        prompt: `Web servers write log lines containing a timestamp in square brackets, an HTTP status code (status=...), and an API endpoint (path=...). During an outage, a Data Engineer needs to extract and print only the failed requests with a 5xx server error (500–599).

Given a sequence of raw log lines, parse each line using only string methods (.split(), slicing, etc. — no re) to extract the timestamp, status code, and endpoint path, and print only the 5xx failures.`,
        sampleInput: `logs = (
    "[2026-11-30 10:01:12] status=200 path=/api/orders",
    "[2026-11-30 10:02:45] status=503 path=/api/payments",
    "[2026-11-30 10:03:10] status=404 path=/api/users",
    "[2026-11-30 10:04:00] status=500 path=/api/checkout",
)`,
        expectedOutput: '2026-11-30 10:02:45 | 503 | /api/payments\n2026-11-30 10:04:00 | 500 | /api/checkout',
        constraints: ['Do not use re.', 'Convert the extracted status code to int before checking 500 <= status <= 599.'],
        beginnerHint: 'Split at "] " first, then split the right half on spaces and "=".',
        interviewFocus: 'Check status early and continue before slicing timestamp/path to skip 99% of healthy 200 lines fast.',
        starterCode: `logs = (
    "[2026-11-30 10:01:12] status=200 path=/api/orders",
    "[2026-11-30 10:02:45] status=503 path=/api/payments",
    "[2026-11-30 10:03:10] status=404 path=/api/users",
    "[2026-11-30 10:04:00] status=500 path=/api/checkout",
)`,
        optimizedCode: `logs = (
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
        continue

    timestamp = left[1:]
    path = path_part.split("=")[1]
    print(f"{timestamp} | {status} | {path}")`,
        explanation: 'Filtering out non-5xx lines early avoids unnecessary slicing and splitting on healthy traffic.',
      },
      {
        id: 't4-q6',
        number: 6,
        difficulty: 'Medium',
        title: 'Symmetric Record Tag Validator (LeetCode 125)',
        prompt: `A warehouse validation check tests whether incoming tracking tags are palindromes (read the exact same forwards and backwards) after stripping out formatting noise. Raw tags arrive with mixed uppercase/lowercase letters, spaces, hyphens, and underscores (such as "A-12 21_a" or "Race-car").

Write a program that keeps only alphanumeric characters (letters and digits), ignores uppercase/lowercase differences, and checks whether the cleaned tag reads the same forwards and backwards. Print both the cleaned string and True or False.`,
        sampleInput: '"A-12 21_a"',
        expectedOutput: 'Cleaned: a1221a\nIs palindrome? True',
        constraints: ['Only letters and digits count (tip: ch.isalnum() returns True for letters and digits, and False for spaces, -, _, etc.).', 'Must be case-insensitive ("Race-car" -> "racecar" -> True, while "Order-102" -> "order102" -> False).'],
        beginnerHint: 'Build cleaned = "" using for ch in raw_tag: if ch.isalnum(): cleaned += ch.lower().',
        interviewFocus: 'O(1) extra-space follow-up uses two pointers (left = 0, right = len(s) - 1) moving inward.',
        starterCode: `raw_tag = "A-12 21_a"
# Clean alphanumeric chars and check palindrome`,
        userCode: `sample_input = "A-12 21_a"
cleaned_data = ""

for ch in sample_input:
    if ch.isalnum():
        cleaned_data += ch.lower()

print("Cleaned:", cleaned_data)
is_palindrome = cleaned_data == cleaned_data[::-1]
print("Is palindrome?", is_palindrome)`,
        optimizedCode: `raw_tag = "A-12 21_a"

# Approach 1: Clean & Pythonic (O(n) space)
cleaned = ""
for ch in raw_tag:
    if ch.isalnum():
        cleaned += ch.lower()

# Approach 2: Interview Optimal (O(1) extra space, two pointers)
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

print(f"Cleaned: {cleaned}\\nIs palindrome? {is_pal_o1}")`,
        explanation: 'Accumulator + [::-1] is super readable; two pointers solve the strict O(1) space interview follow-up.',
      },
      {
        id: 't4-q7',
        number: 7,
        difficulty: 'Hard',
        title: 'Pipeline Version Comparator (LeetCode 165)',
        prompt: `Data platforms tag schemas and ETL packages with version strings such as "2.10" or "1.02.0". Comparing version strings directly in Python causes a classic bug: "2.10" > "2.2" returns False because Python compares strings alphabetically ('1' < '2') instead of numerically (10 > 2)!

Given two version strings containing numbers separated by ".", compare them numerically segment by segment from left to right. If one version has fewer segments (e.g., "1.2" vs "1.2.0"), treat missing trailing segments as 0. Print:
• 1 if version1 > version2
• -1 if version1 < version2
• 0 if they are equal`,
        sampleInput: 'version1 = "2.10"\nversion2 = "2.2.1"',
        expectedOutput: 'Comparison result: 1',
        constraints: [
          'Leading zeros inside a segment must be ignored numerically ("1.02" vs "1.2" -> 0).',
          'Must handle unequal segment counts ("1.2" vs "1.2.0" -> 0, "1.2" vs "1.2.1" -> -1).',
        ],
        beginnerHint: 'Split both strings by ".", find max_len = max(len(v1_parts), len(v2_parts)), and loop i in range(max_len) defaulting missing segments to 0.',
        interviewFocus: 'Avoids lexicographic string comparison traps and handles mismatched segment lengths in O(n + m) time.',
        starterCode: `version1 = "2.10"
version2 = "2.2.1"

# Compare numerically segment-by-segment and print 1, -1, or 0`,
        optimizedCode: `version1 = "2.10"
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

print(f"Comparison result: {result}")`,
        explanation:
          'int("02") strips leading zeros automatically, else 0 pads shorter versions cleanly (unlike zip), and break exits on the first differing segment.',
      },
      {
        id: 't4-q8',
        number: 8,
        difficulty: 'Hard',
        title: 'Log Stream Compression (Run-Length Encoding)',
        prompt: `Telemetry and sensor pipelines often emit the same repeated status letter thousands of times in a row (for example, "AAAABBBCCDAA"). To shrink raw text storage before loading into a data lake, Data Engineers use Run-Length Encoding (RLE), replacing each consecutive run of identical characters with the character followed by its consecutive count.

Given a non-empty string of characters, compress it into Run-Length Encoded format and print the compressed string. Notice that non-consecutive repeats must be counted separately (so "AAABBAA" compresses to "A3B2A2", not "A5B2").`,
        sampleInput: '"AAAABBBCCDAA"',
        expectedOutput: 'Compressed: A4B3C2D1A2',
        constraints: [
          'Solve it in one single for loop (O(n) time) using Topics 1–4 only (no re, lists, or dictionaries).',
          'Watch out for the very last character group after the loop ends!',
          'Make sure a 1-character string like "X" outputs "X1".',
        ],
        beginnerHint: 'Start with previous = raw[0], count = 1, loop over raw[1:], append f"{previous}{count}" when the letter changes, and flush the final group after the loop.',
        interviewFocus: 'O(n) single-pass state tracking plus an empty-string guard (if not raw_text:) prevents IndexError on raw_text[0].',
        starterCode: `raw_text = "AAAABBBCCDAA"
# Compress consecutive runs into A4B3C2D1A2`,
        userCode: `sample_input = "AAAABBBCCDAA"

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

print(f"Compressed: {compressed}")`,
        optimizedCode: `raw_text = "AAAABBBCCDAA"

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

print(f"Compressed: {compressed}")`,
        explanation:
          'Using += builds the full run-length output, slicing [1:] handles 1-char strings like "X" -> "X1", and an empty-string guard prevents IndexError.',
      },
    ],
  },
  {
    id: 'topic-5',
    number: 5,
    shortTitle: 'Regex (re)',
    title: 'Regular Expressions (re) for Log & PII Parsing',
    status: 'in_progress',
    solvedCount: 0,
    targetCount: 8,
    intro: {
      whatIsIt:
        'Regular Expressions (import re) are a pattern-matching mini-language inside Python used to search, extract, validate, and mask text patterns.',
      purpose:
        'Built-in .split() works well on fixed delimiters, while Regex handles messy application logs, mixed formats, and compliance redaction flexibly.',
      deUsage: [
        {
          title: 'Unstructured Log Extraction',
          detail: 'Pulling timestamps, user IDs, error codes, and latencies from noisy server log lines.',
        },
        {
          title: 'Data Quality Pattern Validation',
          detail: 'Validating email, phone, and YYYY-MM-DD formats before warehouse ingestion.',
        },
        {
          title: 'PII Masking & Redaction',
          detail: 'Hiding credit card digits, SSNs, or emails using re.sub() before analytics teams query the data.',
        },
      ],
    },
    subtopics: [
      { title: 'Raw Strings & Tokens', items: ['r"..." raw strings', '\\d, \\w, \\s, .', '+, *, ?, {n}'] },
      { title: 'Extraction', items: ['re.search() & group()', 're.findall()', 'Capture groups ()'] },
      { title: 'Masking & Validation', items: ['re.sub() for PII', 're.fullmatch()', 're.compile()'] },
    ],
  },
  {
    id: 'topic-6',
    number: 6,
    shortTitle: 'Lists & Tuples',
    title: 'Lists & Tuples (Mutable Batches & Fixed Records)',
    status: 'upcoming',
    solvedCount: 0,
    targetCount: 8,
    subtopics: [
      { title: 'Tuples & Unpacking', items: ['Immutability', 'divmod & record unpacking', 'Single-element (x,)'] },
      { title: 'Lists & Methods', items: ['.append(), .extend(), .pop()', 'Slicing & shallow copy trap', '.sort(key=...)'] },
      { title: 'Tabular Nested Rows', items: ['List of rows', 'Reshaping & batch chunking', 'Two-pointer array problems'] },
    ],
  },
  {
    id: 'topic-7',
    number: 7,
    shortTitle: 'Dictionaries & Sets',
    title: 'Dictionaries & Sets (O(1) Lookups & Deduplication)',
    status: 'upcoming',
    solvedCount: 0,
    targetCount: 8,
    subtopics: [
      { title: 'Dictionaries', items: ['Hash maps & O(1) lookup', '.get(), .items(), .setdefault()', 'Nested JSON records'] },
      { title: 'collections Helpers', items: ['defaultdict', 'Counter', 'Frequency & grouping'] },
      { title: 'Sets & Membership', items: ['.add(), union, intersection, diff', 'Fast deduplication', 'Two-Sum / schema diff patterns'] },
    ],
  },
  {
    id: 'topic-8',
    number: 8,
    shortTitle: 'Comprehensions',
    title: 'Comprehensions (List, Dict & Set)',
    status: 'upcoming',
    solvedCount: 0,
    targetCount: 8,
    subtopics: [
      { title: 'List Comprehensions', items: ['Transform expressions', 'Filtering with if', 'Conditional if/else expressions'] },
      { title: 'Dict & Set Comprehensions', items: ['Key remapping', 'Inverting mappings', 'Unique extraction'] },
      { title: 'Nested Comprehensions', items: ['Flattening 2D batches', 'Readability limits vs loops'] },
    ],
  },
  {
    id: 'topic-9',
    number: 9,
    shortTitle: 'Functions & Scope',
    title: 'Functions, Arguments, Scope & Type Hints',
    status: 'upcoming',
    solvedCount: 0,
    targetCount: 8,
    subtopics: [
      { title: 'Function Design', items: ['def, return, early returns', 'Default arg mutable-list trap (None)', 'Docstrings'] },
      { title: 'Flexible Parameters', items: ['*args & **kwargs', 'Keyword-only arguments', 'LEGB scope rules'] },
      { title: 'Type Hints & Modularity', items: ['list[str], dict[str, int]', 'Optional / union hints', 'Reusable ETL helpers'] },
    ],
  },
  {
    id: 'topic-10',
    number: 10,
    shortTitle: 'Lambda & Generators',
    title: 'Lambda, map/filter, Iterators & Generators (yield)',
    status: 'upcoming',
    solvedCount: 0,
    targetCount: 8,
    subtopics: [
      { title: 'Functional Tools', items: ['lambda functions', 'sorted(key=lambda...)', 'map() & filter()'] },
      { title: 'Iterators', items: ['iter() & next()', 'Lazy vs eager evaluation', 'Memory limits on huge datasets'] },
      { title: 'Generators', items: ['yield keyword', 'Generator expressions', 'Streaming multi-GB files'] },
    ],
  },
  {
    id: 'topic-11',
    number: 11,
    shortTitle: 'Files, CSV & JSON',
    title: 'File Handling & Data Formats (CSV, JSON, JSONL)',
    status: 'upcoming',
    solvedCount: 0,
    targetCount: 8,
    subtopics: [
      { title: 'Context Managers', items: ['with open(...) safely', 'Line-by-line streaming', 'Encodings (utf-8)'] },
      { title: 'CSV & Delimited Files', items: ['csv.reader', 'csv.DictReader', 'Writing clean outputs'] },
      { title: 'JSON & JSONL', items: ['json.load() / json.loads()', 'json.dumps() & NDJSON', 'Flattening nested payloads'] },
    ],
  },
  {
    id: 'topic-12',
    number: 12,
    shortTitle: 'Exceptions & Logging',
    title: 'Exception Handling & Production Logging',
    status: 'upcoming',
    solvedCount: 0,
    targetCount: 8,
    subtopics: [
      { title: 'Exception Flow', items: ['try / except / else / finally', 'Catching specific exceptions', 'Quarantining bad rows'] },
      { title: 'Custom Errors', items: ['raise ValueError / custom classes', 'Fail-fast vs skip-and-log'] },
      { title: 'logging Module', items: ['INFO, WARNING, ERROR levels', 'Structured log formatting', 'Replacing print() in prod'] },
    ],
  },
  {
    id: 'topic-13',
    number: 13,
    shortTitle: 'Modules, venv & OOP',
    title: 'Modules, Virtual Environments & OOP Basics',
    status: 'upcoming',
    solvedCount: 0,
    targetCount: 8,
    subtopics: [
      { title: 'Packaging & Environments', items: ['import, __name__ == "__main__"', 'venv & pip', 'requirements.txt'] },
      { title: 'OOP Fundamentals', items: ['Classes & __init__', 'Instance methods & state', 'Pipeline connector pattern'] },
      { title: 'Dataclasses', items: ['@dataclass typed records', 'Immutability (frozen=True)'] },
    ],
  },
  {
    id: 'topic-14',
    number: 14,
    shortTitle: 'REST APIs & Pagination',
    title: 'Working with REST APIs, Pagination & Rate Limits',
    status: 'upcoming',
    solvedCount: 0,
    targetCount: 8,
    subtopics: [
      { title: 'HTTP & requests', items: ['GET/POST, headers, auth', 'Timeouts & raise_for_status()', 'Query parameters'] },
      { title: 'Pagination & Backoff', items: ['Offset vs cursor pagination', '429 Retry-After handling', 'Exponential backoff'] },
      { title: 'Payload Normalization', items: ['Extracting nested lists', 'Flattening records to rows'] },
    ],
  },
  {
    id: 'topic-15',
    number: 15,
    shortTitle: 'NumPy',
    title: 'NumPy — Arrays, Broadcasting & Vectorization',
    status: 'upcoming',
    solvedCount: 0,
    targetCount: 8,
    subtopics: [
      { title: 'ndarrays & dtypes', items: ['1D/2D arrays, shape, dtype', 'Vectorized math vs loops'] },
      { title: 'Indexing & Broadcasting', items: ['Boolean masks', 'np.where()', 'Broadcasting rules'] },
      { title: 'Nulls & Aggregations', items: ['np.nan handling', 'axis=0 vs axis=1 reductions'] },
    ],
  },
  {
    id: 'topic-16',
    number: 16,
    shortTitle: 'Pandas Part 1',
    title: 'Pandas Part 1 — DataFrames, Cleaning & Memory',
    status: 'upcoming',
    solvedCount: 0,
    targetCount: 8,
    subtopics: [
      { title: 'Series & DataFrames', items: ['read_csv / read_parquet', '.info(), .describe(), dtypes'] },
      { title: 'Filtering & Nulls', items: ['.loc / .iloc', 'Boolean masks', 'isna(), fillna(), dropna()'] },
      { title: 'Performance & Memory', items: ['Vectorization vs .apply()', 'astype("category")', 'Downcasting numbers'] },
    ],
  },
  {
    id: 'topic-17',
    number: 17,
    shortTitle: 'Pandas Part 2',
    title: 'Pandas Part 2 — GroupBy, Joins & Window Ops',
    status: 'upcoming',
    solvedCount: 0,
    targetCount: 8,
    subtopics: [
      { title: 'Aggregations', items: ['groupby().agg()', 'Named aggregations', 'pivot_table'] },
      { title: 'Merging & Joining', items: ['merge() inner/left/outer', 'indicator=True anti-joins', 'concat()'] },
      { title: 'Window-Style Ops', items: ['shift(), rolling(), rank()', 'Deduplicating via sort + drop_duplicates'] },
    ],
  },
  {
    id: 'topic-18',
    number: 18,
    shortTitle: 'Concurrency & PySpark',
    title: 'Concurrency, SQLite/DBs & PySpark/Databricks Bridge',
    status: 'upcoming',
    solvedCount: 0,
    targetCount: 8,
    subtopics: [
      { title: 'Concurrency & GIL', items: ['ThreadPoolExecutor (I/O-bound)', 'ProcessPoolExecutor (CPU-bound)', 'asyncio basics'] },
      { title: 'Databases in Python', items: ['sqlite3 / SQLAlchemy', 'Parameterized queries', 'Batch executemany'] },
      { title: 'PySpark & Databricks Bridge', items: ['Pandas -> Spark DataFrame mapping', 'Lazy evaluation & transformations', 'Native Spark functions vs UDFs'] },
    ],
  },
]
