import React from 'react';
import Header from './components/Header';
import PackageSlider from './components/PackageSlider'; 
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';

function App() {
  const backendUrl = 'http://localhost:8000'; 

  return (
    <div>
      <Header />
      
      <main>
        <PackageSlider 
          title="International Packages"
          apiUrl={`${backendUrl}/api/international-packages`}
        />
        <PackageSlider 
          title="Domestic Packages"
          apiUrl={`${backendUrl}/api/domestic-packages`}
        />
        <Testimonials />
      </main>
      
      <Footer />
    </div>
  );
}

export default App;