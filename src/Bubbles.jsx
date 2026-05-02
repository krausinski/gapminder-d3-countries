function Bubbles({ data, xScale, yScale, rScale, colorScale }) {
  return (
    <g>
      {data.map(d => (
        <circle
          key={d.country}
          cx={xScale(d.gdpPercap)}
          cy={yScale(d.lifeExp)}
          r={rScale(d.pop)}
          fill={d.isCourseCountry ? colorScale(d.continent) : "#bbb"}
          fillOpacity={d.isCourseCountry ? 0.9 : 0.4}
          stroke={d.isCourseCountry ? colorScale(d.continent) : "none"}
          strokeWidth={d.isCourseCountry ? 1 : 0}
        />
      ))}
    </g>
  )
}

export default Bubbles
