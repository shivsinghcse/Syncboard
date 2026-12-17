const ExportBoard = ({canvasRef}) => {

    const handleExport = () => {
        const canvas = canvasRef.current;
        if(!canvas) return
        const dataURL = canvas.toDataURL("image/png")
        const link = document.createElement('a')
        link.href = dataURL;
        link.download = 'syncboard.png'
        link.click()
    }
    
    return (
        <>
            <button onClick={handleExport} className="absolute top-4 right-10 bg-gray-100 rounded-lg shadow-lg cursor-pointer border border-gray-300 px-6 py-1 hover:bg-gray-300 active:scale-95 transition">
                <i className="ri-upload-2-line text-2xl"></i>
            </button>
        </>
    )
}

export default ExportBoard