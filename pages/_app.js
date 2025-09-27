import Projeto1 from '@/components/Projeto1';
import Projeto2 from '@/components/Projeto2';

export default function Home() {
  return (
    <main style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '2rem' }}>
      <h1>Projetos de Corrida - React (Next.js)</h1>
      <Projeto1 />
      <hr style={{width: '100%', margin: '2rem 0'}} />
      <Projeto2 />
    </main>
  );
}