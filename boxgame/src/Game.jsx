import React, { useEffect, useState } from 'react'
import './App.css'

export default function Game() {
  const [score, setScore] = useState(0)
  const [position, setPosition] = useState({ top: 0, left: 0 })
  const [time, setTime] = useState(20)
  const [screen, setScreen] = useState(1)
  function handleStart() {
    setScreen(2)
    moveTheBox()
  }
  useEffect(() => {
    if (screen !== 2) return
    if (time === 0) {
      setScreen(3)
      return
    }
    const interval = setInterval(() => { setTime(dec => dec - 1), moveTheBox() }
      , 1000)
    return () => clearInterval(interval)
  }, [time, screen])

  function clickTheBox() {
    if (time === 0) return
    setScore(inc => inc + 1)
  }
  function moveTheBox() {
    //co-ordinates
    const randomTop = Math.floor(Math.random() * 400)
    const randomLeft = Math.floor(Math.random() * 400)

    setPosition({
      top: randomTop,
      left: randomLeft
    }
    )
  }
  return (
    <>
      {screen === 1 && <button onClick={handleStart}>Start the game</button>}
      {screen === 2 &&
        <div className="wrapper">
            <span>Timer:{time}</span>
            <span>Score:{score}</span>
          <div className="mainBox">
            {time > 0 && (
              <div
                className="box"
                onClick={clickTheBox}
                style={{
                  top: position.top + "px",
                  left: position.left + "px"
                }}
              />
            )}

          </div>
        </div>
      }
      {screen === 3 &&
        <p>Gameover:{score}</p>}
    </>

  )
}
