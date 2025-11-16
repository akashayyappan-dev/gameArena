import React from 'react'
import './GameBlock.css'
const GameBlock = ({game}) => {
    return (
        <>
            <div className="game-card">
                <img src={game.thumbnail} alt={game.title} />
                <h3>{game.title}</h3>
                <p>{game.genre}</p>
                <a href={game.game_url} target="_blank" rel="noreferrer">
                    Play Now
                </a>
            </div>
        </>
    )
}

export default GameBlock