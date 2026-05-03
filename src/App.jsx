import { data } from '../data/gapminder.js'
import BubbleChart from './BubbleChart.jsx'
import './style.css'

function App() {
  return (
    <div className="app">
      <div className="chart-header">
        <div className="accent-bar" />
        <div className="title-block">
          <h1>Where are the D3 Course Countries Located on the Gapminder Bubble Chart?</h1>
          <h2>Countries mapped by wealth and health, bubble size shows population; D3 course participant countries highlighted</h2>
        </div>
      </div>
      <BubbleChart data={data} width={800} height={500} />
    </div>
  )
}

export default App
