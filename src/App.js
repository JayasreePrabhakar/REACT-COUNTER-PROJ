//import logo from './logo.svg';
import './App.css';
import Content from "./Content";
import bg from "./Assetss//football2.jpeg";

function App() {
  return (
    <div className="App" style={{ backgroundImage: `url(${bg})` }}>
      <h1>Women FootBall</h1>

      <div className="team-container">
        <Content team="Team A" />
        <Content team="Team B" />
      </div>
    </div>
  );
}

export default App;
