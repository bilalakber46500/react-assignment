import Navbar from "./components/Navbar";
import Card from "./components/Card";
import Footer from "./components/Footer";

function App() {
  return (
    <div>
      <Navbar
        logo="My Website"
        links={["Home", "About", "Services", "Contact"]}
      />

      <div className="flex justify-center items-center min-h-screen p-4">
        <Card
          image="https://images.unsplash.com/photo-1519389950473-47ba0277781c"
          title="React Card"
          description="This is a reusable card component built with props."
          buttonText="Read More"
        />
      </div>

      <Footer
        rollNo="M.Bilal Akbar_502639"
        links={["Privacy", "Terms", "Support"]}
      />
    </div>
  );
}

export default App;
