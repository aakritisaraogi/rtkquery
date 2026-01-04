import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import {Provider} from 'react-redux'
import {store} from './store'
import{ApiProvider} from '@reduxjs/toolkit/query/react'
import { jsonPlaceholderApi } from './service/jsonPlaceHolderApi';
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(

  <React.StrictMode>
    <Provider store={store}>
   <App />
    </Provider>
  </React.StrictMode>
);//App will be able to access the store
//Store deals with local states and not the api states

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
