import { useState } from "react";
import "./App.css";
import Header from "./components/Header";
import Login from "./pages/Login";
import Main from "./pages/Main";
import Location from "./pages/Location";
import Footer from "./components/Footer";
import { Routes, Route } from "react-router-dom";
import Settings from "./pages/Settings";

function App() {
  return (
    <div className="app">
      <Header />
      <div className="content">
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/main" element={<Main />} />
          <Route path="/location" element={<Location />} />
          <Route path="/settings" element={<Settings />} />
        </Routes>
      </div>
      <Footer />
    </div>
  );
}

export default App;
