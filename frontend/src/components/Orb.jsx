import { Canvas } from '@react-three/fiber'
import { Float, MeshDistortMaterial, Sphere } from '@react-three/drei'
import { useReducedMotion } from 'framer-motion'
import { useInView } from '@/hooks/useInView'

function Core({ animated }) {
  return (
    <Float speed={animated ? 1.25 : 0} rotationIntensity={0.45} floatIntensity={0.8}>
      <Sphere args={[1.35, 64, 64]} scale={1.05}>
        <MeshDistortMaterial color="#9b7cff" emissive="#3b1a87" emissiveIntensity={0.45} roughness={0.18} metalness={0.65} distort={0.28} speed={animated ? 2.2 : 0} />
      </Sphere>
    </Float>
  )
}

export default function Orb() {
  const [ref, inView] = useInView()
  const animated = !useReducedMotion()

  return (
    <div ref={ref} className="orb-canvas" aria-label="Floating abstract 3D digital core">
      {/* หยุด render เมื่อเลื่อนพ้นหน้าจอ เพื่อประหยัด GPU/แบต */}
      <Canvas frameloop={inView ? 'always' : 'never'} camera={{ position: [0, 0, 4.6], fov: 38 }} dpr={[1, 1.6]}>
        <ambientLight intensity={1.15} />
        <pointLight position={[3, 3, 4]} intensity={2.4} color="#b9a6ff" />
        <pointLight position={[-3, -2, 2]} intensity={1.8} color="#27d9ff" />
        <Core animated={animated} />
      </Canvas>
    </div>
  )
}
