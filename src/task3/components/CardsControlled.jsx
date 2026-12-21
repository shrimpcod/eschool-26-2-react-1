import { useRef, useState } from "react";
import { initialCards } from "../utils/consts";
import CardsList from "./CardsList";

export default function CardControlled() {
    const [query, setQuery] = useState("")
    const inputRef = useRef()
    const queryLw = query.toLowerCase()

    const filteredCards = initialCards.filter((card) => {
        const titleLw = card.title.toLowerCase()
        const descriptionLw = card.description.toLowerCase()
        
        return titleLw.includes(queryLw) || descriptionLw.includes(queryLw)
    })

    function onReset() {
        setQuery("")
        inputRef.current.focus()
    }

    return(
        <section className="card-search">
            <header className="search-heading">
                <h3>Контролируемый поиск</h3>
                <span aria-live="polite">Показано {filteredCards.length} из {initialCards.length}</span>
            </header>
            <div className="search-controls">
                <input type="text"
                    aria-label="Контролируемый поиск по названию или описанию"
                    placeholder="Название или описание"
                    ref={inputRef} 
                    value={query}
                    onChange={(e) => setQuery(e.target.value)} 
                />
                <button onClick={() => onReset()}>
                    Сбросить
                </button>
            </div>
            <CardsList 
                filteredCards={filteredCards}
            />
        </section>
    )
}