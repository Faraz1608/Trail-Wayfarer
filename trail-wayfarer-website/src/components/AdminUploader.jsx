import React, { useState } from 'react';

const AdminUploader = () => {
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [imageUrl, setImageUrl] = useState('');
  const [error, setError] = useState('');

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleUpload = async () => {
    if (!file) return;

    setUploading(true);
    setError('');
    const formData = new FormData();
    formData.append('image', file);

    try {
      const response = await fetch('http://localhost:8000/api/upload', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) throw new Error('Upload failed!');

      const data = await response.json();
      setImageUrl(data.url); // Set the returned Cloudinary URL

    } catch (err) {
      setError(err.message);
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="p-10 max-w-xl mx-auto my-10 border rounded-lg">
      <h2 className="text-2xl font-bold mb-4">Upload New Image to Cloudinary</h2>
      <input type="file" onChange={handleFileChange} />
      <button onClick={handleUpload} disabled={uploading}>
        {uploading ? 'Uploading...' : 'Upload'}
      </button>

      {error && <p className="text-red-500 mt-4">{error}</p>}

      {imageUrl && (
        <div className="mt-6">
          <h3 className="font-semibold">✅ Upload Successful!</h3>
          <p className="text-sm text-gray-600 break-words">URL: {imageUrl}</p>
          <img src={imageUrl} alt="Uploaded" className="mt-2 rounded-lg shadow-md w-full" />
          <p className="mt-4 font-semibold">
            You can now copy this URL to create a new package in your database.
          </p>
        </div>
      )}
    </div>
  );
};

export default AdminUploader;