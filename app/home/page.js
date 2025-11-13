'use client'; // if i need to run my component at client(browser)

import { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { selectCurrentToken } from '@/lib/redux/slices/authSlice';
import { useIdleTimer } from '@/hooks/useIdleTimer';
import { useAuth } from '@/hooks/useAuth';
import Navbar from '@/components/Navbar';
import ImageCard from '@/components/ImageCard';
import ImageDetailsModal from '@/components/ImageDetailsModal';
import axios from 'axios';

export default function HomePage() {
  useAuth();
  useIdleTimer(120000); // 2 minutes idle timeout

  const token = useSelector(selectCurrentToken);
  const [images, setImages] = useState([]);
  const [filteredImages, setFilteredImages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedImage, setSelectedImage] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const imagesPerPage = 20;

  useEffect(() => {
    fetchImages();
  }, [token]);

  useEffect(() => {
    const filtered = images.filter(image =>
      image.title.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredImages(filtered);
    setCurrentPage(1);
  }, [searchTerm, images]);

  const fetchImages = async () => {
    try {
      setLoading(true);
      setError('');
      
      const response = await axios.get(
        `${process.env.NEXT_PUBLIC_API_URL}/photos`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      
      setImages(response.data);
      setFilteredImages(response.data);
    } catch (err) {
      setError('Failed to fetch images. Please try again.');
      console.error('Fetch images error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (term) => {
    setSearchTerm(term);
  };

  const totalPages = Math.ceil(filteredImages.length / imagesPerPage);
  const startIndex = (currentPage - 1) * imagesPerPage;
  const endIndex = startIndex + imagesPerPage;
  const currentImages = filteredImages.slice(startIndex, endIndex);

  const handlePageChange = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar onSearch={handleSearch} />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-6">
            {error}
          </div>
        )}

        <div className="mb-4 text-sm text-gray-600">
          Showing {currentImages.length} of {filteredImages.length} images
          {searchTerm && ` (filtered from ${images.length} total)`}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {currentImages.map((image) => (
            <ImageCard
              key={image.id}
              image={image}
              onClick={setSelectedImage}
            />
          ))}
        </div>

        {totalPages > 1 && (
          <div className="flex justify-center mt-8 space-x-2">
            <button
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
              className="px-4 py-2 bg-white rounded-lg shadow disabled:opacity-50"
            >
              Previous
            </button>
            
            <span className="px-4 py-2">
              Page {currentPage} of {totalPages}
            </span>
            
            <button
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
              className="px-4 py-2 bg-white rounded-lg shadow disabled:opacity-50"
            >
              Next
            </button>
          </div>
        )}
      </main>

      {selectedImage && (
        <ImageDetailsModal
          image={selectedImage}
          onClose={() => setSelectedImage(null)}
        />
      )}
    </div>
  );
}