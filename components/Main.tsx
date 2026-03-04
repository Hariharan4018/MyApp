import React, { useState } from 'react';
import { Button, StyleSheet, TextInput, View } from 'react-native';
import { Text } from 'react-native';

const Main = () => {
  const [focused, setFocused] = useState(false);
  return (
    <>
      <View style={styles.main}>
        <View style={styles.mainInnerContainer}>
          <TextInput
            placeholder="Enter your name"
            style={[styles.input, focused && styles.focusedInput]}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
          />
          <Button title="Submit" />
        </View>
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  main: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'flex-start',
    padding: 20,
  },
  mainInnerContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  input: {
    width: '80%',
    height: 50,
    borderWidth: 1,
    borderColor: '#000',
    paddingHorizontal: 10,
    borderRadius: 8,
  },
  focusedInput: {
    borderColor: 'blue',
    shadowColor: 'blue',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.5,
    shadowRadius: 4,
    elevation: 5,
    backgroundColor: '#fff',
  },
});
export default Main;
