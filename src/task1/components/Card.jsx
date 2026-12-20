export default function Card({children, title, description, backgroundColor}) {
    return (
        <div style = {{ backgroundColor: backgroundColor }}>
            <h2>{title}</h2>
            <p>{description}</p>
            {children}
        </div>
    )
}