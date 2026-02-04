import './App.css';
import Create123 from './components/add.jsx';

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';

function App() {
  return (
    <div className="App">
      <Toaster />
      <Router>
        <Routes>
          {/* <Route path="/" element={<h1>Home Page</h1>} /> */}
          <Route path="/" element={<Create123 />} />
        </Routes>
      </Router>
    </div>
  );
}

export default App;
