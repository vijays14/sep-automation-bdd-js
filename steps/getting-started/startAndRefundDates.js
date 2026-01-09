import { Given, Then, When } from "@cucumber/cucumber";
import { expect } from "@playwright/test";
import { startApplicationPage, page } from "../../globalPagesSetup.js";
import { productInfo } from "../../utilities/qa-data-reader.js";

Given("user is on the enrollment page", async function () {
  await startApplicationPage.login();
});

Then("the program start date is displayed", async function () {
  await expect(startApplicationPage.programStartDate).toBeVisible();
});

Then("the program refund date is displayed", async function () {
  await expect(startApplicationPage.refundEndDate).toBeVisible();
});

Then("the displayed program start date is correct", async function () {
  const ACTUAL_START_DATE =
    await startApplicationPage.programStartDate.innerText();
  const EXPECTED_START_DATE = productInfo.startDate;
  console.log(`Actual start Date : ${ACTUAL_START_DATE}`);
  console.log(`Expected start Date : ${EXPECTED_START_DATE}`);
  expect(ACTUAL_START_DATE).toBe(EXPECTED_START_DATE);
  const UPFRONT_PAYMENT = productInfo.prices[1].upfrontDiscountAmount;
  console.log(`Upfront discount amount is : ${UPFRONT_PAYMENT}`);
});

Then("the displayed program refund date is correct", async function () {
  const ACTUAL_REFUND_DATE =
    await startApplicationPage.refundEndDate.innerText();
  const EXPECTED_REFUND_DATE = productInfo.refundDate;
  console.log(`Actual refund Date : ${ACTUAL_REFUND_DATE}`);
  console.log(`Expected refund Date : ${EXPECTED_REFUND_DATE}`);
  expect(ACTUAL_REFUND_DATE).toBe(EXPECTED_REFUND_DATE);
});

Then("the displayed refund policy shows 100%", async function () {
  const GIVEN_REFUND_PERCENT =
    await startApplicationPage.centPercentRefund.innerText();
  const EXPECT_REFUND_PERCENT = productInfo.percentageRefund;
  expect(GIVEN_REFUND_PERCENT).toBe(EXPECT_REFUND_PERCENT);
});

Then("the 100% refund text in blue color", async function () {
  const REFUND_PERCENT =
    await startApplicationPage.centPercentRefund.innerText();
  console.log(REFUND_PERCENT);
  await expect(startApplicationPage.centPercentRefund).toHaveCSS(
    "color",
    "rgb(31, 143, 255)"
  );
});
Then(
  "the program name displays Test Automation with Selenium",
  async function () {
    expect(await startApplicationPage.programNameOnInfoCard.innerText()).toBe(
      productInfo.programName
    );
    // console.log(await startApplicationPage.programNameOnInfoCard.innerText());
    // console.log(productInfo.programName);
  }
);
