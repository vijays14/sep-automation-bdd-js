@sep19
Feature: Click on the next button on step 1

    As a customer, I should be able to click on the next button on step 1 when I give valid information.

    #* AC1: The next button should take customers to step 2 when given valid information.
    #*              a. Test by providing all fields
    #*              b. Test by providing only the required fields


    #TODO: Create scenarios that cover all the acceptance criteria

    Background:
        Given user is on the enrollment page
    @sep19-1
    Scenario: Clicking next button after providing all the personal details will take the user to payment plan step
        When user enters the first name
        And user enters the last name
        And user enters the email ID
        And user enters the phone number
        And user selects from How did you hear about us drop down
        And user clicks the next button on start application step
        Then verify the start application stepper circle color should be green
        And verify the payment plan stepper circle color should be blue


    @sep19-2
    Scenario: Clicking next button after providing only the required fields will take the user to payment plan step
        When user enters the first name
        And user enters the last name
        And user enters the email ID
        And user enters the phone number
        And user clicks the next button on start application step
        Then verify the start application stepper circle color should be green
        And verify the payment plan stepper circle color should be blue
