import { useState } from 'react';
import {
  Alert,
  Button,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

export default function HomeScreen() {
  const [weight, setWeight] = useState('');
  const [height, setHeight] = useState('');
  const [bmi, setBmi] = useState<number | null>(null);
  const [category, setCategory] = useState('');

  const calculateBMI = () => {
    if (weight === '' || height === '') {
      Alert.alert('Input Error', 'Please enter both weight and height.');
      return;
    }

    const weightValue = parseFloat(weight);
    const heightValue = parseFloat(height) / 100;

    if (
      isNaN(weightValue) ||
      isNaN(heightValue) ||
      heightValue <= 0
    ) {
      Alert.alert('Input Error', 'Please enter valid values.');
      return;
    }

    const bmiValue = weightValue / (heightValue * heightValue);
    setBmi(Number(bmiValue.toFixed(2)));

    if (bmiValue < 18.5) {
      setCategory('Underweight');
    } else if (bmiValue < 25) {
      setCategory('Normal Weight');
    } else if (bmiValue < 30) {
      setCategory('Overweight');
    } else {
      setCategory('Obese');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>BMI Calculator</Text>

      <TextInput
        style={styles.input}
        placeholder="Enter Weight (kg)"
        keyboardType="numeric"
        value={weight}
        onChangeText={setWeight}
      />

      <TextInput
        style={styles.input}
        placeholder="Enter Height (cm)"
        keyboardType="numeric"
        value={height}
        onChangeText={setHeight}
      />

      <Button title="Calculate BMI" onPress={calculateBMI} />

      {bmi !== null && (
        <View style={styles.resultContainer}>
          <Text style={styles.result}>Your BMI: {bmi}</Text>
          <Text style={styles.result}>Category: {category}</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#ffffff',
  },
  title: {
    fontSize: 30,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 30,
  },
  input: {
    height: 50,
    borderWidth: 1,
    borderColor: '#999',
    borderRadius: 8,
    paddingHorizontal: 10,
    marginBottom: 20,
  },
  resultContainer: {
    marginTop: 30,
    alignItems: 'center',
  },
  result: {
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 10,
  },
});