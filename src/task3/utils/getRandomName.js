import { namesList } from "./consts"

export default function getRandomName(){
    return namesList[Math.floor(Math.random() * namesList.length)]
}