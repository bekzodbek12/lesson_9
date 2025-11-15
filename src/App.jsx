import { Route, Routes } from 'react-router-dom';
import Header from './components/Header';
import Home from './Pages/Home/Home';
import About from './Pages/About/about';
import Services from './Pages/Services/service';
import Contact from './Pages/Contact/contact';
import './App.css'
function App() {
  return (
    <div>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/service" element={<Services />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </div>
  );
}

export default App;
