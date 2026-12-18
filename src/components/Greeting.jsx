export default function Greeting({ name, isNameChanged }) {
    return(
        <div>
            {
                !isNameChanged ? 
                <p>{`Привет, ${name}`}</p> : 
                <p>{`Привет, у тебя поменялось имя, теперь ты ${name}`}</p>
            }
        </div>
    )
}