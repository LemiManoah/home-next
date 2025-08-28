import Navbar from '@/components/sections/navbar';
import Hero from '@/components/sections/hero';
import Services from '@/components/sections/services';
import HowItWorks from '@/components/sections/how-it-works';
import Portfolio from '@/components/sections/portfolio';
import Footer from '@/components/sections/footer';
import Clientele from '@/components/sections/clientele';
import ContactForm from '@/components/sections/contact';
import ReturnPolicy from '@/components/sections/returnPolicy';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <HowItWorks />
      <Services />
      <Portfolio />
      <ReturnPolicy />
      <Clientele />
      <ContactForm />
      <Footer />
    </main>
  );
}