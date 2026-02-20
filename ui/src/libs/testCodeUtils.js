export const sortLLMDataByDefault = (llmData) => {
  if (!Array.isArray(llmData)) return [];
  return [...llmData].sort((a, b) => b.is_default - a.is_default);
};

export const validateJsonKeys = (json) => {
  const allowedKeys = ["testcase_name", "testcase_description", "teststeps"];
  const relevantKeys = ["testcase_name", "testcase_description"];

  const isValidTestCase = (testCase) => {
    if (
      typeof testCase !== "object" ||
      testCase === null ||
      Array.isArray(testCase)
    )
      return false;

    const keys = Object.keys(testCase);

    const hasRelevant = relevantKeys.some((key) => keys.includes(key));
    const allAllowed = keys.every((key) => allowedKeys.includes(key));

    return hasRelevant && allAllowed;
  };

  if (Array.isArray(json)) {
    return json.every(isValidTestCase);
  } else {
    return isValidTestCase(json);
  }
};

export const formatIfJson = (text) => {
  try {
    const parsed = JSON.parse(text);
    return JSON.stringify(parsed, null, 2);
  } catch (e) {
    return text;
  }
};

export const isValidJson = (str) => {
  try {
    JSON.parse(str);
    return true;
  } catch {
    return false;
  }
};

export const popFolderId = (search) => {
  const folderId = search.split("=").pop();
  if (folderId.length > 0) return folderId;
  return null;
};
