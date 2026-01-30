import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import ProtectedRoute from './ProtectedRoute';

const ProfessionalCard = ({ professional, isAuthenticated }) => {
  const getCategoryColor = (category) => {
    const colors = {
      Beautician: 'bg-pink-100 text-pink-800',
      'Interior Design': 'bg-blue-100 text-blue-800',
      Photography: 'bg-purple-100 text-purple-800',
      Hotel: 'bg-yellow-100 text-yellow-800',
    };
    return colors[category] || 'bg-gray-100 text-gray-800';
  };

  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition overflow-hidden">
      <div className="p-6">
        <div className="flex items-start justify-between mb-3">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">{professional.username}</h3>
            <p className="text-sm text-gray-600">{professional.email}</p>
          </div>
        </div>

        {professional.professionalDetails && (
          <>
            <div className="mb-4">
              <span
                className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${getCategoryColor(
                  professional.professionalDetails.category
                )}`}
              >
                {professional.professionalDetails.category}
              </span>
            </div>

            <div className="mb-4">
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-600">Status:</span>
                <span
                  className={`text-sm font-medium ${
                    professional.professionalDetails.isValidated
                      ? 'text-green-600'
                      : 'text-yellow-600'
                  }`}
                >
                  {professional.professionalDetails.isValidated ? '✓ Verified' : 'Pending Verification'}
                </span>
              </div>
            </div>
          </>
        )}

        {isAuthenticated ? (
          <Link
            to={`/professional/${professional._id}`}
            className="inline-block w-full text-center bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2 px-4 rounded-lg transition"
          >
            View Full Profile
          </Link>
        ) : (
          <Link
            to="/login"
            className="inline-block w-full text-center bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2 px-4 rounded-lg transition"
          >
            Login to View Details
          </Link>
        )}
      </div>
    </div>
  );
};

export default ProfessionalCard;
