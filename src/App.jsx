import React, { useState, useEffect } from 'react';
import Navbar from './components/UI/Navbar';
import Hero from './components/UI/Hero';
import FoodGrid from './components/UI/FoodGrid';
import Footer from './components/UI/Footer';
import PopupCard from './components/UI/PopupCard';
import CustomCursor from './components/UI/CustomCursor';
import { foodData } from './data/foodData';

function App() {
 const [darkMode, setDarkMode] = useState(false);
 const [selectedFood, setSelectedFood] = useState(null);

 useEffect(() => {
  if (darkMode) {
   document.documentElement.classList.add('dark');
  } else {
   document.documentElement.classList.remove('dark');
  }
 }, [darkMode]);

 return (
  <div className="min-h-screen bg-soil-light dark:bg-soil-dark transition-colors duration-500 overflow-x-hidden selection:bg-eco-200">
   <CustomCursor />
   <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />

   <main>
    <section className="bg-gradient-to-b from-soil-light via-soil-light to-white dark:from-soil-dark dark:via-soil-dark dark:to-eco-950/20">
     <Hero foodData={foodData} onFoodClick={setSelectedFood} />
    </section>

    <section className="bg-white/40 dark:bg-soil-dark/10 relative">
     <FoodGrid foodData={foodData} />
    </section>
   </main>

   <Footer />

   {selectedFood && (
    <PopupCard
     food={selectedFood}
     onClose={() => setSelectedFood(null)}
    />
   )}
  </div>
 );
}

export default App;
