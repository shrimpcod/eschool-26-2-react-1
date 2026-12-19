import { initialBooks } from "../utils/consts";
import { useState } from "react";
import "../styles/bookOrder.css"
import BookCard from "./BookCard";
import DeliveryOptions from "./DeliveryOptions";
import GiftSection from "./GiftSection"
import OrderSummary from "./OrderSummary";

export default function BookOrder() {
    const [books, setBooks] = useState(initialBooks)
    const [delivery, setDelivery] = useState(null)
    const [address, setAddress] = useState("")
    const [giftWrap, setGiftWrap] = useState(false)
    const [isGift, setIsGift] = useState(false)
    const [giftText, setGiftText] = useState("")

    function handleChangeBook(id, patch) {
        setBooks(prevBooks => prevBooks.map(book => {
            if (book.id !== id ) return book
            return {...book, ...patch}
        }))
    }

    function handleSetDelivery(value) {
        if (value !== delivery){
            setDelivery(value)
            setAddress("")
            setGiftWrap(false)
        }
        
    }

    function handleSetAddress(value) {
        setAddress(value)
    }

    function handleSetGiftWrap(value){
        setGiftWrap(value)
    }

    function handleSetGift(value) {
        setIsGift(value)
        if (!value) {
            setGiftText("")
        }
    }

    function handleSetGiftText(value) {
        setGiftText(value)
    }

    const booksCount = books.reduce((sum, book) => {
        return sum + book.qty
    }, 0)

    const total = books.reduce((sum, book) => {
        const price = book.price + (book.cover === "hard" ? 200 : 0)
        return sum + price * book.qty
    }, 0) + (giftWrap ? 100 : 0) 



    return(
        <div className="book-order">
            {books.map((book) => {
                return(
                    <BookCard 
                        key={book.id}
                        book={book}
                        onChange={(patch) => handleChangeBook(book.id, patch)}
                        handleChangeType={handleChangeType}
                        handleChangeCover={handleChangeCover}
                    />
                )
            })}
            <DeliveryOptions 
                books={books}
                delivery={delivery}
                giftWrap={giftWrap}
                address={address}
                handleSetAddress={handleSetAddress}
                handleSetGiftWrap={handleSetGiftWrap}
                handleSetDelivery={handleSetDelivery}
            />
            <GiftSection 
                isGift={isGift}
                giftText={giftText}
                handleSetGift={handleSetGift}
                handleSetGiftText={handleSetGiftText}
            />
            <OrderSummary 
                giftText={giftText}
                booksCount={booksCount}
                total={total}
            />
        </div>
    )
}