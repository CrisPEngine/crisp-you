"use client";

import { useEffect, useRef, useState } from "react";

const EVENT = "crisp:toast";
/** Confirms something the visitor just did. Never used for errors in a form, which belong beside the field. */
export function toast(message: string) {
  window.dispatchEvent(new CustomEvent(EVENT, { detail: message }));
}

/** Held open while someone is on it. A pointer that was already resting there does not count, so it uses movement. */
export function Toaster() {
  const [message, setMessage] = useState<{ id: number; text: string }>();
  const [leaving, setLeaving] = useState(false);
  const held = useRef(false);

  useEffect(() => {
    let id = 0;
    const show = (event: Event) => { setLeaving(false); setMessage({ id: ++id, text: (event as CustomEvent<string>).detail }); };
    window.addEventListener(EVENT, show);
    return () => window.removeEventListener(EVENT, show);
  }, []);

  useEffect(() => {
    if (!message) return;
    let timer = setTimeout(function wait() {
      if (held.current) timer = setTimeout(wait, 1200); else setLeaving(true);
    }, 4500);
    return () => clearTimeout(timer);
  }, [message]);

  useEffect(() => {
    if (!leaving) return;
    const timer = setTimeout(() => { setMessage(undefined); setLeaving(false); held.current = false; }, 200);
    return () => clearTimeout(timer);
  }, [leaving]);

  return (
    <div className="crisp-toasts" role="status">
      {message && (
        <div key={message.id} className="crisp-toast" data-leaving={leaving || undefined}
          onPointerMove={() => { held.current = true; }} onPointerLeave={() => { held.current = false; }}
          onFocus={() => { held.current = true; }} onBlur={() => { held.current = false; }}>
          <span>{message.text}</span>
          <button type="button" onClick={() => setLeaving(true)}>Dismiss</button>
        </div>
      )}
    </div>
  );
}
