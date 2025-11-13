import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import React from "react"

const anotherElement = (
  <a href="https://www.google.com" target='_blank'>Visit Google</a>
)

const ReactElement = React.createElement (
  'a',
  {href:"https://www.google.com" ,target:'_blank' },
  'Click me to visit'
)

createRoot(document.getElementById('root')).render(
  
    <App/>

)
