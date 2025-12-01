import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
// import App from './App';
import reportWebVitals from './reportWebVitals';
// import Login from './Components/Login';
// import Register from './Components/Register';
import Main from './Components/Main';
// import Counter from './Components/Counter';
// import Javascript from './Components/Javascript';
// import Fir from './Components/First';
// import { First } from './Components/First';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    {/* <App /> */}
    {/* <First /> */}
    {/* <Fir /> */}
    {/* <Javascript /> */}
    {/* <Counter /> */}
    {/* <Login /> */}
    {/* <Register /> */}
    <Main />

  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
