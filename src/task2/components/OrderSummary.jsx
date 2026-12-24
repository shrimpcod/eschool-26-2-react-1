export default function OrderSummary({ giftText, booksCount, total, onReset, onSent, isSent, order }) {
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
                    onClick={onSent}
                >
                    Заказать
                </button>
                <button
                    onClick={() => onReset()}
                >
                    Сбросить
                </button>
            </div>

            {isSent && (
                <div>
                    <h2>Заказ успешно отправлен!</h2>
                    <pre>{JSON.stringify(order, null, 2)}</pre>
                </div>
            )}
        </div>
    )
}