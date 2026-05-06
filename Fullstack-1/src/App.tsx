
import Translator from './components/Translator';
import './index.css';

function App() {
  return (
    <div className="app-container">
      <header className="app-header">
        <h1>VoiceBridge</h1>
        <p>Real-time Conversation Translator</p>
      </header>
      <main className="app-main">
        <Translator />
      </main>
    </div>
  );
}

export default App;
