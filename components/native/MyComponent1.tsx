import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

const MyComponent1: React.FC = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Hello</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 10,
    backgroundColor: '#007AFF',
  },
  text: {
    fontSize: 16,
    color: '#FFFFFF',
  },
});

export default MyComponent1;