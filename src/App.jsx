import { data } from '../data/gapminder.js'
import BubbleChart from './BubbleChart.jsx'
import './style.css'

function App() {
  return (
    <div className="app">
      <div className="chart-header">
        <div className="accent-bar" />
        <div className="title-block">
          <h1>Where are D3 Course Countries Located on the Famous Gapminder Bubble Chart?</h1>
          <h2>Gapminder Bubble Chart — Countries with the Most Participants in the D3 x React Course Highlighted</h2>
        </div>
      </div>
      <BubbleChart data={data} width={800} height={500} />
    </div>
  )
}

export default App
