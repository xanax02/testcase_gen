import React, { useState } from "react";
import { Table } from "antd";
import "./UserTable.scss";
import { useSelector } from "react-redux";
import { selectIsLoading } from "../../../store/selectors/datausageSelector";
import Spinner from "../../common/Spinner/Spinner";

const UserTable = ({ data = [] }) => {
  const [expandedRow, setExpandedRow] = useState(null);
  const isLoading = useSelector(selectIsLoading);

  const columns = [
    {
      title: "Username",
      dataIndex: "username",
      key: "username",
      render: (text) => (
        <div className="username-cell" title={text}>
          {text}
        </div>
      ),
    },
    {
      title: "ID",
      dataIndex: "id",
      key: "id",
    },
    {
      title: (
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span>Data Usage</span>
        </div>
      ),
      dataIndex: "enabled_apps",
      key: "enabled_apps",
      render: (enabled_apps, record, index) => {
        // If enabled_apps is missing or empty
        if (!enabled_apps || Object.keys(enabled_apps)?.length === 0) {
          return <div>No apps enabled</div>;
        }
    
        return (
          <div>
            <div className="data-usage-header">
              {data?.length > 0 && (
                <span className="limit-type-header">
                  Limit Type :{" "}
                  <strong>
                    {data?.[0]?.limit_type
                      ? data[0].limit_type.charAt(0).toUpperCase() + data[0].limit_type.slice(1)
                      : "N/A"}
                  </strong>
                </span>
              )}
              <a
                className="see-more-link"
                onClick={() => setExpandedRow(expandedRow === index ? null : index)}
              >
                {expandedRow === index ? "See less" : "See more"}
              </a>
            </div>
    
            {expandedRow === index && (
              <div className="data-usage-expanded">
                {Object.entries(enabled_apps ?? {})?.map(([key, value]) => (
                  <div key={key}>
                    {key?.charAt(0)?.toUpperCase() + key?.slice(1)?.toLowerCase()} :{" "}
                    {value ?? "N/A"}
                  </div>
                ))}
              </div>
            )}
          </div>
        );
      }
    }    
  ];

  if (isLoading) {
    return <Spinner text={"Loading..."} />;
  }

  return (
    <div>
      <Table
        className="user-table-container"
        columns={columns}
        dataSource={data}
        pagination={false}
        bordered={false}
      />
    </div>
  );
};

export default UserTable;

