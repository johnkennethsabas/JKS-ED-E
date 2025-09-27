import { useRouter } from 'expo-router';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { useState } from 'react';
import { Button, StyleSheet, Text, TextInput, View } from 'react-native';
import { auth, db } from '../../firebase';

export default function AddPart() {
  const [partName, setPartName] = useState('');
  const [maintenanceDate, setMaintenanceDate] = useState('');
  const [cost, setCost] = useState('');
  const router = useRouter();

  const handleAdd = async () => {
    if (!partName) return alert('Part name is required');
    if (!maintenanceDate) return alert('Maintenance date is required');
    if (!cost) return alert('Cost is required');

    try {
      if (!auth.currentUser) {
        alert('You must be logged in to add parts');
        return;
      }

      await addDoc(collection(db, 'parts'), {
        userId: auth.currentUser.uid,
        partName,
        maintenanceDate,
        cost: parseFloat(cost), // store as number
        createdAt: serverTimestamp(),
      });

      // Reset form
      setPartName('');
      setMaintenanceDate('');
      setCost('');
      router.push('/parts/list');
    } catch (error) {
      alert('Error adding part: ' + error.message);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Add New Vehicle Part</Text>

      <TextInput
        placeholder="Part Name"
        value={partName}
        onChangeText={setPartName}
        style={styles.input}
        placeholderTextColor="#888"
      />

      <TextInput
        placeholder="Maintenance Date (e.g. 2025-10-05)"
        value={maintenanceDate}
        onChangeText={setMaintenanceDate}
        style={styles.input}
        placeholderTextColor="#888"
      />

      <TextInput
        placeholder="Cost (₱)"
        value={cost}
        onChangeText={setCost}
        style={styles.input}
        placeholderTextColor="#888"
        keyboardType="numeric"
      />

      <View style={styles.buttonWrapper}>
        <Button title="Add Part" onPress={handleAdd} color="#ff0000" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#0b0b0b', // Ferrari black
  },
  heading: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#ff0000', // Ferrari red
    textAlign: 'center',
  },
  input: {
    width: '100%',
    maxWidth: 400,
    borderWidth: 1,
    borderColor: '#ffd700', // Ferrari yellow border
    padding: 12,
    marginBottom: 14,
    borderRadius: 8,
    backgroundColor: '#1a1a1a',
    color: '#ffd700', // yellow text
  },
  buttonWrapper: {
    width: '100%',
    maxWidth: 400,
    borderRadius: 8,
    overflow: 'hidden',
    marginTop: 10,
  },
});
