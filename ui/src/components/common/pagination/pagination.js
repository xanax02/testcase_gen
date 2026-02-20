import React from "react";
import { Pagination, ConfigProvider } from "antd";

const PaginationComponent = ({
  totalItems, // Total number of items to paginate
  pageSize, // Number of items per pag
  currentPage, // Current page number
  showSizeChanger = false, // Control the visibility of page size changer
  onPageChange, // Callback function for handling page change
}) => {
  return (
    <ConfigProvider
      theme={{
        token: {
          // Your global tokens for pagination or other components
          colorPrimary: "#E5E7EB", // Customize the primary color (for active page hover, etc.)
          colorText: "#6B7280", // Customize the text color
          colorTextDisabled: "#6B7280", // Customize the disabled text color
          borderRadius: "50%", // Circular shape for pagination
          borderColor: "#E5E7EB", // Border color for pagination
          controlHeight: 40, // Control the height of pagination items
          controlOutline: "#6B7280",
        },
      }}
    >
      <Pagination
        defaultCurrent={currentPage}
        total={totalItems} // Total number of items (to show 10 pages)
        pageSize={pageSize} // Number of items per page (to ensure 10 pages)
        showSizeChanger={showSizeChanger} // Disable the page size changer dropdown
        responsive={true}
        onChange={onPageChange}
      />
    </ConfigProvider>
  );
};
export default PaginationComponent;
