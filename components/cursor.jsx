// Custom Cursor Follower Component
const { useState, useEffect } = React;

function CustomCursor() {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [followerPosition, setFollowerPosition] = useState({ x: -100, y: -100 });
  const [isHovering, setIsHovering] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  
  // Use a ref to avoid stale closures in the animation frame without re-triggering it
  const positionRef = React.useRef({ x: -100, y: -100 });

  useEffect(() => {
    // If touch device, don't initialize cursor logic
    if (window.matchMedia('(pointer: coarse)').matches) return;

    const updatePosition = (e) => {
      setPosition({ x: e.clientX, y: e.clientY });
      positionRef.current = { x: e.clientX, y: e.clientY };
      if (!isVisible) setIsVisible(true);
    };
    
    const updateHoverState = (e) => {
      const target = e.target;
      // Check if hovering over clickable elements
      const isClickable = target.closest('a, button, input, textarea, select, [role="button"], [tabindex="0"]');
      setIsHovering(!!isClickable);
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    const handleMouseEnter = () => {
      setIsVisible(true);
    };

    document.addEventListener('mousemove', updatePosition);
    document.addEventListener('mouseover', updateHoverState);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    return () => {
      document.removeEventListener('mousemove', updatePosition);
      document.removeEventListener('mouseover', updateHoverState);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
    };
  }, [isVisible]);

  // Smooth follower animation
  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) return;
    
    let animationFrame;
    
    const loop = () => {
      setFollowerPosition((prev) => {
        const dx = positionRef.current.x - prev.x;
        const dy = positionRef.current.y - prev.y;
        
        // Easing factor (0.15 = smoother, higher = faster response)
        const easing = 0.15;
        
        return {
          x: prev.x + dx * easing,
          y: prev.y + dy * easing
        };
      });
      animationFrame = requestAnimationFrame(loop);
    };
    
    animationFrame = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(animationFrame);
  }, []);

  if (typeof window === 'undefined') return null;
  if (window.matchMedia('(pointer: coarse)').matches) return null;

  return (
    <React.Fragment>
      <div 
        className={`cursor-dot ${isVisible ? 'visible' : ''} ${isHovering ? 'hovering' : ''}`}
        style={{ left: `${position.x}px`, top: `${position.y}px` }}
        aria-hidden="true"
      />
      <div 
        className={`cursor-follower ${isVisible ? 'visible' : ''} ${isHovering ? 'hovering' : ''}`}
        style={{ left: `${followerPosition.x}px`, top: `${followerPosition.y}px` }}
        aria-hidden="true"
      />
    </React.Fragment>
  );
}
