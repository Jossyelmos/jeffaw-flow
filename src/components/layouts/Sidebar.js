import React, { useState } from 'react';
import './sidebar.scss';
import PropTypes from 'prop-types';
import logo from '../../images/logo3.png';
import { LuListChecks, LuPanelLeftClose } from "react-icons/lu";
import { RiHome2Line } from 'react-icons/ri';
import { IoSearch } from 'react-icons/io5';
import { NavLink } from 'react-router-dom';

const Sidebar = ({ title = 'Jeffaw Flow', icon = logo, collapsed, setCollapsed  }) => {

    return (
        <nav className={`sidebar ${collapsed ? "collapsed" : ""}`}>
            {/* Top */}
            <div className="sidebar-top">
                <div className='sidebar-header'>
    
                    <div className="brand">
                        <img 
                            src={icon} 
                            alt='Logo' 
                            onClick={collapsed ? () => setCollapsed(false) : undefined}
                            className={`logo-toggle ${collapsed ? "clickable" : ""}`}
                        />
                        {!collapsed && <h1>{title}</h1>}
                    </div>

                    {!collapsed && 
                        <LuPanelLeftClose 
                            className='icon icon-toggle'
                            onClick={() => setCollapsed(true)} 
                    />}
                    
                </div>

                <ul className="menu">
                    <li>
                        <NavLink to="/" className="link" data-tooltip="Home">
                            <RiHome2Line className="icon" />
                            {!collapsed && "Home"}
                        </NavLink>
                    </li>

                    <li>
                        <NavLink to="/trackers" className="link" data-tooltip="Tracker">
                            <LuListChecks className="icon" />
                            {!collapsed && "Tracker"}
                        </NavLink>
                    </li>

                    <li>
                        <NavLink to="/search" className="link" data-tooltip="Search">
                            <IoSearch className="icon" />
                            {!collapsed && "Search"}
                        </NavLink>
                    </li>
                </ul>
            </div>

            {/* Bottom */}
            <div className="sidebar-bottom">
                <ul>
                    <li>{!collapsed && "Account Settings"}</li>
                </ul>
            </div>
        </nav>
    );
};

Sidebar.propTypes = {
    title: PropTypes.string,
    icon: PropTypes.string,
}

export default Sidebar;