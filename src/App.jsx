import { useState } from 'react'

import './App.css'
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Index from './view';
import PulauDetail from './view/PulauDetail';
import SpesiesDetail from './view/SpesiesDetail';

function App() {


  return (
    <>
      
      {/* <img src="/logo.png" className="logo" alt="Nusantara Wild Logo" /> */}
      <Router>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/islands/:slug" element={<PulauDetail />} />
          <Route path="/flora-fauna/:id" element={<SpesiesDetail />} />
        </Routes>
      </Router>
    </>
  );
}

export default App
