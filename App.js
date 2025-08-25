import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Image, ScrollView } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.tituloText}>
      Galeria de gatitos
      </Text>
      <ScrollView>
      <Image style={styles.gato} source={require('./imagenes/gato2.jpg')}/>
      <Text style={styles.imageTitle}>Gato al sol</Text>
      <Image style={styles.gato} source={require('./imagenes/gato3.jpeg')}/>
      <Text style={styles.imageTitle}>Gato chiquito</Text>
      <Image style={styles.gato} source={require('./imagenes/gato4.jpeg')}/>
      <Text style={styles.imageTitle}>Gato nogro</Text>
      <Image style={styles.gato} source={require('./imagenes/photo-1529778873920-4da4926a72c2.jpeg')}/>
      <Text style={styles.imageTitle}>Gato triste</Text>
      <Image style={styles.gato} source={require('./imagenes/gato2.jpg')}/>
      <Text style={styles.imageTitle}>Gato al sol 2</Text>
      </ScrollView>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 30,
    flex: 1,
    backgroundColor: '#ffffffff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  gato: {
    marginTop: 10,
    borderRadius: 5,
    width: 300,
    height: 300,
  },
  tituloText: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  imageTitle: {
    color: 'blue',
    fontSize: 12,
  },
});
