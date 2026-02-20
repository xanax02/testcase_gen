const moment = require("moment");

function formatLicenseDate(status, date, expiry_date) {
  try {
    // Validate 'date' input
    if (!date || !moment(date, moment.ISO_8601, true).isValid()) {
      throw new Error("Invalid or missing date format");
    }

    const dateStr = moment(date);

    // Validate 'expiry_date' input
    let expiryDateStr = null;
    if (expiry_date) {
      if (moment(expiry_date, moment.ISO_8601, true).isValid()) {
        expiryDateStr = moment(expiry_date);
      } else {
        throw new Error("Invalid expiry date format");
      }
    }

    // Handle different license statuses
    if (
      status === "installed" ||
      status === "expired" ||
      status === "deactivated"
    ) {
      const formattedDate = dateStr.format("MMMM D, YYYY");
      return `Added on ${formattedDate}`;
    } else if (expiryDateStr) {
      const today = moment();
      const daysUntilExpiry = expiryDateStr.diff(today, "days");

      if (daysUntilExpiry > 0) {
        return `Expires in ${daysUntilExpiry} days`;
      } else if (daysUntilExpiry === 0) {
        return "Expires today";
      } else {
        return "Expired";
      }
    } else {
      return "Expiry date not provided";
    }
  } catch (error) {
    // Return an empty string instead of the error message
    return "";
  }
}

// Export the function
module.exports = formatLicenseDate;
