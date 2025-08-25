import React from 'react';

const heroBgImage = 'http://localhost:8000/temp/heroIMage.png'; 

const Header = () => {
  return (
    <header 
       className="h-screen text-white flex flex-col p-5 md:px-20"
      style={{ 
        // ✅ Change the opacity values in the gradient
        backgroundImage: `linear-gradient(rgba(20, 20, 40, 0.3), rgba(20, 20, 40, 0.2)), url(${heroBgImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center'
      }}
    >
      {/* Navigation Bar as per SRS 2.1 */}
      <nav className="w-full flex justify-between items-center">
        <div className="text-2xl font-bold">
          <span>trail wayfarer</span>
        </div>
        
        <ul className="hidden md:flex items-center list-none gap-10">
          <li><a href="#destinations" className="pb-1 border-b-2 border-white transition-colors">Destinations</a></li>
          <li><a href="#inquiry" className="pb-1 border-b-2 border-transparent hover:border-white transition-colors">Services & Visas</a></li>
          <li><a href="#about" className="pb-1 border-b-2 border-transparent hover:border-white transition-colors">About Us</a></li>
        </ul>
        
        <a href="#inquiry" className="bg-white/20 border border-white rounded-full font-bold py-3 px-6 hover:bg-white hover:text-indigo-800 transition-colors duration-300">
          Book a Trip ✈️
        </a>
      </nav>

      {/* Hero Content Area */}
      {/* <div className="flex-grow flex flex-col justify-end pb-16">
        <h1 className="text-5xl lg:text-6xl font-extrabold leading-tight">
          TRAIL THE WORLD,<br />THE WAYFARER WAY!
        </h1>
      </div> */}
    </header>
  );
};

export default Header;