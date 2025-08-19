import React, { useState } from 'react';
import axios from 'axios';

function UploadArticle() {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [file, setFile] = useState(null);
  const [thumbnail, setThumbnail] = useState(null); // thêm state thumbnail

  const handleUpload = async (e) => {
    e.preventDefault();
  
    const formData = new FormData();
    formData.append("title", title);
    formData.append("description", description);
    formData.append("file", file);
    formData.append("thumbnail", thumbnail); // thêm dòng này nếu bạn có ảnh minh họa
  
    try {
      const response = await axios.post("http://localhost:8080/api/news/upload", formData, {
        headers: {
          "Content-Type": "multipart/form-data"
        }
      });
      console.log("Upload thành công:", response.data);
    } catch (error) {
      console.error("Upload lỗi:", error);
    }
  };
  
  return (
    <div style={{ padding: '20px' }}>
      <h2>Upload Bài Viết</h2>
      <form onSubmit={handleUpload}>
        <div>
          <label>Tiêu đề:</label>
          <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} required />
        </div>
        <div>
          <label>Mô tả:</label>
          <textarea value={description} onChange={(e) => setDescription(e.target.value)} required />
        </div>
        <div>
          <label>File bài viết (PDF/Word):</label>
          <input type="file" onChange={(e) => setFile(e.target.files[0])} required />
        </div>
        <div>
          <label>Ảnh Thumbnail (Minh họa):</label>
          <input type="file" onChange={(e) => setThumbnail(e.target.files[0])} required />
        </div>
        <button type="submit">Upload</button>
      </form>
    </div>
  );
}

export default UploadArticle;
