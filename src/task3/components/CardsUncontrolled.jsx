import { useState, useRef } from "react";
import { initialCards } from "../utils/consts";
import CardsList from "./CardsList";

export default function CardUncontrolled() {
    const [query, setQuery] = useState("")
    const inputRef = useRef()
    const queryLw = query.toLowerCase()

    const filteredCards = initialCards.filter((card) => {
        const titleLw = card.title.toLowerCase()
        const descriptionLw = card.description.toLowerCase()

        return titleLw.includes(queryLw) || descriptionLw.includes(queryLw)
    })

    function handleReset(){
        setQuery("")
        inputRef.current.value = ""
        inputRef.current.focus()
    }

    return(
        <section className="card-search">
            <header className="search-heading">
                <h3>Неконтролируемый поиск</h3>
                <span aria-live="polite">Показано {filteredCards.length} из {initialCards.length}</span>
            </header>
            <div className="search-controls">
                <input 
                    type="text"
                    aria-label="Неконтролируемый поиск по названию или описанию"
                    placeholder="Название или описание" 
                    ref={inputRef}
                />
                <button
                    className="search-submit"
                    onClick={() => setQuery(inputRef.current.value)}
                >
                    Поиск
                </button>
                <button
                    onClick={() => handleReset()}
                >
                    Сбросить
                </button>
            </div>
            <CardsList 
                filteredCards={filteredCards}
            />
        </section>
    )
}