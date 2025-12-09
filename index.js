import React from 'react';
import ReactDOM from 'react-dom/client';

import './index.css';

import FacebookEmojiCounter from './Facebookemoji.js';
import ToggleMode from './ToggleModeComponent.js';

const root = ReactDOM.createRoot(document.getElementById('root'));

root.render(
  <React.StrictMode>
    <FacebookEmojiCounter type="Like" />
    <FacebookEmojiCounter type="Love" />
    <FacebookEmojiCounter type="happy" />
    <ToggleMode />
  </React.StrictMode>
);
