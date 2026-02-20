export const TEST_ENV = {
  baseUrl: "http://172.21.51.214:3000",
  login: {
    username: "Akshunya",
    password: "Arpana@123"
  },
  project: {
    name: "Project_1",
    description: "This is a test project"
  },
  files: {
    zip: "t1.zip",
    text: "t1.txt",
    separator: "\\n \\n"
  },
  selectors: {
    // Login
    username: "[data-testid='username']",
    password: "[data-testid='password']",
    loginButton: "button.login-btn-password",
    
    // Navigation
    userMenu: ".user-btn__container",
    projectsLink: "Projects",
    addProjectButton: "Add Project",
    
    // Project Creation
    projectNameInput: "input[name='projectName']",
    projectDescriptionInput: "textarea[name='projectDescription']",
    saveButton: "Save",
    
    // RAG Resource
    projectLink: "a.project-link",
    ragResourceTab: "RAG Resource",
    resourceTypeSelect: '[data-testid="resource-type-select"]',
    textFileOption: '[data-testid="resource-type-textfile"]',
    fileBrowseButton: "#file-browse",
    zipFileInput: '[data-testid="file-input-zipFile"]',
    textFileInput: '[data-testid="file-input-textFile"]',
    separatorInput: 'input[placeholder="Enter separator for the text file"]',
    saveRagButton: "button.save-button",
    
    // Messages
    projectCreated: "Project Created Successfully",
    ragCreated: "Rag Resource Created Successfully"
  }
};