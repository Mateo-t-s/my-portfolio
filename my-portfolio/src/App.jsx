import Header from ".components/Header.jsx";
import Footer from ".components/Footer.jsx";
import Food from ".components/Food.jsx";

function App() {
  return (
    <div>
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

export default App