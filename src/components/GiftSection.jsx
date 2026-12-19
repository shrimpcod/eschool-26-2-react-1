export default function GiftSection({ isGift, giftText, handleSetGift, handleSetGiftText }) {
    return(
        <div className="gift-section">
            <label>
                <input 
                    type="checkbox" 
                    checked={isGift}
                    onChange={(e => handleSetGift(e.target.checked))} 
                />
                        Это подарок
            </label>
            <div>
                {   
                    isGift ?
                    <textarea 
                        placeholder="Введите текст открытки"
                        value={giftText}
                        onChange={(e) => handleSetGiftText(e.target.value)}
                    >   
                    </textarea> :
                    null
                }
            </div>
        </div>
    )
}