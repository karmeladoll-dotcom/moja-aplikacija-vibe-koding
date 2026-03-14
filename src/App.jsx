import { useState } from 'react'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [items, setItems] = useState([])
  const [label, setLabel] = useState('')
  const [amount, setAmount] = useState('')
  const [period, setPeriod] = useState('tjedno')
  const [type, setType] = useState('prihod')

  const addItem = (e) => {
    e.preventDefault()
    const value = parseFloat(amount.replace(',', '.'))
    if (!value || value <= 0) return

    setItems([
      ...items,
      {
        id: Date.now(),
        label: label || 'Bez naziva',
        amount: value,
        period,
        type,
      },
    ])

    setLabel('')
    setAmount('')
    setPeriod('tjedno')
    setType('prihod')
  }

  const totalFor = (p) =>
    items
      .filter((i) => i.period === p)
      .reduce((sum, i) => sum + i.amount, 0)
      .toFixed(2)

  const totalIncome = items
    .filter((i) => i.type === 'prihod')
    .reduce((sum, i) => sum + i.amount, 0)
    .toFixed(2)

  const totalExpense = items
    .filter((i) => i.type === 'rashod')
    .reduce((sum, i) => sum + i.amount, 0)
    .toFixed(2)

  const balance = (totalIncome - totalExpense).toFixed(2)

  return (
    <>
      <section id="center">
        <div className="hero">
          <img src={heroImg} className="base" width="170" height="179" alt="" />
        </div>
        <div>
          <h1>Moje financije</h1>
          <p>Jednostavno praćenje troškova po tjednu, mjesecu i godini.</p>
        </div>
      </section>

      <div className="ticks"></div>

      <section id="next-steps">
        <div id="docs">
          <h2>Sažetak</h2>
          <p>Brzi pregled tvojih financija:</p>
          <ul>
            <li>
              <strong>Ukupni prihodi:</strong> {totalIncome} €
            </li>
            <li>
              <strong>Ukupni rashodi:</strong> {totalExpense} €
            </li>
            <li>
              <strong>Bilans (razlika):</strong> {balance} €
            </li>
          </ul>
        </div>

        <div id="social">
          <h2>Novi trošak</h2>
          <p>Dodaj novu stavku koju želiš pratiti.</p>
          <form onSubmit={addItem} className="finance-form">
            <select
              value={type}
              onChange={(e) => setType(e.target.value)}
            >
              <option value="prihod">Prihod</option>
              <option value="rashod">Rashod</option>
            </select>
            <input
              type="text"
              placeholder="Naziv (npr. kava, stanarina)"
              value={label}
              onChange={(e) => setLabel(e.target.value)}
            />
            <input
              type="number"
              step="0.01"
              placeholder="Iznos u €"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
            />
            <select
              value={period}
              onChange={(e) => setPeriod(e.target.value)}
            >
              <option value="tjedno">Tjedno</option>
              <option value="mjesečno">Mjesečno</option>
              <option value="godišnje">Godišnje</option>
            </select>
            <button type="submit" className="counter">
              Dodaj stavku
            </button>
          </form>

          {items.length > 0 && (
            <div className="finance-list">
              <h3>Popis troškova</h3>
              <ul>
                {items.map((item) => (
                  <li key={item.id}>
                    <strong>{item.label}</strong> – {item.amount.toFixed(2)} € (
                    {item.period}, {item.type})
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>

      <div className="ticks"></div>
      <section id="spacer"></section>
    </>
  )
}

export default App
