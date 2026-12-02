import React from 'react';
import ReactDOM from 'react-dom/client';

import '@fontsource/inter-tight/300.css';
import '@fontsource/inter-tight/400.css';
import '@fontsource/inter-tight/500.css';
import '@fontsource/inter-tight/600.css';
import '@fontsource/jetbrains-mono/400.css';
import '@fontsource/ballet/400.css';

import './styles/tokens.css';
import './styles/global.css';
import './styles/components.css';
import './styles/sections.css';

import App from './App.jsx';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
