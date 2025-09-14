import React from "react";

const HeroSection = () => {
  return (
    <section
      id="home"
      className="pt-16 min-h-screen flex items-center relative overflow-hidden"
    >
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url(https://images.pexels.com/photos/1229356/pexels-photo-1229356.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop)",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900/90 via-gray-800/85 to-red-900/90"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center relative z-10">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-white to-red-500 bg-clip-text text-transparent animate-fadeInUp">
            Transform Your Body
          </h1>
          <p
            className="text-xl md:text-2xl text-gray-200 mb-8 max-w-3xl mx-auto animate-fadeInUp"
            style={{ animationDelay: "0.2s" }}
          >
            Experience the ultimate fitness journey at GymGym. State-of-the-art
            facilities, expert trainers, and a community that motivates you to
            achieve your goals.
          </p>
          <div
            className="flex flex-col sm:flex-row gap-4 justify-center animate-fadeInUp"
            style={{ animationDelay: "0.4s" }}
          >
            <button className="bg-red-600 hover:bg-red-700 px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 hover:scale-105 hover:shadow-lg btn-primary">
              Start Your Journey
            </button>
            <button className="border border-white hover:bg-white hover:text-gray-900 px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 hover:scale-105">
              View Facilities
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
