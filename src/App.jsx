import { useEffect, useRef, useState } from "react"
import CanvasBoard from "./components/CanvasBoard"
import Toolbar from "./components/Toolbar"
import ExportBoard from "./components/ExportBoard"

function App() {  
  const [color, setColor] = useState('#000000')
  const [clearCount, setClearCount] = useState(0)
  const [tool, setTool] = useState("pen")
  const [lineWidth, setLineWidth] = useState(2)
  const [strokes, setStrokes] = useState([])
  const [redoStack, setRedoStack] = useState([])

  const canvasRef = useRef(null)

  const handleUndo = () => {
    if(strokes.length !== 0){
      const lastStroke = strokes[strokes.length-1]
      setStrokes(strokes.slice(0, strokes.length-1))
      setRedoStack([...redoStack, lastStroke])
    }
  }

  const handleRedo = () => {
    if(redoStack.length !== 0){
      const lastRedoStack = redoStack[redoStack.length-1]
      setRedoStack(redoStack.slice(0, redoStack.length-1))
      setStrokes([...strokes, lastRedoStack])
    }
  }

  useEffect(()=>{
    
    const handleKeyDown = (e)=>{
      if((e.ctrlKey  || e.metaKey) && !e.shiftKey && e.key.toLowerCase() === 'z' ){
        handleUndo()
      }
      
      if((e.ctrlKey || e.metaKey) && !e.shiftKey && e.key.toLowerCase() === 'y'){
        handleRedo()
      }
    }
    
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [strokes, redoStack])
    
  return (
    <>
      <div className="relative">
        <CanvasBoard 
          canvasRef={canvasRef}
          color={color} 
          clearCount={clearCount} 
          tool={tool} 
          lineWidth={lineWidth}
          strokes={strokes}
          redoStack={redoStack}
          setStrokes={setStrokes}
          setRedoStack={setRedoStack}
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
          redoStack={redoStack}
          strokes={strokes}
          handleRedo={handleRedo}
          handleUndo={handleUndo}
        />

        <ExportBoard 
          canvasRef={canvasRef}
        />
      </div>
    </>
  )
}

export default App
