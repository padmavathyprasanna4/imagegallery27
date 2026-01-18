import React, { Suspense } from 'react';

// Lazy load the ImageGallery component
const ImageGallery = React.lazy(() => import('./components/ImageGallery'));

const App = () => {
  return (
    <div>
      <h1>Image Gallery</h1>
      {/* Suspense with a fallback while loading the gallery */}
      <Suspense fallback={<div>Loading Gallery...</div>}>
        <ImageGallery />
      </Suspense>
    </div>
  );
};

export default App;
