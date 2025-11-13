'use client';

import Image from 'next/image';

export default function ImageCard({ image, onClick }) {
  return (
    <div 
      className="bg-white rounded-lg shadow-md overflow-hidden cursor-pointer transform transition-transform hover:scale-105"
      onClick={() => onClick(image)}
    >
      <div className="relative h-48 w-full">
        <Image
          src={image.thumbnailUrl}
           
          alt={image.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover"
        />
      </div>
      <div className="p-4">
        <h3 className="text-sm font-semibold text-gray-800 line-clamp-2">
          {image.title}
        </h3>
        <p className="text-xs text-gray-500 mt-1">ID: {image.id}</p>
      </div>
    </div>
  );
}