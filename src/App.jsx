//import { useState } from 'react'
//import contacts from './contacts';
import { Routes, Route, Link } from "react-router-dom";
import SignupForm from './SignUpForm';
import './App.css'


function HomePage() {
  return (
    <>
      <h1>Welcome to the world of React!</h1>
      <h2>Where the possibilities are endless!!</h2>
    </>
  );
}


function AboutPage() {
  return (
    <>
      <h1>Want to learn React!</h1>
      <h2>You are in the rigth place!!</h2>
    </>
  );
}



function App() {

  return (
    <div>
      <nav style={{ display: "flex", gap: "1rem", marginBottom: "1rem" }}>
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
      </nav>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/contact" element={<SignupForm />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="*" element={<h1>404 Page Not Found</h1>} />

      </Routes>
    </div>
  );
}

export default App;
