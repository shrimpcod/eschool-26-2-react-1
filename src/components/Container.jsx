import Greeting from "./Greeting"
import NameChangeButton from "./NameChangeButton"
import getRandomName from "../utils/getRandomName"
import { useState } from "react"

export default function Container() {
    const [name, setName] = useState(getRandomName())
    const [isNameChanged, setIsNameChanged] = useState(false)

    function handleClick(){
        setIsNameChanged(true)
        setName(getRandomName())
    }

    return(
        <div>
            <Greeting 
                name = {name}
                isNameChanged={isNameChanged}
            />
            <NameChangeButton handleChangeName = {handleClick}/>
        </div>
    )
}