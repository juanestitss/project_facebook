import './App.css';
import { PostProvider } from './components/PostContext';
import Post from './components/Post';

function App() {
  return (
    <PostProvider>
      <div className="app">
        <h1>Simulador de Post de Facebook</h1>
        <Post />
      </div>
    </PostProvider>
  );
}

export default App;
