

    const Toolbar = ({color, setColor, clearCount, setClearCount, tool, setTool}) => {
    
    return(
        <>
                <div className="flex flex-col bg-gray-300 px-5 py-8 rounded-lg shadow-lg gap-3 absolute top-1/2 -translate-y-1/2 left-4">
                    <button onClick={() => {setTool("eraser")}} className={`${tool === "eraser" ? "border-white border-4" : "border-gray-200 border"} w-10 h-10 rounded-full `}>
                        <i className="ri-eraser-line text-2xl"></i>
                    </button>
                    <button onClick={() => {setTool("pen")}} className={`${tool === "pen" ? "border-white border-4" : "border-gray-200 border"} w-10 h-10 rounded-full`}>
                        <i className="ri-pencil-fill text-2xl"></i>
                    </button>
                    <button onClick={() => setColor("red")} className={`${color === "red" ? "border-white border-4" : "border-gray-200 border"} w-8 h-8 rounded-full bg-red-600 `}></button>
                    <button onClick={() => setColor("green")} className={`${color === "green" ? "border-white border-4" : "border-gray-200 border"} w-8 h-8 rounded-full bg-green-600 `}></button>
                    <button onClick={() => setColor("black")} className={`${color === "black" ? "border-white border-4" : "border-gray-200 border"} w-8 h-8 rounded-full bg-black `}></button>
                    <button onClick={() => {setClearCount(clearCount + 1)}} className="cursor-pointer border rounded-full border-gray-200 hover:scale-105 active:scale-95">
                        <i className="ri-delete-bin-4-line text-2xl text-red-500"></i>
                    </button>
                </div>
        </>
    )
}

export default Toolbar