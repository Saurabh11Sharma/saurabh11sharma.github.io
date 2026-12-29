import React from "react";
import ReactDOM from "react-dom/client";
import './index.css';
import OnlineCV from "./App.jsx";

ReactDOM.hydrateRoot(document.getElementById("root"),
  <React.StrictMode>
    <OnlineCV />
  </React.StrictMode>
);
