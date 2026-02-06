import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './components/home/Home';
import Login from './components/Login';
import Signup from './components/Signup';
import Header from './components/header/Header';
import Listing from './pages/Listing';
import News from './pages/News';
import Shop from './pages/Shop';
import About from './pages/About';
import Footer from './components/footer/Footer';


function AppRoutes() {
 

  return (
    <>
       <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/listings" element={<Listing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/news" element={<News />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/about" element={<About />} />
      </Routes>
      <Footer />
    </BrowserRouter>
    </>
  )
}

export default AppRoutes
