import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Counter from './counter'
import Users from './users'

function App() {
  function handleClick(){
    alert('clicked')
  }

  return (
    <>
      <h1>React Core Concepts</h1>
      <Users></Users>
      <Counter></Counter>
      <button onClick={handleClick}>Click Me</button>
    </>
  )
}

export default App
