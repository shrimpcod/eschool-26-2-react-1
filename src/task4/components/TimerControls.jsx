export default function TimerControls({ isRunning, onToggle, onReset, onChangeSeconds }) {
    return(
        <>
            { 
                isRunning ? 
                <div>
                    <button onClick={() => onChangeSeconds(-5)}>-5</button>
                    <button onClick={() => onToggle()}>Стоп</button>
                    <button onClick={() => onChangeSeconds(5)}>+5</button>
                </div> :
                <div>
                    <button onClick={() => onToggle()}>Старт</button>
                    <button onClick={() => onReset()}>Сброс</button>
                </div>
            }   
        </>
    )
}