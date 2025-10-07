import { useRef, useState } from "react";
import * as XLSX from "xlsx";
import "../styles/ExcelUpload.css";
import { uploadAPI } from "../utils/api";

function ExcelUpload({ onUploadSuccess, onDataParsed }) {
  const [fileName, setFileName] = useState("");
  const [data, setData] = useState([]);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadSuccess, setUploadSuccess] = useState(false);
  const [error, setError] = useState("");
  const [isDragOver, setIsDragOver] = useState(false);
  const fileInputRef = useRef(null);

  const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB
  const ALLOWED_TYPES = [
    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    'application/vnd.ms-excel',
    'application/vnd.ms-excel.sheet.macroEnabled.12',
    'application/vnd.ms-excel.template.macroEnabled.12'
  ];

  const validateFile = (file) => {
    if (!file) {
      setError("Please select a file");
      return false;
    }

    if (file.size > MAX_FILE_SIZE) {
      setError("File size must be less than 10MB");
      return false;
    }

    if (!ALLOWED_TYPES.includes(file.type)) {
      setError("Please select a valid Excel file (.xls, .xlsx)");
      return false;
    }

    return true;
  };

  const handleFile = async (selectedFile) => {
    if (!validateFile(selectedFile)) return;

    setUploading(true);
    setError("");
    setUploadSuccess(false);
    setUploadProgress(0);

    try {
      // Parse file for preview
      const reader = new FileReader();
      reader.onload = (evt) => {
        try {
          const bstr = evt.target.result;
          const wb = XLSX.read(bstr, { type: "binary" });
          const wsname = wb.SheetNames[0];
          const ws = wb.Sheets[wsname];
          const parsedData = XLSX.utils.sheet_to_json(ws, { header: 1 });

          if (parsedData.length < 2) {
            setError("Excel file must contain at least 2 rows (header + data)");
            setUploading(false);
            return;
          }

          setFileName(selectedFile.name);
          setData(parsedData);
          if (onDataParsed) {
            onDataParsed(parsedData);
          }
        } catch (parseError) {
          setError("Failed to parse Excel file. Please check the file format.");
          setUploading(false);
        }
      };
      reader.readAsBinaryString(selectedFile);

      // Simulate upload progress
      const progressInterval = setInterval(() => {
        setUploadProgress(prev => {
          if (prev >= 90) {
            clearInterval(progressInterval);
            return 90;
          }
          return prev + 10;
        });
      }, 200);

      // Upload to server
      const formData = new FormData();
      formData.append('file', selectedFile);

      const response = await uploadAPI.uploadFile(formData);
      
      clearInterval(progressInterval);
      setUploadProgress(100);
      
      setTimeout(() => {
        setUploadSuccess(true);
        setUploading(false);
        if (onUploadSuccess) {
          onUploadSuccess();
        }
      }, 500);

    } catch (err) {
      setError(err.response?.data?.message || 'Upload failed. Please try again.');
      setUploading(false);
      setUploadProgress(0);
    }
  };

  const handleFileInput = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      handleFile(selectedFile);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragOver(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragOver(false);
    const files = e.dataTransfer.files;
    if (files.length > 0) {
      handleFile(files[0]);
    }
  };

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="upload-section">
      <h2>Upload Excel File</h2>
      <p className="upload-description">
        Drag and drop your Excel file here or click to browse. Supports .xls and .xlsx files up to 10MB.
      </p>

      <div 
        className={`upload-box ${isDragOver ? 'drag-over' : ''} ${uploading ? 'uploading' : ''}`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={handleClick}
      >
        <input 
          ref={fileInputRef}
          type="file" 
          accept=".xls,.xlsx" 
          onChange={handleFileInput} 
          disabled={uploading}
          hidden 
        />
        <div className="upload-content">
          {uploading ? (
            <div className="upload-progress">
              <div className="progress-circle">
                <div className="progress-text">{uploadProgress}%</div>
              </div>
              <p>Uploading {fileName}...</p>
            </div>
          ) : (
            <>
              <div className="upload-icon">
                <span>📊</span>
              </div>
              <p className="upload-text">Drag and drop or click to upload</p>
              <span className="upload-hint">.xls and .xlsx supported (max 10MB)</span>
              <button className="upload-btn" disabled={uploading}>
                Select Excel File
              </button>
            </>
          )}
        </div>
      </div>

      {uploadSuccess && (
        <div className="upload-success">
          <div className="success-icon">✅</div>
          <div className="success-content">
            <h4>File uploaded successfully!</h4>
            <p>{fileName} has been processed and is ready for analysis.</p>
          </div>
        </div>
      )}

      {error && (
        <div className="upload-error">
          <div className="error-icon">❌</div>
          <div className="error-content">
            <h4>Upload failed</h4>
            <p>{error}</p>
          </div>
        </div>
      )}

      {fileName && data.length > 0 && !uploading && (
        <div className="upload-preview">
          <h4>File Preview: {fileName}</h4>
          <div className="preview-info">
            <span>Rows: {data.length}</span>
            <span>Columns: {data[0]?.length || 0}</span>
          </div>
          <div className="preview-table">
            <table>
              <thead>
                <tr>
                  {data[0]?.map((header, i) => (
                    <th key={i}>{header || `Column ${i + 1}`}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {data.slice(1, 6).map((row, idx) => (
                  <tr key={idx}>
                    {row.map((cell, i) => (
                      <td key={i}>{cell || ''}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
            {data.length > 6 && (
              <p className="preview-note">Showing first 5 rows of {data.length} total rows</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default ExcelUpload;
