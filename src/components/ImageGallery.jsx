import React, { useState, useEffect } from 'react';
import ImageCard from './ImageCard';

// Import images from the assets folder
import image1 from '../assets/image1.jpg';
import image2 from '../assets/image2.jpg';
import image3 from '../assets/image3.jpg';
import image4 from '../assets/image4.jpg';

const ImageGallery = () => {
  const [images, setImages] = useState([]);

  // Fetch a list of image metadata (now with local images)
  useEffect(() => {
    const fetchImages = async () => {
      const imageList = [
        {
          src: image1,
          alt: 'Image 1',
          title: 'First Image',
          description: 'This is the first image in the gallery.',
        },
        {
          src: image2,
          alt: 'Image 2',
          title: 'Second Image',
          description: 'This is the second image in the gallery.',
        },
        {
          src: image3,
          alt: 'Image 3',
          title: 'Third Image',
          description: 'This is the third image in the gallery.',
        },
        {
          src: image4,
          alt: 'Image 4',
          title: 'Fourth Image',
          description: 'This is the fourth image in the gallery.',
        },
      ];
      setImages(imageList);
    };

    fetchImages();
  }, []);

  return (
    <div className="gallery">
      {images.map((image, index) => (
        <ImageCard
          key={index}
          src={image.src}
          alt={image.alt}
          title={image.title}
          description={image.description}
        />
      ))}
    </div>
  );
};

export default ImageGallery;
