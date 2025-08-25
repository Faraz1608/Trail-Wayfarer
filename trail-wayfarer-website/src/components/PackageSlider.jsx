import React, { useState, useEffect, useRef } from 'react'; // Import useState and useEffect
import { ChevronLeft, ChevronRight } from 'lucide-react';

// --- Reusable Package Card Component (No changes) ---
const PackageCard = ({ name, image }) => {
  return (
    <div className="relative flex-shrink-0 w-[280px] h-[380px] rounded-2xl overflow-hidden shadow-lg snap-start">
      <img src={image} alt={name} className="w-full h-full object-cover" />
      <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
        <h3 className="text-white text-2xl font-bold">{name}</h3>
      </div>
    </div>
  );
};

// --- Main Slider Component (Updated to fetch data) ---
const PackageSlider = ({ title, apiUrl }) => {
  const [packages, setPackages] = useState([]); // State to hold the fetched packages
  const sliderRef = useRef(null);

  // useEffect to fetch data when the component mounts
  useEffect(() => {
    const fetchPackages = async () => {
      try {
        const response = await fetch(apiUrl);
        const data = await response.json();
        setPackages(data);
      } catch (error) {
        console.error("Failed to fetch packages:", error);
      }
    };

    fetchPackages();
  }, [apiUrl]); // Dependency array ensures this runs again if apiUrl changes

  const handlePrev = () => {
    if (sliderRef.current) sliderRef.current.scrollLeft -= 312;
  };

  const handleNext = () => {
    if (sliderRef.current) sliderRef.current.scrollLeft += 312;
  };

  return (
    <section className="bg-white py-20 px-4 md:px-10">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold text-center text-indigo-900 uppercase mb-12">
          {title}
        </h2>
        <div className="relative flex items-center">
          <button onClick={handlePrev} className="absolute -left-5 top-1/2 -translate-y-1/2 bg-white/80 rounded-full p-2 shadow-md hover:bg-white z-10">
            <ChevronLeft size={28} className="text-indigo-900" />
          </button>
          
          <div ref={sliderRef} className="flex items-center gap-8 overflow-x-auto scroll-smooth snap-x snap-mandatory no-scrollbar p-4">
            {packages.length > 0 ? (
              packages.map((pkg) => (
                <PackageCard key={pkg.id} name={pkg.name} image={pkg.image} />
              ))
            ) : (
              <p>Loading packages...</p> // Show a loading message
            )}
          </div>

          <button onClick={handleNext} className="absolute -right-5 top-1/2 -translate-y-1/2 bg-white/80 rounded-full p-2 shadow-md hover:bg-white z-10">
            <ChevronRight size={28} className="text-indigo-900" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default PackageSlider;