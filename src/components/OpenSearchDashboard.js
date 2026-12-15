import React from "react";

/* eslint-disable */
function OpenSearchDashboard(props) {
  // origin keeps the scheme and port, so it also works on the http dev server
  const currentOrigin = window.location.origin;
  const openSearchBaseRootPath =
    process.env.OPENSEARCH_PROXY_ROOT ?? "opensearch";
  const dashboardUrl = props.dashboardUrl;
  return (
    <iframe
      src={`${currentOrigin}/${openSearchBaseRootPath}/${dashboardUrl}`}
      title="OpenSearch Dashboard" // Add a unique title property
      // Fills the page below the header, so the dashboard's own controls (time range, refresh) stay visible
      style={{ display: "block", width: "100%", height: "calc(100vh - 120px)", border: "none" }}
      allow="same-origin allow-scripts"
    />
  );
}

export default OpenSearchDashboard;
