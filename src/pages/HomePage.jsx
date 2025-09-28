import Header from '../components/Header';
import Hero from '../components/Hero';
import Features from '../components/Features';
import CTA from '../components/CTA';
import Footer from '../components/Footer';

function HomePage({ setCurrentPage }) {
  return (
    <div className="bg-white font-sans text-gray-800">
      <Header setCurrentPage={setCurrentPage} />
      <main>
        <Hero setCurrentPage={setCurrentPage} />
        <Features />
        <CTA setCurrentPage={setCurrentPage} />
      </main>
      <Footer />
    </div>
  );
}

export default HomePage;