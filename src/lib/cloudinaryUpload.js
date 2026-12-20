// Browser-side upload to Cloudinary using an *unsigned* upload preset.
//
// Frontend-only by design: no backend, no signing secrets in the client.
// Create the preset in Cloudinary Dashboard → Settings → Upload →
// Upload presets (signing mode: Unsigned), optionally restricted to a
// folder and file-type/size limits, then set:
//   VITE_CLOUDINARY_CLOUD_NAME=<your cloud name>
//   VITE_CLOUDINARY_UPLOAD_PRESET=<unsigned preset name>
// Both values are publishable (they are visible in every delivered URL /
// request) — NEVER expose the API secret or CLOUDINARY_URL in frontend code.

const CLOUD_NAME = (import.meta.env.VITE_CLOUDINARY_CLOUD_NAME || "").trim();
const UPLOAD_PRESET = (import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET || "").trim();

export const browserUploadConfigured = Boolean(CLOUD_NAME && UPLOAD_PRESET);

/**
 * Upload a File/Blob directly from the browser to Cloudinary.
 * Resolves with the upload response ({ secure_url, public_id, ... }).
 */
export async function uploadToCloudinary(file, { folder } = {}) {
  if (!browserUploadConfigured) {
    throw new Error(
      "Cloudinary browser upload is not configured. Set VITE_CLOUDINARY_CLOUD_NAME and VITE_CLOUDINARY_UPLOAD_PRESET (unsigned preset) first — see docs/cloudinary.md."
    );
  }

  const resourceType = file.type?.startsWith("video/") ? "video" : "image";
  const form = new FormData();
  form.append("file", file);
  form.append("upload_preset", UPLOAD_PRESET);
  if (folder) form.append("folder", folder);

  const res = await fetch(`https://api.cloudinary.com/v1_1/${CLOUD_NAME}/${resourceType}/upload`, {
    method: "POST",
    body: form,
  });
  if (!res.ok) {
    throw new Error(`Cloudinary upload failed (${res.status}): ${await res.text()}`);
  }
  return res.json();
}
