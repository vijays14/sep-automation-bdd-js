import { Given, Then, When } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { startApplicationPage, page } from '../../globalPagesSetup.js';
import { productInfo } from '../../utilities/qa-data-reader.js';
import { faker } from '@faker-js/faker';

When('user enters the first name', async function () {
  await startApplicationPage.enterFirstName(faker.person.firstName());
});

When('user enters the last name', async function () {
  await startApplicationPage.enterLastName(faker.person.lastName());
});

When('user enters the email ID', async function () {
  await startApplicationPage.enterEmail(faker.internet.email());
});

When('user enters the phone number', async function () {
  await startApplicationPage.enterPhoneNumber(
    faker.string.numeric({ length: 10, allowLeadingZeros: false })
  );
});

When(
  'user selects from How did you hear about us drop down',
  async function () {
    await startApplicationPage.selectHowDidYouHearAboutUs('Instagram');
  }
);

When(
  'user clicks the next button on start application step',
  async function () {
    await startApplicationPage.clickNextButton();
  }
);

Then(
  'verify the start application stepper circle color should be green',
  async function () {
    await expect(startApplicationPage.startApplicationStepCircle).toHaveCSS(
      'background-color',
      'rgb(172, 245, 138)'
    );
  }
);

Then(
  'verify the payment plan stepper circle color should be blue',
  async function () {
    await expect(startApplicationPage.paymentPlanStepCircle).toHaveCSS(
      'background-color',
      'rgb(1, 201, 255)'
    );
  }
);
