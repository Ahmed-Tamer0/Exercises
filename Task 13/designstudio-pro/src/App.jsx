import Card from "./components/Card";
import "./App.css";

const cardsData = [
  {
    id: 1,
    image: "/images/1.jpg",
    title: "Modern UI Design",
    description: "Creating clean and modern user interfaces for better experience.",
    buttonText: "View Project"
  },
  {
    id: 2,
    image: "/images/2.jpeg",
    title: "Brand Identity",
    description: "Professional branding including logos and custom color schemes.",
    buttonText: "View Brand"
  },
  {
    id: 3,
    image: "/images/3.jpg",
    title: "Web Development",
    description: "Building fast and responsive websites with latest technologies.",
    buttonText: "Explore Web"
  }
];

function App() {
  return (
    <div className="container min-vh-100 py-5">
      <header className="text-center mb-5">
        <h1 className="page-title text-center">DesignStudio Pro</h1>
        <p className="description-text fs-5 text-center">
          Professional design and development solutions for your business.
        </p>
      </header>

      <main className="row">
        {cardsData.map((card) => (
          <Card key={card.id} image={card.image} title={card.title} description={card.description} buttonText={card.buttonText} />
        ))}
      </main>

      <footer className="py-5 text-center text-muted">
        <hr className="mb-4" />
        <p className="small">&copy; 2024 DesignStudio Pro by Ahmed Tamer.</p>
      </footer>
    </div>
  );
}

export default App;