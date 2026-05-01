import { scaleLinear, scaleSqrt, extent, max, min } from 'd3'
import courseData from '../data/d3course.js'
import AxisBottom from './AxisBottom.jsx'
import AxisLeft from './AxisLeft.jsx'
import Bubbles from './Bubbles.jsx'

function BubbleChart({ data, width, height }) {
  const margin = { top: 20, right: 30, bottom: 60, left: 80 }

  const innerWidth = width - margin.left - margin.right
  const innerHeight = height - margin.top - margin.bottom

  const xScale = scaleLinear()
    // .domain([0, max(data, d => d.gdpPercap)])
    .domain([0, 50000])
    .range([0, innerWidth])

  const yScale = scaleLinear()
    .domain([35, 85])
    .range([innerHeight, 0])

  const rScale = scaleSqrt()
    .domain(extent(data, d => d.pop))
    .range([2, 30])

  const courseCountries = courseData.map(d => d.country);
  const enrichedData = data.map(d => ({
    ...d,
    isCourseCountry : courseCountries.includes(d.country)
  }));

  console.log("Max GDP per Capita:", max(data, d => d.gdpPercap));

  return (
    <svg width={width} height={height}>
      <g transform={`translate(${margin.left}, ${margin.top})`}>
        {/* Chart area background */}
        <rect
          width={innerWidth}
          height={innerHeight}
          fill="#f9f9f9"
          stroke="#ddd"
          strokeWidth={1}
        />

        <Bubbles
          data={enrichedData}
          xScale={xScale}
          yScale={yScale}
          rScale={rScale}
        />

        <g transform={`translate(0, ${innerHeight})`}>
          <AxisBottom
            xScale={xScale}
            innerHeight={innerHeight}
            innerWidth={innerWidth}
            pixelsPerTick={80}
          />
        </g>

        <AxisLeft
          yScale={yScale}
          innerWidth={innerWidth}
          pixelsPerTick={50}
        />
      </g>
    </svg>
  )
}

export default BubbleChart
