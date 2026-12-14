import React from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet
} from 'react-native';

function IncidentCard({ incident, onDelete }) {
  return (
    <View style={styles.card}>
      <Image
        source={{ uri: incident.image }}
        style={styles.image}
      />

      <View style={styles.content}>
        <Text style={styles.title}>{incident.title}</Text>

        <Text style={styles.category}>
          Categoría: {incident.category}
        </Text>

        <Text style={styles.description}>
          {incident.description}
        </Text>

        <Text style={styles.coordinates}>
          Latitud: {incident.location.latitude.toFixed(6)}
        </Text>

        <Text style={styles.coordinates}>
          Longitud: {incident.location.longitude.toFixed(6)}
        </Text>

        <Text style={styles.coordinates}>
          Precisión GPS: {incident.location.accuracy?.toFixed(1) ?? 'No disponible'} m
        </Text>

        <Text style={styles.date}>
          Fecha: {incident.date}
        </Text>

        <TouchableOpacity
          style={styles.deleteButton}
          onPress={() => onDelete(incident.id)}
        >
          <Text style={styles.deleteText}>Eliminar reporte</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    marginVertical: 10,
    overflow: 'hidden',
    elevation: 3
  },
  image: {
    width: '100%',
    height: 190,
    resizeMode: 'cover'
  },
  content: {
    padding: 14
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#245C37',
    marginBottom: 8
  },
  category: {
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 6
  },
  description: {
    fontSize: 14,
    color: '#444',
    marginBottom: 10
  },
  coordinates: {
    fontSize: 12,
    color: '#555',
    marginBottom: 4
  },
  date: {
    fontSize: 12,
    color: '#777',
    marginTop: 6
  },
  deleteButton: {
    backgroundColor: '#B3261E',
    padding: 11,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 12
  },
  deleteText: {
    color: '#FFFFFF',
    fontWeight: 'bold'
  }
});

export default React.memo(IncidentCard);