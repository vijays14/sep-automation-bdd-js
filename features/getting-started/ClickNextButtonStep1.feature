@sep19
Feature: Click on the next button on step 1

    As a customer, I should be able to click on the next button on step 1 when I give valid information.

    #* AC1: The next button should take customers to step 2 when given valid information.
    #*      a. Test by providing all fields
    #*      b. Test by providing only the required fields


    #TODO: Create scenarios that cover all the acceptance criteria

    Background:
        Given user is on the enrollment page

    @sep19-1
    Scenario: Clicking next button after providing all the fields in application page will take the user to Payment plan page
        When user enters the first name
        And user enters the second name
        And user enters the email id
        And user enters the phone number
        And user selects how did you hear about us dropdown
        And user clicks the next button on the start application step
        Then the start application stepper circle changed to green
        And the payment plan page stepper circle changed to blue
        And payment plans are visible to the user

    @sep19-2
    Scenario: Clicking next button after providing only the required fields in start application page will take to Payment plan page
        When user enters the first name
        And user enters the second name
        And user enters the email id
        And user enters the phone number
        And user clicks the next button on the start application step
        Then the start application stepper circle changed to green
        And the payment plan page stepper circle changed to blue
        And payment plans are visible to the user
