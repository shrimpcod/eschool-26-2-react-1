import Header from "./Header"
import { useState } from "react"

const namesList = [
    "Женя", "Вася", "Саша", "Маша", "Марина" 
]

function getRandomNumber(){
    return Math.floor(Math.random() * namesList.length)
}

export default function Container() {
    const [name, setName] = useState(namesList[getRandomNumber])

    return(
        <div>
            <Header />
        </div>
    )
}