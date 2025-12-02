import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import Home from "./pages/Home.jsx";
import AddEntry from "./pages/AddEntry.jsx";
import ViewEntry from "./pages/ViewEntry.jsx";

import { Routes, Route } from "react-router-dom";

function App() {
  return (
    <div classname="app-layout">
      <Sidebar />

      <div classname="main-area">
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/add" element={<AddEntry />} />
        <Route path="/view" element={<ViewEntry />} />
      </Routes>
     </div>
    </div>
  );
}

export default App;
