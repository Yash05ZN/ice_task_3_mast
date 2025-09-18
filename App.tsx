import React, { useState } from 'react';
import { View } from 'react-native';
import AgeVerificationScreen from './AgeVerificationScreen';
import MovieSelectionScreen from './MovieSelectionScreen';

const App: React.FC = () => {
  const [screen, setScreen] = useState<'ageVerification' | 'movieSelection'>('ageVerification');

  const handleAgeVerified = () => {
    setScreen('movieSelection');
  };

  const handleGoBack = () => {
    setScreen('ageVerification');
  };

  return (
    <View style={{ flex: 1 }}>
      {screen === 'ageVerification' ? (
        <AgeVerificationScreen onAgeVerified={handleAgeVerified} />
      ) : (
        <MovieSelectionScreen onGoBack={handleGoBack} />
      )}
    </View>
  );
};

export default App;