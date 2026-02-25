import { Given, Then, When } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import {
  startApplicationPage,
  page,
  leftMainPage,
} from '../../globalPagesSetup.js';
import { productInfo } from '../../utilities/qa-data-reader.js';
import { LeftMainPage } from '../../pages/LeftMainPage.js';

Then(
  'verify the Product name is displayed on the information card',
  async function () {
    await expect(startApplicationPage.programNameOnInfoCard).toBeVisible();
    console.log(await startApplicationPage.programNameOnInfoCard.innerText());
  },
);

Then(
  'verify the Product name on the information card matches with left side of the screen',
  async function () {
    let leftPageProgramName = await leftMainPage.programName.innerText();

    expect(await startApplicationPage.programNameOnInfoCard.innerText()).toBe(
      leftPageProgramName,
    );
    console.log('Program name on Left page and main page verified.');
  },
);

Then('Verify the enrollment page displays product price', async function () {
  let priceOnPage = Number(
    (await startApplicationPage.programPrice.innerText()).replace(/\D/g, ''),
  );
  console.log(priceOnPage);
  expect(priceOnPage).toBeLessThan(
    productInfo.prices.find((p) => p.type === 'one-time')?.baseAmount ?? 0,
  );
});

Then('Verify the flexible payment plan text is displayed', async function () {
  await expect(
    startApplicationPage.flexiblePaymentsPlanAvailableText,
  ).toBeVisible();
});

Then(
  'Verify Program start date is displayed in Month Day,Year format',
  async function () {
    await expect(startApplicationPage.programStartDate).toHaveText(
      productInfo.startDate,
    );
    console.log(
      'Verified start date',
      await startApplicationPage.programStartDate.textContent(),
    );
  },
);

Then(
  'Verify Final Refund date is displayed in Month Day,Year format',
  async function () {
    await expect(startApplicationPage.refundEndDate).toHaveText(
      productInfo.refundDate,
    );
    console.log(
      'RefundDate verified',
      await startApplicationPage.refundEndDate.textContent(),
    );
  },
);

Then(
  'Verify Refund policy text is displayed on Enrollment page',
  async function () {
    await expect(startApplicationPage.refundPolicyText).toHaveText(
      productInfo.refundPolicy,
    );

    console.log(
      'Refund Policy Text verified',
      await startApplicationPage.refundPolicyText.textContent(),
    );
  },
);
