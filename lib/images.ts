import sharp from "sharp";

const MAX_BYTES = 10 * 1024 * 1024; // 10 MB
const MAX_DIM   = 4000;
const TARGET_DIM = 2400;

const ALLOWED_MIMES = new Set(["image/jpeg", "image/webp", "image/avif"]);

export interface ProcessedImage {
  buffer: Buffer;
  width: number;
  height: number;
  mimeType: "image/webp";
  ext: "webp";
}

export async function validateAndProcessUpload(
  buffer: Buffer,
  mimeType: string
): Promise<ProcessedImage> {
  if (!ALLOWED_MIMES.has(mimeType)) {
    throw new Error("Only JPEG, WebP, and AVIF images are accepted.");
  }
  if (buffer.byteLength > MAX_BYTES) {
    throw new Error("File size exceeds the 10 MB limit.");
  }

  const image = sharp(buffer);
  const meta = await image.metadata();

  if (!meta.width || !meta.height) {
    throw new Error("Could not read image dimensions.");
  }
  if (meta.width > MAX_DIM || meta.height > MAX_DIM) {
    throw new Error(
      `Image dimensions ${meta.width}×${meta.height} exceed the 4000×4000 px limit.`
    );
  }

  // Resize down if either dimension exceeds TARGET_DIM
  const needsResize = meta.width > TARGET_DIM || meta.height > TARGET_DIM;
  const processed = needsResize
    ? image.resize(TARGET_DIM, TARGET_DIM, { fit: "inside", withoutEnlargement: true })
    : image;

  const outputBuffer = await processed.webp({ quality: 85 }).toBuffer();
  const finalMeta = await sharp(outputBuffer).metadata();

  return {
    buffer: outputBuffer,
    width: finalMeta.width ?? meta.width,
    height: finalMeta.height ?? meta.height,
    mimeType: "image/webp",
    ext: "webp",
  };
}
