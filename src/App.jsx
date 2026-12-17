import { useRef, useState } from "react"
import CanvasBoard from "./components/CanvasBoard"
import Toolbar from "./components/Toolbar"
import ExportBoard from "./components/ExportBoard"

function App() {  
  const [color, setColor] = useState('#000000')
  const [clearCount, setClearCount] = useState(0)
  const [tool, setTool] = useState("pen")
  const [lineWidth, setLineWidth] = useState(2)

  const canvasRef = useRef(null)
    
  return (
    <>
      <div className="relative">
        <CanvasBoard 
          canvasRef={canvasRef}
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

        <ExportBoard 
          canvasRef={canvasRef}
        />
      </div>
    </>
  )
}

export default App
