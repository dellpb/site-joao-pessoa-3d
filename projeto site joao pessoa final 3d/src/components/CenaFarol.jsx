import { useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, Float, Sparkles } from '@react-three/drei'
import * as THREE from 'three'

// Anéis holográficos orbitais ao redor da torre do Farol do Cabo Branco
function AneisHolograficos() {
  const anelInferiorRef = useRef(null)
  const anelMedioRef = useRef(null)
  const anelSuperiorRef = useRef(null)

  useFrame((_, delta) => {
    if (anelInferiorRef.current) anelInferiorRef.current.rotation.y += delta * 0.65
    if (anelMedioRef.current) anelMedioRef.current.rotation.y -= delta * 0.95
    if (anelSuperiorRef.current) anelSuperiorRef.current.rotation.y += delta * 1.35
  })

  return (
    <group>
      {/* Anel orbital inferior */}
      <group ref={anelInferiorRef} position={[0, 1.35, 0]}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[2.55, 0.025, 12, 96, Math.PI * 1.45]} />
          <meshStandardMaterial color="#00f5ff" emissive="#00f5ff" emissiveIntensity={2.2} toneMapped={false} />
        </mesh>
        <mesh rotation={[Math.PI / 2, 0, Math.PI * 0.85]}>
          <torusGeometry args={[2.72, 0.015, 12, 96, Math.PI * 0.9]} />
          <meshStandardMaterial color="#ff2a85" emissive="#ff2a85" emissiveIntensity={1.8} toneMapped={false} />
        </mesh>
      </group>

      {/* Anel orbital médio */}
      <group ref={anelMedioRef} position={[0, 3.05, 0]}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.65, 0.024, 12, 84, Math.PI * 1.35]} />
          <meshStandardMaterial color="#00f5ff" emissive="#00f5ff" emissiveIntensity={2.5} toneMapped={false} />
        </mesh>
        {[0, 2.1, 4.2].map((ang, i) => (
          <mesh key={i} position={[Math.cos(ang) * 1.65, 0, Math.sin(ang) * 1.65]} rotation={[0, -ang, 0]}>
            <boxGeometry args={[0.16, 0.07, 0.07]} />
            <meshStandardMaterial color="#ff2a85" emissive="#ff2a85" emissiveIntensity={2.4} toneMapped={false} />
          </mesh>
        ))}
      </group>

      {/* Anel orbital superior */}
      <group ref={anelSuperiorRef} position={[0, 4.35, 0]}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.18, 0.02, 12, 72, Math.PI * 1.6]} />
          <meshStandardMaterial color="#38bdf8" emissive="#00f5ff" emissiveIntensity={2.6} toneMapped={false} />
        </mesh>
      </group>
    </group>
  )
}

// Drones futuristas orbitando o farol com holofotes volumétricos
function DronesVigilancia() {
  const grupoDronesRef = useRef(null)

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime()
    if (grupoDronesRef.current) {
      grupoDronesRef.current.rotation.y = t * 0.35
      grupoDronesRef.current.position.y = Math.sin(t * 2.1) * 0.14
    }
  })

  return (
    <group ref={grupoDronesRef}>
      {[
        { pos: [-2.45, 3.45, 0.6], rotY: -0.4 },
        { pos: [2.45, 3.3, -0.5], rotY: 0.45 },
      ].map((d, idx) => (
        <group key={idx} position={d.pos} rotation={[0, d.rotY, 0]}>
          {/* Fuselagem do drone */}
          <mesh>
            <boxGeometry args={[0.42, 0.12, 0.28]} />
            <meshStandardMaterial color="#0f172a" metalness={0.85} roughness={0.25} />
          </mesh>
          {/* Núcleo neon */}
          <mesh position={[0, -0.02, 0.14]}>
            <sphereGeometry args={[0.055, 16, 16]} />
            <meshStandardMaterial color="#00f5ff" emissive="#00f5ff" emissiveIntensity={3} toneMapped={false} />
          </mesh>
          {/* Rotores neon */}
          {[
            [-0.26, 0.06, -0.18],
            [0.26, 0.06, -0.18],
            [-0.26, 0.06, 0.18],
            [0.26, 0.06, 0.18],
          ].map((rp, rIdx) => (
            <mesh key={rIdx} position={rp}>
              <cylinderGeometry args={[0.11, 0.11, 0.015, 20]} />
              <meshStandardMaterial
                color="#ff2a85"
                emissive="#ff2a85"
                emissiveIntensity={2.2}
                transparent
                opacity={0.85}
                toneMapped={false}
              />
            </mesh>
          ))}
          {/* Feixe do holofote apontando para a torre */}
          <mesh
            position={[idx === 0 ? 0.85 : -0.85, -0.45, -0.1]}
            rotation={[0, 0, idx === 0 ? 1.05 : -1.05]}
          >
            <coneGeometry args={[0.42, 1.85, 24, 1, true]} />
            <meshBasicMaterial
              color="#7dd3fc"
              transparent
              opacity={0.14}
              side={THREE.DoubleSide}
              depthWrite={false}
              blending={THREE.AdditiveBlending}
            />
          </mesh>
        </group>
      ))}
    </group>
  )
}

// Feixe principal rotativo da lanterna do Farol
function FeixeLanterna() {
  const feixeRef = useRef(null)

  useFrame((_, delta) => {
    if (feixeRef.current) {
      feixeRef.current.rotation.y += delta * 0.55
    }
  })

  return (
    <group ref={feixeRef} position={[0, 4.95, 0]}>
      {/* Núcleo luminoso da lanterna */}
      <mesh>
        <cylinderGeometry args={[0.38, 0.38, 0.55, 24]} />
        <meshStandardMaterial color="#fffbeb" emissive="#fef08a" emissiveIntensity={3.2} toneMapped={false} />
      </mesh>
      {/* Cone de luz principal */}
      <mesh position={[3.2, 0.15, 0]} rotation={[0, 0, -Math.PI / 2 + 0.05]}>
        <coneGeometry args={[1.25, 6.2, 32, 1, true]} />
        <meshBasicMaterial
          color="#bae6fd"
          transparent
          opacity={0.22}
          side={THREE.DoubleSide}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
      {/* Segundo feixe oposto mais sutil */}
      <mesh position={[-2.4, 0.1, 0]} rotation={[0, 0, Math.PI / 2 - 0.05]}>
        <coneGeometry args={[0.85, 4.6, 24, 1, true]} />
        <meshBasicMaterial
          color="#38bdf8"
          transparent
          opacity={0.12}
          side={THREE.DoubleSide}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
    </group>
  )
}

// Modelo Cyberpunk complexo do Farol do Cabo Branco (3 asas de sisal, base octogonal com escadaria, rochas e neon)
function FarolCyberpunk() {
  const rochas = useMemo(
    () => [
      { pos: [-2.6, 0.15, 1.5], scale: [0.85, 0.55, 0.75], rot: [0.2, 0.5, 0.1] },
      { pos: [-1.8, 0.12, 2.3], scale: [0.7, 0.45, 0.65], rot: [-0.1, 1.1, 0.2] },
      { pos: [2.4, 0.16, 1.6], scale: [0.8, 0.5, 0.7], rot: [0.15, -0.7, 0.1] },
      { pos: [1.5, 0.1, 2.45], scale: [0.65, 0.4, 0.6], rot: [0.1, 0.3, -0.2] },
      { pos: [-2.2, 0.14, -2.0], scale: [0.9, 0.52, 0.8], rot: [-0.2, 0.8, 0.1] },
      { pos: [2.1, 0.15, -2.1], scale: [0.85, 0.48, 0.75], rot: [0.2, -0.4, -0.1] },
      { pos: [0.0, 0.12, -2.75], scale: [0.78, 0.45, 0.68], rot: [0.1, 0.9, 0.1] },
    ],
    []
  )

  return (
    <group position={[0, -0.5, 0]}>
      {/* Base oceânica escura com grade holográfica ciano */}
      <mesh position={[0, -0.18, 0]}>
        <cylinderGeometry args={[4.8, 5.0, 0.16, 64]} />
        <meshStandardMaterial color="#041524" metalness={0.8} roughness={0.3} />
      </mesh>
      <gridHelper args={[9.2, 24, '#00f5ff', '#0e7490']} position={[0, -0.09, 0]} />

      {/* Anéis luminosos na água ao redor da falésia */}
      <mesh position={[0, -0.07, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[3.45, 0.025, 12, 96]} />
        <meshStandardMaterial color="#00f5ff" emissive="#00f5ff" emissiveIntensity={2.0} toneMapped={false} />
      </mesh>
      <mesh position={[0, -0.07, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[4.15, 0.018, 12, 96]} />
        <meshStandardMaterial color="#ff2a85" emissive="#ff2a85" emissiveIntensity={1.6} toneMapped={false} />
      </mesh>

      {/* Rochas da falésia ao redor da base */}
      {rochas.map((r, i) => (
        <mesh key={i} position={r.pos} scale={r.scale} rotation={r.rot}>
          <dodecahedronGeometry args={[0.75, 0]} />
          <meshStandardMaterial color="#1e293b" roughness={0.85} metalness={0.25} />
        </mesh>
      ))}

      {/* Plataforma octogonal inferior */}
      <mesh position={[0, 0.22, 0]}>
        <cylinderGeometry args={[2.55, 2.85, 0.44, 8]} />
        <meshStandardMaterial color="#162234" metalness={0.65} roughness={0.35} />
      </mesh>
      {/* Filete neon ciano da plataforma inferior */}
      <mesh position={[0, 0.45, 0]}>
        <cylinderGeometry args={[2.57, 2.57, 0.045, 8]} />
        <meshStandardMaterial color="#00f5ff" emissive="#00f5ff" emissiveIntensity={2.2} toneMapped={false} />
      </mesh>

      {/* Postes de luz cyberpunk nas quinas da plataforma */}
      {Array.from({ length: 8 }).map((_, idx) => {
        const ang = (idx * Math.PI) / 4 + Math.PI / 8
        const r = 2.42
        return (
          <group key={idx} position={[Math.cos(ang) * r, 0.46, Math.sin(ang) * r]}>
            <mesh position={[0, 0.24, 0]}>
              <cylinderGeometry args={[0.025, 0.03, 0.48, 8]} />
              <meshStandardMaterial color="#334155" metalness={0.8} roughness={0.2} />
            </mesh>
            <mesh position={[0, 0.5, 0]}>
              <sphereGeometry args={[0.055, 12, 12]} />
              <meshStandardMaterial
                color={idx % 2 === 0 ? '#00f5ff' : '#ff2a85'}
                emissive={idx % 2 === 0 ? '#00f5ff' : '#ff2a85'}
                emissiveIntensity={2.8}
                toneMapped={false}
              />
            </mesh>
          </group>
        )
      })}

      {/* Segundo patamar octogonal + filete magenta */}
      <mesh position={[0, 0.65, 0]}>
        <cylinderGeometry args={[1.85, 2.1, 0.42, 8]} />
        <meshStandardMaterial color="#1e293b" metalness={0.7} roughness={0.3} />
      </mesh>
      <mesh position={[0, 0.87, 0]}>
        <cylinderGeometry args={[1.87, 1.87, 0.04, 8]} />
        <meshStandardMaterial color="#ff2a85" emissive="#ff2a85" emissiveIntensity={2.1} toneMapped={false} />
      </mesh>

      {/* Escadaria frontal com degraus iluminados */}
      {[0, 1, 2, 3, 4].map((deg) => (
        <mesh key={deg} position={[0, 0.08 + deg * 0.16, 2.65 - deg * 0.18]}>
          <boxGeometry args={[0.82, 0.12, 0.24]} />
          <meshStandardMaterial color="#0f172a" metalness={0.7} roughness={0.3} />
        </mesh>
      ))}
      {/* Corrimãos neon da escadaria */}
      {[-0.44, 0.44].map((xPos, i) => (
        <mesh key={i} position={[xPos, 0.56, 2.28]} rotation={[0.72, 0, 0]}>
          <boxGeometry args={[0.04, 0.04, 1.15]} />
          <meshStandardMaterial color="#00f5ff" emissive="#00f5ff" emissiveIntensity={2.2} toneMapped={false} />
        </mesh>
      ))}

      {/* Base cúbica do Farol + Portal luminoso */}
      <mesh position={[0, 1.25, 0]}>
        <cylinderGeometry args={[1.15, 1.28, 0.75, 6]} />
        <meshStandardMaterial color="#e2e8f0" metalness={0.45} roughness={0.25} />
      </mesh>
      <mesh position={[0, 1.22, 1.13]}>
        <boxGeometry args={[0.42, 0.56, 0.08]} />
        <meshStandardMaterial color="#00f5ff" emissive="#00f5ff" emissiveIntensity={2.4} toneMapped={false} />
      </mesh>

      {/* As 3 grandes asas triangulares icônicas do Farol do Cabo Branco (inspiradas no sisal) */}
      {[0, (Math.PI * 2) / 3, (Math.PI * 4) / 3].map((angulo, i) => (
        <group key={i} position={[0, 1.78, 0]} rotation={[0, angulo, 0]}>
          {/* Asa estrutural */}
          <mesh position={[0, 0.05, 1.28]} rotation={[0.08, 0, 0]}>
            <boxGeometry args={[0.26, 0.22, 1.95]} />
            <meshStandardMaterial color="#f8fafc" metalness={0.5} roughness={0.2} />
          </mesh>
          {/* Ponta chanfrada */}
          <mesh position={[0, 0.16, 2.18]} rotation={[0.35, 0, 0]}>
            <boxGeometry args={[0.22, 0.34, 0.24]} />
            <meshStandardMaterial color="#f8fafc" metalness={0.5} roughness={0.2} />
          </mesh>
          {/* Filete neon ciano percorrendo toda a asa */}
          <mesh position={[0, 0.17, 1.32]} rotation={[0.08, 0, 0]}>
            <boxGeometry args={[0.06, 0.04, 1.88]} />
            <meshStandardMaterial color="#00f5ff" emissive="#00f5ff" emissiveIntensity={2.5} toneMapped={false} />
          </mesh>
        </group>
      ))}

      {/* Torre principal triangular/hexagonal em faixas branca, preta cyberpunk e branca */}
      {/* Seção inferior branca */}
      <mesh position={[0, 2.25, 0]}>
        <cylinderGeometry args={[0.66, 0.78, 1.35, 6]} />
        <meshStandardMaterial color="#f1f5f9" metalness={0.45} roughness={0.25} />
      </mesh>
      {/* Seção central preta metálica com circuitos neon */}
      <mesh position={[0, 3.35, 0]}>
        <cylinderGeometry args={[0.56, 0.66, 0.95, 6]} />
        <meshStandardMaterial color="#0f172a" metalness={0.85} roughness={0.2} />
      </mesh>
      {/* Seção superior branca */}
      <mesh position={[0, 4.18, 0]}>
        <cylinderGeometry args={[0.48, 0.56, 0.75, 6]} />
        <meshStandardMaterial color="#f8fafc" metalness={0.5} roughness={0.22} />
      </mesh>

      {/* Trilhos de energia neon verticais na torre */}
      {[0, (Math.PI * 2) / 3, (Math.PI * 4) / 3].map((ang, idx) => (
        <mesh
          key={idx}
          position={[Math.sin(ang) * 0.62, 3.05, Math.cos(ang) * 0.62]}
          rotation={[0, ang, 0]}
        >
          <boxGeometry args={[0.05, 2.85, 0.05]} />
          <meshStandardMaterial color="#00f5ff" emissive="#00f5ff" emissiveIntensity={2.5} toneMapped={false} />
        </mesh>
      ))}

      {/* Antenas parabólicas e sensores laterais */}
      <mesh position={[-0.68, 3.45, 0.15]} rotation={[0, 0, 0.5]}>
        <sphereGeometry args={[0.2, 16, 16, 0, Math.PI]} />
        <meshStandardMaterial color="#334155" metalness={0.85} roughness={0.25} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0.66, 3.15, -0.15]} rotation={[0, 0, -0.5]}>
        <sphereGeometry args={[0.18, 16, 16, 0, Math.PI]} />
        <meshStandardMaterial color="#334155" metalness={0.85} roughness={0.25} side={THREE.DoubleSide} />
      </mesh>

      {/* Galeria superior de observação com guarda-corpo neon */}
      <mesh position={[0, 4.6, 0]}>
        <cylinderGeometry args={[0.76, 0.7, 0.14, 16]} />
        <meshStandardMaterial color="#0f172a" metalness={0.85} roughness={0.2} />
      </mesh>
      <mesh position={[0, 4.74, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.72, 0.025, 12, 48]} />
        <meshStandardMaterial color="#ff2a85" emissive="#ff2a85" emissiveIntensity={2.5} toneMapped={false} />
      </mesh>

      {/* Lanterna e feixe volumétrico giratório */}
      <FeixeLanterna />

      {/* Cúpula superior e antena transmissora */}
      <mesh position={[0, 5.36, 0]}>
        <coneGeometry args={[0.54, 0.45, 16]} />
        <meshStandardMaterial color="#1e293b" metalness={0.85} roughness={0.25} />
      </mesh>
      <mesh position={[0, 5.82, 0]}>
        <cylinderGeometry args={[0.02, 0.04, 0.65, 12]} />
        <meshStandardMaterial color="#94a3b8" metalness={0.9} roughness={0.15} />
      </mesh>
      <mesh position={[0, 6.16, 0]}>
        <sphereGeometry args={[0.06, 16, 16]} />
        <meshStandardMaterial color="#ff2a85" emissive="#ff2a85" emissiveIntensity={3.2} toneMapped={false} />
      </mesh>

      {/* Anéis holográficos e drones orbitais */}
      <AneisHolograficos />
      <DronesVigilancia />
    </group>
  )
}

// EFEITO 9: cena 3D Cyberpunk interativa com Three.js (react-three-fiber) e OrbitControls.
export default function CenaFarol() {
  return (
    <Canvas dpr={[1, 2]} camera={{ position: [5.8, 3.8, 7.2], fov: 42 }}>
      <fog attach="fog" args={['#090d24', 10, 24]} />
      <ambientLight intensity={0.45} color="#38bdf8" />
      <directionalLight position={[6, 10, 5]} intensity={1.35} color="#e0f2fe" />
      <pointLight position={[-4, 3, 4]} intensity={2.2} color="#ff2a85" distance={14} />
      <pointLight position={[4, 2, -3]} intensity={2.2} color="#00f5ff" distance={14} />
      <pointLight position={[0, 4.6, 0]} intensity={2.6} color="#fef08a" distance={10} />

      <Sparkles count={85} scale={[11, 7, 11]} size={2.2} speed={0.35} color="#7dd3fc" opacity={0.75} />

      <Float speed={1.1} rotationIntensity={0.04} floatIntensity={0.12}>
        <FarolCyberpunk />
      </Float>

      <OrbitControls
        target={[0, 2.1, 0]}
        enablePan={false}
        minDistance={5.2}
        maxDistance={12.5}
        maxPolarAngle={Math.PI / 2 + 0.08}
        autoRotate
        autoRotateSpeed={0.85}
      />
    </Canvas>
  )
}
