import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Home from './pages/Home';
import Auction from './pages/Auction';
import CommitteePage from './pages/CommitteePage';
import CompletedPage from './pages/CompletedPage';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/auction/:id" element={<Auction />} />
        <Route path="/Committee" element={<CommitteePage />} />
        <Route path="/completed/:id" element={<CompletedPage />} />
      </Routes>
    </Router>
  );
}

export default App;