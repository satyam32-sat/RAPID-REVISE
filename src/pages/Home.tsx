import React from 'react';
import { GraduationCap, Users, Calendar, Award } from 'lucide-react';

export function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 via-white to-blue-100 text-gray-800">

      {/* Navbar */}
      <header className="flex justify-between items-center px-8 py-4 bg-white shadow-sm sticky top-0 z-50">
        <div className="flex items-center gap-2 text-blue-700 font-bold text-xl">
          <GraduationCap className="w-6 h-6" />
          Rapid Revise Express
        </div>
        <nav className="hidden md:flex gap-6 text-sm font-medium text-gray-700">
          <a href="#" className="hover:text-blue-600">How it Works</a>
          <a href="/find-tutor" className="hover:text-blue-600">Find Tutors</a>
          <a href="/dashboard" className="hover:text-blue-600">Dashboard</a>
          <a href="#" className="hover:text-blue-600">tanu</a>
          <a href="#" className="hover:text-blue-600">Logout</a>
        </nav>
      </header>

      {/* Hero */}
      <section className="text-center py-20 px-6">
        <h1 className="text-5xl md:text-6xl font-extrabold text-blue-800 mb-4">
          Welcome to <span className="text-blue-600">Rapid Revise Express</span>
        </h1>
        <p className="text-lg md:text-xl text-gray-700 max-w-2xl mx-auto mt-2">
          Find your perfect tutor and experience personalized, effective learning that brings results.
        </p>
      </section>

      {/* Features */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 px-6 md:px-10 pb-20">
        {[
          {
            icon: <GraduationCap className="w-10 h-10 text-blue-600" />,
            title: 'Expert Tutors',
            desc: 'Learn from qualified and experienced tutors in your field.',
            bg: 'bg-rose-50',
          },
          {
            icon: <Users className="w-10 h-10 text-blue-600" />,
            title: '1-on-1 Sessions',
            desc: 'Personalized attention and focused learning environment.',
            bg: 'bg-emerald-50',
          },
          {
            icon: <Calendar className="w-10 h-10 text-blue-600" />,
            title: 'Flexible Scheduling',
            desc: 'Book sessions at times that work best for you.',
            bg: 'bg-yellow-50',
          },
          {
            icon: <Award className="w-10 h-10 text-blue-600" />,
            title: 'Guaranteed Results',
            desc: 'Track your progress and achieve your academic goals.',
            bg: 'bg-indigo-50',
          },
        ].map((f, i) => (
          <div
            key={i}
            className={`${f.bg} rounded-xl p-6 shadow-md hover:shadow-lg transition-all duration-300`}
          >
            <div className="flex justify-center mb-4">{f.icon}</div>
            <h3 className="text-lg font-semibold text-center mb-2">{f.title}</h3>
            <p className="text-gray-600 text-center text-sm">{f.desc}</p>
          </div>
        ))}
      </section>

      {/* CTA */}
      <section className="text-center px-6 pb-20">
        <div className="bg-blue-100 py-12 px-8 rounded-2xl max-w-4xl mx-auto shadow-md">
          <h2 className="text-3xl font-bold text-blue-800 mb-4">
            Ready to Start Learning with Rapid Revise Express?
          </h2>
          <p className="text-gray-700 mb-6 max-w-2xl mx-auto">
            Join thousands of students already boosting their academic performance with our expert-led sessions.
          </p>
          <a
            href="/find-tutor"
            className="inline-block bg-blue-600 text-white px-8 py-3 rounded-full font-semibold hover:bg-blue-700 transition"
          >
            Find a Tutor Now
          </a>
        </div>
      </section>
    </div>
  );
}
