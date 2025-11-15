import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Signup from './Signup';
import Login from './Login';
import Forgot from './Forgot';
import Admin_approval from './Admin_approval';
import Receipt from './Receipt';

function App() {
  return (
    // <Router>
    //   <Routes>
    //     <Route path="/" element={<Signup />} />
    //     <Route path="/signup" element={<Signup />} />
    //     <Route path="/login" element={<Login />} />
    //     <Route path="/forgot" element={<Forgot />} />
    //   </Routes>
    // </Router>
    <Receipt/>
  );
}

export default App;