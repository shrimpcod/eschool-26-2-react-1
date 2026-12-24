import './tasks.css'
import CardsControlled from './task3/components/CardsControlled'
import CardsUncontrolled from './task3/components/CardsUncontrolled'
import Container from './task1/components/Container'
import Header from './task1/components/Header'
import BookOrder from './task2/components/BookOrder'
import Timer from "./task4/components/Timer"
import Quotes from './task5/components/Quotes'

export default function App() {
  return (
    <>
      <Header />
      <section className="task-greeting">
        <h2 className="task-title">Задание 1</h2>
        <Container />
      </section>
      <section className="task-books">
        <h2 className="task-title">Задание 2</h2>
        <BookOrder />
      </section>
      <section className="task-cards">
        <h2 className="task-title">Задание 3</h2>
        <CardsControlled />
        <CardsUncontrolled />
      </section>
      <section className="task-timer">
        <h2 className="task-title">Задание 4</h2>
        <Timer />
      </section>
      <section className="task-qiotes">
        <h2 className="task-title">Задание 5</h2>
        <Quotes />
      </section>
    </>
  )
}

