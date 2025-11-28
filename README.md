# K6 API Testing Framework - Complete Guide

**Date:** 2025-11-28

---

## Project Overview

A **simple, flexible k6 API testing framework** with dynamic configuration using environment variables. Test APIs individually or together, switch between iteration and duration modes without changing code.

### Key Features
- ✅ **Dynamic Configuration** - Use environment variables to control test execution
- ✅ **No Hardcoding** - Switch modes at runtime via command line
- ✅ **Beautiful HTML Reports** - Auto-generated after each test run
- ✅ **CSV Data-Driven** - Load test data from CSV files
- ✅ **Clean Architecture** - Separated concerns, easy to maintain

---

## Project Structure

```
k6-framework/
├── APIs/                    # Individual API test files
│   ├── get-test.js         # GET API (can run standalone)
│   └── post-test.js        # POST API (can run standalone)
├── data/                    # Test data and CSV utilities
│   ├── csvHandler.js       # CSV loading with SharedArray
│   └── testData.csv        # Sample test data (pet IDs, names, status)
├── tests/                   # Main test orchestration
│   └── scenario.exec.js    # Entry point - runs all APIs with scenarios
├── utils/                   # Utilities and helpers
│   ├── checkResponse.js    # Response validation (200-400 status codes)
│   ├── config.js           # Environment variable configuration
│   ├── scenarioBuilder.js  # Dynamic scenario builder (iteration/duration)
│   └── reportGenerator.js  # HTML report generation
├── reports/                 # Auto-generated test reports
│   └── summary.html        # Beautiful HTML report (created after each run)
└── package.json            # NPM scripts for easy execution
```

---

## Folder Breakdown

### **📁 APIs/**
- Contains individual API test files
- Each API can run **standalone** or be imported by scenarios
- Each file exports named function (for scenarios) and default function (for standalone)

**Purpose:** Organize API tests separately for easy maintenance

### **📁 data/**
- `csvHandler.js` - Utilities to load CSV data efficiently
- `testData.csv` - Sample test data

**Purpose:** Centralize test data management

### **📁 tests/**
- `scenario.exec.js` - **Main entry point** for running all tests
- Uses k6 scenarios to orchestrate multiple APIs

**Purpose:** Orchestrate and run multiple API tests together

### **📁 utils/**
- `checkResponse.js` - Validates API responses
- `config.js` - Reads environment variables
- `scenarioBuilder.js` - Builds scenario configuration dynamically
- `reportGenerator.js` - Generates HTML reports

**Purpose:** Reusable utilities shared across all tests

---

## Test Execution Guide

### **Environment Variables**

| Variable | Default | Description |
|----------|---------|-------------|
| `EXECUTION_MODE` | `iterations` | `iterations` or `duration` |
| `VUS` | `1` | Number of virtual users |
| `ITERATIONS` | `5` | Iterations per VU |
| `DURATION` | `30s` | Test duration |

---

### **1. Run Individual APIs**

#### **GET API Only**
```bash
# Using npm script
npm run test:get

# Using k6 directly
k6 run APIs\get-test.js
```

#### **POST API Only**
```bash
# Using npm script
npm run test:post

# Using k6 directly
k6 run APIs\post-test.js
```

**What happens:** Runs a single API with its own default configuration

---

### **2. Run All APIs Together (Scenario)**

```bash
# Default (1 VU, 5 iterations)
npm test

# With HTML report auto-open
npm run test:report
```

---

### **3. Iteration-Based Tests**

```bash
# 1 user, 10 iterations each API
k6 run -e VUS=1 -e ITERATIONS=10 tests\scenario.exec.js

# 5 users, 10 iterations each (50 total per API)
k6 run -e VUS=5 -e ITERATIONS=10 tests\scenario.exec.js
```

**Result:** Exact number of API calls (VUS × ITERATIONS)

---

### **4. Duration-Based Tests**

```bash
# 2 users, 30 seconds
k6 run -e EXECUTION_MODE=duration -e VUS=2 -e DURATION=30s tests\scenario.exec.js

# 5 users, 1 minute
k6 run -e EXECUTION_MODE=duration -e VUS=5 -e DURATION=1m tests\scenario.exec.js
```

**Result:** Sustained load for specified duration

---

## Response Validation

The `checkResponse()` function validates:

1. **Status Code:** 200-399 (success/redirect)
2. **Response Body:** Has data
3. **Response Time:** Under 3 seconds

---

## Quick Reference

```bash
# Individual APIs
npm run test:get              # GET only
npm run test:post             # POST only

# All APIs (scenarios)
npm test                      # Default
npm run test:report           # Run + open report

# Custom tests
k6 run -e VUS=5 -e ITERATIONS=10 tests\scenario.exec.js
k6 run -e EXECUTION_MODE=duration -e VUS=3 -e DURATION=1m tests\scenario.exec.js
```

---

## Explaining to Others

**"This k6 framework allows flexible API testing:"**

1. Run individual APIs or all APIs together
2. Switch between iteration/duration modes via environment variables
3. No code changes needed - configure at runtime
4. Beautiful HTML reports auto-generated
5. CSV data-driven testing

**Examples:**
- 5 users, 20 iterations: `k6 run -e VUS=5 -e ITERATIONS=20 tests\scenario.exec.js`
- Stress test 2 mins: `k6 run -e EXECUTION_MODE=duration -e VUS=10 -e DURATION=2m tests\scenario.exec.js`

No code changes, just change the command! 🚀
