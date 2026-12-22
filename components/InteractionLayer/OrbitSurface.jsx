import { useRef } from 'react';

// A scoped navigation gesture, owned by the shared interaction layer. It never
// installs a document-wide context-menu handler or changes note/reflection actions.
export default function OrbitSurface({ children, onDrag, onSettle, disabled, ...props }) {
  const gesture = useRef(null);
  const suppressClickUntil = useRef(0);

  function finish(event) {
    const drag = gesture.current;
    if (!drag || drag.id !== event.pointerId) return;
    gesture.current = null;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    if (drag.dragged) {
      suppressClickUntil.current = Date.now() + 350;
      onSettle();
    }
  }

  return (
    <div
      {...props}
      onContextMenu={(event) => event.preventDefault()}
      onPointerDown={(event) => {
        if (disabled || gesture.current || !event.isPrimary) return;
        if (event.pointerType === 'mouse' && event.button !== 2) return;
        gesture.current = { id: event.pointerId, x: event.clientX, y: event.clientY, lastX: event.clientX, dragged: false };
        if (event.pointerType === 'mouse') {
          event.preventDefault();
          event.currentTarget.setPointerCapture(event.pointerId);
        }
      }}
      onPointerMove={(event) => {
        const drag = gesture.current;
        if (!drag || drag.id !== event.pointerId || disabled) return;
        const dx = event.clientX - drag.x;
        const dy = event.clientY - drag.y;
        if (!drag.dragged) {
          if (Math.abs(dy) > Math.abs(dx) && Math.abs(dy) > 8) { gesture.current = null; return; }
          if (Math.abs(dx) < 7) return;
          drag.dragged = true;
          event.currentTarget.setPointerCapture(event.pointerId);
        }
        event.preventDefault();
        onDrag(event.clientX - drag.lastX, event.currentTarget.clientWidth);
        drag.lastX = event.clientX;
      }}
      onPointerUp={finish}
      onPointerCancel={finish}
      onLostPointerCapture={finish}
      onClickCapture={(event) => {
        if (Date.now() < suppressClickUntil.current) { event.preventDefault(); event.stopPropagation(); }
      }}
    >
      {children}
    </div>
  );
}
