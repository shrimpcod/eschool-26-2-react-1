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

    function handleChangeQty(id, type) {
        setBooks(prevBooks => {
            return prevBooks.map(book => {
                if (book.id !== id) return book;
                
                if (type === "minus" && book.qty > 0) {
                    return {...book, qty: book.qty - 1}
                } 

                if (type === "plus") {
                    return {...book, qty: book.qty + 1}
                }

                return book
            })
        })
    }

    function handleChangeType(id) {
        setBooks(prevBooks => {
            return prevBooks.map(book => {
                if (book.id !== id) return book;

                if (book.type === "paper") {
                    return {...book, type: "ebook", cover: null}
                }

                if (book.type === "ebook") {
                    return {...book, type: "paper", cover: "soft"}
                }

                return book
            })
        })
    } 

    function handleChangeCover(id) {
        setBooks(prevBooks => {
            return prevBooks.map(book => {
                if (book.id !== id) return book;

                if (book.cover === "soft") {
                    return {...book, cover: "hard",}
                }

                if (book.cover === "hard") {
                    return {...book, cover: "soft"}
                }

                return book
            })
        })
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
                        handleChangeQty={handleChangeQty}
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