function Bubbles({ data, xScale, yScale, rScale }) {
  return (
    <g>
      {data.map(d => (
        <circle
          key={d.country}
          cx={xScale(d.gdpPercap)}
          cy={yScale(d.lifeExp)}
          r={rScale(d.pop)}
          fill={d.isCourseCountry ? "dodgerblue" : "#bbb"}
          fillOpacity={d.isCourseCountry ? 0.8 : 0.4}
          stroke={d.isCourseCountry ? "dodgerblue" : "none"}
          strokeWidth={d.isCourseCountry ? 1 : 0}
        />
      ))}
    </g>
  )
}

export default Bubbles
