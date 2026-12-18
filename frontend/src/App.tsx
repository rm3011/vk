import MainLayout from './layouts/MainLayout';
import Hero from './sections/Hero/Hero';
import About from './sections/About';
import LogoLoop from './sections/LogoLoop';  

export default function App() {
  return (
    <MainLayout>
      <Hero />
      <LogoLoop/>
      <About/>
    </MainLayout>
  );
}
