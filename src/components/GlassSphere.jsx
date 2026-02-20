import { useRef, useMemo } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import {
    Environment,
    Float,
    MeshTransmissionMaterial,
    ContactShadows,
    MeshDistortMaterial,
} from '@react-three/drei';
import * as THREE from 'three';

function GlassBlob({ mouse }) {
    const meshRef = useRef();

    useFrame((state) => {
        if (meshRef.current) {
            meshRef.current.rotation.x = state.clock.elapsedTime * 0.15;
            meshRef.current.rotation.y = state.clock.elapsedTime * 0.1;

            // Subtle mouse follow
            if (mouse.current) {
                meshRef.current.position.x = THREE.MathUtils.lerp(
                    meshRef.current.position.x,
                    mouse.current.x * 0.5,
                    0.02
                );
                meshRef.current.position.y = THREE.MathUtils.lerp(
                    meshRef.current.position.y,
                    mouse.current.y * 0.3,
                    0.02
                );
            }
        }
    });

    return (
        <Float speed={1.5} rotationIntensity={0.4} floatIntensity={1.5}>
            <mesh ref={meshRef} scale={2.2}>
                <icosahedronGeometry args={[1, 12]} />
                <MeshTransmissionMaterial
                    backside
                    samples={6}
                    thickness={0.5}
                    chromaticAberration={0.3}
                    anisotropy={0.5}
                    distortion={0.6}
                    distortionScale={0.5}
                    temporalDistortion={0.2}
                    iridescence={1}
                    iridescenceIOR={1}
                    iridescenceThicknessRange={[0, 1400]}
                    color="#c8a97e"
                    roughness={0.1}
                    transmission={1}
                    ior={1.5}
                />
            </mesh>
        </Float>
    );
}

function SmallOrbs() {
    const count = 8;
    const orbs = useMemo(() => {
        return Array.from({ length: count }, (_, i) => ({
            position: [
                (Math.random() - 0.5) * 8,
                (Math.random() - 0.5) * 6,
                (Math.random() - 0.5) * 4 - 2,
            ],
            scale: Math.random() * 0.3 + 0.1,
            speed: Math.random() * 0.5 + 0.5,
        }));
    }, []);

    return (
        <>
            {orbs.map((orb, i) => (
                <Float key={i} speed={orb.speed} floatIntensity={2} rotationIntensity={0.3}>
                    <mesh position={orb.position} scale={orb.scale}>
                        <sphereGeometry args={[1, 32, 32]} />
                        <MeshDistortMaterial
                            color="#c8a97e"
                            transparent
                            opacity={0.15}
                            distort={0.4}
                            speed={2}
                            roughness={0.1}
                            metalness={0.8}
                        />
                    </mesh>
                </Float>
            ))}
        </>
    );
}

function Scene({ mouse }) {
    return (
        <>
            <ambientLight intensity={0.3} />
            <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} />
            <pointLight position={[-10, -10, -10]} intensity={0.4} color="#c8a97e" />

            <GlassBlob mouse={mouse} />
            <SmallOrbs />

            <ContactShadows
                position={[0, -2.5, 0]}
                opacity={0.25}
                scale={12}
                blur={2.5}
                far={4}
            />

            <Environment preset="city" />
        </>
    );
}

export default function GlassSphere() {
    const mouse = useRef({ x: 0, y: 0 });

    const handleMouseMove = (e) => {
        mouse.current = {
            x: (e.clientX / window.innerWidth) * 2 - 1,
            y: -(e.clientY / window.innerHeight) * 2 + 1,
        };
    };

    return (
        <div
            style={{ width: '100%', height: '100%' }}
            onMouseMove={handleMouseMove}
        >
            <Canvas
                camera={{ position: [0, 0, 6], fov: 45 }}
                dpr={[1, 1.5]}
                gl={{ antialias: true, alpha: true }}
                style={{ background: 'transparent' }}
            >
                <Scene mouse={mouse} />
            </Canvas>
        </div>
    );
}
