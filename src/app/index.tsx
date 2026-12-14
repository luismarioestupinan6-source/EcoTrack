
import React, { useState, useCallback, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  Alert,
  StyleSheet,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AsyncStorage from '@react-native-async-storage/async-storage';

import useEcoSensors from '../hooks/useEcoSensors';
import CategorySelector from '../components/CategorySelector';
import IncidentCard from '../components/IncidentCard';

interface Incident {
  id: string;
  title: string;
  description: string;
  category: string;
  image: string;
  location: {
    latitude: number;
    longitude: number;
    accuracy: number | null;
  };
  date: string;
}

const STORAGE_KEY = '@ecotrack_incidents';

export default function HomeScreen() {
  const {
    image,
    location,
    loading,
    takePhoto,
    pickImage,
    captureLocation,
    clearSensors
  } = useEcoSensors();

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('Residuos Sólidos');
  const [incidents, setIncidents] = useState<Incident[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);
  const [saving, setSaving] = useState(false);

  // Cargar reportes almacenados
  useEffect(() => {
    const loadIncidents = async () => {
      try {
        const savedIncidents = await AsyncStorage.getItem(STORAGE_KEY);

        if (savedIncidents !== null) {
          const parsedIncidents = JSON.parse(savedIncidents);

          if (Array.isArray(parsedIncidents)) {
            setIncidents(parsedIncidents);
          }
        }
      } catch (error) {
        Alert.alert(
          'Error',
          'No fue posible recuperar los reportes guardados.'
        );
      } finally {
        setIsLoaded(true);
      }
    };

    loadIncidents();
  }, []);

  // Registrar y guardar incidente
  const saveIncident = async () => {
    if (!title.trim()) {
      Alert.alert('Dato requerido', 'Ingresa el título del incidente.');
      return;
    }

    if (!image) {
      Alert.alert(
        'Fotografía requerida',
        'Debes tomar una fotografía o seleccionar una de la galería.'
      );
      return;
    }

    if (!location) {
      Alert.alert(
        'Ubicación requerida',
        'Debes capturar las coordenadas GPS.'
      );
      return;
    }

    if (!isLoaded || saving) return;

    const newIncident: Incident = {
      id: Date.now().toString(),
      title: title.trim(),
      description: description.trim(),
      category,
      image,
      location,
      date: new Date().toLocaleString('es-CO')
    };

    const updatedIncidents = [newIncident, ...incidents];

    try {
      setSaving(true);

      await AsyncStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(updatedIncidents)
      );

      setIncidents(updatedIncidents);

      setTitle('');
      setDescription('');
      setCategory('Residuos Sólidos');
      clearSensors();

      Alert.alert(
        'Registro exitoso',
        'El incidente fue guardado en el dispositivo.'
      );
    } catch (error) {
      Alert.alert(
        'Error al guardar',
        'No fue posible guardar el incidente. Intenta nuevamente.'
      );
    } finally {
      setSaving(false);
    }
  };

  // Eliminar incidente y actualizar almacenamiento
  const deleteIncident = useCallback((id: string) => {
    Alert.alert(
      'Eliminar reporte',
      '¿Estás seguro de eliminar este incidente?',
      [
        {
          text: 'Cancelar',
          style: 'cancel'
        },
        {
          text: 'Eliminar',
          style: 'destructive',
          onPress: async () => {
            try {
              const updatedIncidents = incidents.filter(
                incident => incident.id !== id
              );

              await AsyncStorage.setItem(
                STORAGE_KEY,
                JSON.stringify(updatedIncidents)
              );

              setIncidents(updatedIncidents);
            } catch (error) {
              Alert.alert(
                'Error',
                'No fue posible eliminar el reporte.'
              );
            }
          }
        }
      ]
    );
  }, [incidents]);

  // Renderizar cada reporte
  const renderIncident = useCallback(
    ({ item }: { item: Incident }) => (
      <IncidentCard
        incident={item}
        onDelete={deleteIncident}
      />
    ),
    [deleteIncident]
  );

  // Encabezado estable del FlatList
  const listHeader = (
    <View>
      <View style={styles.header}>
        <Text style={styles.logo}>🌱 EcoTrack</Text>
        <Text style={styles.subtitle}>
          Registro de incidentes ambientales
        </Text>
      </View>

      <View style={styles.form}>
        <Text style={styles.sectionTitle}>Nuevo reporte</Text>

        <Text style={styles.label}>Título del incidente *</Text>

        <TextInput
          style={styles.input}
          placeholder="Ej. Acumulación de residuos"
          value={title}
          onChangeText={setTitle}
          editable={isLoaded && !saving}
        />

        <Text style={styles.label}>Descripción</Text>

        <TextInput
          style={[styles.input, styles.textArea]}
          placeholder="Describe el incidente ambiental..."
          value={description}
          onChangeText={setDescription}
          multiline
          numberOfLines={4}
          editable={isLoaded && !saving}
        />

        <CategorySelector
          selectedCategory={category}
          onSelect={setCategory}
        />

        <Text style={styles.label}>Evidencia fotográfica *</Text>

        <View style={styles.buttonRow}>
          <TouchableOpacity
            style={styles.secondaryButton}
            onPress={takePhoto}
          >
            <Text style={styles.buttonText}>📷 Cámara</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.secondaryButton}
            onPress={pickImage}
          >
            <Text style={styles.buttonText}>🖼 Galería</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.status}>
          {image ? '✓ Fotografía seleccionada' : 'Sin fotografía'}
        </Text>

        <Text style={styles.label}>Ubicación GPS *</Text>

        <TouchableOpacity
          style={styles.locationButton}
          onPress={captureLocation}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#FFFFFF" />
          ) : (
            <Text style={styles.buttonText}>
              📍 Capturar ubicación GPS
            </Text>
          )}
        </TouchableOpacity>

        {location && (
          <View style={styles.locationInfo}>
            <Text>
              Latitud: {location.latitude.toFixed(6)}
            </Text>
            <Text>
              Longitud: {location.longitude.toFixed(6)}
            </Text>
            <Text>
              Precisión: {location.accuracy?.toFixed(1) ?? 'No disponible'} m
            </Text>
          </View>
        )}

        <TouchableOpacity
          style={[
            styles.saveButton,
            (!isLoaded || saving) && styles.disabledButton
          ]}
          onPress={saveIncident}
          disabled={!isLoaded || saving}
        >
          {saving ? (
            <ActivityIndicator color="#FFFFFF" />
          ) : (
            <Text style={styles.saveText}>
              Guardar incidente
            </Text>
          )}
        </TouchableOpacity>
      </View>

      <Text style={styles.listTitle}>
        Reportes registrados ({incidents.length})
      </Text>
    </View>
  );

  if (!isLoaded) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#287A45" />
          <Text style={styles.loadingText}>
            Recuperando reportes...
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <FlatList
          data={incidents}
          keyExtractor={item => item.id}
          renderItem={renderIncident}
          ListHeaderComponent={listHeader}
          ListEmptyComponent={
            <Text style={styles.empty}>
              Todavía no hay reportes registrados.
            </Text>
          }
          contentContainerStyle={styles.listContent}
          initialNumToRender={5}
          removeClippedSubviews={true}
          keyboardShouldPersistTaps="handled"
        />
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F2F7F2'
  },
  container: {
    flex: 1
  },
  listContent: {
    padding: 16,
    paddingBottom: 30
  },
  header: {
    alignItems: 'center',
    paddingVertical: 22
  },
  logo: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#287A45'
  },
  subtitle: {
    fontSize: 14,
    color: '#555',
    marginTop: 5
  },
  form: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 16,
    elevation: 2
  },
  sectionTitle: {
    fontSize: 21,
    fontWeight: 'bold',
    color: '#245C37',
    marginBottom: 15
  },
  label: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
    marginTop: 12,
    marginBottom: 6
  },
  input: {
    borderWidth: 1,
    borderColor: '#D0D8D0',
    borderRadius: 8,
    padding: 12,
    fontSize: 14,
    backgroundColor: '#FAFCFA'
  },
  textArea: {
    height: 95,
    textAlignVertical: 'top'
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 10
  },
  secondaryButton: {
    flex: 1,
    backgroundColor: '#E4F1E6',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center'
  },
  buttonText: {
    color: '#245C37',
    fontWeight: 'bold'
  },
  status: {
    color: '#555',
    fontSize: 12,
    marginTop: 8
  },
  locationButton: {
    backgroundColor: '#287A45',
    padding: 13,
    borderRadius: 8,
    alignItems: 'center'
  },
  locationInfo: {
    backgroundColor: '#E4F1E6',
    padding: 10,
    borderRadius: 8,
    marginTop: 10,
    gap: 5
  },
  saveButton: {
    backgroundColor: '#245C37',
    padding: 15,
    borderRadius: 9,
    alignItems: 'center',
    marginTop: 20
  },
  disabledButton: {
    opacity: 0.5
  },
  saveText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 16
  },
  listTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#245C37',
    marginTop: 25,
    marginBottom: 10
  },
  empty: {
    textAlign: 'center',
    color: '#777',
    padding: 25
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 12
  },
  loadingText: {
    color: '#555',
    fontSize: 14
  }
});
