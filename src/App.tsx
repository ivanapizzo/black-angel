import { useState } from "react";
import Angel, { type AngelStatus } from "./angel/Angel";
import Composer from "./chat/composer/Composer";
import "./App.scss";

function App() {
  const [angelStatus, setAngelStatus] = useState<AngelStatus>("entering");
  const previewThinking =
    import.meta.env.DEV &&
    new URLSearchParams(window.location.search).get("angel") === "thinking";

  return (
    <main>
      <div className="chat-stage">
        <Angel
          status={previewThinking ? "thinking" : angelStatus}
          onLanded={() => setAngelStatus("idle")}
        />
        <div className="chat-composer">
          <Composer />
        </div>
      </div>
    </main>
  );
}

export default App;
