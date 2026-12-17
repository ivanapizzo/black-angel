import "./Composer.scss";
import Button from "../../design-system/button/Button";
import { useState, useEffect, useRef } from "react";

type PlanetKey =
  | "moon"
  | "sun"
  | "rising"
  | "mercury"
  | "mars"
  | "venus"
  | "saturn";

const planetsPlaceholder: Record<PlanetKey, string> = {
  moon: "¿Cuáles son las formas de sentirme cuidado según mi luna?",
  sun: "El ambiente donde siento que brillo es...",
  rising: "Nombrame una fortaleza de mi personalidad",
  mercury: "Cuando pienso, lo hago de forma...",
  mars: "¿Qué significa tener Marte en Libra?",
  venus: "¿Qué es lo que disfruto según mi Venus?",
  saturn: "Saturno dice que...",
};

const placeholders = Object.values(planetsPlaceholder);
const PLACEHOLDER_INTERVAL_MS = 60_000;

type ComposerProps = {
  onSend: (text: string) => void;
  waiting: boolean;
};

export default function Composer({ onSend, waiting }: ComposerProps) {
  const [draft, setDraft] = useState("");
  const input = useRef<HTMLTextAreaElement>(null);
  const [index, setIndex] = useState<number>(0);

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setIndex((prevIndex) => (prevIndex + 1) % placeholders.length);
    }, PLACEHOLDER_INTERVAL_MS);

    return () => window.clearInterval(intervalId);
  }, []);

  return (
    <form
      className="chat-composer"
      onSubmit={(event) => {
        event.preventDefault();
        const text = draft.trim();
        if (!text || waiting) return;

        onSend(text);
        setDraft("");
        input.current?.focus();
      }}
    >
      <textarea
        ref={input}
        className="chat-composer__input"
        placeholder={placeholders[index]}
        aria-label="Mensaje"
        rows={2}
        value={draft}
        onChange={(event) => setDraft(event.target.value)}
        onKeyDown={(event) => {
          if (event.key !== "Enter" || event.shiftKey || event.nativeEvent.isComposing) return;
          event.preventDefault();
          if (!event.repeat) event.currentTarget.form?.requestSubmit();
        }}
      />
      <Button
        className="chat-composer__send"
        type="submit"
        aria-label="Enviar mensaje"
        disabled={waiting || !draft.trim()}
      >
        ↑
      </Button>
    </form>
  );
}
