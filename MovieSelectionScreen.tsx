import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
  StatusBar,
  Alert
} from 'react-native';

interface Movie {
  id: number;
  title: string;
  description: string;
}

interface MovieSelectionScreenProps {
  onGoBack: () => void;
}

const movies: Movie[] = [
  { id: 1, title: "The Shawshank Redemption", description: "Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency." },
  { id: 2, title: "The Godfather", description: "The aging patriarch of an organized crime dynasty transfers control of his clandestine empire to his reluctant son." },
  { id: 3, title: "The Dark Knight", description: "When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice." },
  { id: 4, title: "Pulp Fiction", description: "The lives of two mob hitmen, a boxer, a gangster and his wife, and a pair of diner bandits intertwine in four tales of violence and redemption." },
  { id: 5, title: "Forrest Gump", description: "The presidencies of Kennedy and Johnson, the events of Vietnam, Watergate, and other historical events unfold through the perspective of an Alabama man with an IQ of 75." }
];

const MovieSelectionScreen: React.FC<MovieSelectionScreenProps> = ({ onGoBack }) => {
  const [selectedMovie, setSelectedMovie] = useState<number | null>(null);
  const [error, setError] = useState<string>('');

  const handleMovieSelect = (movieId: number) => {
    setSelectedMovie(movieId);
    setError('');
  };

  const handleMovieSubmit = () => {
    if (!selectedMovie) {
      setError('Please select a movie');
      return;
    }
    
    // In a real app, you would process the selection here
    Alert.alert(
      'Movie Selected',
      `You have selected: ${movies.find(m => m.id === selectedMovie)?.title}`,
      [{ text: 'OK' }]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <View style={styles.card}>
          <Text style={styles.title}>Choose a Movie</Text>
          <Text style={styles.subtitle}>Select one of our featured movies to watch</Text>
          
          <View style={styles.moviesContainer}>
            {movies.map(movie => (
              <TouchableOpacity
                key={movie.id}
                style={[
                  styles.movieOption,
                  selectedMovie === movie.id && styles.movieOptionSelected
                ]}
                onPress={() => handleMovieSelect(movie.id)}
              >
                <View style={styles.radioContainer}>
                  <View style={[
                    styles.radio,
                    selectedMovie === movie.id && styles.radioSelected
                  ]}>
                    {selectedMovie === movie.id && <View style={styles.radioInner} />}
                  </View>
                </View>
                <View style={styles.movieInfo}>
                  <Text style={styles.movieTitle}>{movie.title}</Text>
                  <Text style={styles.movieDescription}>{movie.description}</Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>
          
          {error ? (
            <View style={styles.errorContainer}>
              <Text style={styles.errorText}>{error}</Text>
            </View>
          ) : null}
          
          <View style={styles.buttonRow}>
            <TouchableOpacity style={[styles.button, styles.secondaryButton]} onPress={onGoBack}>
              <Text style={[styles.buttonText, styles.secondaryButtonText]}>Back</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.button} onPress={handleMovieSubmit}>
              <Text style={styles.buttonText}>Watch Movie</Text>
            </TouchableOpacity>
          </View>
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
  moviesContainer: {
    marginBottom: 16,
  },
  movieOption: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    padding: 16,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    marginBottom: 12,
  },
  movieOptionSelected: {
    borderColor: '#3498db',
    backgroundColor: '#ebf5fb',
  },
  radioContainer: {
    marginRight: 12,
    paddingTop: 2,
  },
  radio: {
    height: 22,
    width: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: '#95a5a6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioSelected: {
    borderColor: '#3498db',
  },
  radioInner: {
    height: 12,
    width: 12,
    borderRadius: 6,
    backgroundColor: '#3498db',
  },
  movieInfo: {
    flex: 1,
  },
  movieTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2c3e50',
    marginBottom: 4,
  },
  movieDescription: {
    fontSize: 14,
    color: '#7f8c8d',
    lineHeight: 20,
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
  },
  button: {
    backgroundColor: '#3498db',
    borderRadius: 8,
    padding: 16,
    alignItems: 'center',
    flex: 1,
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  secondaryButton: {
    backgroundColor: '#ecf0f1',
  },
  secondaryButtonText: {
    color: '#7f8c8d',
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

export default MovieSelectionScreen;