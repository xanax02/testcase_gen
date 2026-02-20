export const b64toBlob = (b64Data, content_type, sliceSize = 512) => {
  const byteCharacters = atob(b64Data);
  const byteArrays = [];

  for (let offset = 0; offset < byteCharacters.length; offset += sliceSize) {
    const slice = byteCharacters.slice(offset, offset + sliceSize);

    const byteNumbers = new Array(slice.length);
    for (let i = 0; i < slice.length; i++) {
      byteNumbers[i] = slice.charCodeAt(i);
    }

    const byteArray = new Uint8Array(byteNumbers);
    byteArrays.push(byteArray);
  }

  const blob = new Blob(byteArrays, { type: content_type });
  return blob;
};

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
