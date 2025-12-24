import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import WhyMasjid from './pages/WhyMasjid';
import Services from './pages/Services';
import Literature from './pages/Literature';
import Donate from './pages/Donate';
import Community from './pages/Community';

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/why-masjid" element={<WhyMasjid />} />
          <Route path="/services" element={<Services />} />
          <Route path="/literature" element={<Literature />} />
          <Route path="/donate" element={<Donate />} />
          <Route path="/community" element={<Community />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
