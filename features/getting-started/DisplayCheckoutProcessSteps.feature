@sep08
Feature: Display the steps of the checkout process

    As a customer, I should be able to know where I am in the checkout process using the stepper.

    #* AC1: The system should display the steps of the checkout process as "1-Start Application", "2-Payment Plan", and "3-Review".
    #* AC2: The system should highlight "Start Application" in blue.
    #* AC3: The system should display "Payment Plan" and "Review" in grey.


    #TODO: Create scenarios that cover all the acceptance criteria

    Background:
        Given user is on the enrollment page

    @sep08-1
    Scenario: Verify the system displays steps of the Checkout Process
        Then stepper circle 1 displays the step name "1-Start Application"
        And stepper circle 2 displays the step name "2-Payment Plan"
        And stepper circle 3 displays the step name "3-Review"

    @sep08-2
    Scenario: Verify the stepper circle 1 Start application is in blue color and stepper circle 2 & 3 are in grey color
        Then stepper circle 1 Start application is in blue color
        And stepper circle 2 Payment plan is in grey color
        And Stepper circle 3 Review is in grey color
