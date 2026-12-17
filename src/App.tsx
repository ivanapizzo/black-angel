import Angel from "./angel/Angel";
import Composer from "./chat/composer/Composer";
import "./App.scss";

function App() {
  return (
    <main>
      <div className="chat-stage">
        <Angel />
        <div className="chat-composer">
          <Composer />
        </div>
      </div>
    </main>
  );
}

export default App;
