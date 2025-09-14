import React from "react";
import { Users, Clock, Star } from "lucide-react";

const StatsSection = () => {
  const stats = [
    {
      icon: <Users className="w-12 h-12 text-red-500 mx-auto mb-4" />,
      number: "5000+",
      label: "Happy Members",
      delay: "0.1s",
    },
    {
      icon: <Clock className="w-12 h-12 text-red-500 mx-auto mb-4" />,
      number: "24/7",
      label: "Open Hours",
      delay: "0.2s",
    },
    {
      icon: <Star className="w-12 h-12 text-red-500 mx-auto mb-4" />,
      number: "4.9",
      label: "Rating",
      delay: "0.3s",
    },
  ];

  return (
    <section className="py-20 bg-gray-800 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="p-6 animate-fadeInUp"
              style={{ animationDelay: stat.delay }}
            >
              {stat.icon}
              <h3 className="text-3xl font-bold mb-2">{stat.number}</h3>
              <p className="text-gray-400">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
