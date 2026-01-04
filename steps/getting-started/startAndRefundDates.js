import { Given, Then, When } from "@cucumber/cucumber";
import { expect } from "@playwright/test";
import { startApplicationPage, page } from "../../globalPagesSetup.js";
import { productInfo } from "../../utilities/qa-data-reader.js";

Given("user is on the enrollment page", async function () {});

Then("the program start date is displayed", async function () {});

Then("the program refund date is displayed", async function () {});

Then("the displayed program start date is correct", async function () {});

Then("the displayed program refund date is correct", async function () {});

Then("the displayed refund policy shows {int}%", async function (int) {});

Then("the {int}% refund text in blue color", async function (int) {});

Then("the upfront pay saves ${int} is displayed", async function (int) {});

Then(
  "the upfront pay saves ${int} is displayed in Green color font",
  async function (int) {}
);
