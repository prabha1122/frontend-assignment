
///it will make sure to render our component at browser,window and useEffect needs to render only at client side
'use client';
//image is an component that will give lazy load, optimization
import Image from 'next/image';
import { useEffect } from 'react';

export default function ImageDetailsModal({ image, onClose }) {
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [onClose]);

  if (!image) return null;

  return (
    <div 
      className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4"
      onClick={onClose}
    >
      <div 
        className="bg-white rounded-lg max-w-4xl w-full max-h-full overflow-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative h-96 w-full">
          <Image
            src={image.url}
            alt={image.title}
            fill
            sizes="(max-width: 1024px) 100vw, 1024px"
            className="object-contain"
          />
        </div>
        <div className="p-6">
          <h2 className="text-2xl font-bold mb-2">{image.title}</h2>
          <p className="text-gray-600 mb-4">Album ID: {image.albumId}</p>
          <p className="text-gray-700">Image ID: {image.id}</p>
          <button
            onClick={onClose}
            className="mt-6 bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}