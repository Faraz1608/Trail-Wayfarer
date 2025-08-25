import React, { useState, useEffect } from 'react'; // Import useState and useEffect
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';

const StarRating = ({ rating }) => (
  <div className="flex gap-1">
    {[...Array(5)].map((_, i) => (
      <Star key={i} size={16} className={i < rating ? "text-yellow-400 fill-current" : "text-gray-300"} />
    ))}
  </div>
);

const Testimonials = () => {
  const [testimonials, setTestimonials] = useState([]); // State for testimonials
  const [currentIndex, setCurrentIndex] = useState(0);

  // useEffect to fetch testimonials
  useEffect(() => {
    const fetchTestimonials = async () => {
      try {
        const response = await fetch('http://localhost:8000/api/testimonials');
        const data = await response.json();
        setTestimonials(data);
      } catch (error) {
        console.error("Failed to fetch testimonials:", error);
      }
    };
    fetchTestimonials();
  }, []); // Empty array means this runs once on mount

  const handlePrev = () => {
    const isFirstSlide = currentIndex === 0;
    const newIndex = isFirstSlide ? testimonials.length - 1 : currentIndex - 1;
    setCurrentIndex(newIndex);
  };

  const handleNext = () => {
    const isLastSlide = currentIndex === testimonials.length - 1;
    const newIndex = isLastSlide ? 0 : currentIndex + 1;
    setCurrentIndex(newIndex);
  };
  
  if (testimonials.length === 0) {
    return <section className="bg-gray-50 py-20 text-center">Loading testimonials...</section>
  }

  return (
    <section className="bg-gray-50 py-20 px-4 md:px-10">
        {/* ... The rest of the Testimonials JSX is the same as before ... */}
        {/* It will now use the 'testimonials' state variable instead of the mock data */}
        <div className="max-w-5xl mx-auto">
            <h2 className="text-4xl font-bold text-center text-indigo-900 uppercase mb-16">Testimonials</h2>
            <div className="relative h-[400px] flex items-center justify-center">
                <button onClick={handlePrev} className="absolute left-0 top-1/2 -translate-y-1/2 z-10 p-2 rounded-full bg-white shadow-md"><ChevronLeft className="text-indigo-900" /></button>
                <div className="relative w-full h-full">
                    {testimonials.map((testimonial, index) => {
                        const isActive = index === currentIndex;
                        const isPrev = index === (currentIndex - 1 + testimonials.length) % testimonials.length;
                        const isNext = index === (currentIndex + 1) % testimonials.length;
                        let cardStyle = 'absolute transition-all duration-500 ease-in-out transform';
                        if (isActive) cardStyle += ' top-0 left-1/2 -translate-x-1/2 w-[80%] md:w-[60%] h-full z-20';
                        else if (isPrev) cardStyle += ' top-1/2 -translate-y-1/2 left-0 w-[60%] md:w-[45%] h-[80%] z-10 opacity-50 scale-90';
                        else if (isNext) cardStyle += ' top-1/2 -translate-y-1/2 right-0 w-[60%] md:w-[45%] h-[80%] z-10 opacity-50 scale-90';
                        else cardStyle += ' hidden';

                        return (
                            <div key={testimonial.id} className={cardStyle}>
                                <div className={`w-full h-full p-8 rounded-2xl flex flex-col justify-between ${isActive ? 'bg-indigo-900 text-white' : 'bg-gray-200 text-gray-600'}`}>
                                    <div className="flex items-start gap-4">
                                        {isActive && <img src={testimonial.image} alt={testimonial.name} className="w-16 h-16 rounded-full object-cover border-2 border-white" />}
                                        <div>
                                            <h3 className="font-bold text-xl">{testimonial.name}</h3>
                                            <StarRating rating={testimonial.rating} />
                                        </div>
                                    </div>
                                    {isActive && <p className="mt-4 text-sm leading-relaxed">{testimonial.review}</p>}
                                    {isActive && <a href="#" className="mt-4 font-semibold text-sm hover:underline">Learn more {'>'}</a>}
                                </div>
                            </div>
                        );
                    })}
                </div>
                <button onClick={handleNext} className="absolute right-0 top-1/2 -translate-y-1/2 z-10 p-2 rounded-full bg-white shadow-md"><ChevronRight className="text-indigo-900" /></button>
            </div>
        </div>
    </section>
  );
};

export default Testimonials;