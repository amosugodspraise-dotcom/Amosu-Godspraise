import React from 'react';
import './App.css';
import Header from './sections/Header';
import Card from './components/Card';

function App() {
  return (
    <div className="App">
      <Header />
      <div className="content-container">
        <Card title="Project Info" content="This is my GIT Assignment" />
        <Card title="Tech Stack" content="React, HTML, and CSS" />
      </div>
    </div>
  );
}

export default App;
