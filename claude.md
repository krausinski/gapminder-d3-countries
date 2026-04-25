# Claude Instructions

This is a Vite + React + D3 learning project.

Main rule:
Use D3 only for mathematical calculations:
- scales
- domains
- ticks
- data parsing helpers if needed

Do not use D3 for DOM manipulation:
- no d3.select
- no append
- no attr through D3
- no axis generators that render into the DOM

All SVG rendering must be done with React components.

Use React with JavaScript, not TypeScript.

Keep the project static. No animation and no interactivity yet.

Prefer small, readable components over clever abstractions.
Explain important decisions in comments, but avoid over-commenting obvious JSX.