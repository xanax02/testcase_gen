export const formatFileSize = (sizeInBytes) => {
  const KB = 1024;
  const MB = KB * KB;

  if (sizeInBytes < KB) {
    return sizeInBytes + " B";
  } else if (sizeInBytes < MB) {
    return (sizeInBytes / KB).toFixed(2) + " KB";
  } else {
    return (sizeInBytes / MB).toFixed(2) + " MB";
  }
};
