import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Problem from '@/components/Problem';
import Solution from '@/components/Solution';
import Benefits from '@/components/Benefits';
import Subscription from '@/components/Subscription';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen">
      <Header />
      <Hero />
      <Problem />
      <Solution />
      <Benefits />
      <Subscription />
      <Footer />
    </div>
  );
}
