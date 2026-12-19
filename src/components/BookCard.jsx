import "../styles/bookCard.css"

export default function BookCard({ book, onChange, handleChangeType, handleChangeCover }) {
    const finalPrice = book.price + (book.cover === "hard" ? 200 : 0)

    return(
        <div className="book-card">
            <h2>{book.title}</h2>
            <p>{book.author}</p>
            <p>{book.price}</p>
            <div className="book-card-buy">
                {
                    book.qty > 0 ?
                    <div className="book-card-container-qty">
                        <button onClick={() => onChange({qty: Math.max(0, book.qty-1)})}>-</button>
                        <p className="book-card-qty">{book.qty}</p>
                        <button onClick={() => onChange({qty: book.qty + 1})}>+</button>
                    </div> : 
                    <button onClick={() => onChange({qty: book.qty + 1})}>Купить</button>
                }
            </div>
            
            <div className="book-card-buttons">
                <button onClick = {() => handleChangeType(book.id)}>
                    Тип книги: {book.type === "paper" ? "бумажная" : " электронная"}
                </button>
                {book.type === "paper" ? 
                    <>
                        <button onClick={() => handleChangeCover(book.id)}>
                            Тип обложки: {book.cover === "soft" ? "мягкая" : "жесткая" }
                        </button> 
                        {
                            book.cover === "hard" ? 
                            <p>+200 руб. за однy книгу с жесткой обложкой</p> :
                            null
                        }
                    </>
                    : 
                    null
                }
            </div>

            <div className="book-card-final-price">
                {
                    book.qty > 0 ?
                    <p>Цена за книги: {finalPrice * book.qty}</p> : 
                    null
                }
            </div>
        </div>
    )
}