import logo from './logo.svg';
import './App.css';
import Mainpage from './components/Mainpage';
import { Route, Routes } from 'react-router-dom';
import Mealinfo from './components/Mealinfo';
import Navbar from './components/Navbar';
import LandingPage from './components/LandingPage';
import AboutUs from './components/AboutUs';
import ContactUs from './components/ContactUs';
function App() {
  
    
  return (
    
      <Routes>
        <Route path='/' element={<LandingPage />} />
        <Route path='/receipe' element={<Mainpage />} />
        <Route path='/:mealid' element={<Mealinfo />} />
        <Route path="/navbar" element={<Navbar />} />
        <Route path='/about' element={<AboutUs />} />
        <Route path='/contact' element={<ContactUs />} />
        </Routes>
        
    
  );
}

export default App;
