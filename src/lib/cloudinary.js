import { v2 as cloudinary } from 'cloudinary';

// Server-only: this module reads CLOUDINARY_API_SECRET. Never import it from a client component.

export const PROJECT_IMAGE_FOLDER = 'ashishweb/projects';
export const ALLOWED_IMAGE_FORMATS = 'jpg,jpeg,png,webp,avif,gif';

let configured = false;

export function isCloudinaryConfigured() {
  return Boolean(
    process.env.CLOUDINARY_CLOUD_NAME &&
      process.env.CLOUDINARY_API_KEY &&
      process.env.CLOUDINARY_API_SECRET
  );
}

function getCloudinary() {
  if (!isCloudinaryConfigured()) {
    throw new Error('Cloudinary is not configured. Set the CLOUDINARY_* environment variables.');
  }
  if (!configured) {
    cloudinary.config({
      cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
      api_key: process.env.CLOUDINARY_API_KEY,
      api_secret: process.env.CLOUDINARY_API_SECRET,
      secure: true,
    });
    configured = true;
  }
  return cloudinary;
}

/**
 * Signs a direct browser upload. Every parameter here is part of the signature,
 * so the browser cannot change the folder or upload other file types.
 */
export function createUploadSignature() {
  const client = getCloudinary();
  const params = {
    timestamp: Math.round(Date.now() / 1000),
    folder: PROJECT_IMAGE_FOLDER,
    allowed_formats: ALLOWED_IMAGE_FORMATS,
  };
  const signature = client.utils.api_sign_request(params, process.env.CLOUDINARY_API_SECRET);
  return {
    ...params,
    signature,
    apiKey: process.env.CLOUDINARY_API_KEY,
    cloudName: process.env.CLOUDINARY_CLOUD_NAME,
  };
}

/** True for an https image URL on this account's Cloudinary delivery domain. */
export function isOwnCloudinaryImageUrl(value) {
  const cloudName = process.env.CLOUDINARY_CLOUD_NAME;
  if (!cloudName || typeof value !== 'string') return false;
  try {
    const url = new URL(value);
    return (
      url.protocol === 'https:' &&
      url.hostname === 'res.cloudinary.com' &&
      url.pathname.startsWith(`/${cloudName}/image/upload/`)
    );
  } catch {
    return false;
  }
}

/** True for a public_id this site created, so nothing else in the account can be deleted. */
export function isProjectImagePublicId(value) {
  return (
    typeof value === 'string' &&
    value.startsWith(`${PROJECT_IMAGE_FOLDER}/`) &&
    /^[\w\-/.]+$/.test(value) &&
    value.length <= 300
  );
}

/**
 * Deletes a project image. Failures are logged, never thrown: a leftover file
 * in Cloudinary must not block saving or deleting a project.
 */
export async function deleteProjectImage(publicId) {
  if (!isProjectImagePublicId(publicId) || !isCloudinaryConfigured()) return;
  try {
    const result = await getCloudinary().uploader.destroy(publicId, { invalidate: true });
    if (result?.result !== 'ok' && result?.result !== 'not found') {
      console.error('Cloudinary image delete returned:', result);
    }
  } catch (error) {
    console.error('Cloudinary image delete failed:', error);
  }
}
