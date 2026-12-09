import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import Food from "./components/Food.jsx";
import Card from "./components/Card.jsx";
import InterestCard from "./components/InterestCard.jsx";
import IMG from "./assets/IMG_2944.webp"

function App() {
  return (
    <div>
      <img src={IMG} alt="Profile" />
      <Header />
      <main>
        <h2>Welcome to my Website!</h2>
        <Food />
        <Food />
      </main>
      <Footer />
      <Card />
      <InterestCard />
    </div>
  );
}

export default App;