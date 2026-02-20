import { faDownload } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useCallback } from "react";
import "./DownloadProvider.scss";
import { Tooltip } from "antd";

const DownloadProvider = ({ children }) => {
  const code = children?.props?.children;

  const downloadHandler = useCallback(() => {
    if (!code) return;

    const blob = new Blob([code], { type: "text/x-python" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "script.py";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  }, [children]);

  return (
    <>
      <div className="download-btn-container">
        <div className="download-btn">
          <Tooltip title="download code">
            <FontAwesomeIcon onClick={downloadHandler} icon={faDownload} />
          </Tooltip>
        </div>
      </div>
    </>
  );
};

export default DownloadProvider;
