import { Given, Then } from "@badeball/cypress-cucumber-preprocessor";

Given("sayfayı açtım", () => {
  cy.visit("http://localhost:3000"); // Uygulamanın ana sayfasını açar
});

Given("anasayfayı ziyaret ederim", () => {
  cy.visit("http://localhost:3000");
});

Then('{string} yazısını görmeliyim', (metin) => {
  cy.contains(metin).should("be.visible");
});
