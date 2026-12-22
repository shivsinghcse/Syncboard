import { useEffect, useState, useRef } from "react"

const CanvasBoard = ({canvasRef, color, clearCount, tool, lineWidth, strokes, setStrokes, setRedoStack}) => {

    const [screenHeight, setScreenHeight] = useState(window.innerHeight)
    const [screenWidth, setScreenWidth] = useState(window.innerWidth)

    const isDrawingRef = useRef(false);
    const startingPointRef = useRef(null)
    const rectRef = useRef(null)
    const currentStrokeRef = useRef(null)


    useEffect(()=>{
        function handleResize(){
          setScreenHeight(window.innerHeight)
          setScreenWidth(window.innerWidth)
        }
    
        window.addEventListener('resize', handleResize)
    
        return () => {
          window.removeEventListener("resize", handleResize)
        }
    }, [])

    const finishStroke = () => {
        isDrawingRef.current = false
        startingPointRef.current = null
        rectRef.current = null

        if(currentStrokeRef.current === null) return
        const finishedStroke = currentStrokeRef.current
        setStrokes((prev) => [...prev, finishedStroke])
        setRedoStack([])
        currentStrokeRef.current = null
    }

    useEffect(()=>{
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
    
        function handleMouseDown(e) {
            isDrawingRef.current = true;
            tool === "eraser" ? ctx.lineWidth = 3 * lineWidth : ctx.lineWidth = lineWidth
            rectRef.current = canvas.getBoundingClientRect()
            const currentX = e.clientX - rectRef.current.left
            const currentY = e.clientY - rectRef.current.top
            startingPointRef.current = {x: currentX, y: currentY}

            currentStrokeRef.current = {
                tool: tool,
                color: color,
                lineWidth: lineWidth,
                points: [{x:currentX, y:currentY}]
            }

            ctx.beginPath()
            if(tool === "eraser"){
                ctx.globalCompositeOperation = "destination-out"
            }else{
                ctx.globalCompositeOperation = "source-over"
                ctx.fillStyle = color
            }

            ctx.arc(currentX, currentY, tool === "eraser" ? (3*lineWidth)/2 : lineWidth/2, 0, 2 * Math.PI)
            ctx.fill()
        }

        function handleMouseUp() {
            finishStroke()
        }

        function handleMouseLeave() {
            finishStroke()
        }

        function freeDraw(e) {
            if(isDrawingRef.current === false || startingPointRef.current === null || currentStrokeRef.current === null) return

            const currentX = e.clientX - rectRef.current.left
            const currentY = e.clientY - rectRef.current.top

            const lastX = startingPointRef.current.x
            const lastY = startingPointRef.current.y

            ctx.beginPath()

            if(tool === "eraser" ){
                ctx.globalCompositeOperation = "destination-out"
            }else {
                ctx.strokeStyle = color
                ctx.globalCompositeOperation = "source-over"
            }

            ctx.lineCap = "round"
            ctx.moveTo(lastX, lastY)
            ctx.lineTo(currentX, currentY)
            ctx.stroke()

            startingPointRef.current.x = currentX
            startingPointRef.current.y = currentY

            currentStrokeRef.current.points.push({x:currentX, y:currentY})
            

        }

        canvas.addEventListener('mousedown', handleMouseDown)
        canvas.addEventListener('mouseup', handleMouseUp)
        canvas.addEventListener('mousemove', freeDraw)
        canvas.addEventListener('mouseleave', handleMouseLeave)

        return () => {
        canvas.removeEventListener('mousedown', handleMouseDown)
        canvas.removeEventListener('mouseup', handleMouseUp)
        canvas.removeEventListener('mousemove', freeDraw)
        canvas.removeEventListener('mouseleave', handleMouseLeave)
        }
    }, [screenWidth, screenHeight, color, tool, lineWidth])

    useEffect(() => {
        if(clearCount === 0) return
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        ctx.clearRect(0, 0,canvas.width, canvas.height)

        currentStrokeRef.current = null
        setRedoStack([])
        setStrokes([])
        
    }, [clearCount])

    
    useEffect(()=>{
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
    
        function handleTouchStart(e) {
            e.preventDefault()
            isDrawingRef.current = true;
            tool === "eraser" ? ctx.lineWidth = 3 * lineWidth : ctx.lineWidth = lineWidth
            rectRef.current = canvas.getBoundingClientRect()
            const currentX = e.touches[0].clientX - rectRef.current.left
            const currentY = e.touches[0].clientY - rectRef.current.top
            startingPointRef.current = {x: currentX, y: currentY}

            currentStrokeRef.current = {
                tool: tool,
                color: color,
                lineWidth: lineWidth,
                points: [{x:currentX, y:currentY}]
            }

            ctx.beginPath()
            if(tool === "eraser"){
                ctx.globalCompositeOperation = "destination-out"
            }else{
                ctx.globalCompositeOperation = "source-over"
                ctx.fillStyle = color
            }

            ctx.arc(currentX, currentY, tool === "eraser" ? (3*lineWidth)/2 : lineWidth/2, 0, 2 * Math.PI)
            ctx.fill()
        }

        function handleTouchEnd() {
            finishStroke()
        }

        function handleTouchCancel() {
            finishStroke()
        }

        function handleTouchMove(e) {
            e.preventDefault()
            if(isDrawingRef.current === false || startingPointRef.current === null || currentStrokeRef.current === null) return

            const currentX = e.touches[0].clientX - rectRef.current.left
            const currentY = e.touches[0].clientY - rectRef.current.top

            const lastX = startingPointRef.current.x
            const lastY = startingPointRef.current.y

            ctx.beginPath()

            if(tool === "eraser" ){
                ctx.globalCompositeOperation = "destination-out"
            }else {
                ctx.strokeStyle = color
                ctx.globalCompositeOperation = "source-over"
            }

            ctx.lineCap = "round"
            ctx.moveTo(lastX, lastY)
            ctx.lineTo(currentX, currentY)
            ctx.stroke()

            startingPointRef.current.x = currentX
            startingPointRef.current.y = currentY

            currentStrokeRef.current.points.push({x:currentX, y:currentY})

        }

        canvas.addEventListener('touchstart', handleTouchStart, {passive: false})
        canvas.addEventListener('touchend', handleTouchEnd)
        canvas.addEventListener('touchmove', handleTouchMove, {passive : false})
        canvas.addEventListener('touchcancel', handleTouchCancel)

        return () => {
        canvas.removeEventListener('touchstart', handleTouchStart)
        canvas.removeEventListener('touchend', handleTouchEnd)
        canvas.removeEventListener('touchmove', handleTouchMove)
        canvas.removeEventListener('touchcancel', handleTouchCancel)
        }
    }, [screenWidth, screenHeight, color, tool, lineWidth])

    useEffect(()=>{
        const canvas = canvasRef.current
        const ctx = canvas.getContext('2d')
        ctx.clearRect(0, 0, canvas.width, canvas.height)

        
        strokes.forEach(stroke => {
            ctx.beginPath()
            ctx.lineWidth = stroke.tool === 'eraser' ? 3 * stroke.lineWidth : stroke.lineWidth
            if(stroke.tool === "eraser"){
                ctx.globalCompositeOperation = "destination-out"
            }else{
                ctx.strokeStyle = stroke.color
                ctx.globalCompositeOperation = "source-over"
            }

            ctx.lineCap = 'round'

            if(stroke.points.length === 1){
                ctx.arc(stroke.points[0].x, stroke.points[0].y, stroke.tool === 'eraser' ? (3 * stroke.lineWidth)/2 : stroke.lineWidth/2 , 0, 2 * Math.PI)
                ctx.fillStyle = stroke.color
                ctx.fill()
            }else{
                ctx.moveTo(stroke.points[0].x, stroke.points[0].y)
                stroke.points.forEach(point => {
                    ctx.lineTo(point.x, point.y)
                })
                ctx.stroke()  
            }
            
            
            

            
            


        });

    }, [strokes, screenWidth, screenHeight])

    const eraserCursor = 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9ImN1cnJlbnRDb2xvciIgc3Ryb2tlLXdpZHRoPSIyIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIGNsYXNzPSJsdWNpZGUgbHVjaWRlLWVyYXNlciBwcmV2aWV3LWljb24iPjxwYXRoIGQ9Ik0yMSAyMUg4YTIgMiAwIDAgMS0xLjQyLS41ODdsLTMuOTk0LTMuOTk5YTIgMiAwIDAgMSAwLTIuODI4bDEwLTEwYTIgMiAwIDAgMSAyLjgyOSAwbDUuOTk5IDZhMiAyIDAgMCAxIDAgMi44MjhMMTIuODM0IDIxIi8+PHBhdGggZD0ibTUuMDgyIDExLjA5IDguODI4IDguODI4Ii8+PC9zdmc+'

    const penCursor = 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9ImN1cnJlbnRDb2xvciIgc3Ryb2tlLXdpZHRoPSIyIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIGNsYXNzPSJsdWNpZGUgbHVjaWRlLXBlbmNpbCBwcmV2aWV3LWljb24iPjxwYXRoIGQ9Ik0yMS4xNzQgNi44MTJhMSAxIDAgMCAwLTMuOTg2LTMuOTg3TDMuODQyIDE2LjE3NGEyIDIgMCAwIDAtLjUuODNsLTEuMzIxIDQuMzUyYS41LjUgMCAwIDAgLjYyMy42MjJsNC4zNTMtMS4zMmEyIDIgMCAwIDAgLjgzLS40OTd6Ii8+PHBhdGggZD0ibTE1IDUgNCA0Ii8+PC9zdmc+'

    return (
        <>
            <canvas 
                ref={canvasRef} 
                style={{
                        cursor: tool === "eraser" ? `url("${eraserCursor}") 12 12, auto` : `url("${penCursor}") 4 20, auto`,
                }} 
                width={screenWidth} 
                height={screenHeight} 
                className="block"
            ></canvas>
        </>
    )
}

export default CanvasBoard