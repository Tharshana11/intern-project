import { useEffect, useRef } from "react";

export default function UploadWidget({ onUpload }) {
  const widgetRef = useRef(null);

  useEffect(() => {
    if (!window.cloudinary) return;

    widgetRef.current = window.cloudinary.createUploadWidget(
      {
        cloudName: import.meta.env.VITE_CLOUDINARY_CLOUD_NAME,
        uploadPreset: import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET,
        multiple: false,            // single image for Header
        sources: ["local", "url"],  // you can add "camera", "google_drive", etc.
        cropping: false,
        folder: "dashboard/header", // optional - if you set it in preset, you can omit
        maxFileSize: 5_000_000      // 5MB example
      },
      (error, result) => {
        if (!error && result && result.event === "success") {
          // secure_url is the HTTPS URL you can store/use
          onUpload?.(result.info.secure_url);
        }
      }
    );
  }, []);

  const open = () => {
    if (widgetRef.current) widgetRef.current.open();
  };

  return (
    <button
      type="button"
      onClick={open}
      className="px-3 py-2 rounded-xl border shadow"
    >
      Upload Header Image
    </button>
  );
}
