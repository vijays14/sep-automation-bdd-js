import { Given, Then, When } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { startApplicationPage } from '../../globalPagesSetup.js';

let stepName;
let i;

Then(
  'stepper circle {int} displays the step name {string}',
  async function (i, stepName) {
    for (i = 0; i <= 2; i++) {
      stepName = ['Start Application', 'Payment plan', 'Review'];
      if (i == 0) {
        await expect(startApplicationPage.startApplicationText).toHaveText(
          stepName[i]
        );
      } else if (i == 1) {
        await expect(startApplicationPage.paymentPlanText).toHaveText(
          stepName[i]
        );
      } else if (i == 2) {
        await expect(startApplicationPage.reviewText).toHaveText(stepName[i]);
      }
    }
  }
);

Then('stepper circle 1 Start application is in blue color', async function () {
  await expect(startApplicationPage.startApplicationStepCircle).toHaveCSS(
    'background-color',
    'rgb(1, 201, 255)'
  );
});

Then('stepper circle 2 Payment plan is in grey color', async function () {
  await expect(startApplicationPage.paymentPlanStepCircle).toHaveCSS(
    'background-color',
    'rgba(0, 0, 0, 0)'
  );
});

Then('Stepper circle 3 Review is in grey color', async function () {
  await expect(startApplicationPage.reviewStepCircle).toHaveCSS(
    'background-color',
    'rgba(0, 0, 0, 0)'
  );
});
