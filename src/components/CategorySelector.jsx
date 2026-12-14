import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

const categories = [
  'Residuos Sólidos',
  'Vertimiento',
  'Arbolado',
  'Ruido'
];

function CategorySelector({ selectedCategory, onSelect }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Categoría del incidente</Text>

      <View style={styles.options}>
        {categories.map((category) => (
          <TouchableOpacity
            key={category}
            style={[
              styles.button,
              selectedCategory === category && styles.selected
            ]}
            onPress={() => onSelect(category)}
          >
            <Text
              style={[
                styles.buttonText,
                selectedCategory === category && styles.selectedText
              ]}
            >
              {category}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginVertical: 12
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 10
  },
  options: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8
  },
  button: {
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderWidth: 1,
    borderColor: '#999',
    borderRadius: 8,
    backgroundColor: '#fff'
  },
  selected: {
    backgroundColor: '#287A45',
    borderColor: '#287A45'
  },
  buttonText: {
    color: '#333',
    fontSize: 13
  },
  selectedText: {
    color: '#fff',
    fontWeight: 'bold'
  }
});

export default React.memo(CategorySelector);