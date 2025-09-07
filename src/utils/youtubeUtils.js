/**
 * Extracts the video ID from a YouTube URL
 * Supports various YouTube URL formats
 * @param {string} url - The YouTube URL
 * @returns {string|null} - The extracted video ID or null if invalid
 */
export const extractVideoId = (url) => {
  if (!url) return null;
  
  // Handle youtu.be URLs
  if (url.includes('youtu.be/')) {
    return url.split('youtu.be/')[1].split('?')[0];
  }
  
  // Handle youtube.com/watch?v= format
  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
  const match = url.match(regExp);
  
  return (match && match[2].length === 11) ? match[2] : null;
};

/**
 * Generates an embed URL for a YouTube video
 * @param {string} videoId - The YouTube video ID
 * @returns {string} - The embed URL
 */
export const getEmbedUrl = (videoId) => {
  return `https://www.youtube.com/embed/${videoId}?rel=0&showinfo=0`;
};
