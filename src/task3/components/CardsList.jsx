import Card from "./Card"

export default function CardsList({ filteredCards }) {

    if (filteredCards.length === 0) {
        return (
            <p className="search-empty">Ничего не найдено</p>
        )
    }

    return(
        <div className="space-grid">
            {filteredCards.map((card) => (
                <Card
                    key={card.id}
                    number={card.id} 
                    title={card.title}
                    description={card.description}
                    backgroundColor={card.backgroundColor}
                />
            ))}
        </div>
    )
}