import { useEffect, useState, useRef } from "react"

const CanvasBoard = ({canvasRef, color, clearCount, tool, lineWidth}) => {

    const [screenHeight, setScreenHeight] = useState(window.innerHeight)
    const [screenWidth, setScreenWidth] = useState(window.innerWidth)

    // const canvasRef = useRef(null);
    const isDrawingRef = useRef(false);
    const startingPointRef = useRef(null)
    const rectRef = useRef(null)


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
        }

        function handleMouseUp() {
            isDrawingRef.current = false
            startingPointRef.current = null
            rectRef.current = null
        }

        function handleMouseLeave() {
            isDrawingRef.current = false
            startingPointRef.current = null
            rectRef.current = null
        }

        function freeDraw(e) {
            if(isDrawingRef.current === false || startingPointRef.current === null) return

            const currentX = e.clientX - rectRef.current.left
            const currentY = e.clientY - rectRef.current.top

            const lastX = startingPointRef.current.x
            const lastY = startingPointRef.current.y

            ctx.beginPath()

            if(tool === "eraser" ){
                ctx.strokeStyle = "white"
            }else {
                ctx.strokeStyle = color
            }

            ctx.lineCap = "round"
            ctx.moveTo(lastX, lastY)
            ctx.lineTo(currentX, currentY)
            ctx.stroke()

            startingPointRef.current.x = currentX
            startingPointRef.current.y = currentY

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
        }

        function handleTouchEnd() {
            isDrawingRef.current = false
            startingPointRef.current = null
            rectRef.current = null
        }

        function handleTouchCancel() {
            isDrawingRef.current = false
            startingPointRef.current = null
            rectRef.current = null
        }

        function handleTouchMove(e) {
            e.preventDefault()
            if(isDrawingRef.current === false || startingPointRef.current === null) return

            const currentX = e.touches[0].clientX - rectRef.current.left
            const currentY = e.touches[0].clientY - rectRef.current.top

            const lastX = startingPointRef.current.x
            const lastY = startingPointRef.current.y

            ctx.beginPath()

            if(tool === "eraser" ){
                ctx.strokeStyle = "white"
            }else {
                ctx.strokeStyle = color
            }

            ctx.lineCap = "round"
            ctx.moveTo(lastX, lastY)
            ctx.lineTo(currentX, currentY)
            ctx.stroke()

            startingPointRef.current.x = currentX
            startingPointRef.current.y = currentY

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



    return (
        <>
            <canvas ref={canvasRef} width={screenWidth} height={screenHeight} className="block"></canvas>
        </>
    )
}

export default CanvasBoard