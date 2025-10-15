import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from '../components/Header';
import Home from '../pages/Home';
import About from '../pages/About';
import AIEdit from '../pages/AIEdit';
import PriceEstimate from '../pages/PriceEstimate';
import Checkout from '../pages/Checkout';
import FormatSelect from '../pages/FormatSelect';
import GeminiTest from '../components/GeminiTest';

const Router = () => {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/select-format" element={<FormatSelect />} />
        <Route path="/ai-edit" element={<AIEdit />} />
        <Route path="/price" element={<PriceEstimate />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/test" element={<GeminiTest />} />
      </Routes>
    </BrowserRouter>
  );
};

export default Router;
