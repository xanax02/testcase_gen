const path = require('path');

// Configuration
const config = {
  viewportWidth: 1920,
  viewportHeight: 1080,
  screenshotDir: 'cypress/screenshots',
  defaultTimeout: 10000 // in milliseconds
};

describe('E2E Test: Login and Dummy Test Case Creation', () => {
  before(() => {
    cy.viewport(config.viewportWidth, config.viewportHeight);
    cy.task('ensureDirExists', config.screenshotDir);
  });

  it('Performs login and creates a dummy test case using command steps', () => {
    const commands = [
      { open: { url: 'https://chatbot-staging.corp.coriolis.in/#/login' } },
      { action: 'type', xpath: 'html/body/div/div[1]/div[2]/div/div[1]/div[2]/input', text: 'root' },
      { action: 'type', xpath: 'html/body/div[1]/div[1]/div[2]/div/div[2]/div[2]/input', text: 'coriolis' },
      { click: { xpath: 'html/body/div[1]/div[1]/div[2]/div/button' } },
      { click: { xpath: 'html/body/div[1]/div[1]/div[3]/div/div[3]' } },
      { action: 'type', xpath: 'html/body/div[1]/div[1]/div/div[2]/div[2]/div[2]/div/div/form/div[2]/input', text: 'Dummy Test Case Name' },
      { action: 'type', xpath: 'html/body/div[1]/div[1]/div/div[2]/div[2]/div[2]/div/div/form/div[2]/textarea[1]', text: 'This is a dummy description' },
      { action: 'type', xpath: 'html/body/div[1]/div[1]/div/div[2]/div[2]/div[2]/div/div/form/div[2]/textarea[2]', text: 'Step 1: Do something' },
      { click: { xpath: 'html/body/div[1]/div[1]/div/div[2]/div[2]/div[3]/button[2]' } },
      { click: { xpath: 'html/body/div[1]/div[1]/div/div[2]/div[2]/button' } },
      { verify: { text: 'Improve', verify_by: 'TEXT', timeout: 180000 } }
    ];

    cy.wrap(commands).each((command) => {
      if (command.open) {
        cy.visit(command.open.url);
        cy.xpath('html/body/div/div[1]/div[2]/div/div[1]/div[2]/input')
          .should('be.visible');
      }

      if (command.action === 'type' && command.xpath) {
        cy.xpath(command.xpath)
          .should('be.visible')
          .clear()
          .type(command.text);
      }

      if (command.click && command.click.xpath) {
        cy.xpath(command.click.xpath)
          .should('be.visible')
          .should('not.be.disabled')
          .click();
      }

      if (command.action === 'select_option' && command.xpath) {
        cy.xpath(command.xpath)
          .should('be.visible')
          .select(command.text);
      }

      if (command.verify && command.verify.text && command.verify.verify_by === 'TEXT') {
        const timeout = command.verify.timeout || config.defaultTimeout;
        cy.contains(command.verify.text, { timeout })
          .should('be.visible');
      }
    });
  });

  afterEach(function () {
    if (this.currentTest.state === 'failed') {
      const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
      const screenshotName = `error-${timestamp}.png`;
      cy.screenshot(path.join(config.screenshotDir, screenshotName));
    }
  });
});
