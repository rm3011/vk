import MainLayout from './layouts/MainLayout';
import Hero from './sections/Hero/Hero';
import About from './sections/About';

export default function App() {
  return (
    <MainLayout>
      <Hero />
      <About/>
    </MainLayout>
  );
}
