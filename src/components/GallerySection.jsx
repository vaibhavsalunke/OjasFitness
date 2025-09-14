import React, { useState } from "react";

const GallerySection = () => {
  const [showAll, setShowAll] = useState(false);

  const galleryItems = [
    {
      image:
        "https://images.pexels.com/photos/1552242/pexels-photo-1552242.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
      title: "Modern Equipment",
      description: "Latest fitness technology",
    },
    {
      image:
        "https://images.pexels.com/photos/1431282/pexels-photo-1431282.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
      title: "Group Classes",
      description: "Energetic group workouts",
    },
    {
      image:
        "https://images.pexels.com/photos/1954524/pexels-photo-1954524.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
      title: "Personal Training",
      description: "One-on-one guidance",
    },
    {
      image:
        "https://images.pexels.com/photos/3757942/pexels-photo-3757942.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
      title: "Yoga Studio",
      description: "Peaceful meditation space",
    },
    {
      image:
        "https://images.pexels.com/photos/1552106/pexels-photo-1552106.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
      title: "Cardio Zone",
      description: "Premium cardio equipment",
    },
    {
      image:
        "https://images.pexels.com/photos/1552252/pexels-photo-1552252.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
      title: "Free Weights",
      description: "Complete weight training",
    },
    {
      image:
        "https://images.pexels.com/photos/2247179/pexels-photo-2247179.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
      title: "Swimming Pool",
      description: "Olympic-size swimming pool",
    },
    {
      image:
        "https://images.pexels.com/photos/1552103/pexels-photo-1552103.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
      title: "Functional Training",
      description: "Versatile workout space",
    },
    {
      image:
        "https://images.pexels.com/photos/3289711/pexels-photo-3289711.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
      title: "Nutrition Bar",
      description: "Healthy post-workout meals",
    },
  ];

  const displayedItems = showAll ? galleryItems : galleryItems.slice(0, 6);

  return (
    <section id="gallery" className="py-20 bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 animate-fadeInUp">
            Our Gallery
          </h2>
          <p
            className="text-xl text-gray-400 max-w-2xl mx-auto animate-fadeInUp"
            style={{ animationDelay: "0.1s" }}
          >
            Take a look at our state-of-the-art facilities and vibrant community
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayedItems.map((item, index) => (
            <div
              key={index}
              className="relative group overflow-hidden rounded-xl animate-fadeInUp gallery-item"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-4 left-4 text-white">
                  <h3 className="text-xl font-bold">{item.title}</h3>
                  <p className="text-sm text-gray-300">{item.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View More Button */}
        <div
          className="text-center mt-12 animate-fadeInUp"
          style={{ animationDelay: "0.7s" }}
        >
          {!showAll ? (
            <button
              onClick={() => setShowAll(true)}
              className="bg-red-600 hover:bg-red-700 px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 hover:scale-105 btn-primary mr-4"
            >
              View More
            </button>
          ) : (
            <button
              onClick={() => setShowAll(false)}
              className="bg-gray-700 hover:bg-gray-600 px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 hover:scale-105 mr-4"
            >
              Show Less
            </button>
          )}
          <button className="bg-red-600 hover:bg-red-700 px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 hover:scale-105 btn-primary">
            Schedule a Tour
          </button>
        </div>
      </div>
    </section>
  );
};

export default GallerySection;
