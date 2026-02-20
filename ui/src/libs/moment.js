import moment from "moment";

export const calculateTimeAgo = (time) => {
  const present = moment();
  const created_at = moment(time);

  const diffInSeconds = present.diff(created_at, "seconds");
  const diffInMinutes = present.diff(created_at, "minutes");
  const diffInHours = present.diff(created_at, "hours");
  const diffInDays = present.diff(created_at, "days");

  if (diffInSeconds < 60) {
    if (diffInSeconds <= 0) {
      return "0 second ago";
    }
    if (diffInSeconds === 1) {
      return "1 second ago";
    }
    return `${diffInSeconds} seconds ago`;
  } else if (diffInMinutes < 60) {
    if (diffInMinutes === 1) {
      return "1 minute ago";
    }
    return `${diffInMinutes} minutes ago`;
  } else if (diffInHours < 24) {
    if (diffInHours === 1) {
      return "1 hour ago";
    }
    return `${diffInHours} hours ago`;
  } else {
    if (diffInDays <= 1) {
      return `${diffInDays} day ago`;
    } else {
      return `${diffInDays} days ago`;
    }
  }
};

export const formatDate = (date) => {
  try {
    // Validate the 'date' input
    if (
      !date ||
      !moment(
        date,
        [moment.ISO_8601, "YYYY-MM-DD", "MM-DD-YYYY"],
        true
      ).isValid()
    ) {
      throw new Error("Invalid or missing date format");
    }

    // Parse the date
    const parsedDate = moment(date);

    // Format the date
    return parsedDate.format("MMMM D, YYYY");
  } catch (error) {
    // Log the error for debugging (optional)

    // Return an empty string for invalid input
    return "";
  }
};
