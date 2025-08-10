import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App";
import reportWebVitals from "./reportWebVitals";
//import Profile from "./component/Profile";
// import Header from "./component/Header";
// import Navigation from "./component/NavigationBar";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    {/* <Profile />
    <Counter /> */}
    {/* <Header />
    <Navigation /> */}
    <App />
  </React.StrictMode>
);
reportWebVitals();
