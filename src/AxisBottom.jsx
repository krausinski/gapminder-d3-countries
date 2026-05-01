import { format } from "d3-format";

function AxisBottom({ xScale, innerHeight, innerWidth, pixelsPerTick }) {
  
  const tickLength = 6
  const tickCount = Math.floor(innerWidth / pixelsPerTick)
  const ticks = xScale.ticks(tickCount).map(value => ({
    value,
    x: xScale(value),
  }))
  const formatNumber = format(",");

  return (
    <>
      {/* Baseline */}
      <line 
        x1={xScale.range()[0]} 
        y1={0}
        x2={xScale.range()[1]} 
        y2={0}
        stroke="#ccc" 
      />

      {ticks.map(({ value, x }) => (
        <g key={value} transform={`translate(${x}, 0)`}>
          <line y2={tickLength} stroke="#ccc" />
          <text
            y={20}
            textAnchor="middle"
            fontSize="0.75rem"
            fill="#666"
          >
            {formatNumber(value)}
          </text>
        </g>
      ))}
    </>
  )
}

export default AxisBottom
