import React, { useState } from 'react';
import { FaYoutube, FaPlus } from 'react-icons/fa';
import { extractVideoId } from '../../utils/youtubeUtils';

/**
 * VideoForm component for adding new videos
 * {Object} props
 *props.onAddVideo - Callback when a new video is added
 */
const VideoForm = ({ onAddVideo }) => {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    url: ''
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }
    
    if (!formData.url.trim()) {
      newErrors.url = 'YouTube URL is required';
    } else if (!extractVideoId(formData.url)) {
      newErrors.url = 'Please enter a valid YouTube URL';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }
    
    setIsSubmitting(true);
    
    try {
      const videoId = extractVideoId(formData.url);
      const newVideo = {
        id: videoId,
        name: formData.name.trim(),
        description: formData.description.trim(),
        url: formData.url.trim(),
        addedAt: new Date().toISOString()
      };
      
      onAddVideo(newVideo);
      
      // Reset form
      setFormData({
        name: '',
        description: '',
        url: ''
      });
    } catch (error) {
      console.error('Error adding video:', error);
      setErrors({
        form: 'Failed to add video. Please try again.'
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mt-4">
      <div className="mb-4">
        <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
          Video Name <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          id="name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${errors.name ? 'border-red-500' : 'border-gray-300'}`}
          placeholder="Enter video name"
        />
        {errors.name && (
          <p className="mt-1 text-sm text-red-600">{errors.name}</p>
        )}
      </div>
      
      <div className="mb-4">
        <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">
          Description (Optional)
        </label>
        <textarea
          id="description"
          name="description"
          value={formData.description}
          onChange={handleChange}
          rows="2"
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Enter video description"
        />
      </div>
      
      <div className="mb-4">
        <label htmlFor="url" className="block text-sm font-medium text-gray-700 mb-1">
          YouTube URL <span className="text-red-500">*</span>
        </label>
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <FaYoutube className="h-5 w-5 text-red-600" />
          </div>
          <input
            type="url"
            id="url"
            name="url"
            value={formData.url}
            onChange={handleChange}
            className={`w-full pl-10 px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${errors.url ? 'border-red-500' : 'border-gray-300'}`}
            placeholder="https://www.youtube.com/watch?v=..."
          />
        </div>
        {errors.url && (
          <p className="mt-1 text-sm text-red-600">{errors.url}</p>
        )}
      </div>
      
      <div className="flex justify-end">
        <button
          type="submit"
          disabled={isSubmitting}
          className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50"
        >
          <FaPlus className="mr-2" />
          {isSubmitting ? 'Adding...' : 'Add Video'}
        </button>
      </div>
      
      {errors.form && (
        <div className="mt-4 p-3 bg-red-50 text-red-700 rounded-md">
          {errors.form}
        </div>
      )}
    </form>
  );
};

export default VideoForm;
