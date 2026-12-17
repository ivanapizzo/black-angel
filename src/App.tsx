import Angel from "./angel/Angel";
import AngelWithLegs from "./angel/AngelWithLegs";
import Composer from "./chat/composer/Composer";
import "./App.scss";

function App() {
  return (
    <main>
      <div className="chat-stage">
        <div className="chat-stage__angels">
          <Angel />
          <AngelWithLegs />
        </div>
        <div className="chat-composer">
          <Composer />
        </div>
      </div>
    </main>
  );
}

export default App;
