import { HashRouter, Routes, Route } from 'react-router-dom'

// components
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";

// pages
import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import Resume from "./pages/Resume.jsx";
import Work from "./pages/Work.jsx";

function App() {
  return (
    <HashRouter>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/work" element={<Work />} />
        <Route path="/resume" element={<Resume />} />
      </Routes>
      <Footer />
    </HashRouter>
  );
}

export default App;