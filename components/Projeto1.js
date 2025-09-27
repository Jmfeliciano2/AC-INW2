
import { useState, useEffect } from 'react';
import Luz from './Luz';
import styles from '../styles/Projeto.module.css';

const NUMERO_DE_LUZES = 5;
const VELOCIDADE_MS = 700; // Bonus: Mude aqui para alterar a velocidade

export default function Projeto1() {
  // State para gerenciar as fases, como pedido na regra
  const [fase, setFase] = useState('parado'); // parado, acendendo, verde, go
  const [luzesAcesas, setLuzesAcesas] = useState(0);

  useEffect(() => {
    // Limpa timeouts pendentes se o componente for desmontado
    let timers = [];

    if (fase === 'acendendo') {
      // Acende as luzes vermelhas uma a uma
      for (let i = 1; i <= NUMERO_DE_LUZES; i++) {
        let timer = setTimeout(() => {
          setLuzesAcesas(i);
        }, i * VELOCIDADE_MS);
        timers.push(timer);
      }

      // Depois que a última luz vermelha acender, espera e fica verde
      let timerVerde = setTimeout(() => {
        setFase('verde');
      }, (NUMERO_DE_LUZES + 1) * VELOCIDADE_MS);
      timers.push(timerVerde);
    } else if (fase === 'verde') {
      // Depois de ficar verde, espera um pouco e mostra "GO!"
      let timerGo = setTimeout(() => {
        setFase('go');
      }, VELOCIDADE_MS * 2);
      timers.push(timerGo);
    }

    // Função de limpeza para evitar bugs se o usuário reiniciar no meio
    return () => {
      timers.forEach(clearTimeout);
    };
  }, [fase]);

  const iniciarCorrida = () => {
    setLuzesAcesas(0);
    setFase('acendendo');
  };

  return (
    <div className={styles.container}>
      <h2>Projeto 1: Luzes da Largada</h2>
      <div className={styles.pista}>
        <div className={styles.luzesContainer}>
          {/* Cria um array de luzes e as renderiza */}
          {Array.from({ length: NUMERO_DE_LUZES }).map((_, index) => (
            <Luz
              key={index}
              color={fase === 'verde' ? 'green' : 'red'}
              isOn={
                (fase === 'acendendo' && index < luzesAcesas) || fase === 'verde'
              }
            />
          ))}
        </div>

        {fase === 'go' && <h1 className={styles.goText}>GO!</h1>}
      </div>
      <button onClick={iniciarCorrida} className={styles.button}>
        Iniciar Corrida
      </button>
    </div>
  );
}