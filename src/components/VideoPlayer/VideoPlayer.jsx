import React from 'react';
import { getEmbedUrl } from '../../utils/youtubeUtils';

/**
 * VideoPlayer component to display the selected YouTube video
 * {Object} props
 *  props.video - The currently selected video object
 */
const VideoPlayer = ({ video }) => {
  if (!video) {
    return (
      <div className="flex items-center justify-center aspect-video bg-gray-200 rounded-lg">
        <div className="text-center p-6">
          <div className="text-4xl mb-4">📺</div>
          <h2 className="text-xl font-semibold text-gray-700">No video selected</h2>
          <p className="text-gray-500">Select a video from the list or add a new one to get started</p>
        </div>
      </div>
    );
  }

  const embedUrl = getEmbedUrl(video.id);

  return (
    <div className="w-full">
      <div className="aspect-video w-full">
        <iframe
          src={embedUrl}
          title={video.name}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="w-full h-full rounded-lg shadow-md"
        />
      </div>
      <div className="mt-4">
        <h1 className="text-xl sm:text-2xl font-bold text-gray-800">{video.name}</h1>
        {video.description && (
          <p className="mt-2 text-gray-600">{video.description}</p>
        )}
      </div>
    </div>
  );
};

export default VideoPlayer;
