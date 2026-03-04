import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

function Footer() {
  return (
    <View style={styles.footer}>
      <Text style={styles.content}>&copy; by Hariharan</Text>
    </View>
  );
}
const styles = StyleSheet.create({
  footer: {
    height: 50,
    backgroundColor: '#007AFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    color: '#ffffff',
    fontWeight: 'bold',
    fontSize: 20,
  },
});
export default Footer;
