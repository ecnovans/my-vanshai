export const handleFileUpload = async (file: File) => {
  try {
    // Create FormData to send the file
    const formData = new FormData();
    formData.append('file', file);

    // Make API call to upload the file
    const response = await fetch('/api/upload', {
      method: 'POST',
      body: formData,
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.error || 'Failed to upload file');
    }

    // Parse and return the response
    const result = await response.json();
    return result;
  } catch (error) {
    console.error('Error uploading file:', error);
    throw error;
  }
};

// Helper function to get file icon based on file type
export const getFileIcon = (fileType: string) => {
  if (fileType.startsWith('image/')) {
    return '🖼️';
  } else if (fileType.includes('pdf')) {
    return '📄';
  } else if (fileType.includes('word') || fileType.includes('document')) {
    return '📝';
  } else if (fileType.includes('spreadsheet') || fileType.includes('excel')) {
    return '📊';
  } else if (fileType.includes('presentation') || fileType.includes('powerpoint')) {
    return '📑';
  } else if (fileType.includes('zip') || fileType.includes('compressed')) {
    return '🗜️';
  } else {
    return '📎';
  }
};
