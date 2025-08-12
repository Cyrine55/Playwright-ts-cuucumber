Feature: Login Feature
En tant qu'utilisateur je veux m'authentifier

  Scenario: Valid Login
    Given I navigate to the facebook page
    When I validate the page title
    Then I enter the username as testuser
    And I enter the password as testpassword
    And I click the login button


