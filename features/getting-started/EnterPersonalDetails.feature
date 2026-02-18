@sep10
Feature: Enter my Personal details

    As a customer, I should be able to enter my Personal details.

    #* AC1: Default field types and values should be as follows:
    #*          a. First Name: Text field is present.
    #*          b. Last Name: Text field is present.
    #*          c. Email Address: Text field is present and validates for email format.
    #*          d. Phone: The field allows numbers only.

    #* AC2: "How did you hear about us?" A standard dropdown list is present.
    #* AC3: Clicking 'Next' Button without any required data either missing or invalid, shows validation text in Red color on respective field.

    #TODO: Create scenarios that cover all the acceptance criteria

    Background:
        Given user is on the enrollment page

    @sep10-1
    Scenario: Verify Personal detail fields are visible and in accepts respective format data
        Then Verify the First Name Text field is visible and enabled
        And Verify the Last Name Text field is visible and enabled
        And verify Email Address Text field is visible
        And Verify Phone number field is visible
        And Validate Email Address accepts email format


    @sep10-2
    Scenario: Verify How did you hear about us? field
        Then Verify that How did you hear about us allows us to pick from a drop down list

    @sep10-3
    Scenario: Verify that Validation text appears if any required field data missing or invalid
        Then Verify that Validation text appears when FirstName is missing or invalid and other fields are filled
        And Verify that Validation text appears when LastName is missing or invalid and other fields are filled
        And Verify that Validation text appears when Email Address is missing or invalid and other fields are filled
        And Verify that Validation text appears when Phone Number is missing or invalid and other fields are filled
        And Verify that Next button is enabled when all required fields are filled

    @sep10-4
    Scenario: Verify that empty Email Address field display validation text
        Then Verify Phone number field accepts only numbers