export default function GiftSection({ gift, onChange }) {
    return(
        <div className="gift-section">
            <label>
                <input 
                    type="checkbox" 
                    checked={gift.isGift}
                    onChange={(e => onChange({ isGift: e.target.checked }))} 
                />
                        Это подарок
            </label>
            <div>
                {   
                    gift.isGift ?
                    <textarea 
                        placeholder="Введите текст открытки"
                        value={gift.giftText}
                        onChange={(e) => onChange({ giftText: e.target.value })}
                    >   
                    </textarea> :
                    null
                }
            </div>
        </div>
    )
}