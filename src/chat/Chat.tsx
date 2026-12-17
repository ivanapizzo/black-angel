import { useEffect, useState } from "react";
import Angel, { type AngelStatus } from "../angel/Angel";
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
      className={messages.length ? "chat chat--open" : "chat"}
      aria-label="Black Angel"
    >
      <Angel
        status={previewThinking ? "thinking" : status}
        onLanded={() => setStatus("idle")}
      />
      <div className="chat__frame">
        {messages.length > 0 && <Messages messages={messages} waiting={waiting} />}
        <Composer onSend={send} waiting={waiting} />
      </div>
    </section>
  );
}
