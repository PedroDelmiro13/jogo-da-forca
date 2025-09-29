import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Alert } from 'react-native';
import { WORDS } from './words';
import Stickman from './Stickman';

export default function App() {
  const maxErros = 6;
  const [palavra, setPalavra] = useState<string>('');
  const [letrasReveladas, setLetrasReveladas] = useState<boolean[]>([]);
  const [letrasUsadas, setLetrasUsadas] = useState<string[]>([]);
  const [erros, setErros] = useState<number>(0);
  const [letraInput, setLetraInput] = useState<string>('');

  useEffect(() => {
    startGame();
  }, []);

  function startGame() {
    const novaPalavra = WORDS[Math.floor(Math.random() * WORDS.length)];
    setPalavra(novaPalavra);
    setLetrasReveladas(Array(novaPalavra.length).fill(false));
    setLetrasUsadas([]);
    setErros(0);
    setLetraInput('');
  }

  function handleGuess() {
    const letra = letraInput.toUpperCase();
    if (!letra || letrasUsadas.includes(letra)) return;

    const novasLetrasUsadas = [...letrasUsadas, letra];
    setLetrasUsadas(novasLetrasUsadas);

    if (palavra.includes(letra)) {
      const novasLetrasReveladas = letrasReveladas.map((r, i) =>
        palavra[i] === letra ? true : r
      );
      setLetrasReveladas(novasLetrasReveladas);

      if (novasLetrasReveladas.every(Boolean)) {
        Alert.alert('Parabéns!', 'Você ganhou!', [{ text: 'Reiniciar', onPress: startGame }]);
      }
    } else {
      const novosErros = erros + 1;
      setErros(novosErros);

      if (novosErros >= maxErros) {
        Alert.alert('Fim de jogo', `Você perdeu! A palavra era: ${palavra}`, [
          { text: 'Reiniciar', onPress: startGame },
        ]);
      }
    }

    setLetraInput('');
  }

  return (
    <View style={styles.container}>
      <Stickman tentativa={erros} />
      <Text style={styles.erros}>Erros: {erros} / {maxErros}</Text>

      <View style={styles.palavraContainer}>
        {[...palavra].map((letra, i) => (
          <Text key={i} style={styles.letra}>
            {letrasReveladas[i] ? letra : '_'}
          </Text>
        ))}
      </View>

      <Text style={styles.letrasUsadas}>Letras usadas: {letrasUsadas.join(', ')}</Text>

      <TextInput
        style={styles.input}
        maxLength={1}
        value={letraInput}
        onChangeText={text => setLetraInput(text.replace(/[^a-zA-Z]/g, ''))}
        placeholder="Digite uma letra"
        autoCapitalize="characters"
        keyboardType="default"
      />

      <View style={{ marginBottom: 15 }}>
        <Button title="Enviar" onPress={handleGuess} />
      </View>

      <Button title="Reiniciar Jogo" onPress={startGame} color="red" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingTop: 50, alignItems: 'center', backgroundColor: '#f5f5f5' },
  erros: { marginBottom: 30, fontSize: 18 },
  palavraContainer: { flexDirection: 'row', justifyContent: 'center', marginBottom: 30 },
  letra: { fontSize: 30, marginHorizontal: 5 },
  letrasUsadas: { marginBottom: 30, fontSize: 16 },
  input: { borderWidth: 1, borderRadius: 20, borderColor: '#333', width: 175, textAlign: 'center', fontSize: 20, marginBottom: 15 },
});
