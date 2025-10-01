// pages/index.js

import Projeto1 from '../components/Projeto1';
import Projeto2 from '../components/Projeto2';
import Luz from '../components/Luz';

export default function Home() {
  return (
    <>
      <Head>
        <title>Projetos de Corrida</title>
        <meta name="description" content="Projetos de luz de largada e jogo de reflexo com Next.js" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <main style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '2rem' }}>
        <h1>Projetos de Corrida - React (Next.js)</h1>
        
        <Projeto1 />
        
        <hr style={{width: '100%', maxWidth: '600px', margin: '2rem 0'}} />
        
        <Projeto2 />
      </main>
    </>
  );
}