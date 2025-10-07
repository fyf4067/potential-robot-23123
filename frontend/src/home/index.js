import React from 'react';
import '../App.css';
import '../static/css/home/home.css';
import { useNavigate } from 'react-router-dom';
import { playClickSound } from "../components/audio";

export default function Home(){
    const navigate = useNavigate();

    return(
        <div className="home-page-container">
            <div className="hero-div">
                <h1>Upstream</h1>
                <button className="get-started-button" onClick={() => {playClickSound(); navigate('/mainMenu')}}>Play</button>                           
            </div>
        </div>
    );
}