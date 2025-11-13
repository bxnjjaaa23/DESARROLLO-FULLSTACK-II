import React from 'react'
import { createRoot } from 'react-dom/client'
import Catalogo from '../src/pages/Catalogo.jsx'

describe('Catalogo', () => {
  it('renderiza título "Catálogo"', () => {
    const div = document.createElement('div')
    document.body.appendChild(div)
    const root = createRoot(div)
    root.render(React.createElement(Catalogo))
    expect(document.body.textContent).toContain('Catálogo')
  })
})
