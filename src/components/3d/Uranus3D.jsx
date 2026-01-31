import React, { useRef, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { useTexture, OrbitControls } from '@react-three/drei';

const UranusSphere = () => {
    const meshRef = useRef();
    const texture = useTexture('https://upload.wikimedia.org/wikipedia/commons/9/95/Solarsystemscope_texture_2k_uranus.jpg');

    useFrame((state, delta) => {
        if (meshRef.current) {
            meshRef.current.rotation.y += delta * 0.1;
        }
    });

    return (
        <mesh ref={meshRef} rotation={[0.4, 0, 0]}>
            <sphereGeometry args={[2, 64, 64]} />
            <meshStandardMaterial map={texture} />
        </mesh>
    );
};

const Loader = () => (
    <mesh>
        <sphereGeometry args={[2, 32, 32]} />
        <meshBasicMaterial color="#1d546d" wireframe />
    </mesh>
);

const Uranus3D = ({ className }) => {
    return (
        <div className={className} style={{ width: '100%', height: '100%' }}>
            <Canvas
                camera={{ position: [0, 0, 6], fov: 45 }}
                style={{ background: 'transparent' }}
                gl={{ alpha: true, antialias: true }}
            >
                <ambientLight intensity={0.3} />
                <directionalLight position={[5, 3, 5]} intensity={1.5} />
                <Suspense fallback={<Loader />}>
                    <UranusSphere />
                </Suspense>
                <OrbitControls
                    enableZoom={false}
                    enablePan={false}
                    autoRotate
                    autoRotateSpeed={0.5}
                />
            </Canvas>
        </div>
    );
};

export default Uranus3D;
