
# Application Exploration Report

## 1. Exploration Information

- Application: OpenCart
- Environment: Local
- URL: http://localhost/opencart/upload/
- Testing Type: Exploratory Testing
- Status: Completed (Initial Exploration)

## 2. Initial Exploration Results

| ID | Feature | Result |
|---|---|---|
| EXP-001 | Homepage | Working |
| EXP-002 | Navigation | Working |
| EXP-003 | Product Page | Working |
| EXP-004 | Add to Cart | Working |
| EXP-005 | Shopping Cart | Working |
| EXP-006 | Login | Working |
| EXP-007 | Registration | Working |
| EXP-008 | Checkout | Working |

## 3. Registration Validation Investigation

### Test A: Empty fields and privacy policy unchecked

Action:
- Open registration page.
- Leave all fields empty.
- Leave privacy policy unchecked.
- Click Continue.

Actual Result:
"Warning: You must agree to the Privacy Policy!"

### Test B: Empty fields and privacy policy checked

Action:
- Leave all fields empty.
- Check privacy policy.
- Click Continue.

Actual Result:
Required-field validation messages appeared for the registration inputs.

### Test C: All required fields completed and privacy policy unchecked

Action:
- Enter valid registration information.
- Leave privacy policy unchecked.
- Click Continue.

Actual Result:
"Warning: You must agree to the Privacy Policy!"

Expected Result:
Registration should be prevented until the customer accepts the Privacy Policy.

Status: PASS

## 4. Initial Findings

- Main customer-facing features were accessible during exploration.
- Registration form validates privacy policy acceptance.
- Registration form displays required-field validation messages.

## 5. Defect Summary

No confirmed defects have been recorded during this initial exploration.

Further testing is required to validate additional application behavior.

## 6. Current Project Status

Initial application exploration completed.

Registration validation investigation partially completed.

Next Activity:
Complete registration happy-path testing and design formal test scenarios.
