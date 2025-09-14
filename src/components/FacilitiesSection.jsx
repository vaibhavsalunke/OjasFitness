import React from "react";
import { Dumbbell, Droplets, Bath, Music, Heart, Zap } from "lucide-react";

const FacilitiesSection = () => {
  const facilities = [
    {
      icon: <Droplets className="w-12 h-12" />,
      title: "Steam Bath",
      description:
        "Relax and detoxify in our premium steam rooms with therapeutic benefits for muscle recovery.",
    },
    {
      icon: <Bath className="w-12 h-12" />,
      title: "Bath",
      description:
        "Luxurious bathing facilities with hot and cold therapy options for complete relaxation.",
    },
    {
      icon: <Music className="w-12 h-12" />,
      title: "Zumba",
      description:
        "High-energy dance fitness classes that combine Latin rhythms with easy-to-follow moves.",
    },
    {
      icon: <Heart className="w-12 h-12" />,
      title: "Yoga",
      description:
        "Find your inner peace with our expert-led yoga sessions in a serene environment.",
    },
    {
      icon: <Zap className="w-12 h-12" />,
      title: "Cardio",
      description:
        "State-of-the-art cardio equipment including treadmills, ellipticals, and cycling machines.",
    },
    {
      icon: <Dumbbell className="w-12 h-12" />,
      title: "CrossFit",
      description:
        "Intense functional fitness training with expert coaches to push your limits.",
    },
  ];

  return (
    <section id="facilities" className="py-20 bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Our Facilities
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Discover world-class facilities designed to help you achieve your
            fitness goals
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {facilities.map((facility, index) => (
            <div
              key={index}
              className="bg-gray-800 p-8 rounded-xl hover:bg-gray-700 transition-all duration-300 group facility-card animate-fadeInUp"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="text-red-500 mb-6 group-hover:scale-110 transition-transform">
                {facility.icon}
              </div>
              <h3 className="text-2xl font-bold mb-4">{facility.title}</h3>
              <p className="text-gray-400 leading-relaxed">
                {facility.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FacilitiesSection;
