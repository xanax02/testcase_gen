import React, { useState, useEffect, useMemo, useCallback } from "react";
import {
  Input,
  Select,
  Button,
  Form,
  Typography,
  message,
  Tooltip,
  Radio,
} from "antd";
import { useDispatch, useSelector } from "react-redux";
import {
  selectDetails,
  selectMembersRole,
  selectProjectRagLoading,
  selectUploadedTextFile,
  selectUploadedZipFile,
} from "../../store/selectors/RagSelectors";
import {
  updateRagResource,
  createRagResource,
  fetchLatestCode,
  downlaodRagTemplate,
  setRagLoading,
} from "../../store/actions/RagActions";
import FileDragger from "../../components/chatbot-feature/FileDragger/FileDragger";
import "./RagResourceCollapsable.scss";
import constants from "../../constants/index";
import { callToast } from "../common/Toast/toastHelper";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCircleInfo,
  faFileArrowDown,
} from "@fortawesome/free-solid-svg-icons";

const RagResourcesCollapsible = ({ ragResource, projectDetails }) => {
  const { TextArea } = Input;
  const dispatch = useDispatch();
  const details = useSelector(selectDetails)?.id;
  const project_status = useSelector(selectDetails)?.status;
  const userRole = useSelector(selectMembersRole);
  // WIP /////////////////////////////////// rag loding change
  const ragLoading = useSelector(selectProjectRagLoading)[
    projectDetails?.porject
  ];
  const permissions = projectDetails?.rag_update;
  const isReadOnly = useMemo(() => {
    if (permissions === 0) {
      return true;
    }
    if (permissions === 1) {
      return userRole !== "Owner";
    }
    return false;
  }, [permissions, userRole, projectDetails]);
  const [update_collection, setCollection] = useState(
    ragResource?.update_collection || false
  );

  const resourceId = ragResource?.id || "";
  const [repoUrl, setRepoUrl] = useState(ragResource?.repo_url || "");
  const [subdirectory, setSubdirectory] = useState(
    ragResource?.subdirectory_path || ""
  );
  const [resourceType, setResourceType] = useState(
    ragResource?.resource_type || constants.PLACEHOLDER.resource_type.Gitlab
  );
  const [accessType, setAccessType] = useState(
    ragResource?.access_type || constants.PLACEHOLDER.access_type.token
  );
  const [gitlabId, setGitlabId] = useState(ragResource?.access_token || "");
  const [userId, setUserId] = useState(ragResource?.username || "");
  const [password, setPassword] = useState(ragResource?.password || "");
  const [collectionCount] = useState(ragResource?.collection_count || 0);
  const [isSaving, setIsSaving] = useState(false);
  const [isChanged, setIsChanged] = useState(false);
  const [error, setError] = useState("");
  const textFile = useSelector(selectUploadedTextFile);

  const zipFile = useSelector(selectUploadedZipFile);
  const [separator, setSeparator] = useState("");

  useEffect(() => {
    if (ragResource && !isChanged && project_status === "processed") {
      setRepoUrl(ragResource.repo_url || "");
      setSubdirectory(ragResource.subdirectory_path || "");
      setAccessType(
        ragResource.access_type || constants.PLACEHOLDER.access_type.token
      );
      setGitlabId(ragResource.access_token || "");
      setUserId(ragResource.username || "");
      setPassword(ragResource.password || "");
      setResourceType(
        ragResource.resource_type || constants.PLACEHOLDER.resource_type.Gitlab
      );
      setCollection(ragResource.update_collection || false);
    }
  }, [ragResource, isChanged, project_status]);

  useEffect(() => {
    // Clear separator only if the resourceType is not 'Textfile'
    if (resourceType !== constants.PLACEHOLDER.resource_type.Textfile) {
      setSeparator("");
    }
  }, [resourceType]);

  const hasChanges = useMemo(() => {
    return (
      repoUrl !== (ragResource?.repo_url || "") ||
      subdirectory !== (ragResource?.subdirectory_path || "") ||
      accessType !== (ragResource?.access_type || "token") ||
      gitlabId !== (ragResource?.access_token || "") ||
      userId !== (ragResource?.username || "") ||
      password !== (ragResource?.password || "") ||
      resourceType !== (ragResource?.resource_type || "") ||
      update_collection !== (ragResource?.update_collection || false) ||
      zipFile !== null ||
      textFile !== null
    );
  }, [
    repoUrl,
    subdirectory,
    accessType,
    gitlabId,
    userId,
    password,
    resourceType,
    zipFile,
    textFile,
    ragResource,
    update_collection,
  ]);

  const areRequiredFieldsFilled = useMemo(() => {
    if (resourceType === constants.PLACEHOLDER.resource_type.Textfile) {
      return !!zipFile && !!separator && separator.trim() !== "";
    } else if (resourceType === constants.PLACEHOLDER.resource_type.Zipfile) {
      return !!zipFile;
    } else {
      // For Gitlab/Github/Bitbucket
      const isRepoUrlValid = !!repoUrl?.trim();
      const isAccessValid =
        accessType === constants.PLACEHOLDER.access_type.token
          ? !!gitlabId?.trim()
          : !!userId?.trim() && !!password?.trim();

      return isRepoUrlValid && isAccessValid;
    }
  }, [
    resourceType,
    zipFile,
    separator,
    repoUrl,
    accessType,
    gitlabId,
    userId,
    password,
  ]);

  const updateIsChanged = useCallback(() => {
    setIsChanged((prev) => (prev !== hasChanges ? hasChanges : prev));
  }, [hasChanges]);

  useEffect(() => {
    updateIsChanged();
  }, [updateIsChanged]);

  const handleSave = async () => {
    setError(""); // Clear previous error messages
    // dispatch(setRagLoading(details, true));

    // Validate form fields based on resourceType and accessType
    if (resourceType === constants.PLACEHOLDER.resource_type.Textfile) {
      if (!zipFile) {
        setError(constants.PLACEHOLDER.required.zip);
        return;
      }
      if (!separator || separator.trim() === "") {
        setError(constants.PLACEHOLDER.required.seperator);
        return;
      }
    } else if (resourceType === constants.PLACEHOLDER.resource_type.Zipfile) {
      if (!zipFile) {
        setError(constants.PLACEHOLDER.required.zip);
        return;
      }
    } else {
      if (!repoUrl?.trim()) {
        setError(constants.PLACEHOLDER.required.url);
        return;
      }
      if (
        accessType === constants.PLACEHOLDER.access_type.token &&
        !gitlabId?.trim()
      ) {
        setError(constants.PLACEHOLDER.required.access_token);
        return;
      }
      if (accessType === constants.PLACEHOLDER.access_type.credentials) {
        if (!userId?.trim()) {
          setError(constants.PLACEHOLDER.required.username);
          return;
        }
        if (!password?.trim()) {
          setError(constants.PLACEHOLDER.required.password);
          return;
        }
      }
    }

    setIsSaving(true); // Indicate saving state

    try {
      // Ensure ragResource is defined before accessing its properties
      const previousUpdateCollection = ragResource?.update_collection ?? false;

      // Prepare data payload
      const data = {
        ProjectId: details,
        resourceType,
        repoUrl:
          resourceType !== constants.PLACEHOLDER.resource_type.Textfile
            ? repoUrl
            : undefined,
        subdirectoryPath:
          resourceType !== constants.PLACEHOLDER.resource_type.Textfile
            ? subdirectory
            : undefined,
        accessType:
          resourceType !== constants.PLACEHOLDER.resource_type.Textfile
            ? accessType
            : undefined,
        accessToken:
          accessType === constants.PLACEHOLDER.access_type.token
            ? gitlabId
            : undefined,
        username:
          accessType === constants.PLACEHOLDER.access_type.credentials
            ? userId
            : undefined,
        password:
          accessType === constants.PLACEHOLDER.access_type.credentials
            ? password
            : undefined,
        zipFile:
          resourceType === constants.PLACEHOLDER.resource_type.Textfile ||
          resourceType === constants.PLACEHOLDER.resource_type.Zipfile
            ? zipFile
            : undefined,
        textFile: textFile || undefined,
        separator: separator || undefined,
        update_collection:
          update_collection !== previousUpdateCollection
            ? update_collection
            : false, // Ensure safe comparison
      };

      // Dispatch appropriate action
      if (ragResource) {
        //  dispatch(setRagLoading(details, true));
        await dispatch(updateRagResource(resourceId, data));
        // dispatch(setRagLoading(details, false));
      } else {
        // dispatch(setRagLoading(details, true));
        await dispatch(createRagResource(data));
        // dispatch(setRagLoading(details, false));
      }
    } catch (error) {
      callToast(
        {
          title: constants.ERROR,
          description: error.message || constants.RAG.TOAST_MESSAGES.error,
        },
        constants.SUCCESS_TOAST
      );
    } finally {
      dispatch(setRagLoading(details, false));
      setIsSaving(false); // Reset saving state
    }
  };

  // Handle Fetch Latest Code
  const handleFetchLatestCode = () => {
    // dispatch(setRagLoading(details, true));
    try {
      if (ragResource?.id) {
        try {
          dispatch(fetchLatestCode(ragResource.id));
        } catch (error) {
          message.error("Error fetching latest code. Please try again later.");
        }
      } else {
        message.warning(
          "No RAG Resource ID available for fetching the latest code."
        );
      }
    } catch (err) {
      message.error(err);
    }
  };

  //template download handler
  const templateDownloadHandler = (resourceType) => {
    dispatch(downlaodRagTemplate(resourceType));
  };

  return (
    <div className="rag-resources-collapsible">
      <div className="rag-info-header">
        <h2 className="rag-info-heading">Rag Resources</h2>
      </div>
      {project_status === "processed" && ragResource && (
        <div className="rag-resource-banner">
          <div className="banner-icon">
            <FontAwesomeIcon icon={faCircleInfo} />
          </div>
          <div className="banner-info">
            {/* text */}
            <div className="info-title">Existing RAG Data Found</div>
            <div className="info-description">
              You can choose to update the existing data or create a new RAG
              instance for this project.
            </div>
          </div>
        </div>
      )}
      {project_status === "un-processed" && ragResource && (
        <div className="rag-resource-banner-warning">
          <div className="banner-icon-warning">
            <FontAwesomeIcon icon={faCircleInfo} />
          </div>
          <div className="banner-info-warning">
            <div className="info-title-warning">
              Existing RAG Data Found in Database
            </div>
            <div className="info-description-warning">
              RAG data is present in the database, but the collection has not
              been updated with it. Please update to ensure data consistency.
            </div>
          </div>
        </div>
      )}
      {project_status === "failed" && ragResource && (
        <div className="rag-resource-banner-error">
          <div className="banner-icon-error">
            <FontAwesomeIcon icon={faCircleInfo} />
          </div>
          <div className="banner-info-error">
            <div className="info-title-error">RAG Creation Failed</div>
            <div className="info-description-error">
              There was a problem while creating the RAG for this project.
              Please try creating it again.
            </div>
          </div>
        </div>
      )}
      <Form layout="vertical">
        <div className="form-input-fields">
          <Form.Item className="rag-form">
            <div className="rag-form-count">
              <span>Collection Count : {collectionCount}</span>
            </div>
          </Form.Item>

          {project_status === "processed" && ragResource && (
            <Form.Item label="Choose Actions">
              <Radio.Group
                value={update_collection}
                onChange={(e) => setCollection(e.target.value)}
                disabled={ragLoading || isReadOnly}
              >
                <Radio value={true}>Update Existing Rag</Radio>
                <Radio value={false}>Create New Rag </Radio>
              </Radio.Group>
            </Form.Item>
          )}

          <Form.Item
            label={
              <span>
                Resource Type<span className="mandatory"> *</span>
              </span>
            }
          >
            <Select
              value={resourceType}
              onChange={(value) => {
                setResourceType(value);
                setError("");
              }}
              disabled={
                ragLoading ||
                (project_status === "processed" && ragResource) ||
                isReadOnly
              }
              data-testid="resource-type-select"
            >
              <Select.Option
                value={constants.PLACEHOLDER.resource_type.Gitlab}
                data-testid="resource-type-gitlab"
              >
                Gitlab
              </Select.Option>
              <Select.Option
                value={constants.PLACEHOLDER.resource_type.Textfile}
                data-testid="resource-type-textfile"
              >
                Text File
              </Select.Option>
              <Select.Option
                value={constants.PLACEHOLDER.resource_type.Zipfile}
                data-testid="resource-type-zipfile"
              >
                Zip File
              </Select.Option>
              <Select.Option
                value={constants.PLACEHOLDER.resource_type.github}
                disabled
              >
                GitHub
              </Select.Option>
              <Select.Option
                value={constants.PLACEHOLDER.resource_type.bitbucket}
                disabled
              >
                BitBucket
              </Select.Option>
            </Select>
          </Form.Item>
          {resourceType === constants.PLACEHOLDER.resource_type.Zipfile && (
            <Form.Item
              label={
                <>
                  <span>
                    Upload Zip File<span className="mandatory"> *</span>
                  </span>
                  <Tooltip title="Download the template file to view an example of the required upload format.">
                    <FontAwesomeIcon
                      icon={faFileArrowDown}
                      className="zipfile-download-option"
                      onClick={() => templateDownloadHandler("zip_file")}
                    />
                  </Tooltip>
                </>
              }
            >
              <FileDragger
                type="zipFile"
                disabled={ragLoading || isReadOnly}
                data-testid="zipfile-uploader"
              />
            </Form.Item>
          )}

          {resourceType !== constants.PLACEHOLDER.resource_type.Zipfile &&
            resourceType !== constants.PLACEHOLDER.resource_type.Textfile && (
              <>
                <Form.Item
                  label={
                    <span>
                      Repo URL<span className="mandatory"> *</span>
                    </span>
                  }
                >
                  <Tooltip
                    title={
                      ragResource?.repo_url
                        ? constants.PLACEHOLDER.url_edit
                        : ""
                    }
                  >
                    <Input
                      placeholder={constants.PLACEHOLDER.repo_url}
                      value={repoUrl}
                      onChange={(e) => {
                        setRepoUrl(e.target.value);
                        setError("");
                      }}
                      disabled={ragLoading || isReadOnly}
                    />
                  </Tooltip>
                </Form.Item>

                {resourceType !==
                  constants.PLACEHOLDER.resource_type.Gitlab && (
                  <Form.Item
                    label={
                      <>
                        <span>Upload Text File (Optional)</span>
                        <Tooltip title="Download the template file to view an example of the required upload format.">
                          <FontAwesomeIcon
                            icon={faFileArrowDown}
                            className="zipfile-download-option"
                            onClick={() => templateDownloadHandler("text_file")}
                          />
                        </Tooltip>
                      </>
                    }
                  >
                    <FileDragger
                      type="textFile"
                      data-testid="textfile-uploader"
                      disabled={isReadOnly}
                    />
                  </Form.Item>
                )}

                {resourceType !==
                  constants.PLACEHOLDER.resource_type.Gitlab && (
                  <Form.Item label="Separator">
                    <TextArea
                      id="separator-input"
                      value={separator}
                      placeholder={constants.PLACEHOLDER.separator}
                      onChange={(e) => {
                        setSeparator(e.target.value);
                        setError("");
                      }}
                      disabled={!textFile || isReadOnly}
                      autoSize={{ minRows: 2, maxRows: 6 }}
                    />
                  </Form.Item>
                )}

                <Form.Item label="Subdirectory">
                  <Input
                    placeholder={constants.PLACEHOLDER.sub_dir}
                    value={subdirectory}
                    onChange={(e) => {
                      setSubdirectory(e.target.value);
                      setError("");
                    }}
                    disabled={ragLoading || isReadOnly}
                  />
                </Form.Item>

                <Form.Item
                  label={
                    <span>
                      Access Credential Type
                      <span className="mandatory"> *</span>
                    </span>
                  }
                >
                  <Select
                    value={accessType}
                    onChange={(value) => {
                      setAccessType(value);
                      setError("");
                    }}
                    disabled={ragLoading || isReadOnly}
                  >
                    <Select.Option
                      value={constants.PLACEHOLDER.access_type.token}
                    >
                      Access Token
                    </Select.Option>
                    <Select.Option
                      value={constants.PLACEHOLDER.access_type.credentials}
                    >
                      User Credentials
                    </Select.Option>
                  </Select>
                </Form.Item>

                {accessType === constants.PLACEHOLDER.access_type.token && (
                  <Form.Item
                    label={
                      <span>
                        Access Token<span className="mandatory"> *</span>
                      </span>
                    }
                  >
                    <Input
                      placeholder={constants.PLACEHOLDER.access_token}
                      value={gitlabId}
                      onChange={(e) => {
                        setGitlabId(e.target.value);
                        setError("");
                      }}
                      disabled={ragLoading || isReadOnly}
                    />
                  </Form.Item>
                )}

                {accessType ===
                  constants.PLACEHOLDER.access_type.credentials && (
                  <>
                    <Form.Item
                      label={
                        <span>
                          Username<span className="mandatory"> *</span>
                        </span>
                      }
                    >
                      <Input
                        placeholder={constants.PLACEHOLDER.username}
                        value={userId}
                        onChange={(e) => {
                          setUserId(e.target.value);
                          setError("");
                        }}
                        disabled={ragLoading || isReadOnly}
                      />
                    </Form.Item>
                    <Form.Item
                      label={
                        <span>
                          Password<span className="mandatory"> *</span>
                        </span>
                      }
                    >
                      <Input.Password
                        placeholder={constants.PLACEHOLDER.password}
                        value={password}
                        onChange={(e) => {
                          setPassword(e.target.value);
                          setError("");
                        }}
                        disabled={ragLoading || isReadOnly}
                      />
                    </Form.Item>
                  </>
                )}
              </>
            )}

          {resourceType === "Textfile" && (
            <div className="rag-text-file-uploader">
              <div className="text-file-upload">
                <Form.Item
                  className="file-dragger"
                  label={
                    <>
                      <span>
                        Upload Zip File<span style={{ color: "red" }}> *</span>
                      </span>
                      <Tooltip title="Download the template file to view an example of the required upload format.">
                        <FontAwesomeIcon
                          icon={faFileArrowDown}
                          className="zipfile-download-option"
                          onClick={() => templateDownloadHandler("zip_file")}
                        />
                      </Tooltip>
                    </>
                  }
                >
                  <FileDragger
                    type="zipFile"
                    disabled={ragLoading || isReadOnly}
                    data-testid="zipfile-uploader"
                  />
                </Form.Item>

                {/* <Form.Item label="Upload Text File (Optional)"> */}
                <Form.Item
                  className="file-dragger"
                  label={
                    <>
                      <span>Upload Text File (Optional)</span>
                      <Tooltip title="Download the template file to view an example of the required upload format.">
                        <FontAwesomeIcon
                          icon={faFileArrowDown}
                          className="zipfile-download-option"
                          onClick={() => templateDownloadHandler("text_file")}
                        />
                      </Tooltip>
                    </>
                  }
                >
                  <FileDragger
                    type="textFile"
                    disabled={ragLoading || isReadOnly}
                    data-testid="textfile-uploader"
                  />
                </Form.Item>
              </div>

              <Form.Item label="Separator">
                <Input
                  value={separator}
                  placeholder="Enter separator for the text file"
                  onChange={(e) => setSeparator(e.target.value)}
                  disabled={isReadOnly}
                />
              </Form.Item>
            </div>
          )}
          {error && (
            <Form.Item>
              <Typography.Text type="danger">{error}</Typography.Text>
            </Form.Item>
          )}
        </div>

        <div className="rag-form-actions">
          {resourceType === constants.PLACEHOLDER.resource_type.Gitlab &&
            ragResource?.resource_type ===
              constants.PLACEHOLDER.resource_type.Gitlab && (
              <Button
                className="button_class fetch-button"
                onClick={handleFetchLatestCode}
                loading={isSaving}
                disabled={
                  ragLoading ||
                  !ragResource?.id ||
                  !areRequiredFieldsFilled ||
                  isReadOnly
                }
              >
                Fetch Latest Code
              </Button>
            )}
          <Button
            className="button_class"
            onClick={handleSave}
            disabled={
              !isChanged || ragLoading || !areRequiredFieldsFilled || isReadOnly
            }
            loading={isSaving}
          >
            Save
          </Button>
        </div>
      </Form>
    </div>
  );
};

export default RagResourcesCollapsible;
