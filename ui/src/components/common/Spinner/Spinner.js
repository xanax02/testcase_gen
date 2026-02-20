import { Spin } from "antd";
import { LoadingOutlined } from "@ant-design/icons";
import "./Spinner.scss";

const Spinner = ({ small, text, color }) => {
  const antIcon = <LoadingOutlined spin className="icon" />;

  return (
    <div
      className={`${!color ? "" : color} spinner`}
      data-testid="spinner-load"
    >
      <Spin indicator={antIcon} data-testid="anticon-loading" />
      {!small && (
        <div className={`loading-font ${color || "default"}`}>
          {text ? text : "Loading"}
        </div>
      )}
    </div>
  );
};

export default Spinner;
