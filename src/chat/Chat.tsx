import { useEffect, useState } from "react";
import Angel, { type AngelStatus } from "../angel/Angel";
import { useAngelActivity } from "../angel/useAngelActivity";
import Composer from "./composer/Composer";
import Messages, { type Message } from "./messages/Messages";
import "./Chat.scss";

export default function Chat() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [status, setStatus] = useState<AngelStatus>("entering");
  const waiting = status === "thinking";
  const previewThinking =
    import.meta.env.DEV &&
    new URLSearchParams(window.location.search).get("angel") === "thinking";

  const { pose, perch, wake } = useAngelActivity(previewThinking ? "thinking" : status);

  function send(text: string) {
    setMessages((previous) => [...previous, { author: "user", text }]);
    setStatus("thinking");
  }

  useEffect(() => {
    if (!waiting) return;

    // Simulate one reply until the chat has a response provider.
    const timer = window.setTimeout(() => {
      setMessages((previous) => [
        ...previous,
        { author: "angel", text: "¿Querés contarme un poco más sobre eso?" },
      ]);
      setStatus("idle");
    }, 1400);

    return () => window.clearTimeout(timer);
  }, [waiting]);

  return (
    <section
      className="chat"
      aria-label="Black Angel"
      onFocus={wake}
      onPointerDown={wake}
      onKeyDown={wake}
      onInput={wake}
    >
      <Angel
        status={pose}
        perch={perch}
        onLanded={() => setStatus("idle")}
      />
      <div className="chat__panel">
        <div className="chat__frame">
          {messages.length > 0 && <Messages messages={messages} waiting={waiting} />}
          <div className="chat__composer">
            <Composer onSend={send} waiting={waiting} />
          </div>
        </div>
      </div>
    </section>
  );
}
