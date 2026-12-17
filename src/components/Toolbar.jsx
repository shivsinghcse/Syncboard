import { useState } from "react"


    const Toolbar = ({color, setColor, clearCount, setClearCount, tool, setTool, lineWidth, setLineWidth}) => {
        const [isLineWidthOpen, setIsLineWidthOpen] = useState(false)
        const [isColorPickerOpen, setIsColorPickerOpen] = useState(false)

        const colors = [ "#000000", "#ffffff","#ef4444","#f97316", "#f59e0b", "#eab308", "#22c55e", "#14b8a6", "#06b6d4", "#3b82f6", "#6366f1", "#8b5cf6", "#ec4899","#92400e", "#6b7280", "#111827"
        ]
        
    
    return(
        <>
            <div className="flex md:flex-col bg-gray-100 border justify-center items-center border-gray-300 px-5 md:py-8 py-2 left-1/2 -translate-x-1/2 md:translate-x-0 rounded-lg shadow-lg gap-3 absolute md:top-1/2 md:-translate-y-1/2 md:left-4 bottom-0 md:bottom-auto">

                <button onClick={() => {setTool("eraser")}} className={`${tool === "eraser" ? "border-gray-800 border-2" : "border-gray-200 border"} w-10 h-10 rounded-full `}>
                    <i className="ri-eraser-line text-2xl"></i>
                </button>

                <button onClick={() => {setTool("pen")}} className={`${tool === "pen" ? "border-gray-800 border-2" : "border-gray-200 border"} w-10 h-10 rounded-full`}>
                    <i className="ri-pencil-fill text-2xl"></i>
                </button>

                <button onClick={() => {
                        // setColor(color)
                        setIsColorPickerOpen(!isColorPickerOpen)
                        setIsLineWidthOpen(false)
                    }} 
                    style={{backgroundColor: color}} 
                    className={`${isColorPickerOpen ? "border-white border-2" : "border-gray-300 border"} w-10 h-10 rounded-full `}
                ></button>

                <button onClick={() => {setClearCount(clearCount + 1)}} className="w-10 h-10 cursor-pointer border rounded-full border-gray-200 hover:scale-105 active:scale-95 active:border-gray-800 active:border-2">
                    <i className="ri-delete-bin-4-line text-2xl text-red-500"></i>
                </button>

                <button 
                    onClick={() => {
                        setIsLineWidthOpen(!isLineWidthOpen)
                        setIsColorPickerOpen(false)
                    }} 
                    className={`${isLineWidthOpen ? "border-gray-800 border-2" : "border-gray-200 border"} w-10 h-10 cursor-pointer rounded-full hover:scale-105 active:scale-95 `}
                >
                    <i className="ri-filter-3-line text-2xl"></i>
                </button>

            </div>

            <div className={`${isLineWidthOpen ? 'flex' : 'hidden'} absolute left-1/2 bottom-16 md:bottom-auto -translate-x-1/2 md:translate-x-0 md:left-14 md:top-1/2 md:-translate-y-1/2  border md:-rotate-90 bg-white gap-3 items-center justify-center py-4 px-4 rounded border-gray-300 shadow-lg`}>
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

            <div className={`${isColorPickerOpen ? 'flex' : 'hidden'} absolute left-1/2 bottom-16 md:bottom-auto -translate-x-1/2 md:translate-x-0 md:left-28 md:top-1/2 md:-translate-y-1/2  border flex-wrap max-w-50 bg-white gap-3 justify-center items-center py-4 px-4 rounded border-gray-300 shadow-lg `}>
                {
                    colors.map((c) => {
                        
                        return (
                            <button 
                                key={c}
                                onClick={() => {
                                        setColor(c)
                                        setIsColorPickerOpen(false)
                                    }
                                } 
                                style={{backgroundColor: c}}
                                className={`${color === c ? "border-gray-800 border-2 scale-110" : "border-gray-300 border"} w-8 h-8 cursor-pointer rounded-full hover:scale-105 active:scale-95`}></button>
                        )
                    })
                }
            </div>
        </>
    )
}

export default Toolbar