import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
  StatusBar,
  Alert
} from 'react-native';

interface AgeVerificationScreenProps {
  onAgeVerified: () => void;
}

const AgeVerificationScreen: React.FC<AgeVerificationScreenProps> = ({ onAgeVerified }) => {
  const [age, setAge] = useState<string>('');
  const [error, setError] = useState<string>('');

  const handleAgeSubmit = () => {
    setError('');
    
    const ageNum = parseInt(age, 10);
    
    // Validate input
    if (isNaN(ageNum) || ageNum <= 0) {
      setError('Please enter a valid age');
      return;
    }
    
    if (ageNum < 18) {
      setError('You must be at least 18 years old to proceed');
      return;
    }
    
    // If valid, proceed to next screen
    if (ageNum >= 21) {
      onAgeVerified();
    } else {
      Alert.alert(
        'Access Restricted',
        'You must be at least 21 years old to access movie selection.',
        [{ text: 'OK' }]
      );
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <View style={styles.card}>
          <Text style={styles.title}>Age Verification</Text>
          <Text style={styles.subtitle}>Please confirm you are at least 18 years old to continue</Text>
          
          <View style={styles.inputContainer}>
            <Text style={styles.label}>Enter your age</Text>
            <TextInput
              style={styles.input}
              value={age}
              onChangeText={setAge}
              keyboardType="numeric"
              placeholder="e.g. 25"
              placeholderTextColor="#999"
            />
          </View>
          
          {error ? (
            <View style={styles.errorContainer}>
              <Text style={styles.errorText}>{error}</Text>
            </View>
          ) : null}
          
          <TouchableOpacity style={styles.button} onPress={handleAgeSubmit}>
            <Text style={styles.buttonText}>Verify Age</Text>
          </TouchableOpacity>
          
          <Text style={styles.footerText}>
            We use age verification to ensure appropriate content access
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  scrollContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  card: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 24,
    width: '100%',
    maxWidth: 400,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#2c3e50',
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#7f8c8d',
    textAlign: 'center',
    marginBottom: 24,
  },
  inputContainer: {
    marginBottom: 16,
  },
  label: {
    fontSize: 16,
    color: '#2c3e50',
    marginBottom: 8,
    fontWeight: '500',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 16,
    fontSize: 16,
    backgroundColor: '#fff',
  },
  button: {
    backgroundColor: '#3498db',
    borderRadius: 8,
    padding: 16,
    alignItems: 'center',
    marginTop: 16,
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  footerText: {
    fontSize: 14,
    color: '#95a5a6',
    textAlign: 'center',
    marginTop: 24,
  },
  errorContainer: {
    backgroundColor: '#ffeaea',
    padding: 12,
    borderRadius: 8,
    marginBottom: 16,
  },
  errorText: {
    color: '#e74c3c',
    textAlign: 'center',
  },
});

export default AgeVerificationScreen;
