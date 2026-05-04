import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import axios from "axios";

// 🔥 CAPTURE TOKEN FROM URL BEFORE REACT LOADS
const params = new URLSearchParams(window.location.search);
const token = params.get("token");

console.log("INDEX TOKEN:", token);

if (token) {
  localStorage.setItem("token", token);
  axios.defaults.headers.common["x-auth-token"] = token;

  // clean URL
  window.history.replaceState({}, document.title, "/");
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

