import React from "react";
import ReactDOM from "react-dom/client";

import { Provider } from "react-redux";

import { storage } from "./store.jsx";

import { createRoot } from 'react-dom/client';

import App from './App.jsx'

ReactDOM.createRoot(document.getElementById('root')).render(
  <Provider store={storage}>
    <App />
  </Provider>
)
