Feature: Login Feature
As utiliser je veux authentifier

Background: Login
 Given I navigate to the facebook page
    When I validate the page title


@Login
   Scenario: Valid Login
    Then I enter the username as "testuser"
    And I enter the password as "testpassword"
    And I click the login button

@Login @Regression
Scenario: Valid login with different credentials
Then I enter the username as "username"
And I enter the password as "password"
And I click the login button