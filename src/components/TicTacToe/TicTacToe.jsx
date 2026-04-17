import React, { useState, useEffect } from 'react';
import './TicTacToe.css';
import circle from '../../components/Assets/circle.png';
import cross from '../../components/Assets/cross.png';

let data = ["", "", "", "", "", "", "", "", ""];

const TicTacToe = () => {
    let [counter, setCounter] = useState(0);
    let [lock, setLock] = useState(false);
    let [result, setResult] = useState("");

    const won = (winner) => {
        setLock(true);
        setResult(`Winner: ${winner.toUpperCase()}`);
    };

    const checkWin = () => {
        // Check rows
        if (data[0] === data[1] && data[1] === data[2] && data[2] !== "") {
            won(data[0]);
            return;
        }
        if (data[3] === data[4] && data[4] === data[5] && data[5] !== "") {
            won(data[3]);
            return;
        }
        if (data[6] === data[7] && data[7] === data[8] && data[8] !== "") {
            won(data[6]);
            return;
        }
        // Check columns
        if (data[0] === data[3] && data[3] === data[6] && data[6] !== "") {
            won(data[0]);
            return;
        }
        if (data[1] === data[4] && data[4] === data[7] && data[7] !== "") {
            won(data[1]);
            return;
        }
        if (data[2] === data[5] && data[5] === data[8] && data[8] !== "") {
            won(data[2]);
            return;
        }
        // Check diagonals
        if (data[0] === data[4] && data[4] === data[8] && data[8] !== "") {
            won(data[0]);
            return;
        }
        if (data[2] === data[4] && data[4] === data[6] && data[6] !== "") {
            won(data[2]);
            return;
        }
    };

    const toggle = (e, num) => {
        if (lock) {
            return 0;
        }
        if (data[num] !== "") {
            return;
        }
        if (counter % 2 === 0) {
            e.target.innerHTML = `<img src="${cross}" alt="cross">`;
            data[num] = "x";
            setCounter(counter + 1);
        } else {
            e.target.innerHTML = `<img src="${circle}" alt="circle">`;
            data[num] = "o";
            setCounter(counter + 1);
        }
        checkWin();
    };

    const reset = () => {
        setLock(false);
        setCounter(0);
        setResult("");
        data = ["", "", "", "", "", "", "", "", ""];
        document.querySelectorAll(".boxes").forEach((box) => {
            box.innerHTML = "";
        });
    };

    return (
        <div className="container">
            <h1 className="title">
                Tic Tac Toe Game In <span>React</span>
            </h1>
            <div className="board">
                <div className="row1">
                    <div className="boxes" onClick={(e) => toggle(e, 0)}></div>
                    <div className="boxes" onClick={(e) => toggle(e, 1)}></div>
                    <div className="boxes" onClick={(e) => toggle(e, 2)}></div>
                </div>
                <div className="row2">
                    <div className="boxes" onClick={(e) => toggle(e, 3)}></div>
                    <div className="boxes" onClick={(e) => toggle(e, 4)}></div>
                    <div className="boxes" onClick={(e) => toggle(e, 5)}></div>
                </div>
                <div className="row3">
                    <div className="boxes" onClick={(e) => toggle(e, 6)}></div>
                    <div className="boxes" onClick={(e) => toggle(e, 7)}></div>
                    <div className="boxes" onClick={(e) => toggle(e, 8)}></div>
                </div>
            </div>
            {result && <h2 className="result">{result}</h2>}
            <button className="reset" onClick={reset}>
                Reset Game
            </button>
        </div>
    );
};

export default TicTacToe;