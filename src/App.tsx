import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import NavBar from "./component/Navbar/NavBar";
import Sidebar from './component/SideBar/Sidebar';
import Footer from './component/Footer/Footer';
import Router from './component/Routers/Router';
import { BrowserRouter } from 'react-router-dom';

function App() {
  const isLoggedIn = localStorage.getItem("token") ? true : false;

  return (
    <>
      <BrowserRouter>
      <div className="app-container">

        <NavBar isLoggedIn={isLoggedIn} />

        <div className="app-body">
          {/* Sidebar visible on all screens (SM and above) */}
          <div className="sidebar">
            <Sidebar isLoggedIn={isLoggedIn} />
          </div>

          <div className="main-content">
            <Router />    
          </div>
        </div>

        <Footer />
      </div>
      </BrowserRouter>
    </>
  );
}

export default App;
