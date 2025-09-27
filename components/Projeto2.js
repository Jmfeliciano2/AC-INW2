
import { useState, useEffect, useRef } from 'react';
import Luz from './Luz';
import styles from '../styles/Projeto.module.css';

const NUMERO_DE_LUZES = 5;

export default function Projeto2() {
  const [fase, setFase] = useState('parado'); // parado, acendendo, aguardando_clique, resultado
  const [luzesAcesas, setLuzesAcesas] = useState(0);
  const [placar, setPlacar] = useState({ jogador1: 0, jogador2: 0 });
  const [vencedor, setVencedor] = useState(null);
  const tempoInicioRef = useRef(null); // Usamos useRef para guardar o tempo do "GO!"

  useEffect(() => {
    if (fase === 'acendendo') {
      const velocidadeAleatoria = Math.random() * 1500 + 500; // GO! aparece em tempo aleatório
      let timers = [];

      for (let i = 1; i <= NUMERO_DE_LUZES; i++) {
        let timer = setTimeout(() => {
          setLuzesAcesas(i);
        }, i * 700);
        timers.push(timer);
      }

      let timerGo = setTimeout(() => {
        setFase('aguardando_clique');
        tempoInicioRef.current = Date.now(); // Armazena o tempo exato do "GO!"
      }, NUMERO_DE_LUZES * 700 + velocidadeAleatoria);
      timers.push(timerGo);

      return () => {
        timers.forEach(clearTimeout);
      };
    }
  }, [fase]);

  const iniciarRodada = () => {
    setVencedor(null);
    setLuzesAcesas(0);
    setFase('acendendo');
  };

  const handlePlayerClick = (jogador) => {
    // Se não for a hora de clicar, ignora
    if (fase !== 'aguardando_clique') {
      return;
    }
    
    const tempoDeReacao = Date.now() - tempoInicioRef.current;
    
    setVencedor({ nome: jogador, tempo: tempoDeReacao });
    setPlacar((placarAnterior) => ({
      ...placarAnterior,
      [jogador]: placarAnterior[jogador] + 1,
    }));
    setFase('resultado');
  };

  return (
    <div className={styles.container}>
      <h2>Projeto 2: Jogo de Reflexo</h2>

      <div className={styles.placar}>
        <h3>Placar</h3>
        <p>Jogador 1: {placar.jogador1}</p>
        <p>Jogador 2: {placar.jogador2}</p>
      </div>

      <div className={styles.pista}>
        <div className={styles.luzesContainer}>
          {Array.from({ length: NUMERO_DE_LUZES }).map((_, index) => (
            <Luz
              key={index}
              color="red"
              isOn={fase === 'acendendo' && index < luzesAcesas}
            />
          ))}
        </div>
        
        {fase === 'aguardando_clique' && <h1 className={styles.goText}>GO!</h1>}
        
        {vencedor && (
            <div className={styles.resultado}>
                O {vencedor.nome === 'jogador1' ? 'Jogador 1' : 'Jogador 2'} venceu!
                <small>Tempo de reação: {vencedor.tempo}ms</small>
            </div>
        )}

      </div>

      <div className={styles.botoesJogadores}>
        <button
          onClick={() => handlePlayerClick('jogador1')}
          disabled={fase !== 'aguardando_clique'}
          className={styles.buttonPlayer}
        >
          Jogador 1
        </button>
        <button
          onClick={() => handlePlayerClick('jogador2')}
          disabled={fase !== 'aguardando_clique'}
          className={styles.buttonPlayer}
        >
          Jogador 2
        </button>
      </div>

      <button onClick={iniciarRodada} className={styles.button}>
        {fase === 'parado' ? 'Iniciar Jogo' : 'Próxima Rodada'}
      </button>
    </div>
  );
}