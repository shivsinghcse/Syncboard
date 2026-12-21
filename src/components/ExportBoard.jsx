import { Upload } from "lucide-react";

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
        <button 
            onClick={handleExport}
            title="Export this board as PNG"
            aria-label="Export this board as PNG"
            className="absolute top-4 right-4 bg-gray-100 rounded-lg shadow-lg cursor-pointer border border-gray-300 px-3 py-2 hover:bg-gray-200 active:scale-95 group transition">
            <Upload className="text-gray-600 group-hover:text-gray-800 transition"/>
        </button>
    )
}

export default ExportBoard