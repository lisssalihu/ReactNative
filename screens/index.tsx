import { FlatList, StyleSheet, Text, View } from 'react-native';

export default function App() {

  const firstName = "Lisi";
  const lastName = "Salihu";

  let age = 16;
  let city = "Prishtine";

  const hobbies = [
    { id: '1', name: 'Boxing' },
    { id: '2', name: 'Gaming' },
    { id: '3', name: 'Football' },
    { id: '4', name: 'Coding' },
  ];  

  return (
    <View style={styles.container}>

      <Text style={styles.title}>Student Profile</Text>

      <Text style={styles.info}>
        Full Name: {firstName} {lastName}
      </Text>

      <Text style={styles.info}>
        Age: {age}
      </Text>

      <Text style={styles.info}>
        City: {city}
      </Text>

      <Text style={styles.hobbyTitle}>
        Hobbies
      </Text>

      <FlatList
        data={hobbies}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Text style={styles.hobbyItem}>
            • {item.name}
          </Text>
        )}
      />

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1e1e2f',
    padding: 30,
    paddingTop: 80,
  },

  title: {
    fontSize: 30,
    color: '#fff',
    fontWeight: 'bold',
    marginBottom: 25,
    textAlign: 'center',
  },

  info: {
    fontSize: 20,
    color: '#f1f1f1',
    marginBottom: 10,
  },

  hobbyTitle: {
    fontSize: 24,
    color: '#00d4ff',
    marginTop: 30,
    marginBottom: 15,
    fontWeight: 'bold',
  },

  hobbyItem: {
    fontSize: 18,
    color: '#ffffff',
    backgroundColor: '#333',
    padding: 10,
    borderRadius: 10,
    marginBottom: 10,
  },
});