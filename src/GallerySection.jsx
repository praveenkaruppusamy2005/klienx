import React from 'react';
import './GallerySection.css';
import clientImage from './assets/client.jpeg';
import sihImage from './assets/sih.jpeg';
import whatsappImage from './assets/WhatsApp Image 2026-01-17 at 19.33.45.jpeg';
import whatsappImage2 from './assets/WhatsApp Image 2026-01-17 at 19.46.59.jpeg';

const GallerySection = () => {
  const galleryImages = [
    {
      id: 1,
      url: "https://leaps-and-bounds.netlify.app/assets/10-DrVv651k.jpg",
      size: "tall"
    },
    {
      id: 2,
      url: "https://leaps-and-bounds.netlify.app/assets/3-fZmJflUI.jpg",
      size: "medium"
    },
    {
      id: 3,
      url: "https://leaps-and-bounds.netlify.app/assets/5-DnSZRre9.jpg",
      size: "tall"
    },
    {
      id: 4,
      url: "https://leaps-and-bounds.netlify.app/assets/15-C-ik1kSa.jpg",
      size: "medium"
    },
    {
      id: 5,
      url: "https://leaps-and-bounds.netlify.app/assets/20-DRkQ6KD2.jpg",
      size: "tall"
    },
    {
      id: 6,
      url: "https://leaps-and-bounds.netlify.app/assets/21-DueAk8RC.jpg",
      size: "medium"
    },
    {
      id: 7,
      url: "https://leaps-and-bounds.netlify.app/assets/9-BFT74xNG.jpg",
      size: "tall"
    },
    {
      id: 8,
      url: "https://leaps-and-bounds.netlify.app/assets/2-Dqx80ilA.jpg",
      size: "medium"
    },
    {
      id: 9,
      url: "https://leaps-and-bounds.netlify.app/assets/14-WhOWyQrj.jpg",
      size: "large"
    },
    {
      id: 10,
      url: "https://leaps-and-bounds.netlify.app/assets/22-CjMJ2TXg.jpg",
      size: "medium"
    },
    {
      id: 11,
      url: clientImage,
      size: "tall"
    },
    {
      id: 12,
      url: sihImage,
      size: "medium"
    },
    {
      id: 13,
      url: whatsappImage,
      size: "large"
    },
    {
      id: 14,
      url: whatsappImage2,
      size: "medium"
    }
  ];

  return (
    <section className="gallery-section" id="gallery">
      <div className="gallery-container">
        <div className="gallery-header">
          <h2 className="gallery-title">GALLERY</h2>
          <p className="gallery-subtitle">Moments that define our journey</p>
        </div>
        
        <div className="gallery-grid">
          {galleryImages.map((image) => (
            <div key={image.id} className={`gallery-item ${image.size}`}>
              <img src={image.url} alt={`Gallery ${image.id}`} className="gallery-image" />
              <div className="gallery-overlay">
                <div className="gallery-overlay-content">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="11" cy="11" r="8"/>
                    <path d="m21 21-4.35-4.35"/>
                  </svg>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GallerySection;
