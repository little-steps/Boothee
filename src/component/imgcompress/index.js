// import { Image } from "react-native-compressor";
// import RNFS from "react-native-fs";

// export const compressImage = async (imageUri) => {
//   const MAX_SIZE_MB = 2;
//   const MAX_SIZE_BYTES = MAX_SIZE_MB * 1024 * 1024;
//   const fileInfo = await RNFS.stat(imageUri.replace("file://", ""));
//   if (Number(fileInfo.size) <= MAX_SIZE_BYTES) {
//     return imageUri;
//   }
//   console.log(fileInfo.size, "++_+_+_+_");

//   const compressedUri = await Image.compress(imageUri, {
//     compressionMethod: "auto",
//     maxWidth: 1280,
//     maxHeight: 1280,
//     quality: 0.8,
//   });
//   const newFileInfo = await RNFS.stat(compressedUri.replace("file://", ""));
//   console.log(newFileInfo.size, "++_+_+_+_");
//   if (Number(newFileInfo.size) > MAX_SIZE_BYTES) {
//     const smallerUri = await Image.compress(imageUri, {
//       compressionMethod: "manual",
//       quality: 0.6,
//       maxWidth: 1000,
//       maxHeight: 1000,
//     });
//     return smallerUri;
//   }

//   return compressedUri;
// };

import RNFS from "react-native-fs";
import { Image } from "react-native-compressor";

export const compressImage = async (imageUri) => {
  const MAX_SIZE_MB = 2;
  const MAX_SIZE_BYTES = MAX_SIZE_MB * 1024 * 1024;

  // Clean URI for RNFS
  const cleanUri = imageUri.replace("file://", "");
  let fileInfo = await RNFS.stat(cleanUri);
  if (!fileInfo || !fileInfo.isFile()) {
    throw new Error("File does not exist at provided URI");
  }

  if (fileInfo.size <= MAX_SIZE_BYTES) {
    return imageUri; // already small enough
  }

  // Start values
  let quality = 0.9; // 0–1 for react-native-compressor
  let width = 1920;
  let height = 1920;

  while (quality >= 0.3) {
    const compressedUri = await Image.compress(imageUri, {
      compressionMethod: "manual",
      quality,
      maxWidth: width,
      maxHeight: height,
    });

    const newFileInfo = await RNFS.stat(compressedUri.replace("file://", ""));

    if (newFileInfo.size <= MAX_SIZE_BYTES) {
      return compressedUri;
    }

    quality -= 0.1; // decrease by 10%
  }

  // Step 2: If still too big, reduce dimensions
  while (width > 800 && height > 800) {
    width = Math.floor(width * 0.8);
    height = Math.floor(height * 0.8);

    const compressedUri = await Image.compress(imageUri, {
      compressionMethod: "manual",
      quality: 0.3, // lowest acceptable quality
      maxWidth: width,
      maxHeight: height,
    });

    const newFileInfo = await RNFS.stat(compressedUri.replace("file://", ""));

    if (newFileInfo.size <= MAX_SIZE_BYTES) {
      return compressedUri;
    }
  }

  // Step 3: Last fallback — smallest size
  const finalCompressed = await Image.compress(imageUri, {
    compressionMethod: "manual",
    quality: 0.3,
    maxWidth: 800,
    maxHeight: 800,
  });

  return finalCompressed;
};
