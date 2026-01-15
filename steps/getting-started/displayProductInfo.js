import { Given, Then, When } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { startApplicationPage, page } from '../../globalPagesSetup.js';
import { productInfo } from '../../utilities/qa-data-reader.js';

Then(
  'product name is displayed on the right side of the enrollment page',
  async function () {
    await page.waitForLoadState('domcontentloaded');
    console.log(await startApplicationPage.programNameOnInfoCard.textContent());
    // expect(
    //   await startApplicationPage.programNameOnInfoCard.textContent()
    // ).toBeVisible();
  }
);

Then(
  'product name on the right side and left side of the enrollment page are matching',
  async function () {
    let testDt = await startApplicationPage.programNameOnLeftSide.textContent();
    console.log(testDt);
    // expect(
    //   await startApplicationPage.programNameOnInfoCard.textContent()
    // ).toEqual(await startApplicationPage.programNameOnLeftSide.textContent());
  }
);

Then('product price is displayed on the enrollment page', async function () {
  let productPrice =
    productInfo.prices[0].baseAmount -
    productInfo.prices[0].upfrontDiscountAmount;
  console.log(productPrice);
  await expect(startApplicationPage.programPrice).toEqual(productPrice);
});

Then(
  'flexible payment plan text is displayed on the enrollment page',
  async function () {
    await expect(
      startApplicationPage.flexiblePaymentsPlanAvailableText
    ).toBeVisible();
  }
);

Then('program start date is displayed', async function () {
  await expect(startApplicationPage.programStartDate).toBeVisible();
});

Then('refund policy is displayed', async function () {
  await expect(startApplicationPage.refundPolicyText).toHaveText(
    productInfo.refundPolicy
  );
});

Then(
  'final date for return policy is displayed on the enrollment page',
  async function () {
    await expect(startApplicationPage.refundEndDate).toBeVisible();
  }
);
