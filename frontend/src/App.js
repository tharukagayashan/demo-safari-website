import React from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";

// Import components
import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Attractions from "./components/Attractions";
import Tickets from "./components/Tickets";
import Reviews from "./components/Reviews";
import Facilities from "./components/Facilities";
import AccessibilitySection from "./components/AccessibilitySection";
import Gallery from "./components/Gallery";
import PlanVisit from "./components/PlanVisit";
import Footer from "./components/Footer";

// Import mock data
import {
  heroData,
  aboutData,
  attractionsData,
  ticketData,
  reviewsData,
  facilitiesData,
  accessibilityData,
  galleryData,
  planVisitData,
  footerData
} from "./mock/mockData";

const Home = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero heroData={heroData} />
        <About aboutData={aboutData} />
        <Attractions attractionsData={attractionsData} />
        <Tickets ticketData={ticketData} />
        <Reviews reviewsData={reviewsData} />
        <Facilities facilitiesData={facilitiesData} />
        <AccessibilitySection accessibilityData={accessibilityData} />
        <Gallery galleryData={galleryData} />
        <PlanVisit planVisitData={planVisitData} />
      </main>
      <Footer footerData={footerData} />
    </div>
  );
};

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/demo-safari-website" element={<Home />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
