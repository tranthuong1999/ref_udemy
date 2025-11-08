import React, { useRef, useState } from 'react';
import ResultModal from '../ResultModal';



const TimerChallerger = ({ title, targetTime }) => {
    const [timerStart, setTimerStart] = useState(false);
    const [timerExpired, setTimerExpired] = useState(false);
    const dialog = useRef();
    const timer = useRef();

    const handleStart = () => {
        timer.current = setTimeout(() => {
            setTimerExpired(true)
            dialog.current.open();
        }, targetTime * 1000)
        setTimerStart(true);
    }

    const handleStop = () => {
        console.log("clicked")
        clearTimeout(timer.current);
    }


    return (
        <>
            <ResultModal targetTime={targetTime} result="lost" ref={dialog} />
            <section className='challenge'>
                <h2> {title}</h2>
                <p className='challenge-time'>
                    {targetTime} second {targetTime > 1 ? 's' : ''}
                </p>
                <p>
                    <button onClick={timerStart ? handleStop : handleStart}> {timerStart ? "Stop" : "Start"} challenge</button>
                </p>
                <p className=''>
                    {timerStart ? "Time is running" : "Time is inactive"}
                </p>
            </section>
        </>
    )
}

export default TimerChallerger