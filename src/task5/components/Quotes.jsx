import "../styles/quotes.css"
import { useEffect, useState } from "react"
import QuoteCard from "./QuoteCard"
import CategorySelect from "./CategorySelect"
import shuffleIcon from "../assets/shuffle.svg"

export default function Quotes() {
    const [quote, setQuote] = useState(null)
    const [category, setCategory] = useState("")
    const [requestId, setRequestId] = useState(0)
    const [status, setStatus] = useState("loading")
    const [error, setError] = useState("")

    useEffect(() => {
        const controller = new AbortController()

        async function getQuote() {
            setStatus("loading")
            setError("")

            let url = ""
            if (requestId === 0) {
                url = "/api/quoteoftheday"
            }

            if (!category && requestId > 0) {
                url = "/api/randomquotes"
            } 

            if (category && requestId > 0) {
                url = `/api/randomquotes?categories=${category}`
            }

            try {
                const response = await fetch(url, {
                    signal: controller.signal
                })

                if (!response.ok) {
                    throw new Error("Ошибка отправки запроса к Ninjas.api")
                }

                const data = await response.json()

                if (!data.length) {
                    throw new Error("Цитаты не найдены")
                }

                setQuote(data[0])
                setStatus("success")

            } catch(error) {
                if (error.name === "AbortError") {
                    return
                }

                setError(error.message)
                setStatus("error")
            }
        }

        getQuote()

        return () => {
            controller.abort()
        }

    }, [category, requestId])

    function handleSetCategory(value) {
        setCategory(value)
        setRequestId(prev => prev + 1)
    }

    function handleRandomQuote() {
        setCategory("")
        setRequestId(prev => prev + 1)
    }

    return (
        <div className="quotes">
            <div className="quotes-controls">
                <label>
                    Категория
                    <CategorySelect
                        category={category}
                        onChangeCategory={handleSetCategory}
                    />
                </label>
                <button onClick={handleRandomQuote}>
                    <img src={shuffleIcon} width="20" height="20" alt="" />
                    Случайная цитата
                </button>
            </div>
            {status === "loading" ? (
                <div className="quote-card quotes-loading" role="status">
                    <p>Загрузка...</p>
                </div>
            ) : (
                <QuoteCard
                    quote={quote?.quote}
                    author={quote?.author}
                    categories={quote?.categories}
                    error={error}
                />
            )}
        </div>
    )
}
