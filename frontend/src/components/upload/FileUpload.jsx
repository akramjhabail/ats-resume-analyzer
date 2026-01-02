import React, { useState, useRef } from 'react';
import { Upload, FileText, X } from 'lucide-react';

function FileUpload({ onFileSelect }) {
  const [dragActive, setDragActive] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [pastedText, setPastedText] = useState('');
  const [uploadMode, setUploadMode] = useState('file'); // 'file' or 'text'
  const fileInputRef = useRef(null);

  // Handle drag events
  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  // Handle drop
  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  // Handle file selection
  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  // Process file
  const handleFile = (file) => {
    // Validate file type
    const validTypes = ['application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'text/plain'];
    if (!validTypes.includes(file.type)) {
      alert('Please upload PDF, DOCX, or TXT files only');
      return;
    }

    // Validate file size (max 10MB)
    if (file.size > 10 * 1024 * 1024) {
      alert('File size must be less than 10MB');
      return;
    }

    setSelectedFile(file);
  };

  // Handle text paste
  const handleTextChange = (e) => {
    setPastedText(e.target.value);
  };

  // Submit for analysis
  const handleSubmit = () => {
    if (uploadMode === 'file' && selectedFile) {
      onFileSelect(selectedFile);
    } else if (uploadMode === 'text' && pastedText.trim()) {
      // Create a text file from pasted content
      const blob = new Blob([pastedText], { type: 'text/plain' });
      const file = new File([blob], 'resume.txt', { type: 'text/plain' });
      onFileSelect(file);
    } else {
      alert('Please upload a file or paste resume text');
    }
  };

  // Clear selection
  const handleClear = () => {
    setSelectedFile(null);
    setPastedText('');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="upload-section">
      <h2 style={{ fontSize: '1.75rem', marginBottom: '1rem', textAlign: 'center' }}>
        Upload Your Resume
      </h2>
      <p style={{ textAlign: 'center', color: '#6b7280', marginBottom: '2rem' }}>
        Get instant feedback on ATS compatibility. Completely free, no signup required.
      </p>

      {/* Upload Mode Toggle */}
      <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', marginBottom: '2rem' }}>
        <button
          className={uploadMode === 'file' ? 'btn btn-primary' : 'btn btn-secondary'}
          onClick={() => setUploadMode('file')}
        >
          <Upload size={20} style={{ display: 'inline', marginRight: '0.5rem', verticalAlign: 'middle' }} />
          Upload File
        </button>
        <button
          className={uploadMode === 'text' ? 'btn btn-primary' : 'btn btn-secondary'}
          onClick={() => setUploadMode('text')}
        >
          <FileText size={20} style={{ display: 'inline', marginRight: '0.5rem', verticalAlign: 'middle' }} />
          Paste Text
        </button>
      </div>

      {/* File Upload Mode */}
      {uploadMode === 'file' && (
        <div>
          <div
            className={`upload-box ${dragActive ? 'drag-active' : ''}`}
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept=".pdf,.docx,.txt"
              onChange={handleFileChange}
              style={{ display: 'none' }}
            />
            
            {!selectedFile ? (
              <>
                <Upload size={48} color="#2563eb" style={{ marginBottom: '1rem' }} />
                <p style={{ fontSize: '1.125rem', fontWeight: '600', marginBottom: '0.5rem' }}>
                  Drop your resume here or click to browse
                </p>
                <p style={{ color: '#6b7280', fontSize: '0.875rem' }}>
                  Supports PDF, DOCX, TXT (Max 10MB)
                </p>
              </>
            ) : (
              <div>
                <FileText size={48} color="#10b981" style={{ marginBottom: '1rem' }} />
                <p style={{ fontSize: '1.125rem', fontWeight: '600', marginBottom: '0.5rem' }}>
                  {selectedFile.name}
                </p>
                <p style={{ color: '#6b7280', fontSize: '0.875rem' }}>
                  {(selectedFile.size / 1024).toFixed(2)} KB
                </p>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleClear();
                  }}
                  style={{
                    marginTop: '1rem',
                    padding: '0.5rem 1rem',
                    background: '#ef4444',
                    color: 'white',
                    border: 'none',
                    borderRadius: '6px',
                    cursor: 'pointer'
                  }}
                >
                  <X size={16} style={{ display: 'inline', marginRight: '0.5rem', verticalAlign: 'middle' }} />
                  Remove
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Text Paste Mode */}
      {uploadMode === 'text' && (
        <div>
          <textarea
            value={pastedText}
            onChange={handleTextChange}
            placeholder="Paste your resume text here..."
            style={{
              width: '100%',
              minHeight: '300px',
              padding: '1rem',
              border: '2px solid #cbd5e0',
              borderRadius: '8px',
              fontSize: '1rem',
              fontFamily: 'inherit',
              resize: 'vertical'
            }}
          />
          {pastedText && (
            <p style={{ marginTop: '0.5rem', color: '#6b7280', fontSize: '0.875rem' }}>
              {pastedText.length} characters
            </p>
          )}
        </div>
      )}

      {/* Submit Button */}
      {(selectedFile || pastedText.trim()) && (
        <div style={{ textAlign: 'center', marginTop: '2rem' }}>
          <button
            onClick={handleSubmit}
            className="btn btn-primary"
            style={{ padding: '1rem 3rem', fontSize: '1.125rem' }}
          >
            Analyze My Resume
          </button>
        </div>
      )}
    </div>
  );
}

export default FileUpload;