
import { useState, useEffect, useRef, useCallback } from 'react';
import { Alert, Linking } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import * as Location from 'expo-location';

export default function useEcoSensors() {
  const [image, setImage] = useState(null);
  const [location, setLocation] = useState(null);
  const [loading, setLoading] = useState(false);

  const isMountedRef = useRef(false);

  useEffect(() => {
    isMountedRef.current = true;

    return () => {
      isMountedRef.current = false;
    };
  }, []);

  const checkPermission = useCallback(async (permission, request) => {
    const current = await permission();

    if (!current.granted && current.canAskAgain) {
      const result = await request();
      return result;
    }

    if (!current.granted && !current.canAskAgain) {
      Alert.alert(
        'Permiso requerido',
        'Debes habilitar el permiso desde los ajustes del dispositivo.',
        [
          { text: 'Cancelar', style: 'cancel' },
          { text: 'Abrir ajustes', onPress: () => Linking.openSettings() }
        ]
      );
      return null;
    }

    return current;
  }, []);

  const takePhoto = useCallback(async () => {
    try {
      const permission = await checkPermission(
        ImagePicker.getCameraPermissionsAsync,
        ImagePicker.requestCameraPermissionsAsync
      );

      if (!permission?.granted || !isMountedRef.current) return;

      const result = await ImagePicker.launchCameraAsync({
        mediaTypes: ['images'],
        allowsEditing: true,
        aspect: [4, 3],
        quality: 0.65
      });

      if (!result.canceled && isMountedRef.current) {
        setImage(result.assets[0].uri);
      }
    } catch (error) {
      Alert.alert('Error', 'No fue posible abrir la cámara.');
    }
  }, [checkPermission]);

  const pickImage = useCallback(async () => {
    try {
      const permission = await checkPermission(
        ImagePicker.getMediaLibraryPermissionsAsync,
        ImagePicker.requestMediaLibraryPermissionsAsync
      );

      if (!permission?.granted || !isMountedRef.current) return;

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'],
        allowsEditing: true,
        aspect: [4, 3],
        quality: 0.65
      });

      if (!result.canceled && isMountedRef.current) {
        setImage(result.assets[0].uri);
      }
    } catch (error) {
      Alert.alert('Error', 'No fue posible abrir la galería.');
    }
  }, [checkPermission]);

  const captureLocation = useCallback(async () => {
    try {
      const permission = await checkPermission(
        Location.getForegroundPermissionsAsync,
        Location.requestForegroundPermissionsAsync
      );

      if (!permission?.granted || !isMountedRef.current) return;

      setLoading(true);

      const position = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.High
      });

      if (!isMountedRef.current) return;

      setLocation({
        latitude: position.coords.latitude,
        longitude: position.coords.longitude,
        accuracy: position.coords.accuracy
      });
    } catch (error) {
      Alert.alert('Error', 'No fue posible obtener la ubicación GPS.');
    } finally {
      if (isMountedRef.current) {
        setLoading(false);
      }
    }
  }, [checkPermission]);

  const clearSensors = useCallback(() => {
    setImage(null);
    setLocation(null);
  }, []);

  return {
    image,
    location,
    loading,
    takePhoto,
    pickImage,
    captureLocation,
    clearSensors
  };
}
