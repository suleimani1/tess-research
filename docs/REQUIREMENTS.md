# TESS Research - Experimental Requirements

## Purpose

Define the expected behavior of each experimental
function independently of its automated tests.

## REQ-01: Discount Calculation

- Accept a non-negative price.
- Accept a discount percentage between 0 and 100.
- Return the price after applying the discount.
- A price of 1000 with a 10 percent discount returns 900.

## REQ-02: Age Calculation

- Accept a birth year and a current year.
- The birth year must not exceed the current year.
- Return the difference between the two years.
- Months and days are outside the experimental scope.

## REQ-03: Total Price Calculation

- Accept a non-negative unit price and quantity.
- Return the unit price multiplied by the quantity.
- A price of 100 and quantity of 3 returns 300.

## REQ-04: Student Result

- Accept a mark between 0 and 100.
- Return true when the mark is 50 or greater.
- Return false when the mark is below 50.

## REQ-05: Username Validation

- Accept a string.
- Require a minimum length of 3 characters.
- Require a maximum length of 20 characters.
- Allow letters, numbers and underscores only.
- Return false for invalid usernames.

## REQ-06: Withdrawal

- Accept a non-negative available balance.
- Reject withdrawal amounts less than or equal to zero.
- Reject amounts greater than the available balance.
- Return the remaining balance for valid withdrawals.

## Input Assumptions

Numeric inputs are finite numbers within their
specified domains unless rejection is explicitly required.

Runtime type validation is outside the current scope.

## Known Implementation Defect

The experimental withdrawal function intentionally
fails to reject zero and negative withdrawal amounts.

This defect must be preserved during baseline experiments.
