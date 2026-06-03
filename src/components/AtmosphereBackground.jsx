import { useEffect, useState } from 'react'

function AtmosphereBackground() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const handleMouseMove = (e) => {
      const x = e.clientX / window.innerWidth
      const y = e.clientY / window.innerHeight
      setMousePos({ x, y })
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none bg-[#f8f9fd] transition-colors duration-500">
      {/* Mesh glowing blobs */}
      <div 
        className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] rounded-full bg-[#326085]/5 blur-[120px] transition-transform duration-300 ease-out"
        style={{
          transform: `translate(${mousePos.x * 25}px, ${mousePos.y * 25}px)`,
        }}
      ></div>
      <div 
        className="absolute bottom-[-10%] left-[-5%] w-[600px] h-[600px] rounded-full bg-[#4a654e]/5 blur-[120px] transition-transform duration-300 ease-out"
        style={{
          transform: `translate(${mousePos.x * -35}px, ${mousePos.y * -35}px)`,
        }}
      ></div>
      
      {/* Decorative Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808003_1px,transparent_1px),linear-gradient(to_bottom,#80808003_1px,transparent_1px)] bg-[size:30px_30px] opacity-70"></div>
    </div>
  )
}

export default AtmosphereBackground
