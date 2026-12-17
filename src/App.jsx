import { useState } from "react"
import CanvasBoard from "./components/CanvasBoard"
import Toolbar from "./components/Toolbar"

function App() {  
  const [color, setColor] = useState('#000000')
  const [clearCount, setClearCount] = useState(0)
  const [tool, setTool] = useState("pen")
  const [lineWidth, setLineWidth] = useState(2)

    
  return (
    <>
      <div className="relative">
        <CanvasBoard 
          color={color} 
          clearCount={clearCount} 
          tool={tool} 
          lineWidth={lineWidth}
        />

        <Toolbar 
          color={color} 
          setColor={setColor} 
          clearCount={clearCount} 
          setClearCount={setClearCount} 
          tool={tool} 
          setTool={setTool}
          lineWidth={lineWidth}
          setLineWidth={setLineWidth}
        />
      </div>
    </>
  )
}

export default App
