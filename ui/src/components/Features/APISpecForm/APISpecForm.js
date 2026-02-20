/* eslint-disable no-unused-vars */
import React, { useState, useEffect } from "react";
import Anchor from "antd/es/anchor/Anchor";
import { ConfigProvider } from "antd";
import FormData from "../../common/FormData/FormData";
import RawJson from "../../common/RawJson/RawJson";
import { useDispatch } from "react-redux";
import { setAPISpecInputType } from "../../../store/actions/apiSpecAction";
import "./APISpecForm.scss";

const APISpecForm = () => {
  const [selectedAnchor, setSelectedAnchor] = useState("form-data");

  const dispatch = useDispatch();

  useEffect(() => {
    if (selectedAnchor === "form-data") {
      dispatch(setAPISpecInputType("FORM"));
    } else {
      dispatch(setAPISpecInputType("JSON"));
    }
  }, [selectedAnchor]);

  const clickHandler = (event) => {
    event.preventDefault();
    const selectedhref = event.target.href.substring(
      event.target.href.lastIndexOf("/") + 1,
    );
    setSelectedAnchor(selectedhref);
  };

  return (
    <>
      <ConfigProvider
        theme={{
          token: {
            colorPrimary: "#7453C8",
          },
          components: {
            Anchor: {
              linkPaddingInlineStart: 16,
            },
          },
        }}
      >
        <Anchor
          direction="horizontal"
          showInkInFixed={true}
          onClick={clickHandler}
          className="anchor__container"
          items={[
            {
              key: "form-data",
              href: "form-data",
              title: "Form Data",
            },
            {
              key: "raw-data",
              href: "raw-data",
              title: "Raw Data",
            },
          ]}
        />
        <div className="api-data__container">
          {selectedAnchor === "form-data" ? (
            <div id="" className="form-data">
              <FormData />
            </div>
          ) : (
            <div className="raw-json">
              <RawJson />
            </div>
          )}
        </div>
      </ConfigProvider>
    </>
  );
};

export default APISpecForm;
