import { useLayoutEffect, useRef } from "react";
import "./Messages.scss";

export type Message = {
  author: "user" | "angel";
  text: string;
};

type MessagesProps = {
  messages: Message[];
  waiting: boolean;
};

export default function Messages({ messages, waiting }: MessagesProps) {
  const log = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const element = log.current;
    if (element) element.scrollTop = element.scrollHeight;
  }, [messages]);

  return (
    <div className="messages" role="log" aria-label="Conversación" ref={log} tabIndex={0}>
      {messages.map(({ author, text }, index) => (
        <p key={index} className={`messages__item messages__item--${author}`}>
          <span className="messages__author">{author === "user" ? "Vos" : "Black Angel"}</span>
          {text}
        </p>
      ))}
      {waiting && <p className="messages__pending">Pensando…</p>}
    </div>
  );
}
