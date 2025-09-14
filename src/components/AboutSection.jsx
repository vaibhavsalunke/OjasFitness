import React from "react";

const AboutSection = () => {
  const features = [
    "Expert certified trainers",
    "Premium equipment and facilities",
    "Flexible membership plans",
    "Supportive community environment",
  ];

  return (
    <section id="about" className="py-20 bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Why Choose GymGym?
            </h2>
            <p className="text-xl text-gray-400 mb-8 leading-relaxed">
              At GymGym, we believe fitness is not just about physical
              transformation—it's about building confidence, discipline, and a
              healthier lifestyle. Our comprehensive facilities and expert
              guidance ensure you have everything you need to succeed.
            </p>
            <div className="space-y-4">
              {features.map((feature, index) => (
                <div key={index} className="flex items-center space-x-4">
                  <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                  <span className="text-lg">{feature}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            <div className="bg-gradient-to-br from-red-600 to-red-800 rounded-2xl p-8 text-center">
              <h3 className="text-3xl font-bold mb-4">Ready to Start?</h3>
              <p className="text-lg mb-6">
                Join thousands of members who have transformed their lives
              </p>
              <button className="bg-white text-red-600 hover:bg-gray-100 px-8 py-3 rounded-lg font-semibold transition-colors">
                Get Membership
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
