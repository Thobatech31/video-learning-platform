# Video Learning Platform

A simple and responsive video learning platform built with React and Tailwind CSS. This application allows users to add, view, and manage YouTube videos with local storage persistence.

## Features

-  Watch embedded YouTube videos
- Add new videos with name, description, and YouTube URL
- View list of saved videos
-  Delete videos from the list
- Automatic local storage persistence
- Fully responsive design

## Technologies Used

- React 18
- Vite
- Tailwind CSS
- React Icons
- LocalStorage API

## Getting Started

### Prerequisites

- Node.js (v14 or later)
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd video-learning-platform
   ```

2. Install dependencies:
   ```bash
   npm install
   # or
   yarn
   ```

3. Start the development server:
   ```bash
   npm run dev
   # or
   yarn dev
   ```


### Building for Production

To create a production build:

```bash
npm run build
# or
yarn build
```

## Usage

1. **Adding a Video**
   - Fill in the video name, description (optional), and YouTube URL
   - Click "Add Video" to save it to your list

2. **Watching a Video**
   - Click the play button  next to any video in your list
   - The video will load in the player at the top of the page

3. **Deleting a Video**
   - Click the trash can icon next to the video you want to remove
   - The video will be removed from your list

