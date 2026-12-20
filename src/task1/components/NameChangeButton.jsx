export default function NameChangeButton({ handleChangeName }){
    return(
        <div>
            <button onClick = {handleChangeName}>
                Сменить имя
            </button>
        </div>
    )
}