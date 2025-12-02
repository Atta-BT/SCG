import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Home from './pages/Home';
import Auction from './pages/Auction';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/auction/:id" element={<Auction />} />
      </Routes>
    </Router>
  );
}

export default App;