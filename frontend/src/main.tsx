import React from 'react';
import ReactDOM from 'react-dom/client';
import Navbar from './sections/Navbar';
import App from './App';
import './styles/global.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <Navbar/>
    <App />
  </React.StrictMode>
);
