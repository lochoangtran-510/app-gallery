import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'

const container = document.getElementById('root');
const root = createRoot(container);

console.log("React is starting...");

root.render(
    <App />
);
