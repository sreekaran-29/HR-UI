import React from 'react';
import SideNavBar from './Navbar/SideNavBar';
import './Navbar/SideNav.css'
const Layout = ({ children,name }) => {
    return (
        <div>
            <SideNavBar topname={name} />
            <div className="content">
                {children}
            </div>
        </div>
    );
}

export default Layout;
