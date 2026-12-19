export default function OrderSummary({ giftText, booksCount, total, onReset }) {
    return(
        <div className="order-summary">
            <p>Оформить заказ</p>
            <p>Всего книг: {booksCount}</p>
            <p>Итоговая цена: {total}</p>
            {
                giftText !== "" ? 
                <>
                    <p>Текст открытки</p>
                    <p>{giftText}</p>
                </> :
                null
            }

            <div>
                <button
                    disabled={booksCount === 0}
                >
                    Заказать
                </button>
                <button
                    onClick={() => onReset()}
                >
                    Сбросить
                </button>
            </div>
        </div>
    )
}