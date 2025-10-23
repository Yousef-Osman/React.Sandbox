import { BrowserRouter } from 'react-router-dom';
import './App.css'
import AppRoutes from './routes/AppRoutes';
import Navbar from './components/Navbar';

function App() {

  return (
    <BrowserRouter>
      <Navbar />
      <main className='bg-gray-100'>
        <AppRoutes />
      </main>
    </BrowserRouter>
  );
}

export default App
