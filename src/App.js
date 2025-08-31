import './App.css';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header/Header";
import Footer from "./components/Footer/Footer";
import Home from "./pages/Home";
import About from "./pages/About";
import DiaDiem from './pages/DiaDiem';
import AmThuc from './pages/AmThuc';
import LeHoi from './pages/LeHoi';
import MuaSam from './pages/MuaSam';
import LuuTru from './pages/LuuTru';
import LuHanh from './pages/LuHanh';
import DiaDiemDetail from './pages/DiaDiemDetail';
import AtMsDetail from './pages/AtMsDetail';
import ArticleDetail from './pages/ArticleDetail';
import Login from "./pages/Login";
import LuHanhDetail from "./pages/LuHanhDetail";
import LuuTruDetail from "./pages/LuuTruDetail";
import TinTuc from "./pages/TinTuc";
// import NewsDetail from "./"

function App() {
  return (
    <Router>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />       {/* Trang chủ */}
        <Route path="/Home" element={<Home />} />       {/* Trang chủ */}
        <Route path="/About" element={<About />} /> {/* Trang giới thiệu */}
        <Route path="/DiaDiem" element={<DiaDiem />} />
        <Route path="/DiaDiem/:type" element={<DiaDiem />} />
        <Route path="/dia-diem/:id" element={<DiaDiemDetail />} />
        <Route path="/AmThuc" element={<AmThuc />} />
        <Route path="/AmThuc/:type" element={<AmThuc />} />
        <Route path="/chi-tiet/:type/:id" element={<AtMsDetail />} />
        <Route path="/LeHoi" element={<LeHoi />} />
        <Route path="/bai-viet/:type/:id" element={<ArticleDetail />} />
        <Route path="/MuaSam" element={<MuaSam />} />
        <Route path="/LuuTru" element={<LuuTru />} />
        <Route path="/LuuTru/:id" element={<LuuTruDetail />} />
        <Route path="/LuHanh" element={<LuHanh />} />
        <Route path="/LuHanh/:id" element={<LuHanhDetail />} />
        <Route path="/login" element={<Login />} />
        <Route path="/TinTuc" element={<TinTuc />} />
        {/* <Route path="/article/:type/:id" element={<ArticleDetail />} /> */}
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;
