import { Canvas } from '@react-three/fiber'
import { Float, MeshDistortMaterial, Sphere } from '@react-three/drei'
import { Suspense } from 'react'

function Core() {
  return (
    <Float speed={1.25} rotationIntensity={0.45} floatIntensity={0.8}>
      <Sphere args={[1.35, 96, 96]} scale={1.05}>
        <MeshDistortMaterial color="#9b7cff" emissive="#3b1a87" emissiveIntensity={0.45} roughness={0.18} metalness={0.65} distort={0.28} speed={2.2} />
      </Sphere>
    </Float>
  )
}

export default function Orb() {
  return (
    <div className="orb-canvas" aria-label="Floating abstract 3D digital core">
      <Canvas camera={{ position: [0, 0, 4.6], fov: 38 }} dpr={[1, 1.6]}>
        <ambientLight intensity={1.15} />
        <pointLight position={[3, 3, 4]} intensity={2.4} color="#b9a6ff" />
        <pointLight position={[-3, -2, 2]} intensity={1.8} color="#27d9ff" />
        <Suspense fallback={null}><Core /></Suspense>
      </Canvas>
    </div>
  )
}