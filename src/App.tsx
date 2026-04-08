import { useMemo, useState } from 'react'
import type { FormEvent } from 'react'
import './App.css'

type ImcResult = {
  value: number
  classification: string
}

function parseLocalizedNumber(input: string): number {
  return Number(input.replace(',', '.'))
}

function calculateImc(height: number, weight: number): ImcResult {
  const value = weight / (height * height)

  if (value < 18.5) {
    return { value, classification: 'Abaixo do peso' }
  }
  if (value < 25) {
    return { value, classification: 'Peso normal' }
  }
  if (value < 30) {
    return { value, classification: 'Sobrepeso' }
  }
  if (value < 35) {
    return { value, classification: 'Obesidade grau I' }
  }
  if (value < 40) {
    return { value, classification: 'Obesidade grau II' }
  }

  return { value, classification: 'Obesidade grau III' }
}

function App() {
  const [heightInput, setHeightInput] = useState('')
  const [weightInput, setWeightInput] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const parsedHeight = useMemo(() => parseLocalizedNumber(heightInput), [heightInput])
  const parsedWeight = useMemo(() => parseLocalizedNumber(weightInput), [weightInput])

  const isValidData =
    Number.isFinite(parsedHeight) &&
    Number.isFinite(parsedWeight) &&
    parsedHeight > 0 &&
    parsedWeight > 0

  const result = submitted && isValidData ? calculateImc(parsedHeight, parsedWeight) : null

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSubmitted(true)
  }

  return (
    <main className="app-container">
      <section className="card">
        <h1>Calculadora de IMC</h1>
        <p className="subtitle">Informe sua altura e peso para calcular seu IMC.</p>

        <form onSubmit={handleSubmit} className="imc-form">
          <label htmlFor="height">Altura (m)</label>
          <input
            id="height"
            type="text"
            inputMode="decimal"
            placeholder="Ex: 1,75"
            value={heightInput}
            onChange={(event) => setHeightInput(event.target.value)}
          />

          <label htmlFor="weight">Peso (kg)</label>
          <input
            id="weight"
            type="text"
            inputMode="decimal"
            placeholder="Ex: 72,5"
            value={weightInput}
            onChange={(event) => setWeightInput(event.target.value)}
          />

          <button type="submit">Calcular IMC</button>
        </form>

        {submitted && !isValidData && (
          <p className="feedback error">Digite altura e peso validos, maiores que zero.</p>
        )}

        {result && (
          <div className="feedback success">
            <p>
              IMC: <strong>{result.value.toFixed(2)}</strong>
            </p>
            <p>
              Classificacao: <strong>{result.classification}</strong>
            </p>
          </div>
        )}

        <table className="imc-table">
          <thead>
            <tr>
              <th>IMC</th>
              <th>Classificacao</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Menor que 18,5</td>
              <td>Abaixo do peso</td>
            </tr>
            <tr>
              <td>18,5 a 24,9</td>
              <td>Peso normal</td>
            </tr>
            <tr>
              <td>25,0 a 29,9</td>
              <td>Sobrepeso</td>
            </tr>
            <tr>
              <td>30,0 a 34,9</td>
              <td>Obesidade grau I</td>
            </tr>
            <tr>
              <td>35,0 a 39,9</td>
              <td>Obesidade grau II</td>
            </tr>
            <tr>
              <td>Maior ou igual a 40,0</td>
              <td>Obesidade grau III</td>
            </tr>
          </tbody>
        </table>
      </section>
    </main>
  )
}

export default App
