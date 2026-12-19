import "../styles/delivery.css"
import { point } from "../utils/consts"

export default function DeliveryOptions({ 
    books, 
    delivery, 
    giftWrap, 
    address,
    handleSetAddress, 
    handleSetGiftWrap,
    handleSetDelivery 
}) {
    return(
        <div className="delivery">
            <p>Выберите способ доставки</p>
            <div>
                <button onClick={() => handleSetDelivery("pickup")}>Самовывоз</button>
                <button onClick={() => handleSetDelivery("courier")}>Курьер</button>
                <button onClick={() => handleSetDelivery(null)}>Сбросить</button>
            </div>
            {
                delivery === "pickup" ?
                <>
                    <p>Способ получений: самовывоз</p>
                    <select 
                        name="point" 
                        id="point"
                        value={address}
                        onChange={(e) => handleSetAddress(e.target.value)}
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

                delivery === "courier" ?
                <>
                    <p>Способ получений: курьер</p>
                    <p>Введите адрес</p>
                    <input 
                        type="text" 
                        placeholder="Введите адрес"
                        value={address}
                        onChange={(e) => handleSetAddress(e.target.value)}
                    >
                    </input>
                    <br></br>
                    <label>
                        <input 
                            type="checkbox" 
                            checked={giftWrap}
                            onChange={(e => handleSetGiftWrap(e.target.checked))} 
                        />
                        Подарочная упаковка (+100 руб.)
                    </label>
                    
                </> :
                null
            }
        </div>
    )
}