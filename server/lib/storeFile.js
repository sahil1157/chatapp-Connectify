import { v2 as cloudinary } from "cloudinary";

const hasCloudinary = () =>
  Boolean(
    process.env.CLOUDINARY_CLOUD_NAME &&
      process.env.CLOUDINARY_API_KEY &&
      process.env.CLOUDINARY_API_SECRET
  );

const publicBaseUrl = (req) => {
  if (process.env.PUBLIC_URL) return process.env.PUBLIC_URL.replace(/\/$/, "");
  return `${req.protocol}://${req.get("host")}`;
};

export const storeUploadedFile = async (req, file) => {
  if (hasCloudinary()) {
    const uploadResult = await cloudinary.uploader.upload(file.path);
    return {
      public_id: uploadResult.public_id,
      url: uploadResult.secure_url,
    };
  }

  return {
    public_id: file.filename,
    url: `${publicBaseUrl(req)}/uploads/${file.filename}`,
  };
};
