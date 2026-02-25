@sep09
Feature: Display the product information

    As a customer, I should be able to see the product information.

    #* AC1: The product name should be displayed on the information card.
    #* AC2: The product name on the information card matches the product name on the left side of the screen.
    #* AC3: The price of the product should be displayed.
    #* AC4: The text indicating a flexible payment plan should be available and displayed.
    #* AC5: The program start date should be displayed.
    #* AC6: The refund policy and the final date for returns should be displayed.

    Background:
        Given user is on the enrollment page
    @sep09-01
    Scenario: Verify the Product Name is displayed on the information card and left side of screen matches
        Then verify the Product name is displayed on the information card
        And verify the Product name on the information card matches with left side of the screen

    @sep09-02
    Scenario: Verify Price of the product and flexible payment plan text is displayed
        Then Verify the enrollment page displays product price
        And Verify the flexible payment plan text is displayed

    @sep09-03
    Scenario: Verify Program start date and final date for refund date with refund policy are displayed
        Then Verify Program start date is displayed in Month Day,Year format
        And Verify Final Refund date is displayed in Month Day,Year format
        And Verify Refund policy text is displayed on Enrollment page