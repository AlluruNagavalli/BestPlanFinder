import React from "react";

const Navbar=()=>{
    return(
        <nav className="navbar">
        <div className="logo">MyApp</div>
        <ul className="nav-Links">
            <li><a href='#Home'>Home</a></li>
            <li><a href='#AboutUs'>AboutUs</a></li>
            <li><a href='Services'>Services</a></li>
            <li><a href='contact'>Contact</a></li>
        </ul>
        </nav>
    );
};
export default Navbar;