import js from '@eslint/js';
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import './Game.css'
import GameBlock from '../components/GameBlock';
const Game = () => {
    const { catName } = useParams();
    const [gameData, setGameData] = useState([]);
    const [loading,setLoading]=useState(true);
    useEffect(() => {
        async function getGames() {
            const res = await fetch(`https://free-to-play-games-database.p.rapidapi.com/api/games?category=${catName}`, {
                method: 'GET',
                headers: {
                    'X-RapidAPI-Key': 'ec0fe77580mshc52ee9bf3f9edbep1a6e29jsn996d8ac761a7',
                    'X-RapidAPI-Host': 'free-to-play-games-database.p.rapidapi.com'
                }
            });
            const json = await res.json();
            setGameData(json)
            setLoading(false);
        }
        getGames();
    }, []);
    return (
        <div>
      {loading ? (
        <div className="loading">Loading...</div>
      ) : (
        <div className="gameBlocks">
          {gameData.map((ele) => (
            <GameBlock key={ele.id} game={ele} />
          ))}
        </div>
      )}
    </div>
    )
}

export default Game