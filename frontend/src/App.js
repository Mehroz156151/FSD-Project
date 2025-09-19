import React from "react";
import ProfileCard from "./components/ProfileCard";
import WeatherWidget from "./components/WeatherWidget";
import QuoteGenerator from "./components/QuoteGenerator";
import NotesManager from "./components/NotesManager";
import "./App.css";

function App() {
  return (
    <div className="dashboard">
      <h1>🌟 My Space Dashboard</h1>
      <div className="grid">
        <ProfileCard />
        <WeatherWidget />
        <QuoteGenerator />
        <NotesManager />
      </div>
    </div>
  );
}

export default App;
