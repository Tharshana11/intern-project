import './App.css';
import React, { useState } from 'react';
import Header from './components/Header';
import Navbar from './components/Navbar';
import Dashboard from './components/Dashboard';
import About from './components/About';
import ThemeContextProvider from './context/ThemeContextProvider';

function App() {
  const [activePage, setActivePage] = useState("Home");

  const renderPage = () => {
    switch (activePage) {
      case "Home":
        return <Dashboard />;
      case "About":
        return <About />;
      case "Contact":
        return <Contact />; // only if you created it
      default:
        return <Dashboard />;
    }
  };

  return (
    <ThemeContextProvider>
      <div className="flex">
        {/* Sidebar Header */}
        <Header />

        {/* Main Content */}
        <div className="grow ml-16 md:ml-64 h-full lg:h-screen bg-gray-100 text-gray-900 dark:bg-gray-900 dark:text-white">
          <Navbar activePage={activePage} setActivePage={setActivePage} />
          <div className="p-6 flex-grow">{renderPage()}</div>
        </div>
      </div>
    </ThemeContextProvider>
  );
}

export default App;
