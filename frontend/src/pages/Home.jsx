import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import ProfessionalCard from '../components/ProfessionalCard';
import { useAuth } from '../context/AuthContext';

const Home = () => {
  const { token } = useAuth();
  const [professionals, setProfessionals] = useState([]);
  const [filteredProfessionals, setFilteredProfessionals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  // Sample data to show on dashboard when backend is unavailable or returns no profiles
  const SAMPLE_PROFESSIONALS = [
    {
      _id: 'sample-1',
      username: 'Aisha Khan',
      email: 'aisha@example.com',
      role: 'professional',
      professionalDetails: {
        category: 'Beautician',
        certificateURL: '',
        isValidated: true,
      },
    },
    {
      _id: 'sample-2',
      username: 'Ravi Patel',
      email: 'ravi@example.com',
      role: 'professional',
      professionalDetails: {
        category: 'Interior Design',
        certificateURL: '',
        isValidated: true,
      },
    },
    {
      _id: 'sample-3',
      username: 'Lena Smith',
      email: 'lena@example.com',
      role: 'professional',
      professionalDetails: {
        category: 'Photography',
        certificateURL: '',
        isValidated: false,
      },
    },
  ];

  // Fetch all professionals
  useEffect(() => {
    const fetchProfessionals = async () => {
      try {
        setLoading(true);
        const response = await fetch('http://localhost:5000/api/profiles');

        if (!response.ok) {
          // Fall back to sample data when API returns non-OK
          console.warn('Profiles API returned non-OK status, using sample data');
          setProfessionals(SAMPLE_PROFESSIONALS);
          setFilteredProfessionals(SAMPLE_PROFESSIONALS);
          setError('');
          return;
        }

        const data = await response.json();
        const list = data.data || [];

        if (list.length === 0) {
          // Use sample data when backend has no verified professionals yet
          setProfessionals(SAMPLE_PROFESSIONALS);
          setFilteredProfessionals(SAMPLE_PROFESSIONALS);
          setError('');
        } else {
          setProfessionals(list);
          setFilteredProfessionals(list);
          setError('');
        }
      } catch (err) {
        console.error('Error fetching professionals:', err);
        // On network or server error, show sample data so dashboard is populated
        setProfessionals(SAMPLE_PROFESSIONALS);
        setFilteredProfessionals(SAMPLE_PROFESSIONALS);
        setError('');
      } finally {
        setLoading(false);
      }
    };

    fetchProfessionals();
  }, []);

  // Handle search
  const handleSearch = (searchQuery) => {
    if (!searchQuery.trim()) {
      setFilteredProfessionals(professionals);
      return;
    }

    const query = searchQuery.toLowerCase();
    const filtered = professionals.filter(
      (prof) =>
        prof.username.toLowerCase().includes(query) ||
        prof.email.toLowerCase().includes(query) ||
        prof.professionalDetails?.category.toLowerCase().includes(query)
    );

    setFilteredProfessionals(filtered);
  };

  // Handle category filter
  const handleCategoryFilter = (category) => {
    setSelectedCategory(category);

    if (category === 'all') {
      setFilteredProfessionals(professionals);
    } else {
      const filtered = professionals.filter(
        (prof) => prof.professionalDetails?.category === category
      );
      setFilteredProfessionals(filtered);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar onSearch={handleSearch} />

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-indigo-600 to-blue-600 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold mb-4">Welcome to Skill-Link</h1>
          <p className="text-xl opacity-90">
            Discover and connect with skilled professionals in your area
          </p>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Category Filter */}
        <div className="mb-8">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Filter by Category</h2>
          <div className="flex flex-wrap gap-2">
            {['all', 'Beautician', 'Interior Design', 'Photography', 'Hotel'].map(
              (category) => (
                <button
                  key={category}
                  onClick={() => handleCategoryFilter(category)}
                  className={`px-4 py-2 rounded-full font-medium transition ${
                    selectedCategory === category
                      ? 'bg-indigo-600 text-white'
                      : 'bg-white text-gray-700 border border-gray-300 hover:border-indigo-600'
                  }`}
                >
                  {category === 'all' ? 'All Categories' : category}
                </button>
              )
            )}
          </div>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="text-center py-12">
            <div className="inline-block animate-spin">
              <div className="w-10 h-10 border-4 border-gray-300 border-t-indigo-600 rounded-full"></div>
            </div>
            <p className="text-gray-600 mt-4">Loading professionals...</p>
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
            {error}
          </div>
        )}

        {/* Professionals Grid */}
        {!loading && !error && (
          <>
            {filteredProfessionals.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProfessionals.map((professional) => (
                  <ProfessionalCard
                    key={professional._id}
                    professional={professional}
                    isAuthenticated={!!token}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-gray-600 text-lg">
                  {professionals.length === 0
                    ? 'No professionals available yet.'
                    : 'No professionals found matching your search.'}
                </p>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default Home;
