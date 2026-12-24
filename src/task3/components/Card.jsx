import "../styles/cards.css"

export default function Card({ children, number, title, description, backgroundColor }) {
    return (
        <div className="space-card" style={{ backgroundColor }}>
            <div className="space-card-art" aria-hidden="true" style={{ backgroundPositionY: (number - 1) * 12.5 + "%" }}>
                {String(number).padStart(2, "0")}
            </div>
            <h2>{title}</h2>
            <p>{description}</p>
            {children}
        </div>
    )
}