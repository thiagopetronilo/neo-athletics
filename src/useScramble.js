import { useState, useEffect } from 'react';

export function useScramble(targetText, speed = 30, maxIterations = 3) {
  const [displayText, setDisplayText] = useState(targetText);
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$X_';

  useEffect(() => {
    let iteration = 0;
    let interval = null;
    
    // Divide o texto em um array de letras
    const targetArray = targetText.split('');

    interval = setInterval(() => {
      const scrambled = targetArray
        .map((letter, index) => {
          // Se o caractere for um espaço, mantém o espaço vazio
          if (letter === ' ') return ' ';
          
          // Se a iteração atual já passou do limite daquela letra, revela a letra real
          if (index < iteration) {
            return targetText[index];
          }
          
          // Caso contrário, pega um caractere hacker aleatório da nossa lista
          return chars[Math.floor(Math.random() * chars.length)];
        })
        .join('');

      setDisplayText(scrambled);

      // Controla a velocidade com que as letras reais vão travando no lugar
      if (iteration >= targetText.length) {
        clearInterval(interval);
      }
      
      iteration += 1 / maxIterations;
    }, speed);

    return () => clearInterval(interval);
  }, [targetText, speed, maxIterations]);

  return displayText;
}