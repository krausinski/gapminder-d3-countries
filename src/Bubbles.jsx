function Bubbles({ data, xScale, yScale, rScale }) {
  return (
    <g>
      {data.map(d => (
        <circle
          key={d.country}
          cx={xScale(d.gdpPercap)}
          cy={yScale(d.lifeExp)}
          r={rScale(d.pop)}
          fill="dodgerblue"
          fillOpacity={0.6}
          stroke="dodgerblue"
          strokeWidth={1}
        />
      ))}
    </g>
  )
}

export default Bubbles
