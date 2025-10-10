import React from 'react';
import '../App.css';
import '../static/css/home/home.css';
import { useNavigate } from 'react-router-dom';
import { playClickSound } from "../components/audio";

export default function Home({volume2}){
    const navigate = useNavigate();

    return(
        <div className="home-page-container">
            <div className="hero-div">
                <h1 className="no-select">Upstream</h1>
                <button className="get-started-button no-select" onClick={() => {playClickSound(volume2 / 100); navigate('/mainMenu')}}>Play</button>                           
            </div>
        </div>
    );
}