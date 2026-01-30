import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import ProtectedRoute from '../components/ProtectedRoute';

const ProfessionalDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { token } = useAuth();
  const [professional, setProfessional] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchProfessionalDetail = async () => {
      try {
        setLoading(true);
        const response = await fetch(`http://localhost:5000/api/profiles/${id}`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (!response.ok) {
          if (response.status === 401) {
            navigate('/login');
            return;
          }
          throw new Error('Failed to fetch professional details');
        }

        const data = await response.json();
        setProfessional(data.data);
        setError('');
      } catch (err) {
        console.error('Error fetching professional:', err);
        setError('Failed to load professional details. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    if (token) {
      fetchProfessionalDetail();
    }
  }, [id, token, navigate]);

  if (!token) {
    return <navigate to="/login" />;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {loading && (
          <div className="text-center">
            <div className="inline-block animate-spin">
              <div className="w-10 h-10 border-4 border-gray-300 border-t-indigo-600 rounded-full"></div>
            </div>
            <p className="text-gray-600 mt-4">Loading professional details...</p>
          </div>
        )}

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
            {error}
          </div>
        )}

        {professional && (
          <div className="bg-white rounded-lg shadow-lg overflow-hidden">
            <div className="p-8">
              <button
                onClick={() => navigate(-1)}
                className="text-indigo-600 hover:text-indigo-700 font-medium mb-6"
              >
                ← Back
              </button>

              <div className="mb-6">
                <h1 className="text-3xl font-bold text-gray-900 mb-2">
                  {professional.username}
                </h1>
                <p className="text-lg text-gray-600">{professional.email}</p>
              </div>

              {professional.professionalDetails && (
                <div className="space-y-6">
                  <div className="border-t border-gray-200 pt-6">
                    <h2 className="text-xl font-semibold text-gray-900 mb-4">
                      Professional Information
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <p className="text-sm text-gray-600 mb-1">Category</p>
                        <p className="text-lg font-semibold text-gray-900">
                          {professional.professionalDetails.category}
                        </p>
                      </div>

                      <div>
                        <p className="text-sm text-gray-600 mb-1">Verification Status</p>
                        <div className="flex items-center gap-2">
                          <span
                            className={`text-lg font-semibold ${
                              professional.professionalDetails.isValidated
                                ? 'text-green-600'
                                : 'text-yellow-600'
                            }`}
                          >
                            {professional.professionalDetails.isValidated
                              ? '✓ Verified'
                              : 'Pending Verification'}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {professional.professionalDetails.certificateURL && (
                    <div className="border-t border-gray-200 pt-6">
                      <h3 className="text-lg font-semibold text-gray-900 mb-4">
                        Certificate
                      </h3>
                      <div className="bg-gray-50 p-4 rounded-lg">
                        <p className="text-sm text-gray-600 mb-3">
                          Skill Validation Certificate:
                        </p>
                        <a
                          href={`http://localhost:5000/uploads/${professional.professionalDetails.certificateURL}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-indigo-600 hover:text-indigo-700 font-medium"
                        >
                          <span>View Certificate</span>
                          <svg
                            className="w-4 h-4"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                            />
                          </svg>
                        </a>
                      </div>
                    </div>
                  )}

                  <div className="border-t border-gray-200 pt-6">
                    <button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-3 px-4 rounded-lg transition">
                      Contact Professional
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// Wrap with ProtectedRoute
const ProfessionalDetailPage = () => {
  return (
    <ProtectedRoute>
      <ProfessionalDetail />
    </ProtectedRoute>
  );
};

export default ProfessionalDetailPage;
