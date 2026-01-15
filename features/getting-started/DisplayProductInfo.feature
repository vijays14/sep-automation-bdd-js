@sep09
Feature: Display the product information

    As a customer, I should be able to see the product information.

    #* AC1: The product name should be displayed on the information card.
    #* AC2: The product name on the information card matches the product name on the left side of the screen.
    #* AC3: The price of the product should be displayed.
    #* AC4: The text indicating a flexible payment plan should be available and displayed.
    #* AC5: The program start date should be displayed.
    #* AC6: The refund policy and the final date for returns should be displayed.


    #TODO: Create scenarios that cover all the acceptance criteria

    Background:
        Given user is on the enrollment page

    @sep09-01
    Scenario: Verify Product name on the information card and left side of the screen matches
        Then product name is displayed on the right side of the enrollment page
        And product name on the right side and left side of the enrollment page are matching

    @sep09-02
    Scenario: Verify the price of the product is displayed
        Then product price is displayed on the enrollment page

    @sep09-03
    Scenario: Verify flexible payment plan text is displayed
        Then flexible payment plan text is displayed on the enrollment page

    @sep09-04
    Scenario: Verify Program start date is displayed
        Then program start date is displayed

    @sep09-05
    Scenario: Verify return policy and final date for returns displayed
        Then refund policy is displayed
        And final date for return policy is displayed on the enrollment page
