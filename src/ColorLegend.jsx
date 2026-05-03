const PADDING = 16
const ROW_HEIGHT = 22
const CIRCLE_R = 5
const TEXT_OFFSET = 16


function ColorLegend({ colorScale, continents, x, y }) {
  const boxWidth = 100
  const boxHeight = 120

  return (
    <g transform={`translate(${x}, ${y})`}>
      <rect
        width={boxWidth}
        height={boxHeight}
        fill="none"
        stroke="#ccc"
        strokeWidth={1}
        rx={4}
      />

      <text
        x={boxWidth / 2}
        y={PADDING}
        dominantBaseline="middle"
        textAnchor="middle"
        fontSize="0.7rem"
        fill="#666"
        textDecoration="underline"
      >
        Continents
      </text>
      {continents.map((continent, i) => (
        <g key={continent} transform={`translate(${PADDING}, ${PADDING + (i + 1) * ROW_HEIGHT})`}>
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
            fontSize="0.7rem"
            fill="#666"
          >
            {continent}
          </text>
        </g>
      ))}
    </g>
  )
}

export default ColorLegend
