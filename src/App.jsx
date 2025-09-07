import React, { useState, useEffect, Suspense, lazy } from 'react';
import { FaPlus } from 'react-icons/fa';
import LoadingSpinner from './components/common/LoadingSpinner';
import Modal from './components/common/Modal';

// Lazy load components
const VideoPlayer = lazy(() => import('./components/VideoPlayer/VideoPlayer'));
const VideoForm = lazy(() => import('./components/VideoForm/VideoForm'));
const VideoList = lazy(() => import('./components/VideoList/VideoList'));

// Local storage key for persisting videos
const STORAGE_KEY = 'videoLearningPlatformVideos';

function App() {
  const [videos, setVideos] = useState([]);
  const [currentVideo, setCurrentVideo] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Load saved videos from localStorage on component mount
  useEffect(() => {
    try {
      const savedVideos = localStorage.getItem(STORAGE_KEY);
      if (savedVideos) {
        const parsedVideos = JSON.parse(savedVideos);
        setVideos(parsedVideos);
        
        // If there are saved videos, select the most recent one by default
        if (parsedVideos.length > 0 && !currentVideo) {
          setCurrentVideo(parsedVideos[0]);
        }
      }
    } catch (error) {
      console.error('Failed to load saved videos:', error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Save videos to localStorage whenever they change
  useEffect(() => {
    if (!isLoading) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(videos));
      } catch (error) {
        console.error('Failed to save videos:', error);
      }
    }
  }, [videos, isLoading]);

  const handleAddVideo = (newVideo) => {
    setVideos(prevVideos => [newVideo, ...prevVideos]);
    setCurrentVideo(newVideo);
    setIsModalOpen(false); // Close modal on successful add
  };

  const handleDeleteVideo = (videoId) => {
    setVideos(prevVideos => {
      const updatedVideos = prevVideos.filter(video => video.id !== videoId);
      
      // If the deleted video was the currently selected one, update currentVideo
      if (currentVideo && currentVideo.id === videoId) {
        setCurrentVideo(updatedVideos[0] || null);
      }
      
      return updatedVideos;
    });
  };

  const handleSelectVideo = (video) => {
    setCurrentVideo(video);
    // Smooth scroll to the video player for better UX
    document.getElementById('video-player')?.scrollIntoView({ behavior: 'smooth' });
  };

  // Loading fallback component
  const LoadingFallback = () => (
    <div className="flex items-center justify-center min-h-[200px]">
      <LoadingSpinner size="lg" />
    </div>
  );

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <LoadingSpinner size="xl" className="mx-auto mb-4" />
          <p className="text-gray-600">Loading your videos...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      <header className="bg-white shadow-md w-full">
        <div className="max-w-7xl mx-auto py-4 px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900">Video Learning Hub</h1>
          <button
            onClick={() => setIsModalOpen(true)}
            className="flex items-center px-3 sm:px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 text-sm sm:text-base"
          >
            <FaPlus className="mr-2" />
            <span className="hidden sm:inline">Add New Video</span>
            <span className="sm:hidden">Add</span>
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto py-8 sm:px-6 lg:px-8 w-full flex-grow">
        <div className="px-4 py-6 sm:px-0">
          {videos.length === 0 ? (
            <div className="text-center py-20">
              <div className="text-5xl mb-4">📺</div>
              <h2 className="text-2xl font-semibold text-gray-700">No videos yet!</h2>
              <p className="text-gray-500 mt-2">Click "Add New Video" to get started.</p>
            </div>
          ) : (
            <>
              {/* Video Player Section */}
              <section id="video-player" className="mb-8">
                <Suspense fallback={<LoadingFallback />}>
                  <VideoPlayer video={currentVideo} />
                </Suspense>
              </section>

              {/* Video List Section */}
              <section>
                <Suspense fallback={<LoadingFallback />}>
                  <VideoList 
                    videos={videos} 
                    onSelectVideo={handleSelectVideo}
                    onDeleteVideo={handleDeleteVideo}
                  />
                </Suspense>
              </section>
            </>
          )}
        </div>
      </main>

      {/* Add Video Modal */}
      <Suspense fallback={<div />}>
        <Modal 
          isOpen={isModalOpen} 
          onClose={() => setIsModalOpen(false)}
          title="Add a New Video"
        >
          <VideoForm onAddVideo={handleAddVideo} />
        </Modal>
      </Suspense>

      <footer className="bg-white border-t border-gray-200 w-full">
        <div className="max-w-7xl mx-auto py-6 px-4 overflow-hidden sm:px-6 lg:px-8">
          <p className="text-center text-sm text-gray-500">
            &copy; {new Date().getFullYear()} Video Learning Platform. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
