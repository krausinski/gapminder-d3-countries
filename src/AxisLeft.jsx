function AxisLeft({ yScale, innerWidth, pixelsPerTick }) {
  const tickCount = Math.floor(yScale.range()[0] / pixelsPerTick)
  const ticks = yScale.ticks(tickCount).map(value => ({
    value,
    y: yScale(value),
  }))

  return (
    <g>
      {/* Baseline */}
      <line y1={yScale.range()[0]} y2={yScale.range()[1]} stroke="#ccc" />

      {ticks.map(({ value, y }) => (
        <g key={value} transform={`translate(0, ${y})`}>
          <line x2={-6} stroke="#ccc" />
          <text
            x={-10}
            textAnchor="end"
            dominantBaseline="middle"
            fontSize="0.70rem"
            fill="#666"
          >
            {value}
          </text>
        </g>
      ))}

      <text
        transform={`translate(-40, ${yScale.range()[1]}) rotate(-90)`}
        textAnchor="end"
        fontSize="0.85rem"
        fill="#666"
      >
        Life Expectancy
      </text>
    </g>
  )
}

export default AxisLeft
