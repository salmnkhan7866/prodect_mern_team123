
import { Toaster } from 'react-hot-toast';
import { Route, BrowserRouter as Router, Routes } from 'react-router-dom';
import './App.css';
import Create from './components/add.jsx';




function App() {
  
  return (
    <div className='App'>

      <Toaster />
      <Router>
  <Routes>
    <Route path="/" element={<Create />} />
  </Routes>
</Router>
    </div>
    
  )
}

export default App;
