import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import Feed from "./pages/feed";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Communities from "./pages/communities";
import Resources from "./pages/resources";
import Events from "./pages/event";
import Account from "./pages/account";

function App() {
  const [count, setCount] = useState(0);

  return (
    <Router>
      <Routes>
        <Route path="/feed" element={<Feed />} />
        <Route path="/communities" element={<Communities />} />
        <Route path="/resources" element={<Resources />} />
        <Route path="/events" element={<Events />} />
        {/* <Route path="/qa" element={<div>Q&A Page</div>} />
        <Route path="/projects" element={<div>Projects Page</div>} />*/}
        <Route path="/account" element={<Account />} />
      </Routes>
    </Router>
  );
}

export default App;
