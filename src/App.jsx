import './App.css'
import LogIn from './components/LogIn'
import SignUp from './components/SignUp'
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

function App() {
  return (
    <Router>
      <Routes>
        {/* Default page should be SignUp */}
        <Route path="/" element={<SignUp />} />

        {/* After successful signup redirect here */}
        <Route path="/login" element={<LogIn />} />

        {/* Example home page (optional) */}
        <Route path="/home" element={<h1>Welcome Home</h1>} />
      </Routes>
    </Router>
  );
}

export default App;

