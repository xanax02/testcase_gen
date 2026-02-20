import { TEST_ENV } from '../config/testEnv';

describe("RAG Resource Upload Flow", () => {
  before(() => {
    // Visit the login page
    cy.visit(`${TEST_ENV.baseUrl}/#/login`);
    
    // Login
    cy.get(TEST_ENV.selectors.username).type(TEST_ENV.login.username);
    cy.get(TEST_ENV.selectors.password).type(TEST_ENV.login.password);
    cy.get(TEST_ENV.selectors.loginButton).click();
    
    // Verify successful login by checking navigation is available
    cy.get(TEST_ENV.selectors.userMenu).should("be.visible");
  });

  beforeEach(() => {
    // Start each test from the projects page
    cy.get(TEST_ENV.selectors.userMenu).click();
    cy.contains(TEST_ENV.selectors.projectsLink).click();
    
    // Create a fresh project for each test
    cy.contains(TEST_ENV.selectors.addProjectButton).click();
    cy.get(TEST_ENV.selectors.projectNameInput).type(TEST_ENV.project.name);
    cy.get(TEST_ENV.selectors.projectDescriptionInput).type(TEST_ENV.project.description);
    cy.contains(TEST_ENV.selectors.saveButton).click();
    
    // Verify project creation
    cy.contains(TEST_ENV.selectors.projectCreated).should("be.visible");
    
    // Navigate to RAG Resource tab
    cy.contains(TEST_ENV.selectors.projectLink, TEST_ENV.project.name).click();
    cy.contains(TEST_ENV.selectors.ragResourceTab).click();
  });

  afterEach(() => {
    // Clean up: Delete the test project after each test
    // This would require implementing a delete project API call or UI flow
    // cy.deleteProject(TEST_ENV.project.name);
  });

  it("should successfully upload text and zip files when Text File resource type is selected", () => {
    // Select text file type
    cy.get(TEST_ENV.selectors.resourceTypeSelect).click();
    cy.get(TEST_ENV.selectors.textFileOption).click();
    cy.wait(1000); // Consider replacing with a more deterministic wait
    
    // Upload zip file
    cy.get(TEST_ENV.selectors.fileBrowseButton).click();
    cy.get(TEST_ENV.selectors.zipFileInput).attachFile(TEST_ENV.files.zip);
    
    // Upload text file
    cy.get(TEST_ENV.selectors.fileBrowseButton).click();
    cy.get(TEST_ENV.selectors.textFileInput).attachFile(TEST_ENV.files.text);
    
    // Enter separator text
    cy.get(TEST_ENV.selectors.separatorInput).type(TEST_ENV.files.separator);
    
    // Save RAG Resource
    cy.get(TEST_ENV.selectors.saveRagButton).click();
    
    // Verify success
    cy.contains(TEST_ENV.selectors.ragCreated, { timeout: 120000 })
      .should("be.visible");
  });

  // Additional test cases would go here
});
