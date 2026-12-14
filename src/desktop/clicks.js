export const isTouch = () => window.matchMedia('(pointer: coarse)').matches

// Like a real desktop, a double-click opens. So does a single tap, and Enter or Space (detail is 0).
export const opens = (e) => e.detail === 0 || e.detail === 2 || isTouch()
