import React, { useState } from "react";

export default function Hero_manage() {
  const [preview, setPreview] = useState(null); // Shows preview image
  const [selectedFile, setSelectedFile] = useState(null);

  // Handle image selection
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    setSelectedFile(file);

    // Preview
    setPreview(URL.createObjectURL(file));
  };

  // Save image (you will connect to backend later)
  const handleSave = () => {
    if (!selectedFile) {
      alert("Please select an image first!");
      return;
    }

    // For now store temporarily in localStorage
    localStorage.setItem("heroImage", preview);

    alert("Hero Image Updated Successfully!");
  };

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-3xl font-bold text-blue-600">
        Update Hero Section Image
      </h1>

      {/* Image Preview */}
      {preview ? (
        <img
          src={preview}
          alt="Preview"
          className="w-full max-w-xl rounded-lg shadow-md"
        />
      ) : (
        <div className="w-full max-w-xl h-48 bg-gray-200 rounded-lg flex items-center justify-center text-gray-500">
          No Image Selected
        </div>
      )}

      {/* Image Upload Input */}
      <input
        type="file"
        accept="image/*"
        onChange={handleImageChange}
        className="block"
      />

      {/* Save Button */}
      <button
        onClick={handleSave}
        className="bg-blue-600 text-white px-5 py-2 rounded-md hover:bg-blue-700 transition"
      >
        Save Hero Image
      </button>
    </div>
  );
}
