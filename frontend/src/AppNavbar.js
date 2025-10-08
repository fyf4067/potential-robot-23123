import React, { useState, useEffect } from 'react';
import { Navbar, NavbarBrand, NavLink, NavItem, Nav, NavbarToggler, Collapse } from 'reactstrap';
import { Link } from 'react-router-dom';
import tokenService from './services/token.service';
import jwt_decode from "jwt-decode";
import "./static/css/home/home.css";
function AppNavbar({ onAjustesClick }) {
    const [roles, setRoles] = useState([]);
    const [username, setUsername] = useState("");
    const jwt = tokenService.getLocalAccessToken();
    const [collapsed, setCollapsed] = useState(true);

    const toggleNavbar = () => setCollapsed(!collapsed);

    useEffect(() => {
        if (jwt) {
            setRoles(jwt_decode(jwt).authorities);
            setUsername(jwt_decode(jwt).sub);
        }
        const handler = () => {
            const newJwt = tokenService.getLocalAccessToken();
            if (newJwt) {
                setRoles(jwt_decode(newJwt).authorities);
                setUsername(jwt_decode(newJwt).sub);
            } else {
                setRoles([]);
                setUsername("");
            }
        };
        window.addEventListener('authChanged', handler);
        return () => window.removeEventListener('authChanged', handler);
    }, [jwt])

    let adminLinks = <></>;
    let ownerLinks = <></>;
    let userLinks = <></>;
    let userLogout = <></>;
    let publicLinks = <></>;

    roles.forEach((role) => {
        if (role === "ADMIN") {
            adminLinks = (
                <>
                    <NavItem>
                        <NavLink className="no-select" style={{ color: "white" }} tag={Link} to="/users">Users</NavLink>
                    </NavItem>
                </>
            )
        }
    })

    if (!jwt) {
        publicLinks = (
            <>
                {/*
                <NavItem>
                    <NavLink style={{ color: "white" }} id="docs" tag={Link} to="/docs">Docs</NavLink>
                </NavItem>
                */}
                {/*
                <NavItem>
                    <NavLink style={{ color: "white" }} id="plans" tag={Link} to="/plans">Pricing Plans</NavLink>
                </NavItem>
                */}
                <NavItem>
                    <NavLink className="no-select" style={{ color: "white" }} id="register" tag={Link} to="/register">Register</NavLink>
                </NavItem>
                <NavItem>
                    <NavLink className="no-select" style={{ color: "white" }} id="login" tag={Link} to="/login">Login</NavLink>
                </NavItem>
                <NavItem className="d-flex">
                    <NavLink style={{ color: "white" }} id="ajustes" to="#" onClick={e => { e.preventDefault(); onAjustesClick(); }}>
                        <img alt="ajustes" src="/ajustesIcono.png" style={{ height: 30, width: 30, cursor: "pointer" }} />
                    </NavLink>
                </NavItem>
            </>
        )
    } else {
        /* userLinks = (
             <>
                 <NavItem>
                     <NavLink style={{ color: "white" }} tag={Link} to="/dashboard">Dashboard</NavLink>
                 </NavItem>
             </>
         ) */
        userLogout = (
            <>
                {/*
                <NavItem>
                    <NavLink style={{ color: "white" }} id="docs" tag={Link} to="/docs">Docs</NavLink>
                </NavItem>
                */}
                {/*
                <NavItem>
                    <NavLink style={{ color: "white" }} id="plans" tag={Link} to="/plans">Pricing Plans</NavLink>
                </NavItem>
                */}
                <NavItem className="d-flex">
                    <NavLink className="no-select" style={{ color: "white" }} id="profile" tag={Link} to="/profile">{username}</NavLink>
                </NavItem>
                <NavItem className="d-flex">
                    <NavLink className="no-select" style={{ color: "white" }} id="profile" tag={Link} to="/profile">
                        <img alt="usuario" src="/iconoUsuario.png" style={{ height: 30, width: 30 }} />
                    </NavLink>
                </NavItem>
                <NavItem className="d-flex">
                    <NavLink className="no-select" style={{ color: "white" }} id="ajustes" to="#" onClick={e => { e.preventDefault(); onAjustesClick(); }}>
                        <img alt="ajustes" src="/ajustesIcono.png" style={{ height: 30, width: 30, cursor: "pointer" }} />
                    </NavLink>
                </NavItem>
            </>
        )

    }

    return (
        <div>
            <Navbar expand="md" dark color="dark">
                <NavbarBrand href="/">
                    <img className="no-select" alt="logo" src="/logo1-recortado.png" style={{ height: 40, width: 70 }} />
                </NavbarBrand>
                <NavbarToggler onClick={toggleNavbar} className="ms-2" />
                <Collapse isOpen={!collapsed} navbar>
                    <Nav className="me-auto mb-2 mb-lg-0" navbar>
                        {userLinks}
                        {adminLinks}
                        {ownerLinks}
                    </Nav>
                    <Nav className="ms-auto mb-2 mb-lg-0" navbar>
                        {publicLinks}
                        {userLogout}
                    </Nav>
                </Collapse>
            </Navbar>
        </div>
    );
}

export default AppNavbar;