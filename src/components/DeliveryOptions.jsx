import "../styles/delivery.css"
import { point } from "../utils/consts"

export default function DeliveryOptions({ delivery, onChange}) {
    return(
        <div className="delivery">
            <p>Выберите способ доставки</p>
            <div>
                <button onClick={() => onChange({ type: "pickup" })}>Самовывоз</button>
                <button onClick={() => onChange({ type: "courier" })}>Курьер</button>
                <button onClick={() => onChange({ type: null, address: "", giftWrap: false })}>Сбросить</button>
            </div>
            {
                delivery.type === "pickup" ?
                <>
                    <p>Способ получений: самовывоз</p>
                    <select 
                        value={delivery.address}
                        onChange={(e) => onChange({ address: e.target.value })}
                    >   
                        <option value="">Выберите пункт выдачи</option>
                        {point.map(p => {
                            return(
                                <option 
                                    key={p.id}
                                    value={p.address}
                                >
                                    {p.address}
                                </option>
                            )
                        })}
                    </select>
                </> :

                delivery.type === "courier" ?
                <>
                    <p>Способ получений: курьер</p>
                    <p>Введите адрес</p>
                    <input 
                        type="text" 
                        placeholder="Введите адрес"
                        value={delivery.address}
                        onChange={(e) => onChange({ address: e.target.value })}
                    >
                    </input>
                    <br></br>
                    <label>
                        <input 
                            type="checkbox" 
                            checked={delivery.giftWrap}
                            onChange={(e => onChange({ giftWrap: e.target.checked }))} 
                        />
                        Подарочная упаковка (+100 руб.)
                    </label>
                    
                </> :
                null
            }
        </div>
    )
}