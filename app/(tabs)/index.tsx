import UserCard from '@/components/native/UserCard';
import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

interface User {
  id: number;
  name: string;
  role: string;
}

export default function HomeScreen() {
  const users: User[] = [
    { id: 1, name: 'Sujata', role: 'Developer' },
    { id: 2, name: 'Samera', role: 'Designer' },
    { id: 3, name: 'XYZ', role: 'Manager' },
    { id: 4, name: 'MNO', role: 'QA Engineer' },
    { id: 5, name: 'PQR', role: 'Product Owner' },
  ];

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>User Information</Text>
      </View>

      {users.map((user) => (
        <UserCard   key={user.id}
          id={user.id}
          name={user.name}
          role={user.role}/>
        
       
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  header: {
    backgroundColor: '#007AFF',
    padding: 20,
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
});