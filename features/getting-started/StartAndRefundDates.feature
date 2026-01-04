@sep11
Feature: Program start dates and Refund dates

    As a customer, I want to see the program start dates and refund policy details before enrolling
    so that I can make informed decisions.

    #* AC1: Program Start date and refund dates must be displayed in Step 1 in Test Automation with Selenium Program.

    #TODO: Create scenarios that cover all the acceptance criteria
    # Background is a function which helps to keep the repeated step in one place.
    # The step in the Background is executed before each scenario
    Background:
        Given user is on the enrollment page

    Scenario: Verify that the Program start date and refund date are displayed
        Then the program start date is displayed
        Then the program refund date is displayed

    Scenario: Verify that the program start date and refund date are correct
        Then the displayed program start date is correct
        Then the displayed program refund date is correct

    Scenario: Verify that the refund is 100%
        Then the displayed refund policy shows 100%
        Then the 100% refund text in blue color

    Scenario: Verify that upfront pay saves $100
        Then the upfront pay saves $100 is displayed
        Then the upfront pay saves $100 is displayed in Green color font


