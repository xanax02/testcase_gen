import { faGoogleDrive, faYoutube } from "@fortawesome/free-brands-svg-icons";
import { faFileAlt as faRegFileAlt } from "@fortawesome/free-regular-svg-icons";
import { TbUserQuestion } from "react-icons/tb";
import {
  faFile,
  faFilePdf,
  faGlobe,
  faVideo,
} from "@fortawesome/free-solid-svg-icons";

var constants = {
  EMPTY_INPUT: "Bulk input cannot be empty.",
  INVALID_JSON:
    "Invalid key order or extra fields in test cases at positions: {positions}",
  JSON_ERROR: "Invalid JSON input",
  TESTCASE_GENERATION: "TESTCASE_GENERATION",
  TESTCODE_GENERATION: "TESTCODE_GENERATION",
  TESTCASE_TITLE: "Testcase in DB",
  CHATBOT: "CHATBOT",
  RESUME_RATING: "RESUME_RATING",
  INTERVIEW_QUESTION: "INTERVIEW_QUESTION",
  USER_STORY_APP: "USER_STORY",
  UI_AUTOMATION_APP: "UI_AUTOMATION",
  COURSE_GENERATION: "COURSE_GENERATION",
  WEBSITE: "Website",
  PDF: "PDF",
  LOGIN_PAGE_URL: "login",
  USERS_PAGE_URL: "users",
  USER_STORY: "USER_STORY",
  UPDATE: "Update Count",
  VALID_LLM: "Please select a valid LLM.",
  MODAL_ERROR: "Something went wrong while trying to open the modal.",
  TASK_ERROR: "Failed to load tasks. Please try again later.",
  PIPELINE_STATUS: {
    passed: "success",
    failed: "failed",
    running: "running",
    approved: "approved",
    notaprroved: "notapproved",
    waitingforapproval: "waitingforapproval",
    COMPLETED: "COMPLETED",
    LOCKED: "LOCKED",
    IN_PROGRESS: "IN_PROGRESS",
    VIEW: "VIEW",
  },
  PLACEHOLDER: {
    separator: "\\n \\n",
    repo_url: "https://gitlab.com/your-project/repo.git",
    sub_dir: "tests/unit",
    access_token: "ghp_xxxxxxxx...",
    username: "Enter Username",
    password: "Enter Password",
    resource_type: {
      Gitlab: "Gitlab",
      Textfile: "Textfile",
      Zipfile: "Zipfile",
      github: "github",
      bitbucket: "bitbucket",
    },
    access_type: { token: "token", credentials: "credentials" },
    url_edit: "You cannot edit the Repo URL as it is already set.",
    required: {
      zip: "Please upload a Zip File.",
      seperator: "Please provide a separator for the text file.",
      url: "Repository URL is required.",
      access_token: "Access Token is required.",
      username: "Username is required",
      password: "Password is required",
    },
  },
  SWAGGER_CONSTANTS: {
    success: "SUCCESS",
    form: "FORM",
    add_swagger_button: "Add Swagger",
    swagger_chat_placeholder: "Swagger Chats",
    swagger_test_case_generated_success:
      "Test Cases have been successfully Generated.",
    spinner_text: "Loading chats",
    load_swagger_conversations_api: `get/api/swagger-api-specs-conversations/`,
    initialize_swagger_conversation_api: `post/api/swagger-api-specs-conversations/`,
    delete_swagger_conversation_api: `delete/api/swagger-api-specs-conversations/{conversation_id}/`,
    update_swagger_conversation_title_api: `patch/api/swagger-api-specs-conversations/{conversation_id}/`,
    fetch_swagger_endpoint_data_api: `get/api/swagger-api-specs/`,
    save_swagger_endpoint_data_api: `post/api/swagger-api-specs/`,
    update_swagger_generated_testcase_api: `patch/api/swagger-api-specs/update_generated_testcases/`,
    get_api_sections_list_api: `get/api/swagger-api-specs/get_api_sections_list/?conversation_id={conversation_id}`,
    table_page_size: 10,
    api_method_table_field: [
      { text: "GET", value: "GET" },
      { text: "POST", value: "POST" },
      { text: "PUT", value: "PUT" },
      { text: "PATCH", value: "PATCH" },
      { text: "DELETE", value: "DELETE" },
    ],
    is_generated_table_field: [
      { text: "Generated", value: "Generated" },
      { text: "Not Generated", value: "Not Generated" },
    ],
    testcase_conversation_type: "API specification",
  },
  SUCCESS_TOAST: "success",
  ERROR_TOAST: "error",
  INFO_TOAST: "info",
  WARNING_TOAST: "warning",
  LOADING: "Loading",
  SUCCESS: "Success",
  SUCCESS_TYPE: "SUCCESS",
  ERROR: "Error",
  NOT_FOUND: "NOT_FOUND",
  LLM_STATUS: {
    CHATGPT: "ChatGpt",
    LLM: "LLM",
  },
  TG_ENTITY: {
    PROGRAM_STATEMENT: "Program Statement",
    API_SPECIFICATION: "API Specification",
    TESTCODE_GENERATION: "Quick Guide: Testcode Generation",
  },
  LICENSE: {
    UPLOAD_MESSAGE: "License Uploaded Successfully..",
    APIS: {
      upload_api: "post/api/license/upload-license/",
    },
  },
  API_SPECIFICATION_PROMPT: `You are presented with an API endpoint, denoted as "/deploy/rest/deploy/uuid/", which is ingeniously designed to deploy a virtual machine with a specific UUID (which is an image of the VM). This API accepts POST, a type of HTTP method used for interacting with resources on a server. The operation of this API is contingent on a set of parameters, which serve as the inputs that guide its behavior and output. These parameters are detailed in the following list:

  1. count: Count of the virtual machines to be deployed
  2. sync: If true, then wait for deployment to finish for a REST call. By default, it is false.
  3. vnc_password: Password of the VNC console
  4. name: Name of the virtual machine
  5. server_list: List of servers to use for deployment
  6. group_list: List of server groups to use for deployment
  7. mac_list: List of MAC addresses to use for NIC of deployed VMs
  8. tag_list: List of tags to use for tagging machines
  9. deployment_strategy: How we deploy the VM. It is of 4 types: fill_first, equalize, roundrobin, least_round
  10. deploy_start: It is a boolean value that tells after deployment, the machine should be in a running state or not.

  Each parameter plays a crucial role in the operation of the API, influencing how it processes the request and generates a response. Your task is to generate an exhaustive set of test cases to rigorously scrutinize every aspect of the API's functionality, ensuring that it behaves as expected under a wide range of conditions. You need to delve more deeply into the "vnc_password" parameter. Please generate test cases focusing specifically on the "vnc_password" parameter.

  Adhere closely to the following guidelines:
  1. Explore various scenarios for "vnc_password", including edge cases and boundary values.
  2. Provide a mix of valid and invalid test cases for "vnc_password".
  3. Aim for multifariousness in the generated test cases to comprehensively cover the possible behaviors of "count".`,

  PROGRAM_STATEMENT_PROMPT: `this is my program statement
"""
Create a simple calculator. which takes input as number, operator and number separated by space. if the input is valid then give the correct output, else return a FormulaError, which is a custom Exception.
  
Example of invalid input : ‘[1,2] + 3’  output: FromulaError
Example valid input  : ‘1 + 2’   output : 3
  
Constraints:
1) -10**9 <= numbers <= 10**9
2) Operator must be in ('+', '-', '/', '*').
"""`,

  TESTCODE_GENERATION_PROMPT: `
* Enter Test Steps in Input Field:
  - At the bottom of the page, you’ll see an input field.
  - Enter the test steps for the code you want to generate.
  - Remember, the accuracy of the generated code depends on how detailed your input is.

* Click on the Template Icon:
  - To the right of the input field, you’ll find a template icon. Click on it.
  - A pop-up will appear with two fields:
    - Teststeps: Select or upload a sample test code file that your app is using. This file provides the base template for your new code.
    - Testcode: Enter a description of the steps followed in the sample test code you uploaded. These steps should match the logic or flow of the sample code.

* Review Your Inputs:
  - Ensure that all three fields are filled:
  - Input-1 (Sample Test Code)
  - Input-2 (Teststeps of Sample Code)
  - Input-3 (Teststeps for New Code)

* Submit:
  - After all fields are completed, click the Submit button to generate your code.
  - The generated code will be based on the test cases you entered, as well as the sample file and steps you provided.

* Tips for Best Results:
  - Be detailed in Input-3. The more thorough you are, the more accurate the generated code will be.
  - Ensure that the steps in Input-2 accurately represent the test flow in Input-1 for better consistency.
  `,

  API_PARAMS: {
    PATH_PARAMS: "PATH_PARAMS",
    QUERY_PARAMS: "QUERY_PARAMS",
    BODY_PARAMS: "BODY_PARAMS",
    RESPONSE_DATA: "RESPONSE_DATA",
  },

  CUSTOM_STYLES: "modal__container",
  CUSTOM_STYLES_BUTTON: "modal__container disabled-ok",
  TASK_CREATED: ["Created", "Started", "Delegated"],
  TASK_ENDED: ["Finished", "Cancelled", "Failed"],
  TASK_ENDED_FAILED: ["Failed", "Cancelled"],
  INVALID_TYPE: "Please wait for the process to complete",
  CONFIRM_MESSAGE: {
    DOCUMENT: "Your document has been processed successfully",
    VIDEO: "Your video has been processed successfully",
    LINK: "Provided link has been processed successfully",
  },
  CHATBOT_CONVO_TYPES: {
    PDF: "PDF",
    WEBSITE: "Website",
    YOUTUBE: "Youtube",
    LOCAL_VIDEO: "Local Video",
    DRIVE: "Google Drive",
    TEXT: "Text",
  },
  CHATBOT_ICONS: {
    ["PDF"]: faFilePdf,
    ["Website"]: faGlobe,
    ["Youtube"]: faYoutube,
    ["Local Video"]: faVideo,
    ["Google Drive"]: faGoogleDrive,
    ["Text"]: faFile,
    ["Resume Rating"]: faRegFileAlt,
    ["Interview Question"]: TbUserQuestion,
  },
  // constants.js
  LICENSE_CONTENT_TEXT: {
    noContentAvailable: "No content available.",
    standardLicenseHeading: "Standard License",
    featuresHeading: "Features",
    applicationsHeading: "Applications",
    licenseeHeading: "Licensee",
    scheduleHeading: "Schedule for Activation",
    scheduleText:
      "Your license will be activated after the current active license gets expired. For example, if your active license expires on June 25, 2021, the new license will be activated on June 26, 2021.",
    activationHeading: "Activate Now",
    activationText:
      "License will be activated instantly, and you'll lose the current one.",
    buttonText: "Activate",
  },
  RAG: {
    LABELS: {
      TAB: ["Project Information", "RagInfo"],
      ROLE: ["Owner", "Member"],
      TABLE: ["CreatedAt", "Username", "Role"],
      TEMPLATE: "Fetch Template",
    },
    FILE_TYPE: "application/txt",
    TOAST_MESSAGES: {
      save: ["Saving...", "Save"],
      timeOut: "Polling timed out Please try again",
      fetchLatestCodeStarted: "Fetching Latest Code started..",
      fetchTemplateFailure: "Failed to fetch template",
      fetchLatestCodeError: "No Task ID found for the fetch operation.",
      createdResourceError: "No Task ID found for the created resource.",
      createRagTaskCancel: "Task Cancelled. Unable to Create Rag.",
      updateRagResourceError: "Failed to Update RAG Resource.",
      createRagResourceError:
        "Failed to create the RAG Resource. Please try again.",
      updateMemberRoleSuccess: "Member role updated successfully!",
      updateMemberRoleError:
        "Failed to update the member role. Please try again.",
      successUpdate: "Project updated successfully!",
      errorUpdate: "Failed to update the project. Please try again.",
      errorFetchList: "Failed to fetch project list. Please try again.",
      errorFetchDetails: "Failed to fetch project details. Please try again.",
      errorCreate: "Failed to create project.",
      pollTaskfailure: "Failed to poll task status. Please try again.",
      successCreate: "Project Created Successfully",
      successMembersAdded: "Members added successfully.",
      error: "An Unexpected error occurred.",
      memberRemovalError: "Failed to remove member",
      searchMemberFailed: "No members found matching your search criteria",
      fetchUserListError: "An error occurred while fetching the user list",
      fetchProjectDetailsError:
        "An error occurred while fetching the project details.",
      ragDataSuccess: "RAG Resource data loaded successfully.",
      creationStarted: "RAG Resource creation started.",
      RagCreated: "Rag Resource Created Successfully.",
      updationStarted: "Rag Resource update started.",
      fetchLatestCode: "FETCH_LATEST_CODE",
      fetchLatestCodeSuccess:
        "Latest Code Fetched and Task Completed Successfully.",
      fetchLatestCodeFailure: "Task Failed. Unable to Fetch Latest Code.",
      dataUsageFailure: "Failed to load data usage",
      searchFailure: "Invalid response structure or empty data",
      fetchLatestCodeCancel:
        "Task Cancelled. Fetch Latest Code Operation Aborted.",
      fetchRagResource:
        "Failed to fetch RAG resource details. Please try again.",
      chunkdelete: "Chunk deleted Successfully",
      projectdeletion: "Project Deleted Successfully",
      unknownTask: "Unknown Task status.",
      project_name: "Invalid Project Name,",
    },
    TYPE: {
      ZIP: "Zipfile",
      TEXT: "Textfile",
    },
    API_ENDPOINTS: {
      TESTCASE_DATA: "post/api/testcase-data/testcase_data/",
      SEARCH_PROJECT_MEMBERS:
        "get/api/projects/{project_id}/members/?project_member_name={searchTerm}",
      UPDATE_RAG_RESOURCE: "patch/api/rag_resource_operations/",
      CREATE_RAG_RESOURCE: "post/api/rag_resource_operations/",
      QUERY_RAG: "post/api/projects/query_rag/",
      UPDATE_PROJECT_MEMBER_ROLE: "put/api/projects/",
      FETCH_LATEST_CODE: "patch/api/ragresources/",
      LOAD_PROJECT_JSON_DATA: "post/api/ragresources/show_json_file_data/",
      PROJECTS_LIST_USER: "/api/projects/list_user_projects/",
      PROJECTS_LIST: "/api/projects/",
      PROJECT_UPDATE: "patch/api/projects/",
      USER_LIST: "/api/user/list/",
      PROJECT_CREATE: "post/api/projects/",
      UPDATE_USER_PROFILE: "put/api/userprofile/",
      USER_PROFILE: "get/api/userprofile/",
      UPDATE_VALIDATE_DATA: "patch/api/validate_data/validate_data/",
      RAG_CREATION: "post/api/ragresources/create-rag-from-json/",
      POLLING_API: "get/api/rtask/rest/polling/",
      GET_API: "get/api/ragresources/",
      SEARCH_PROJECT: "get/api/projects/",
      SEARCH_PROJECT_LIST_USER: "get/api/projects/list_user_projects/",
      DELETE_PROJECT: "delete/api/projects/",
      DOWNLOAD_TEMPLATE_ENDPOINT:
        "get/api/ragresources/get_rag_template/?resource_type=",
      RAG_INFO_DATA: "get/api/testcases",
      UPDATE_INFO_DATA: "patch/api/testcases",
      ADD_INFO_DATA: "post/api/testcases/",
    },
    LOADER: "loading",
  },
  appTileName: {
    TESTCASE_GENERATION: "Testcase Generation",
    TESTCODE_GENERATION: "Testcode Generation",
    CHATBOT: "Chatbot",
    RESUME_RATING: "Resume Rating",
    INTERVIEW_QUESTION: "Interview Question",
    USER_STORY: "User Story",
    UI_AUTOMATION: "UI Automation",
    COURSE_GENERATION: "Course Generation",
  },

  SAMPLE_FILE_DATA: [
    [
      "testcase_name",
      "testcase_description",
      "testcase_steps",
      "template1_steps",
      "template1_code",
      "template2_steps",
      "template2_code",
      "template3_steps",
      "template3_code",
    ],
    [
      "LXOXF-371",
      "If after initial rekey of a guard point a file is missing it's LDT attribute the user should get an error if they try to access that file.",
      `generated testcode for this api which return the compliance state of my server

- it takes no argument

These are the testcases and their status code
{
{
-  Test the API with valid admin credentials to ensure it returns the compliance widget 
      successfully.
- 'status': 200, 
- 'message': 'Compliance widget retrieved successfully.'
},
{
-Test the API with an invalid admin token to ensure it returns an unauthorized error.
- 'status': 401, 
- 'message': 'Unauthorized access.'
},
{
-Test the API without the Authorization header to ensure it returns an unauthorized error.
- 'status': 401, 
- 'message': 'Authorization header is missing.'
},
{
- Test the API with a non-admin user token to ensure it returns an unauthorized error.
 - 'status': 403, 
- 'message': 'Access denied. Admin privileges required.'
}
}

- API Call:  call config_get_compliance_widget to call the api which we are testing

- Test Assertions:
   - use test_assert.status to test the status code of response

NOTE: make these testcases data driven using pytest.parameterize`,
      "",
      "",
      "",
      "",
      "",
      "",
    ],
    [
      "LXOXF-400",
      "If after initial rekey of a guard point a file is missing it's LDT attribute the user should get an error if they try to access that file.",
      `generated testcode for this api which return the compliance state of my server

- it takes no argument

These are the testcases and their status code
{
{
-  Test the API with valid admin credentials to ensure it returns the compliance widget 
      successfully.
- 'status': 200, 
- 'message': 'Compliance widget retrieved successfully.'
},
{
-Test the API with an invalid admin token to ensure it returns an unauthorized error.
- 'status': 401, 
- 'message': 'Unauthorized access.'
},
{
-Test the API without the Authorization header to ensure it returns an unauthorized error.
- 'status': 401, 
- 'message': 'Authorization header is missing.'
},
{
- Test the API with a non-admin user token to ensure it returns an unauthorized error.
 - 'status': 403, 
- 'message': 'Access denied. Admin privileges required.'
}
}

- API Call:  call config_get_compliance_widget to call the api which we are testing

- Test Assertions:
   - use test_assert.status to test the status code of response

NOTE: make these testcases data driven using pytest.parameterize`,
      "",
      "",
      "",
      "",
      "",
      "",
    ],
    [
      "LXOXF-500",
      "",
      `generated testcode for this api which return the compliance state of my server

- it takes no argument

These are the testcases and their status code
{
{
-  Test the API with valid admin credentials to ensure it returns the compliance widget 
      successfully.
- 'status': 200, 
- 'message': 'Compliance widget retrieved successfully.'
},
{
-Test the API with an invalid admin token to ensure it returns an unauthorized error.
- 'status': 401, 
- 'message': 'Unauthorized access.'
},
{
-Test the API without the Authorization header to ensure it returns an unauthorized error.
- 'status': 401, 
- 'message': 'Authorization header is missing.'
},
{
- Test the API with a non-admin user token to ensure it returns an unauthorized error.
 - 'status': 403, 
- 'message': 'Access denied. Admin privileges required.'
}
}

- API Call:  call config_get_compliance_widget to call the api which we are testing

- Test Assertions:
   - use test_assert.status to test the status code of response

NOTE: make these testcases data driven using pytest.parameterize`,
      `Name: LXOXF-1000
Summary:  Test to be performed  large number of files so rekey will take enough time to make changes to the guard point policy and verify the changes are successfully implemented.
Test Steps:`,
      `#!/usr/bin/python

##############################################################################
# TESTLINK_ID : LXOXF-1000
# TESTCASE    : While guard point being rekeyed make change to access
#             : control rules
##############################################################################

from os.path import join, basename
from product_lib.vte.lib.initialisers.base_initialisation import \\
        BaseInitializeClass
import random
import string
import re
import time
import sys
import os`,
      `Name: LXOXF-1002
Summary: Test to verify LDT guard points with rekey in a suspended state can be disabled, umounted, mounted on reboot, guard point can be enabled, and after guard point is set LDT will automatically resume rekey, rekey will successfully complete and there will be no file corruption.” 
Test Steps:`,
      `#!/usr/bin/python

##############################################################################
# TESTLINK_ID : LXOXF-1002
# TESTCASE    : Suspend rekey, Disable GPs, umount FS, reboot, Enable GPs,
#               Resume rekey
##############################################################################

from os.path import join, basename, dirname
from product_lib.vte.lib.initialisers.base_initialisation import \\
    BaseInitializeClass
import random
import string
import time
import sys`,
      `Name: LXOXF-1005
Summary: If all data delted from a file, then saved (zero'ed out) test to insure this file is given a new IV.
Test Steps:`,
      `#!/usr/bin/python


from product_lib.vte.lib.initialisers.base_initialisation import \\
       BaseInitializeClass
import random
import string
import sys
import time
import os`,
    ],
  ],
};
export default constants;
