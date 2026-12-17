import "./Composer.scss";
import Button from "../../design-system/button/Button";
import { useState, useEffect } from "react";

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

export default function Composer() {
  const [index, setIndex] = useState<number>(0);

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setIndex((prevIndex) => (prevIndex + 1) % placeholders.length);
    }, PLACEHOLDER_INTERVAL_MS);

    return () => window.clearInterval(intervalId);
  }, []);

  return (
    <div className="chat-composer">
      <textarea
        className="chat-composer__input"
        placeholder={placeholders[index]}
        aria-label="Mensaje"
        rows={2}
      ></textarea>

      <Button className="chat-composer__send" aria-label="Enviar mensaje">
        ↑
      </Button>
    </div>
  );
}
