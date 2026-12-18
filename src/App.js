import Navbar from "./components/Navbar";
import DevelopmentRecords from "./components/records/DevelopmentRecords";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div id="intro">
      <Navbar />
      <main>
        <DevelopmentRecords />
      </main>
      <Footer />
    </div>
  );
}
