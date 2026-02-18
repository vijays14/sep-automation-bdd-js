import { Given, Then, When } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import {
  startApplicationPage,
  page,
  paymentPlanPage,
} from '../../globalPagesSetup.js';
import { productInfo } from '../../utilities/qa-data-reader.js';
import { faker } from '@faker-js/faker';

Then(
  'Verify the First Name Text field is visible and enabled',
  async function () {
    await expect(startApplicationPage.firstNameInputBox).toBeVisible();
    await expect(startApplicationPage.firstNameInputBox).toBeEnabled();
  },
);

Then(
  'Verify the Last Name Text field is visible and enabled',
  async function () {
    await expect(startApplicationPage.lastNameInputBox).toBeVisible();
    await expect(startApplicationPage.lastNameInputBox).toBeEnabled();
  },
);

Then('verify Email Address Text field is visible', async function () {
  await expect(startApplicationPage.emailInputBox).toBeVisible();
  await expect(startApplicationPage.emailInputBox).toBeEnabled();
});
Then('Verify Phone number field is visible', async function () {
  await startApplicationPage.phoneNumberInputBox.click();
  await expect(startApplicationPage.phoneNumberInputBox).toBeVisible();
  await expect(startApplicationPage.phoneNumberInputBox).toBeEnabled();
});

Then('Validate Email Address accepts email format', async function () {
  await startApplicationPage.enterFirstName(faker.person.firstName());
  await startApplicationPage.enterLastName(faker.person.lastName());
  await startApplicationPage.enterPhoneNumber(faker.string.numeric(10));
  await startApplicationPage.enterEmail(faker.internet.exampleEmail());
  await startApplicationPage.clickNextButton();
  await expect(paymentPlanPage.chooseAPaymentPlanText).toBeVisible();
});

Then(
  'Verify that How did you hear about us allows us to pick from a drop down list',
  async function () {
    await expect(
      startApplicationPage.howDidYouHearAboutUsDropDown,
    ).toBeVisible();
    await startApplicationPage.selectHowDidYouHearAboutUs('twitter');
  },
);

Then(
  'Verify that Validation text appears when FirstName is missing or invalid and other fields are filled',
  async function () {
    await startApplicationPage.enterFirstName('');
    await startApplicationPage.enterLastName(faker.person.lastName());
    await startApplicationPage.enterPhoneNumber(faker.string.numeric(10));
    await startApplicationPage.enterEmail(faker.internet.exampleEmail());
    await expect(startApplicationPage.nextButton).toBeEnabled();
    await startApplicationPage.clickNextButton();
    await expect(startApplicationPage.firstNameInputBox).toHaveCSS(
      'caret-color',
      'rgb(244, 67, 54)',
    );
    await expect(paymentPlanPage.chooseAPaymentPlanText).not.toBeVisible();
    console.log('FirstName Validation Done');
  },
);

Then(
  'Verify that Validation text appears when LastName is missing or invalid and other fields are filled',
  async function () {
    await startApplicationPage.enterFirstName(faker.person.firstName());
    await startApplicationPage.enterLastName('');
    await startApplicationPage.enterPhoneNumber(faker.string.numeric(10));
    await startApplicationPage.enterEmail(faker.internet.exampleEmail());
    await expect(startApplicationPage.nextButton).toBeEnabled();
    await startApplicationPage.clickNextButton();
    await expect(startApplicationPage.lastNameInputBox).toHaveCSS(
      'caret-color',
      'rgb(244, 67, 54)',
    );
    await expect(paymentPlanPage.chooseAPaymentPlanText).not.toBeVisible();
    console.log('LastName Validation Done');
  },
);

Then(
  'Verify that Validation text appears when Email Address is missing or invalid and other fields are filled',
  async function () {
    await startApplicationPage.enterFirstName(faker.person.firstName());
    await startApplicationPage.enterLastName(faker.person.lastName());
    await startApplicationPage.enterPhoneNumber(faker.string.numeric(10));
    await startApplicationPage.enterEmail('');
    await expect(startApplicationPage.nextButton).toBeEnabled();
    await startApplicationPage.clickNextButton();
    await expect(startApplicationPage.emailInputBox).toHaveCSS(
      'caret-color',
      'rgb(244, 67, 54)',
    );
    await expect(paymentPlanPage.chooseAPaymentPlanText).not.toBeVisible();
    console.log('Email Validation done');
  },
);

Then(
  'Verify that Validation text appears when Phone Number is missing or invalid and other fields are filled',
  async function () {
    await startApplicationPage.enterFirstName(faker.person.firstName());
    await startApplicationPage.enterLastName(faker.person.lastName());
    await startApplicationPage.enterPhoneNumber('');
    await startApplicationPage.enterEmail(faker.internet.exampleEmail());
    await expect(startApplicationPage.nextButton).toBeEnabled();
    await startApplicationPage.clickNextButton();
    await expect(startApplicationPage.phoneNumberInputBox).toHaveCSS(
      'caret-color',
      'rgb(244, 67, 54)',
    );
    await expect(paymentPlanPage.chooseAPaymentPlanText).not.toBeVisible();
    console.log('Phone number validation Done');
  },
);

Then(
  'Verify that Next button is enabled when all required fields are filled',
  async function () {
    await startApplicationPage.enterFirstName(faker.person.firstName());
    await startApplicationPage.enterLastName(faker.person.lastName());
    await startApplicationPage.enterPhoneNumber(faker.string.numeric(10));
    await startApplicationPage.enterEmail(faker.internet.exampleEmail());
    await expect(startApplicationPage.nextButton).toBeEnabled();
    await startApplicationPage.clickNextButton();
    await expect(paymentPlanPage.chooseAPaymentPlanText).toBeVisible();
    console.log('All fields Entered and validated');
  },
);

Then('Verify Phone number field accepts only numbers', async function () {
  await startApplicationPage.enterFirstName(faker.person.firstName());
  await startApplicationPage.enterLastName(faker.person.lastName());
  await startApplicationPage.enterPhoneNumber(faker.string.alpha(10));
  await startApplicationPage.enterEmail(faker.internet.exampleEmail());
  await expect(startApplicationPage.nextButton).toBeEnabled();
  await startApplicationPage.clickNextButton();
  await expect(startApplicationPage.labelTextPhone).toHaveCSS(
    'color',
    'rgb(255, 0, 0)',
  );
  await expect(paymentPlanPage.chooseAPaymentPlanText).not.toBeVisible();
  console.log('Phone number field validated with String');
});
