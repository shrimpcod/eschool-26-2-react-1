export default function QuoteCard({ quote, author, categories = [], error }) {
    return (
        <figure className="quote-card">
            {error ? (
                <p className="quotes-error" role="alert">{error}</p>
            ) : (
                <>
                    <blockquote>{quote}</blockquote>
                    <figcaption>{author}</figcaption>
                    {categories.length > 0 && (
                        <ul className="quote-categories" aria-label="Категории цитаты">
                            {categories.map(category => (
                                <li key={category}>{category}</li>
                            ))}
                        </ul>
                    )}
                </>
            )}
        </figure>
    )
}
