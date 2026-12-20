import { initialBooks, initialDelivery, initialGift } from "../utils/consts";
import { useState } from "react";
import "../styles/bookOrder.css"
import BookCard from "./BookCard";
import DeliveryOptions from "./DeliveryOptions";
import GiftSection from "./GiftSection"
import OrderSummary from "./OrderSummary";

export default function BookOrder() {
    const [books, setBooks] = useState(initialBooks)
    const [delivery, setDelivery] = useState(initialDelivery)
    const [gift, setGift] = useState(initialGift)
    const [sent, setSent] = useState(false)

    function handleChangeBook(id, patch) {
        setSent(false)
        setBooks(prev => prev.map(book => {
            if (book.id !== id ) return book
            return {...book, ...patch}
        }))
    }

    function handleChangeDelivery(patch) {
        setSent(false)
        setDelivery(prev => {
            if ("type" in patch && patch.type !== prev.type) {
                return {
                    ...prev,
                    address: "",
                    giftWrap: false,
                    ...patch
                }
            }

            return {...prev, ...patch}
        })
    }

    function handleChangeGift(patch) {
        setSent(false)
        setGift(prev => {
            if ("isGift" in patch && patch.isGift === false) {
                return {
                    ...prev,
                    giftText: "",
                    ...patch
                }
            }
            
            return {...prev, ...patch}
        })
    }

    function handleSubmitOrder() {
        setSent(true)
    }

    function handleResetOrder() {
        setBooks(initialBooks)
        setDelivery(initialDelivery)
        setGift(initialGift)
        setSent(false)
    }

    const booksCount = books.reduce((sum, book) => {
        return sum + book.qty
    }, 0)

    const total = books.reduce((sum, book) => {
        const price = book.price + (book.cover === "hard" ? 200 : 0)
        return sum + price * book.qty
    }, 0) + (delivery.giftWrap ? 100 : 0) 

    const order = sent ? {
        books: books.filter(book => book.qty > 0),
        delivery,
        gift,
        booksCount,
        total
    } : null

    return(
        <div className="book-order">
            {books.map((book) => {
                return(
                    <BookCard 
                        key={book.id}
                        book={book}
                        onChange={(patch) => handleChangeBook(book.id, patch)}
                    />
                )
            })}
            <DeliveryOptions 
                delivery={delivery}
                onChange={(patch) => handleChangeDelivery(patch)}
            />
            <GiftSection 
                gift={gift}
                onChange={(patch) => handleChangeGift(patch)}
            />
            <OrderSummary 
                giftText={gift.giftText}
                booksCount={booksCount}
                total={total}
                onReset={handleResetOrder}
                onSent={handleSubmitOrder}
                isSent={sent}
                order={order}
            />
        </div>
    )
}