import React, { useState } from 'react';
import './App.css';
import Sidebar from './components/layouts/Sidebar';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './components/pages/Home';
import Trackers from './components/pages/Tracker';
import Search from './components/pages/Search';
import setAuthToken from './Utils/AuthToken';
import Tracker from "./components/trackers/Tracker";

import TrackerState from './context/Tracker/TrackerState';


if (localStorage.getItem("token")) {
  setAuthToken(localStorage.getItem("token"));
}
console.log("TOKEN:", localStorage.token);

function App() {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <TrackerState>
      <BrowserRouter>
        <div className="App">
          <Sidebar collapsed={collapsed} setCollapsed={setCollapsed} />
          <div className={`main-content ${collapsed ? "collapsed" : ""}`}>
            <h1>Welcome to Jeffaw Job Tracker Application.</h1>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/trackers" element={<Trackers />} />
              <Route path="/search" element={<Search />} />
              <Route path="/jobs/:id" element={<Tracker />} />
            </Routes>
          </div>
        </div>
      </BrowserRouter>
    </TrackerState>
  );
}

export default App;
