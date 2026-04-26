function AxisBottom({ xScale, innerHeight, pixelsPerTick }) {
  const tickCount = Math.floor(xScale.range()[1] / pixelsPerTick)
  const ticks = xScale.ticks(tickCount).map(value => ({
    value,
    x: xScale(value),
  }))

  return (
    <g transform={`translate(0, ${innerHeight})`}>
      {/* Baseline */}
      <line x1={xScale.range()[0]} x2={xScale.range()[1]} stroke="#ccc" />

      {ticks.map(({ value, x }) => (
        <g key={value} transform={`translate(${x}, 0)`}>
          <line y2={6} stroke="#ccc" />
          <text
            y={20}
            textAnchor="middle"
            fontSize="0.75rem"
            fill="#666"
          >
            {value}
          </text>
        </g>
      ))}
    </g>
  )
}

export default AxisBottom
