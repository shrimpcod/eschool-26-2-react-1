import { useEffect, useState } from "react"
import TimerDisplay from "./TimerDisplay"
import TimerControls from "./TimerControls"

export default function Timer() {
    const [seconds, setSeconds] = useState(0)
    const [isRunning, setIsRunning] = useState(false)

    useEffect(() => {

        if(isRunning){
            const intervalId = setInterval(() => {
                setSeconds(s => s + 1)
            }, 1000)

            return () => {
                clearInterval(intervalId)
            }
        }

    }, [isRunning])

    function handleTimerToggle(){
        setIsRunning(!isRunning)
    } 

    function handleReset() {
        setSeconds(0)
    }

    function handleChangeSeconds(patch) {
        setSeconds(s => Math.max(0, s + patch))
    }    

    return(
        <>
            <TimerDisplay 
                time={seconds}
            />
            <TimerControls 
                isRunning={isRunning}
                onToggle={handleTimerToggle}
                onReset={handleReset}
                onChangeSeconds={handleChangeSeconds}
            />
        </>
    )

}