import React, { useState, useEffect } from "react";
import { Select, ConfigProvider } from "antd";
import { DownOutlined } from "@ant-design/icons";
import { useDispatch } from "react-redux";
import "./DropDown.scss";
import Spinner from "../Spinner/Spinner";
import { setAPISpecFirstRender } from "../../../store/actions/apiSpecAction";

const DropDown = (props) => {
  const {
    prefix_icon,
    placeholder,
    dataSetter,
    dataLoader,
    menuItems,
    selectedItem,
    disabled,
    entityText,
  } = props;

  const dispatch = useDispatch();
  const { Option } = Select;

  const [selectedValue, setSelctedValue] = useState(
    selectedItem ? selectedItem : null
  );

  const [dropdownVisible, setDropdownVisible] = useState(false);

  // useEffect(() => {
  //   setSelctedValue(selectedItem);
  // }, [selectedItem]);

  useEffect(() => {
    if (selectedItem) {
      if (dataSetter) {
        dispatch(dataSetter({ ...selectedItem }));
      }
    }
  }, [selectedValue]);

  // on Clicking dropdown it'll fetch options form backend and dispatch action for available options
  // dispatcher thunk cnotains middleware which will fetch options and after that dispaches action to updatae state for available options
  const toggleDropdownState = () => {
    setDropdownVisible((dropdownVisible) => !dropdownVisible);
  };

  const handleDropdownClick = () => {
    if (!selectedItem?.id) {
      if (dataLoader) {
        dispatch(setAPISpecFirstRender(false));
        dispatch(dataLoader());
      }
    }
    toggleDropdownState();
  };
  const handleAssistantIconClick = () => {
    // eventlistner when user clicks on bot icon
    toggleDropdownState();
  };

  const handleChange = (value) => {
    const dropownObject = menuItems.find((item) => item.title === value);
    dispatch(dataSetter({ ...dropownObject }));
    setSelctedValue(dropownObject);
    dispatch(setAPISpecFirstRender(false));
  };

  return (
    <>
      <div className="dropdown__info_container">
        <span className="dropdown__info_header">{entityText}</span>
      </div>
      <ConfigProvider
        theme={{
          token: {
            colorPrimaryHover: "#e7e8ee",
            colorBorder: "#e7e8ee",
            colorText: "#757575",
            colorPrimary: "#e7e8ee",
            fontSize: "1rem",
            colorTextPlaceholder: "#757575",
          },
          components: {
            Select: {
              optionFontSize: "1rem",
              optionSelectedColor: "#333333",
              optionSelectedFontWeight: "400",
              optionSelectedBg: "#E2D8FF",
              selectorBg: "#f9f9fb",
              optionPadding: ".5rem 1rem",
            },
          },
        }}
      >
        <div className="select__wrapper">
          {prefix_icon && (
            <span
              className="prefix-icon__wrapper"
              onClick={handleAssistantIconClick}
            >
              {prefix_icon}
            </span>
          )}
          <Select
            disabled={disabled}
            placeholder={placeholder ? placeholder : "Select an input"}
            onClick={handleDropdownClick}
            onChange={handleChange}
            value={
              selectedItem && (selectedItem.title || selectedItem.llm_model)
            }
            open={dropdownVisible}
            onBlur={() => setDropdownVisible(false)}
            className={
              prefix_icon
                ? "dropdown-select__container prefix__icon"
                : "dropdown-select__container"
            }
            suffixIcon={<DownOutlined className="ant-select-suffix" />}
          >
            {menuItems &&
              menuItems.map((item) => {
                const isInactive = item.status === "active"; // true if explicitly inactive
                const isDisabled = !isInactive;

                return (
                  <Option
                    key={item.title}
                    value={item.title}
                    label={item.value}
                    disabled={isDisabled}
                  >
                    {item.title}
                  </Option>
                );
              })}

            {!menuItems && (
              <Option disabled={true} value={""} label={""}>
                <div className="dropdown-spinner__container">
                  <Spinner small={true} />
                </div>
              </Option>
            )}
          </Select>
        </div>
      </ConfigProvider>
    </>
  );
};

export default DropDown;
