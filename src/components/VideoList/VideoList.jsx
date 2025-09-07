import React from 'react';
import { FaPlay, FaTrash, FaClock } from 'react-icons/fa';

/**
 * VideoList component to display the list of saved videos
 * {Object} props
 * props.videos - Array of video objects
 * props.onSelectVideo - Callback when a video is selected for playback
 *  props.onDeleteVideo - Callback when a video is deleted
 */
const VideoList = ({ videos, onSelectVideo, onDeleteVideo }) => {
  if (videos.length === 0) {
    return (
      <div className="text-center py-8">
        <div className="text-4xl mb-4">📺</div>
        <h3 className="text-lg font-medium text-gray-700">No videos added yet</h3>
        <p className="text-gray-500">Add your first video using the form above</p>
      </div>
    );
  }

  const formatDate = (dateString) => {
    const options = { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      <div className="px-4 sm:px-6 py-4 border-b border-gray-200">
        <h2 className="text-lg font-medium text-gray-800">My Videos</h2>
      </div>
      
      <div className="divide-y divide-gray-200">
        {videos.map((video, index) => (
          <div key={video.id} className="p-3 sm:p-4 hover:bg-gray-50 transition-colors">
            <div className="flex items-start justify-between">
              <div className="flex-1 min-w-0">
                <h3 className="text-base sm:text-md font-medium text-gray-900 truncate">
                  {video.name}
                </h3>
                {video.description && (
                  <p className="mt-1 text-sm text-gray-600 line-clamp-2">
                    {video.description}
                  </p>
                )}
                <div className="mt-2 flex items-center text-xs text-gray-500">
                  <FaClock className="mr-1.5" />
                  <span>Added {formatDate(video.addedAt)}</span>
                </div>
              </div>
              
              <div className="ml-2 sm:ml-4 flex-shrink-0 flex space-x-1 sm:space-x-2">
                <button
                  onClick={() => onSelectVideo(video)}
                  className="p-2 text-blue-600 hover:text-blue-800 focus:outline-none"
                  title="Watch video"
                  aria-label={`Watch ${video.name}`}
                >
                  <FaPlay className="h-4 w-4 sm:h-5 sm:w-5" />
                </button>
                <button
                  onClick={() => onDeleteVideo(video.id)}
                  className="p-2 text-red-600 hover:text-red-800 focus:outline-none"
                  title="Delete video"
                  aria-label={`Delete ${video.name}`}
                >
                  <FaTrash className="h-4 w-4 sm:h-5 sm:w-5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default VideoList;
