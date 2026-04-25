import { data } from '../data/gapminder.js'
import BubbleChart from './BubbleChart.jsx'
import './style.css'

function App() {
  return (
    <div className="app">
      <h1>Gapminder Bubble Chart</h1>
      <BubbleChart data={data} width={800} height={500} />
    </div>
  )
}

export default App
