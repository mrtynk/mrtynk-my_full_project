import { Given, Then } from "@badeball/cypress-cucumber-preprocessor";

// --- ORTAK Given Adımları ---

Given("anasayfadayım", () => {
    cy.visit("/"); 
});

// Artık bu adım, Senaryo 4'teki URL'yi (http://localhost:3000) doğru bir şekilde karşılayacak
Given('"{string}" adresini açtım', (url: string) => { 
    cy.visit(url, { failOnStatusCode: false }); 
});

// --- TÜM Then Adımları ---

Then("{string} başlığı görünür olmalı", (baslik: string) => { 
    cy.get("h1").should("contain.text", baslik);
});

Then("Sayfada görünmeyen bir metni kontrol et", () => {
    // FAIL amaçlıydı (artık kullanılmıyor olabilir)
    cy.get(".gizli-metin").should("be.visible"); 
});

Then("Başlığın p etiketinde olduğunu kontrol et", () => {
    // FAIL amaçlıydı (artık kullanılmıyor olabilir)
    cy.get("p").should("contain.text", "Görev Listesi"); 
});

Then("Başlığın DOM'da olmaması gerektiğini kontrol et", () => {
    // FAIL amaçlıydı (artık kullanılmıyor olabilir)
    cy.get("h1").should("not.exist");
});

// --- BAŞARI İÇİN KULLANILAN DÜZELTİLMİŞ ADIMLAR ---

Then("Başlık doğru görünür olmalı", () => {
    // PASS amaçlı
    cy.get("h1").should("be.visible"); 
});

Then("Başlığın h1 etiketinde olduğunu kontrol et", () => {
    // PASS amaçlı
    cy.get("h1").should("contain.text", "Görev Listesi"); 
});

Then("Başlığın DOM'da olması gerektiğini kontrol et", () => {
    // PASS amaçlı
    cy.get("h1").should("exist"); 
});