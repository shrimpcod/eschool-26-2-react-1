import { categories } from "../utils/consts"

export default function CategorySelect({ category, onChangeCategory }) {
    return(
        <select
            value={category}
            onChange={(e) => onChangeCategory(e.target.value)}
        >
            <option value="">Любая</option>

            {Object.entries(categories).map(([key, value]) => (
                <option
                    key={key}
                    value={value}
                >
                    {key}
                </option>
            ))}
        </select>
    )
}