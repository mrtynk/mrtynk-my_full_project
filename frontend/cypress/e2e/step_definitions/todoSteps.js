import { Given, Then } from "@badeball/cypress-cucumber-preprocessor";

Given("sayfayı açtım", () => {
  cy.visit("http://localhost:3000");
});

Then('"{string}" yazısını görmeliyim', (text) => {
  cy.contains(text).should("be.visible");
});
