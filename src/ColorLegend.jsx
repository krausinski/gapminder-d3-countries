const PADDING = 12
const ROW_HEIGHT = 22
const CIRCLE_R = 6
const TEXT_OFFSET = 16

function ColorLegend({ colorScale, continents, x, y }) {
  const boxWidth = 110
  const boxHeight = PADDING + continents.length * ROW_HEIGHT + PADDING - 4

  return (
    <g transform={`translate(${x}, ${y})`}>
      <rect
        width={boxWidth}
        height={boxHeight}
        fill="rgba(255,255,255,0.85)"
        stroke="#ddd"
        strokeWidth={1}
        rx={4}
      />
      {continents.map((continent, i) => (
        <g key={continent} transform={`translate(${PADDING}, ${PADDING + i * ROW_HEIGHT})`}>
          <circle
            r={CIRCLE_R}
            cx={CIRCLE_R}
            cy={0}
            fill={colorScale(continent)}
            fillOpacity={0.9}
          />
          <text
            x={TEXT_OFFSET}
            y={0}
            dominantBaseline="middle"
            fontSize="0.72rem"
            fill="#444"
          >
            {continent}
          </text>
        </g>
      ))}
    </g>
  )
}

export default ColorLegend
