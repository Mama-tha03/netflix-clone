import { useState, useRef } from "react";

export default function useHoverDelay(delay = 500) {
  const [isHovered, setIsHovered] = useState(false);
  const timeoutRef = useRef();

  const onMouseEnter = () => {
    timeoutRef.current = setTimeout(() => {
      setIsHovered(true);
    }, delay);
  };

  const onMouseLeave = () => {
    clearTimeout(timeoutRef.current);
    setIsHovered(false);
  };

  return { isHovered, onMouseEnter, onMouseLeave };
}
