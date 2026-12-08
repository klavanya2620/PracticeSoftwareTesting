@smoke
Feature: Login

Background:
  Given The user is on the login page

Scenario: Log in with valid admin credentials and land on admin dashboard
When The user logs in with "admin@practicesoftwaretesting.com" and "welcome01"
Then Admin Dashboard is displayed

Scenario: Log in with valid customer credentials and land on My Account
When The user logs in with "customer@practicesoftwaretesting.com" and "welcome01"
Then My Account is displayed

Scenario Outline: Log in with invalid email and verify error message is displayed
When The user logs in with "<user>" and "<password>"
Then The error message for Email "<email_error_message>" is displayed

Examples:
| user                                  | password  | email_error_message       |
|                                       | welcome01 | Email is required         |
| customer2                             |           | Email format is invalid   |


Scenario: Log in with blank password and verify error message is displayed
When The user logs in with "test@test.com" and ""
Then The error message for Password "Password is required" is displayed


Scenario: Log in with blank email and blank password and verify error messages are displayed
When The user logs in with "" and ""
Then The error message for Password "Password is required" is displayed
And The error message for Email "Email is required" is displayed

Scenario: Log in with invalid email and blank password and verify error message is displayed
When The user logs in with "test@test.com" and "test"
Then The error message for Login "Invalid email or password" is displayed



# Register a new user with Faker data, then log in with it
# Registration validation: password rules, underage DOB, duplicate email
# Logout clears the session and protected pages redirect to login
# Forgot password flow
# Update profile details and change password (revert it in teardown)
# Log in once and reuse the session across tests 
