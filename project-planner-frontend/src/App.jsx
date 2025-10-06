import './App.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import LoginSignup from './components/loginAsignup'; // Assuming this component exists

function App() {
  return (

    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/loginAsignup" element={<LoginSignup />} />
      
    </Routes>
  );
}

export default App;
