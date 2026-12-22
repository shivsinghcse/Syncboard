import { Eraser, Pencil, Redo2, StrokeWidth, Trash, Undo2 } from "lucide-react"
import { useState } from "react"


    const Toolbar = ({color, setColor, clearCount, setClearCount, tool, setTool, lineWidth, setLineWidth, redoStack, strokes, handleUndo, handleRedo}) => {
        const [isLineWidthOpen, setIsLineWidthOpen] = useState(false)
        const [isColorPickerOpen, setIsColorPickerOpen] = useState(false)

        const colors = [ "#000000", "#ffffff","#ef4444","#f97316", "#f59e0b", "#eab308", "#22c55e", "#14b8a6", "#06b6d4", "#3b82f6", "#6366f1", "#8b5cf6", "#ec4899","#92400e", "#6b7280", "#111827"
        ]
        
        const isUndoBtnDisabled = strokes.length === 0
        const isRedoBtnDisabled = redoStack.length === 0
        
    
    return(
        <>
            <div className="flex md:flex-col bg-gray-100 border justify-center items-center border-gray-300 px-5 md:py-8 py-2 left-1/2 -translate-x-1/2 md:translate-x-0 rounded-lg shadow-lg gap-3 absolute md:top-1/2 md:-translate-y-1/2 md:left-4 bottom-0 md:bottom-auto">

                <button onClick={() => {setTool("eraser")}} className={`${tool === "eraser" ? "border-gray-800 border-2" : "border-gray-200 border"} w-12 h-12 rounded-full flex justify-center items-center cursor-pointer transition`}>
                    <Eraser />
                </button>

                <button onClick={() => {setTool("pen")}} className={`${tool === "pen" ? "border-gray-800 border-2" : "border-gray-200 border"} w-12 h-12 rounded-full flex justify-center items-center cursor-pointer transition`}>
                    <Pencil />
                </button>

                <div className={`border-2 p-1 rounded-full flex justify-center items-center`} style={color === '#ffffff' ? {borderColor: 'gray'} : {borderColor: color}}>
                    <button onClick={() => {
                            setIsColorPickerOpen(!isColorPickerOpen)
                            setIsLineWidthOpen(false)
                        }} 
                        style={{backgroundColor: color}} 
                        className={`${isColorPickerOpen ? "" : ""} w-9 h-9 rounded-full cursor-pointer block active:scale-95 transition`}
                    ></button>
                </div>

                <button onClick={() => {setClearCount(clearCount + 1)}} className="w-10 h-10 cursor-pointer  hover:scale-105 active:scale-95 active:text-red-500 transition flex justify-center items-center">
                    {/* <i className="ri-delete-bin-4-line text-2xl text-red-500"></i> */}
                    <Trash />
                </button>

                <button 
                    onClick={() => {
                        setIsLineWidthOpen(!isLineWidthOpen)
                        setIsColorPickerOpen(false)
                    }} 
                    className={`w-10 h-10 cursor-pointer rounded-full hover:scale-105 active:scale-95 transition flex justify-center items-center`}
                >
                    <StrokeWidth />
                </button>

                <button 
                    title="Undo (Ctrl + Z)"
                    aria-label="Undo"
                    onClick={handleUndo}
                    disabled={isUndoBtnDisabled}
                    className={` ${isUndoBtnDisabled ? 'text-gray-500 cursor-not-allowed opacity-50' : 'text-black hover:scale-105 active:scale-95 cursor-pointer'} w-10 h-10  rounded-full   transition flex justify-center items-center`}
                >
                    <Undo2 />
                </button>
                <button 
                    title="Redo (Ctrl + Y)"
                    aria-label="Redo"
                    onClick={handleRedo}
                    disabled={isRedoBtnDisabled}
                    className={` ${isRedoBtnDisabled ? 'text-gray-500 cursor-not-allowed opacity-50' : 'text-black hover:scale-105 active:scale-95 cursor-pointer'} w-10 h-10  rounded-full   transition flex justify-center items-center`}
                >
                    <Redo2 />
                </button>

            </div>
            
            {/* ---Stroke-width-selecter---  */}

            <div className={`${isLineWidthOpen ? 'flex' : 'hidden'} absolute left-1/2 bottom-16 md:bottom-auto -translate-x-1/2 md:translate-x-0 md:left-14 md:top-1/2 md:-translate-y-1/2  border md:-rotate-90 bg-white gap-3 items-center justify-center py-4 px-4 rounded border-gray-300 shadow-lg transition`}>
                <input 
                    type="range" 
                    name="lineWidth" 
                    id="lineWidth" 
                    min={1} 
                    max={30} 
                    step={1} 
                    value={lineWidth} 
                    onChange={(e) => {
                        setLineWidth(Number(e.target.value))
                    }}
                    onPointerUp={()=>setIsLineWidthOpen(false)}
                />
            </div>

            {/* ---Color Picker---  */}

            <div className={`${isColorPickerOpen ? 'flex' : 'hidden'} absolute left-1/2 bottom-16 md:bottom-auto -translate-x-1/2 md:translate-x-0 md:left-28 md:top-1/2 md:-translate-y-1/2  border flex-wrap max-w-50 bg-white gap-3 justify-center items-center py-4 px-4 rounded border-gray-300 shadow-lg transition`}>
                {
                    colors.map((c) => {
                        
                        return (
                            <div key={c} className={`${color === c ? 'border-2 scale-105' : 'border '}  flex justify-center items-center rounded-full p-[2px] hover:scale-105 active:scale-95 transition cursor-pointer`} >
                                <button 
                                    onClick={() => {
                                            setColor(c)
                                            setIsColorPickerOpen(false)
                                        }
                                    } 
                                    style={{backgroundColor: c}}
                                    className={`w-8 h-8  rounded-full cursor-pointer transition`}></button>
                            </div>
                        )
                    })
                }
            </div>
        </>
    )
}

export default Toolbar