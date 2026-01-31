import { useRef, useState, useEffect } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';
import './TiltedFlipCard.css';

const springValues = {
    damping: 30,
    stiffness: 100,
    mass: 2
};

export default function TiltedFlipCard({
    imageSrc,
    name,
    subtitle,
    quote,
    inspiration,
    containerHeight = '280px',
    imageHeight = '160px',
    rotateAmplitude = 12,
    scaleOnHover = 1.05
}) {
    const ref = useRef(null);
    const [isFlipped, setIsFlipped] = useState(false);

    const rotateX = useSpring(useMotionValue(0), springValues);
    const rotateY = useSpring(useMotionValue(0), springValues);
    const scale = useSpring(1, springValues);

    function handleMouse(e) {
        if (!ref.current || isFlipped) return;

        const rect = ref.current.getBoundingClientRect();
        const offsetX = e.clientX - rect.left - rect.width / 2;
        const offsetY = e.clientY - rect.top - rect.height / 2;

        const rotationX = (offsetY / (rect.height / 2)) * -rotateAmplitude;
        const rotationY = (offsetX / (rect.width / 2)) * rotateAmplitude;

        rotateX.set(rotationX);
        rotateY.set(rotationY);
    }

    function handleMouseEnter() {
        if (!isFlipped) {
            scale.set(scaleOnHover);
        }
    }

    function handleMouseLeave() {
        scale.set(1);
        rotateX.set(0);
        rotateY.set(0);
    }

    function handleClick() {
        setIsFlipped(!isFlipped);
        rotateX.set(0);
        rotateY.set(0);
        scale.set(1);
    }

    return (
        <figure
            ref={ref}
            className="tilted-flip-card"
            style={{
                height: containerHeight,
            }}
            onMouseMove={handleMouse}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            onClick={handleClick}
        >
            <motion.div
                className={`tilted-flip-card-inner ${isFlipped ? 'flipped' : ''}`}
                style={{
                    rotateX: isFlipped ? 0 : rotateX,
                    rotateY: isFlipped ? 180 : rotateY,
                    scale
                }}
            >
                <div className="tilted-flip-card-front">
                    <div
                        className="tilted-flip-card-image-wrapper"
                        style={{ height: imageHeight }}
                    >
                        <img
                            src={imageSrc}
                            alt={name}
                            className="tilted-flip-card-image"
                        />
                        <div className="tilted-flip-card-gradient" />
                    </div>
                    <div className="tilted-flip-card-front-content">
                        <h3 className="tilted-flip-card-name">{name}</h3>
                        <p className="tilted-flip-card-subtitle">{subtitle}</p>
                    </div>
                    <div className="tilted-flip-card-hint">
                        <span>Click to flip</span>
                    </div>
                </div>

                <div className="tilted-flip-card-back">
                    <div className="tilted-flip-card-back-content">
                        <div className="tilted-flip-card-quote">
                            <span className="quote-mark">"</span>
                            <p>{quote}</p>
                        </div>
                        <div className="tilted-flip-card-inspiration">
                            <h4>Why I'm Inspired</h4>
                            <p>{inspiration}</p>
                        </div>
                    </div>
                    <div className="tilted-flip-card-hint">
                        <span>Click to flip back</span>
                    </div>
                </div>
            </motion.div>
        </figure>
    );
}