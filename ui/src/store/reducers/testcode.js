import {
  SET_STEPS,
  ADD_TEMPLATE,
  REMOVE_TEMPLATE,
  REMOVE_ALL_TEMPLATES,
  ADD_TEST_TEMPLATE_CODE,
  ADD_TEST_TEMPLATE_STEPS,
  FLAG,
  EDIT_TEMPLATE,
  ADD_TEST_TEMPLATE_ID,
  FETCH_TEMPLATE_CLEAR_RESULTS,
  UPDATE_TC_FLAG,
  SET_CODE_MESSAGE_ID,
  SET_CODE_DISABLED,
  REORDER_TEMPLATES,
  ADD_TEMPLATE_TOP, // Import the new action type
  SET_TASKS_IN_QUEUE,
  ADD_TEST_TEMPLATE_NAME,
  SET_TASK_LOADING,
} from "../actiontypes";

const initialState = {
  testcodeSteps: null,
  testcodeTemplates: [],
  testTemplateId: null,
  testTemplateCode: null,
  testTemplateSteps: null,
  testTemplateName: null,
  flag: true,
  add_tc: 0,
  code_message_id: null,
  code_disabled: false,
  tasks_in_queue: null,
  task_loading: false, // boolean which will turn true if tasks are in created or started state
};

const findAndEdit = (state, payload) => {
  const template = state.testcodeTemplates.find(
    (temp) => temp.id === payload.id
  );
  if (template) {
    template.testcode = payload.testcode;
    template.teststeps = payload.teststeps;
    template.template_name = payload.template_name;
    template.source = payload?.source || template?.source;
  }
  return { ...state };
};

export default function (state = initialState, action) {
  const { type, payload } = action;

  switch (type) {
    case SET_STEPS:
      return { ...state, testcodeSteps: payload };

    case SET_TASKS_IN_QUEUE:
      return {
        ...state,
        tasks_in_queue: action.payload,
      };
    case ADD_TEMPLATE:
      return {
        ...state,
        testcodeTemplates: [...state.testcodeTemplates, payload],
      };

    case ADD_TEMPLATE_TOP:
      return {
        ...state,
        testcodeTemplates: [payload, ...state.testcodeTemplates],
      };

    case REMOVE_TEMPLATE:
      return {
        ...state,
        testcodeTemplates: state.testcodeTemplates.filter(
          (template) => template.id != payload
        ),
      };
    case SET_CODE_MESSAGE_ID:
      return { ...state, code_message_id: payload };
    case SET_CODE_DISABLED:
      return { ...state, code_disabled: payload };
    case EDIT_TEMPLATE:
      return findAndEdit(state, payload);

    case REMOVE_ALL_TEMPLATES:
      return { ...state, testcodeTemplates: [] };

    case ADD_TEST_TEMPLATE_ID:
      return { ...state, testTemplateId: payload };

    case ADD_TEST_TEMPLATE_NAME:
      return { ...state, testTemplateName: payload };

    case UPDATE_TC_FLAG:
      return {
        ...state,
        add_tc: action.payload, // Reset polling_status to null
      };
    case ADD_TEST_TEMPLATE_CODE:
      return { ...state, testTemplateCode: payload };

    case ADD_TEST_TEMPLATE_STEPS:
      return { ...state, testTemplateSteps: payload };

    case FLAG:
      return { ...state, flag: !state.flag };

    case FETCH_TEMPLATE_CLEAR_RESULTS:
      return { ...state, testcodeTemplates: [] };

    case REORDER_TEMPLATES: // Handle the reorder action
      return { ...state, testcodeTemplates: payload };

    case SET_TASK_LOADING:
      return { ...state, task_loading: payload };

    default:
      return state;
  }
}
