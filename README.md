# OrangeHRM Playwright Automation Framework

A UI test automation project built with **Playwright, JavaScript, and the Page Object Model (POM)** to validate selected workflows in the OrangeHRM web application.

## Project Overview

This project automates functional, regression, smoke, negative-validation, and security-related UI scenarios against the OrangeHRM open-source demo application.

**Application under test:** [OrangeHRM Demo](https://opensource-demo.orangehrmlive.com/web/index.php/auth/login)

## Technology Stack

- **Language:** JavaScript
- **Automation:** Playwright Test
- **Design pattern:** Page Object Model (POM)
- **Test data:** Excel workbooks and JSON files
- **Reporting:** Playwright HTML Reporter and Allure Playwright Reporter
- **Version control:** Git and GitHub

## Framework Architecture

The framework separates test scenarios, page interactions, reusable utilities, test data, and configuration to improve maintainability and reusability.

```text
OrangeHRMS/
├── constants/       # Application URLs and constants
├── fixtures/        # Custom Playwright fixtures and login workflow
├── hooks/           # Shared test setup and teardown
├── pages/           # Page Object Model classes
├── tests/           # Automated test specifications
├── testdata/        # Excel, JSON, and resume test data
├── utils/           # Reusable methods, readers, and helpers
├── Suite-Documents/ # Test design and framework documentation
├── playwright.config.js
├── package.json
├── package-lock.json
└── .gitignore
```

## Modules and Test Coverage

The project contains **33 documented test cases across four modules**.

| Module | Test Cases | Coverage |
|---|---:|---|
| Login | 10 | Login UI, authentication, validation, navigation, and security-related checks |
| Admin | 7 | User management, search, creation, validation, editing, and deletion |
| Recruitment | 6 | Candidate search, form validation, input controls, resume upload, and candidate creation |
| My Info | 10 | Personal details, validation, contact details, section navigation, and related forms |
| **Total** | **33** | |

Four Admin cases currently use Playwright's `test.fixme` marker and are intentionally skipped.

## Latest Recorded Full-Suite Result

**Execution date:** 19 December 2026  
**Browser:** Chromium  
**Command:** `npx playwright test --project=chromium --workers=1`  
**Reported duration:** 11.2 minutes

| Result | Count | Details |
|---|---:|---|
| Passed | **28** | Test cases passed in the full-suite run |
| Failed | **1** | L01 – Verify Login Page Availability |
| Skipped | **4** | Four Admin cases marked with `test.fixme` |
| **Total** | **33** | |

This is the final recorded result for the current framework baseline. The suite is **not fully green**: L01 is the one reported failure. The remaining 28 tests passed, and four Admin cases were intentionally skipped. The result reflects this specific execution against the public OrangeHRM demo; it should not be represented as a 100% pass.

## Prerequisites

- Node.js and npm
- Git
- A supported browser installed by Playwright
- Internet access to reach the OrangeHRM demo application

## Installation

Clone the repository and navigate into the project directory:

```bash
git clone https://github.com/rnk1708/OrangeHRM-Playwright-Automation.git
cd OrangeHRM-Playwright-Automation
```

Install the project dependencies:

```bash
npm ci
```

Install the Playwright browsers if they are not already installed:

```bash
npx playwright install
```

## Running the Tests

Run the full suite in Chromium with a single worker:

```bash
npx playwright test --project=chromium --workers=1
```

Run an individual module:

```bash
npx playwright test tests/login.spec.js --project=chromium --workers=1
npx playwright test tests/admin.spec.js --project=chromium --workers=1
npx playwright test tests/recruitment.spec.js --project=chromium --workers=1
npx playwright test tests/myInfo.spec.js --project=chromium --workers=1
```

Run tests by title or tag:

```bash
npx playwright test --project=chromium --workers=1 --grep MI01
npx playwright test --project=chromium --workers=1 --grep "@Recruitment"
```

Run all configured browser projects:

```bash
npx playwright test
```

## Reports

The Playwright configuration includes:

- List reporter for terminal execution output
- HTML reporter for a detailed browser test report
- Allure Playwright reporter for Allure result files
- Screenshots, traces, and videos for failed tests, according to the configured retention settings

Open the Playwright HTML report after execution:

```bash
npx playwright show-report
```

Allure results are written to `allure-results`. Generating and opening an Allure HTML report requires the Allure command-line tool to be available.

## Project Scope and Limitations

This is a learning and portfolio project intended to demonstrate automation framework design, reusable page objects, data-driven testing, test reporting, and version control.

The public demo application's availability, performance, and data can change independently of this project. Execution results should therefore be reported with their date, browser, command, and actual pass/fail/skip counts. The latest recorded result is listed above.

## Future Improvements

- Keep the current 28-pass / 1-fail / 4-skip execution as the documented baseline.
- Review the L01 availability-check failure separately before making any further shared framework or navigation changes.
- Improve test-data isolation and cleanup for scenarios that create records.
- Continue validating Jenkins execution and reporting with actual pipeline runs.

## Author

**Ronak Maheria**

GitHub: [@rnk1708](https://github.com/rnk1708)
