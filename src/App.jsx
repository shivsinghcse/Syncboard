// import { useEffect, useState, useRef } from "react"
import { useState } from "react"
import CanvasBoard from "./components/CanvasBoard"
import Toolbar from "./components/Toolbar"

function App() {  
  const [color, setColor] = useState('black')
  const [clearCount, setClearCount] = useState(0)
  const [tool, setTool] = useState("pen")
    
  return (
    <>
      <div className="relative">
        <CanvasBoard color={color} clearCount={clearCount} tool={tool}/>
        <Toolbar color={color} setColor={setColor} clearCount={clearCount} setClearCount={setClearCount} tool={tool} setTool={setTool}/>
      </div>
    </>
  )
}

export default App
