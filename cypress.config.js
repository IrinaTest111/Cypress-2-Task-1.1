const { defineConfig } = require("cypress");

module.exports = defineConfig({
  projectId: 'rep5wy',
  e2e: {
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
    baseUrl: "http://qamid.tmweb.ru",  
    supportFile: "cypress/support/e2e.js",
    specPattern: "cypress/e2e/**/*.cy.js",
  },
  allowCypressEnv: false,
});