
Feature: Login Outline
    As utiliser je veux authentifier

    Background: Login outline
        Given I navigate to the facebook page
        When I validate the page title

    @outline
    Scenario Outline: Valid Login Outline
        Then I enter the usernamevalue "<user>"
        And I enter the passwordvalue "<password>"
        And I click the login button

        Examples:
            | user      | password |
            | username  | pass     |
            | username2 | pass 2   |



@datatable
    Scenario:Login with DataTable
        Then I enter the username as "username"
        And I enter the password as "password"
        And Select country
            | CountryName | CountryValue  |
            | Tunis       | Tunisia       |
            | KSA         | Arabie Saoudi |

        And I click the login button    