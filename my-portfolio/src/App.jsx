import './App.css'
import IMG from "./assets/IMG_2944.webp"

function App() {

  const yourName = "Mateo";

  const currentYear = 2026


  return (

    <div>

      <h1>Hello, React!</h1>

      <h2>My name is {yourName}</h2>

      <p>I’m learning React in {currentYear}.</p>

      <p>This is my first React component!</p>

      <img src={IMG} alt="A picture of me" />

      <p>Things I am excited to make with react:</p>

      <ul>
        <li>Scam sites</li>
        <li>Yaxel Lendeborg fanpgae</li>
        <li>Cheese curds</li>
      </ul>

    </div>

  );

}


export default App;
