const namesList = [
    "Женя", "Вася", "Саша", "Маша", "Марина" 
];

const point = [
  {id: 1, address: "ул. Широтная 93"}, 
  {id: 2, address: "ул. Пермякова 56"},
  {id: 3, address: "ул. Депутатская 5"}
]

const initialBooks = [
  { id: 1, title: 'Дюна', author: 'Фрэнк Герберт', price: 900, qty: 0, type: 'paper', cover: 'soft' },
  { id: 2, title: 'Мастер и Маргарита', author: 'Михаил Булгаков', price: 400, qty: 0, type: 'ebook' },
  { id: 3, title: 'Атомные привычки', author: 'Джеймс Клир', price: 650, qty: 0, type: 'paper', cover: 'soft' },
];

const initialDelivery = {
  type: null,
  address: "",
  giftWrap: false
}

const initialGift = {
  isGift: false,
  giftText: ""
}

export {
  namesList,
  point,
  initialBooks,
  initialDelivery, 
  initialGift
}