import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Index from './view';
import PulauDetail from './view/PulauDetail';
import SpesiesDetail from './view/SpesiesDetail';

function App() {


  return (
    <>
      <Router>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/pulau/:slug" element={<PulauDetail />} />
          <Route path="/pulau/:slug/:jenis/:id" element={<SpesiesDetail />} />
        </Routes>
      </Router>
    </>
  );
}

export default App
