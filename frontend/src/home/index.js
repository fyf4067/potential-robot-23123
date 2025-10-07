import React from 'react';
import '../App.css';
import '../static/css/home/home.css';
import logo from '../static/images/salmonLogo.png'
import { useNavigate } from 'react-router-dom';

export default function Home(){
    const navigate = useNavigate();

    return(
        <div className="home-page-container">
            <div className="hero-div">
                <h1>Upstream</h1>
                <button className="get-started-button" onClick={() => navigate('/mainMenu')}>Play</button>                           
            </div>
        </div>
    );
}