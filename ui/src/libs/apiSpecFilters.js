/* eslint-disable no-unused-vars */
import constants from "../constants";

export const createSpecObj = (obj) => {
  const {
    api_endpoint,
    method,
    description: api_description,
    parameters,
  } = obj;

  const path_params = parameters?.[constants.API_PARAMS.PATH_PARAMS]?.map(
    (item) => {
      return {
        [item.name]: {
          description: item.description,
          required: item.required,
          type: item.type,
        },
      };
    },
  );

  const request_body_data = parameters?.[constants.API_PARAMS.BODY_PARAMS]
    ?.filter((item) => {
      return item.name.trim().length > 0;
    })
    .map((item) => {
      return {
        [item.name]: {
          description: item.description,
          required: item.required,
          type: item.type,
        },
      };
    });

  const query_params = parameters?.[constants.API_PARAMS.QUERY_PARAMS]
    ?.filter((item) => {
      return item.name.trim().length > 0;
    })
    .map((item) => {
      return {
        [item.name]: {
          description: item.description,
          required: item.required,
          type: item.type,
        },
      };
    });

  const response = parameters?.[constants.API_PARAMS.RESPONSE_DATA]
    ?.filter((item) => {
      return item.name.trim().length > 0;
    })
    .map((item) => {
      return {
        [item.name]: {
          description: item.description,
          required: item.required,
          type: item.type,
        },
      };
    });

  return JSON.stringify(
    filterNullVals({
      api_endpoint,
      method,
      api_description,
      path_params,
      request_body_data,
      query_params,
      response,
    }),
    null,
    4,
  );
};

const filterNullVals = (obj) => {
  const newObject = Object.entries(obj).filter(([key, val]) => {
    // Filter out undefined and empty arrays
    if (val === undefined || (Array.isArray(val) && val.length === 0)) {
      return false;
    }

    // Special handling for path_params
    if (key === "path_params" && Array.isArray(val)) {
      // Filter out empty objects from the array
      const filteredArray = val.filter((item) => {
        return (
          typeof item === "object" &&
          item !== null &&
          Object.keys(item).length > 0
        );
      });

      // If after filtering, the array is empty, filter out this key
      if (filteredArray.length === 0) {
        return false;
      }

      // Replace the original array with the filtered one
      obj[key] = filteredArray;
    }

    return true;
  });

  return Object.fromEntries(newObject);
};

export const extractData = (body) => {
  const bodyParam = body.map((bodyItem) => {
    const objKey = Object.keys(bodyItem);
    return {
      name: objKey[0],
      key: objKey[0],
      description: bodyItem[objKey]?.description,
      required: bodyItem[objKey]?.required,
      type: bodyItem[objKey]?.type,
    };
  });
  return bodyParam;
};

export const jsonValidator = (userJson) => {
  try {
    JSON.parse(userJson);
    return true;
  } catch (err) {
    return false;
  }
};

export const createParamsTableData = (params) => {
  return params.map((query) => {
    const objKey = Object.keys(query)[0];
    const queryObj = {
      key: objKey,
      name: objKey,
      description: query[objKey].description,
      required: query[objKey].required,
      type: query[objKey].type,
    };
    return queryObj;
  });
};
