import { useState } from "react"

import getRandomName from "../utils/getRandomName"

import Greeting from "./Greeting"
import NameChangeButton from "./NameChangeButton"
import Card from "./Card"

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
            <div style = {{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
                gap: 20,
                padding: 20,

            }}
            >
                <Card
                    title="Знакомство"
                    description="Узнай свое случайное имя"
                    backgroundColor="lightblue"
                >
                    <Greeting 
                        name = {name}
                        isNameChanged={isNameChanged}
                    />
                    <NameChangeButton handleChangeName = {handleClick}/>
                </Card>

                <Card
                    title="Знакомство"
                    description="Узнай свое случайное имя"
                    backgroundColor="pink"
                >
                    <Greeting 
                        name = {name}
                        isNameChanged={isNameChanged}
                    />
                    <NameChangeButton handleChangeName = {handleClick}/>
                </Card>

                <Card
                    title="Знакомство"
                    description="Узнай свое случайное имя"
                    backgroundColor="brown"
                >
                    <Greeting 
                        name = {name}
                        isNameChanged={isNameChanged}
                    />
                    <NameChangeButton handleChangeName = {handleClick}/>
                </Card>

                <Card
                    title="Знакомство"
                    description="Узнай свое случайное имя"
                    backgroundColor="green"
                >
                    <Greeting 
                        name = {name}
                        isNameChanged={isNameChanged}
                    />
                    <NameChangeButton handleChangeName = {handleClick}/>
                </Card>

                
            </div>
        </div>
    )
}