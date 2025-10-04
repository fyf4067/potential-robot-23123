import React from 'react';
import '../App.css';
import '../static/css/home/home.css';
import logo from '../static/images/salmonLogo.png'

export default function Home(){
    return(
        <div className="home-page-container">
            <div className="hero-div">
                <h1>Upstream</h1>
                <button className="get-started-button">Play</button>                            
            </div>
        </div>
    );
}