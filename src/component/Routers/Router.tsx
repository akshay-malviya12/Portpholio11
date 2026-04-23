import AddUser from "../User/Add";
import GetUser from "../User/View";
import UpdateUser from "../User/Update";
import DeleteUser from "../User/Delete";
import Login from "../Auth/Login";
import SignUp from "../Auth/SignUp";
// import {Home,About,Service,Blog,Contact} from "../Navbar/Home";
import Home from "../Navbar/Home";
import About from "../Navbar/About";
import Service from "../Navbar/Service";
import Blog from "../Navbar/Blog";
import Contact from "../Navbar/Contact";
import Profile from "../Profile/Profile";
import { Routes, Route } from 'react-router-dom';
import Dashboard from "../DashBorad/Dashboard";

import AddProduct from "../Product/Add";
import GetProduct from "../Product/View";
import UpdateProduct from "../Product/Update";
import DeleteProduct from "../Product/Delete";

import Report from "../Reports/Report";
import Setting from "../Setting/Setting";
import Example from "../../Example/Example";

const Router = () => {
    return (
        <>
            <Routes>
                {/* Auth Routers */}
                <Route path="/login" element={<Login />} />
                <Route path="/signup" element={<SignUp />} />

                {/* NavBar Content Routers ....... */}
                <Route path="/" element={<Home />} />
                <Route path="/Home" element={<Home />} />
                <Route path="/About" element={<About />} />
                <Route path="/Service" element={<Service />} />
                <Route path="/Blog" element={<Blog />} />
                <Route path="/Contact" element={<Contact />} />

                {/* DashBoard Router */}
                <Route path="/Dashboard" element={<Dashboard />} />

                {/* User Routers  */}
                <Route path="/User/Add" element={<AddUser />} />
                <Route path="/User/View" element={<GetUser />} />
                <Route path="/User/Update" element={<UpdateUser />} />
                <Route path="/User/Delete" element={<DeleteUser />} />
                <Route path="/Profile/Profile" element={<Dashboard />} />

                {/* Product Routers  */}
                <Route path="/Product/Add" element={<AddProduct />} />
                <Route path="/Product/View" element={<GetProduct />} />
                <Route path="/Product/Update" element={<UpdateProduct />} />
                <Route path="/Product/Delete" element={<DeleteProduct />} />

                {/* Profile */}

                <Route path="/Profile" element={<Profile />} />
                <Route path="/Report" element={<Report />} />
                <Route path="/Setting" element={<Setting />} />

                <Route path="/Example/Example" element={<Example />} />

                {/* <Route path="/about" element={<AboutPage />} />
                    <Route path="/contact" element={<ContactPage />} />
                    <Route path="/about" element={<AboutPage />} />
                    <Route path="/contact" element={<ContactPage />} /> */}
            </Routes>

        </>
    )
}

export default Router;