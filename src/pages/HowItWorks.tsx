import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Calendar, Star, BookOpen, Users, Award } from 'lucide-react';

export const HowItWorks = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            How Rapid Revise Express Works
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Get started with these simple steps to find your perfect tutor and begin your learning journey
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          <div className="bg-white p-8 rounded-lg shadow-md">
            <Search className="w-12 h-12 text-indigo-600 mb-4" />
            <h3 className="text-xl font-semibold mb-2">1. Find Your Tutor</h3>
            <p className="text-gray-600">
              Browse through our selection of qualified tutors and find the perfect match for your subject and learning style.
            </p>
          </div>

          <div className="bg-white p-8 rounded-lg shadow-md">
            <Calendar className="w-12 h-12 text-indigo-600 mb-4" />
            <h3 className="text-xl font-semibold mb-2">2. Schedule a Session</h3>
            <p className="text-gray-600">
              Choose a convenient time slot that works for both you and your tutor.
            </p>
          </div>

          <div className="bg-white p-8 rounded-lg shadow-md">
            <BookOpen className="w-12 h-12 text-indigo-600 mb-4" />
            <h3 className="text-xl font-semibold mb-2">3. Start Learning</h3>
            <p className="text-gray-600">
              Begin your personalized learning journey with one-on-one attention from your tutor.
            </p>
          </div>

          <div className="bg-white p-8 rounded-lg shadow-md">
            <Users className="w-12 h-12 text-indigo-600 mb-4" />
            <h3 className="text-xl font-semibold mb-2">4. Interactive Sessions</h3>
            <p className="text-gray-600">
              Engage in interactive learning sessions designed to help you understand and retain information better.
            </p>
          </div>

          <div className="bg-white p-8 rounded-lg shadow-md">
            <Star className="w-12 h-12 text-indigo-600 mb-4" />
            <h3 className="text-xl font-semibold mb-2">5. Track Progress</h3>
            <p className="text-gray-600">
              Monitor your improvement and receive feedback from your tutor after each session.
            </p>
          </div>

          <div className="bg-white p-8 rounded-lg shadow-md">
            <Award className="w-12 h-12 text-indigo-600 mb-4" />
            <h3 className="text-xl font-semibold mb-2">6. Achieve Goals</h3>
            <p className="text-gray-600">
              Reach your academic goals with consistent support and guidance from expert tutors.
            </p>
          </div>
        </div>

        <div className="text-center bg-indigo-50 p-12 rounded-xl">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Ready to Start Your Learning Journey?
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            Join thousands of students who are already improving their grades with our expert tutors.
          </p>
          <button
            onClick={() => navigate('/register')}
            className="inline-block bg-indigo-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-indigo-700 transition-colors"
          >
            Get Started Now
          </button>
        </div>
      </div>
    </div>
  );
};