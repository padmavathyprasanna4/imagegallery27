import React, { useState } from 'react';

const ImageCard = ({ src, alt, title, description }) => {
  const [isLoaded, setIsLoaded] = useState(false);

  const handleImageLoad = () => {
    setIsLoaded(true);
  };

  return (
    <div className="image-card">
      <h2>{title}</h2>
      <img
        src={src}
        alt={alt}
        style={{ display: isLoaded ? 'block' : 'none' }}
        onLoad={handleImageLoad}
      />
      {!isLoaded && <div className="loader">Loading...</div>}
      {isLoaded && <p>{description}</p>}
    </div>
  );
};

export default ImageCard;
