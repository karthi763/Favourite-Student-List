import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { FavouriteProvider } from "./context/FavouriteContext";
import { StudentProvider } from "./context/StudentContext";
import Navbar from "./components/Navbar";
import StudentListPage from "./pages/StudentListPage";
import FavouritesPage from "./pages/FavouritesPage";
import "./App.css";

function App() {
  return (
    <StudentProvider>
      <FavouriteProvider>
        <Router>
          <Navbar />
          <Routes>
            <Route path="/" element={<StudentListPage />} />
            <Route path="/favourites" element={<FavouritesPage />} />
          </Routes>
        </Router>
      </FavouriteProvider>
    </StudentProvider>
  );
}

export default App;
