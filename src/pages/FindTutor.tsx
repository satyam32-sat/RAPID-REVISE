import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { User } from '../types';

export const FindTutor = () => {
  const [tutors, setTutors] = useState<User[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    // Load tutors from localStorage
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const tutorsList = users.filter((user: User) => user.role === 'tutor');
    setTutors(tutorsList);
  }, []);

  const filteredTutors = tutors.filter(tutor => 
    tutor.subjects?.some(subject => 
      subject.toLowerCase().includes(searchQuery.toLowerCase())
    ) ||
    tutor.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Find a Tutor</h1>
        
        <div className="mb-8">
          <input
            type="text"
            placeholder="Search by subject or tutor name..."
            className="w-full max-w-md px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredTutors.map((tutor) => (
            <div
              key={tutor.id}
              className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300"
            >
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-900">{tutor.name}</h3>
                <p className="mt-2 text-gray-600">{tutor.bio}</p>
                <div className="mt-4">
                  <h4 className="text-sm font-medium text-gray-900">Subjects:</h4>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {tutor.subjects?.map((subject, index) => (
                      <span
                        key={index}
                        className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-100 text-indigo-800"
                      >
                        {subject}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="mt-4">
                  <p className="text-lg font-semibold text-indigo-600">rupees {tutor.hourlyRate}/ hour</p>
                </div>
                <button
                  onClick={() => navigate(`/book/${tutor.id}`)}
                  className="mt-4 w-full bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700 transition-colors duration-300"
                >
                  Book Session
                </button>
              </div>
            </div>
          ))}
        </div>

        {filteredTutors.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No tutors found matching your search criteria.</p>
          </div>
        )}
      </div>
    </div>
  );
};