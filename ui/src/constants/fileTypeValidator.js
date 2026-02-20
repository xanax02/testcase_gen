export default function typeValidator(file) {
  const validTypes = [
    "application/vnd.ms-excel",
    "text/csv",
    "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  ];
  try {
    return validTypes.includes(file.type);
  } catch (_) {
    return false;
  }
}

export function pdfValidator(file) {
  const validTypes = [
    "application/pdf",
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  ];
  try {
    return validTypes.includes(file.type);
  } catch (_) {
    return false;
  }
}

export function textValidator(file) {
  try {
    return file.type === "text/plain";
  } catch (_) {
    return false;
  }
}

export function videoValidator(file) {
  const videoType = [
    "video/mp4",
    "video/x-msvideo",
    "video/quicktime",
    "video/x-ms-wmv",
    "video/x-flv",
    "video/webm",
    "video/mpeg",
    "video/ogg",
    "video/3gpp",
    "video/x-matroska",
  ];
  try {
    return videoType.includes(file.type);
  } catch (_) {
    return false;
  }
}

export async function licValidator(file) {
  const licExtension = ".lic"; // Extension for .lic files

  // Check if the file has the .lic extension
  if (!file.name.toLowerCase().endsWith(licExtension)) {
    return false;
  }

  // Check if the file is a tar archive by inspecting its content
  const tarSignature = [0x75, 0x73, 0x74, 0x61, 0x72]; // "ustar" signature for tar files

  try {
    // Create a FileReader to read the file content
    const arrayBuffer = await file.arrayBuffer();
    const byteArray = new Uint8Array(arrayBuffer);

    // Check if the tar signature is present at a specific offset (e.g., 257-261)
    const isTarFile = tarSignature.every(
      (byte, i) => byteArray[257 + i] === byte,
    );
    return isTarFile;
  } catch (error) {
    return false; // If reading the file fails, consider it invalid
  }
}

export function tarValidator(file) {
  const tarExtensions = [".tar", ".zip"];

  // Check if the file has a valid extension
  const hasValidExtension = tarExtensions.some((ext) =>
    file.name.toLowerCase().endsWith(ext),
  );

  if (!hasValidExtension) {
    return false;
  }

  // Define the valid MIME types
  const tarMimeTypes = ["application/x-tar", "application/zip"];

  // Validate MIME type
  if (file.type && tarMimeTypes.includes(file.type)) {
    return true;
  }

  return false; // If the MIME type is not valid, return false
}

export function fileType(file) {
  try {
    return file.type || null; // Return file.type or null if undefined
  } catch (_) {
    return null;
  }
}
