import React, { useEffect, useRef, useCallback, useMemo } from 'react';
import './ProfileCard.css';

const ANIMATION_CONFIG = {
    INITIAL_DURATION: 1200,
    INITIAL_X_OFFSET: 70,
    INITIAL_Y_OFFSET: 60,
    ENTER_TRANSITION_MS: 180
};

const clamp = (v, min = 0, max = 100) => Math.min(Math.max(v, min), max);
const round = (v, precision = 3) => parseFloat(v.toFixed(precision));
const adjust = (v, fMin, fMax, tMin, tMax) => round(tMin + ((tMax - tMin) * (v - fMin)) / (fMax - fMin));

const ProfileCard = ({
    avatarUrl,
    behindGlowEnabled = true,
    behindGlowColor = 'rgba(95, 149, 152, 0.6)',
    behindGlowSize = '50%',
    className = '',
    enableTilt = true
}) => {
    const wrapRef = useRef(null);
    const shellRef = useRef(null);
    const enterTimerRef = useRef(null);
    const leaveRafRef = useRef(null);

    const tiltEngine = useMemo(() => {
        if (!enableTilt) return null;
        let rafId = null;
        let running = false;
        let lastTs = 0;
        let currentX = 0;
        let currentY = 0;
        let targetX = 0;
        let targetY = 0;

        const DEFAULT_TAU = 0.14;
        const INITIAL_TAU = 0.6;
        let initialUntil = 0;

        const setVarsFromXY = (x, y, shell, wrap) => {
            if (!shell || !wrap) return;

            const width = shell.clientWidth || 1;
            const height = shell.clientHeight || 1;
            const percentX = clamp((100 / width) * x);
            const percentY = clamp((100 / height) * y);
            const centerX = percentX - 50;
            const centerY = percentY - 50;

            const properties = {
                '--pointer-x': `${percentX}%`,
                '--pointer-y': `${percentY}%`,
                '--background-x': `${adjust(percentX, 0, 100, 35, 65)}%`,
                '--background-y': `${adjust(percentY, 0, 100, 35, 65)}%`,
                '--pointer-from-center': `${clamp(Math.hypot(percentY - 50, percentX - 50) / 50, 0, 1)}`,
                '--pointer-from-top': `${percentY / 100}`,
                '--pointer-from-left': `${percentX / 100}`,
                '--rotate-x': `${round(-(centerX / 5))}deg`,
                '--rotate-y': `${round(centerY / 4)}deg`
            };
            for (const [k, v] of Object.entries(properties)) wrap.style.setProperty(k, v);
        };

        const step = (ts) => {
            if (!running) return;
            if (lastTs === 0) lastTs = ts;
            const dt = (ts - lastTs) / 1000;
            lastTs = ts;
            const tau = ts < initialUntil ? INITIAL_TAU : DEFAULT_TAU;
            const k = 1 - Math.exp(-dt / tau);
            currentX += (targetX - currentX) * k;
            currentY += (targetY - currentY) * k;

            const shell = shellRef.current;
            const wrap = wrapRef.current;
            setVarsFromXY(currentX, currentY, shell, wrap);

            const stillFar = Math.abs(targetX - currentX) > 0.05 || Math.abs(targetY - currentY) > 0.05;
            if (stillFar || document.hasFocus()) {
                rafId = requestAnimationFrame(step);
            } else {
                running = false;
                lastTs = 0;
                if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
            }
        };

        const start = () => {
            if (running) return;
            running = true;
            lastTs = 0;
            rafId = requestAnimationFrame(step);
        };

        return {
            setImmediate(x, y) {
                currentX = x;
                currentY = y;
                const shell = shellRef.current;
                const wrap = wrapRef.current;
                setVarsFromXY(currentX, currentY, shell, wrap);
            },
            setTarget(x, y) { targetX = x; targetY = y; start(); },
            toCenter() {
                const shell = shellRef.current;
                if (shell) this.setTarget(shell.clientWidth / 2, shell.clientHeight / 2);
            },
            beginInitial(durationMs) { initialUntil = performance.now() + durationMs; start(); },
            getCurrent() { return { x: currentX, y: currentY, tx: targetX, ty: targetY }; },
            cancel() {
                if (rafId) cancelAnimationFrame(rafId);
                rafId = null; running = false; lastTs = 0;
            }
        };
    }, [enableTilt]);

    const handlePointerMove = useCallback(event => {
        const shell = shellRef.current;
        if (shell && tiltEngine) {
            const rect = shell.getBoundingClientRect();
            tiltEngine.setTarget(event.clientX - rect.left, event.clientY - rect.top);
        }
    }, [tiltEngine]);

    const handlePointerEnter = useCallback(event => {
        const shell = shellRef.current;
        if (shell && tiltEngine) {
            shell.classList.add('active', 'entering');
            if (enterTimerRef.current) window.clearTimeout(enterTimerRef.current);
            enterTimerRef.current = window.setTimeout(() => shell.classList.remove('entering'), ANIMATION_CONFIG.ENTER_TRANSITION_MS);
            const rect = shell.getBoundingClientRect();
            tiltEngine.setTarget(event.clientX - rect.left, event.clientY - rect.top);
        }
    }, [tiltEngine]);

    const handlePointerLeave = useCallback(() => {
        const shell = shellRef.current;
        if (!shell || !tiltEngine) return;
        tiltEngine.toCenter();
        const checkSettle = () => {
            const { x, y, tx, ty } = tiltEngine.getCurrent();
            if (Math.hypot(tx - x, ty - y) < 0.6) {
                shell.classList.remove('active');
                leaveRafRef.current = null;
            } else {
                leaveRafRef.current = requestAnimationFrame(checkSettle);
            }
        };
        if (leaveRafRef.current) cancelAnimationFrame(leaveRafRef.current);
        leaveRafRef.current = requestAnimationFrame(checkSettle);
    }, [tiltEngine]);

    useEffect(() => {
        if (!enableTilt || !tiltEngine) return;
        const shell = shellRef.current;
        if (!shell) return;

        shell.addEventListener('pointerenter', handlePointerEnter);
        shell.addEventListener('pointermove', handlePointerMove);
        shell.addEventListener('pointerleave', handlePointerLeave);

        const initialX = (shell.clientWidth || 0) - ANIMATION_CONFIG.INITIAL_X_OFFSET;
        tiltEngine.setImmediate(initialX, ANIMATION_CONFIG.INITIAL_Y_OFFSET);
        tiltEngine.toCenter();
        tiltEngine.beginInitial(ANIMATION_CONFIG.INITIAL_DURATION);

        return () => {
            shell.removeEventListener('pointerenter', handlePointerEnter);
            shell.removeEventListener('pointermove', handlePointerMove);
            shell.removeEventListener('pointerleave', handlePointerLeave);
            tiltEngine.cancel();
        };
    }, [enableTilt, tiltEngine, handlePointerMove, handlePointerEnter, handlePointerLeave]);

    const cardStyle = useMemo(() => ({
        '--behind-glow-color': behindGlowColor,
        '--behind-glow-size': behindGlowSize
    }), [behindGlowColor, behindGlowSize]);

    return (
        <div ref={wrapRef} className={`pc-card-wrapper ${className}`} style={cardStyle}>
            {behindGlowEnabled && <div className="pc-behind" />}
            <div ref={shellRef} className="pc-card-shell">
                <section className="pc-card">
                    <div className="pc-inside">
                        <div className="pc-shine" />
                        <div className="pc-glare" />
                        <div className="pc-content pc-avatar-content">
                            <img
                                className="pc-avatar"
                                src={avatarUrl}
                                alt="Profile"
                                loading="lazy"
                                onError={(e) => {
                                    e.target.style.display = 'none';
                                    e.target.parentElement.innerHTML = `
                                        <div class="pc-placeholder">
                                            <span>👤</span>
                                            <p>Profile photo</p>
                                        </div>
                                    `;
                                }}
                            />
                        </div>
                    </div>
                </section>
            </div>
        </div>
    );
};

export default React.memo(ProfileCard);
