import React, { useState } from 'react';
import api from '../../api';

const FileUploadComponent = ({ onFileLoad }) => {
  const [mode, setMode] = useState('upload');
  const [jsonText, setJsonText] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState('');

  const uploadEMRFile = async (file) => {
    try {
      setLoading(true);
      setError('');
      setSuccess('');

      // Get user_id from sessionStorage
      const userId = sessionStorage.getItem('id');
      if (!userId) {
        setError('User not authenticated. Please log in.');
        setLoading(false);
        return;
      }

      // Create FormData for multipart/form-data request
      const formData = new FormData();
      formData.append('file', file);

      // Make API call to /emr/upload with user_id as query parameter
      const response = await api.post(`/emr/upload?user_id=${userId}`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      setSuccess('EMR file uploaded successfully!');
      console.log('Upload response:', response.data);

      // Call onFileLoad with the response if needed
      if (onFileLoad) {
        onFileLoad(response.data);
      }
    } catch (err) {
      const errorMsg = err.response?.data?.detail || err.message || 'Upload failed';
      setError(`Error uploading file: ${errorMsg}`);
      console.error('Upload error:', err);
    } finally {
      setLoading(false);
    }
  };

  const parseJSON = (content) => {
    try {
      setError('');
      const jsonData = JSON.parse(content);
      onFileLoad(jsonData);
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : 'Unknown error';
      setError(`Error parsing JSON: ${errorMsg}`);
      console.error(err);
    }
  };

  const handleFileChange = (event) => {
    const file = event.target.files?.[0];
    if (file) {
      // Check if we're in upload mode for EMR (PDF) or JSON mode
      if (file.type === 'application/pdf' || file.name.endsWith('.pdf')) {
        uploadEMRFile(file);
      } else if (file.name.endsWith('.json')) {
        const reader = new FileReader();
        reader.onload = (e) => {
          const content = e.target?.result;
          parseJSON(content);
        };
        reader.readAsText(file);
      } else {
        setError('Please select a valid PDF or JSON file');
      }
    }
  };

  const handlePasteSubmit = () => {
    if (!jsonText.trim()) {
      setError('Please paste JSON content');
      return;
    }
    parseJSON(jsonText);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.currentTarget.classList.add('drag-over');
  };

  const handleDragLeave = (e) => {
    e.currentTarget.classList.remove('drag-over');
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.currentTarget.classList.remove('drag-over');
    const file = e.dataTransfer.files?.[0];
    if (file) {
      if (file.type === 'application/pdf' || file.name.endsWith('.pdf')) {
        uploadEMRFile(file);
      } else if (file.name.endsWith('.json')) {
        const reader = new FileReader();
        reader.onload = (evt) => {
          const content = evt.target?.result;
          parseJSON(content);
        };
        reader.readAsText(file);
      } else {
        setError('Please drop a valid PDF or JSON file');
      }
    }
  };

  return (
    <div className="bg-[#1a1a1a] p-8 text-center border border-[#333] rounded-xl shadow-[0_4px_20px_rgba(0,0,0,0.5)] transition-all duration-300 hover:shadow-[0_8px_35px_rgba(102,126,234,0.3)] hover:-translate-y-1 hover:border-primary-500">
      <h2 className="mt-0 mb-6 text-white">Upload EMR / Load JSON Data</h2>

      <div className="flex gap-4 mb-8 justify-center flex-wrap">
        <button
          className={`px-6 py-3 border-2 border-[#333] rounded-lg cursor-pointer text-sm font-semibold transition-all duration-300 hover:border-primary-500 hover:text-primary-500 ${mode === 'upload' ? 'bg-primary-500 text-white border-primary-500' : 'bg-[#0a0a0a] text-gray-400'
            }`}
          onClick={() => {
            setMode('upload');
            setError('');
            setSuccess('');
            setJsonText('');
          }}
        >
          📁 Upload File
        </button>
        <button
          className={`px-6 py-3 border-2 border-[#333] rounded-lg cursor-pointer text-sm font-semibold transition-all duration-300 hover:border-primary-500 hover:text-primary-500 ${mode === 'paste' ? 'bg-primary-500 text-white border-primary-500' : 'bg-[#0a0a0a] text-gray-400'
            }`}
          onClick={() => {
            setMode('paste');
            setError('');
            setSuccess('');
          }}
        >
          📋 Paste JSON
        </button>
      </div>

      {mode === 'upload' ? (
        <div
          className="relative"
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
        >
          <label htmlFor="file-input" className={`cursor-pointer ${loading ? 'pointer-events-none opacity-50' : ''}`}>
            <div className="p-12 border-2 border-dashed border-primary-500 rounded-xl bg-[#0a0a0a] transition-all duration-300 hover:border-primary-600 hover:bg-[#1a1a1a] hover:-translate-y-0.5">
              <span className="block text-5xl mb-4">{loading ? '⏳' : '📁'}</span>
              <p className="my-2 text-white text-lg font-semibold">
                {loading ? 'Uploading...' : 'Click to select a PDF/JSON file or drag and drop'}
              </p>
              <span className="block text-gray-400 text-sm mt-2">Supported formats: .pdf, .json</span>
            </div>
          </label>
          <input
            id="file-input"
            type="file"
            accept=".pdf,.json"
            onChange={handleFileChange}
            className="hidden"
            disabled={loading}
          />
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          <label htmlFor="json-textarea" className="text-left text-white font-semibold text-sm">Paste your JSON data:</label>
          <textarea
            id="json-textarea"
            className="w-full p-4 border-2 border-[#333] rounded-lg font-mono text-sm leading-6 text-white bg-[#0a0a0a] resize-y transition-all duration-300 focus:outline-none focus:border-primary-500 focus:bg-[#1a1a1a] focus:shadow-[0_0_0_3px_rgba(102,126,234,0.2)]"
            placeholder='Paste your JSON data here...'
            value={jsonText}
            onChange={(e) => {
              setJsonText(e.target.value);
              setError('');
            }}
            rows={10}
          />
          <button
            className="px-8 py-3 bg-linear-to-br from-primary-500 to-primary-600 text-white border-none rounded-lg font-semibold cursor-pointer text-base transition-all duration-300 self-end hover:-translate-y-0.5 hover:shadow-[0_4px_12px_rgba(102,126,234,0.4)] active:translate-y-0"
            onClick={handlePasteSubmit}
          >
            Load JSON
          </button>
        </div>
      )}

      {error && <div className="mt-4 p-4 bg-[#2a0a0a] border-l-4 border-red-500 rounded text-red-400 text-sm text-left">{error}</div>}
      {success && <div className="mt-4 p-4 bg-[#0a2a0a] border-l-4 border-green-500 rounded text-green-400 text-sm text-left">{success}</div>}
    </div>
  );
};

export default FileUploadComponent;