import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import Navbar from './components/Navbar';
import HomeLayout from './components/HomeLayout';
import BrandsSection from './components/BrandsSection';
import AgencySection from './components/AgencySection';
import CreativeCampaign from './components/CreativeCampaign';
import OpinionSection from './components/OpinionSection';
import WebinarEventSection from './components/WebinarEventSection';
import CaseStudySection from './components/caseStudy/CaseStudySection';
import CaseStudyDetail from './components/caseStudy/CaseStudyDetail';
import CaseStudyList from './components/caseStudy/CaseStudyList';
import UploadArticle from "./components/UploadArticle";
import Footer from './components/Footer';
import './styles/App.css';

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={
        <>
      <HomeLayout />
      <BrandsSection />
      <AgencySection />
      <CreativeCampaign />
      <OpinionSection />
      <CaseStudySection />
      <WebinarEventSection />
      </>
      } />
      <Route path="/upload" element={<UploadArticle />} />
      <Route path="/case-study" element={<CaseStudyList />} />
      <Route path="/case-study/:id" element={<CaseStudyDetail />} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;
