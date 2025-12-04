import { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Image,
} from 'react-native';
import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { LinearGradient } from 'expo-linear-gradient';
import { CameraView, CameraType, useCameraPermissions } from 'expo-camera';
import {
  User,
  Mail,
  Lock,
  Phone,
  MapPin,
  Camera,
  Wrench,
  X,
  Check,
} from 'lucide-react-native';
import { useAuth } from '../context/AuthContext';
import Colors from '../constants/colors';

export default function RegisterScreen() {
  const router = useRouter();
  const { register } = useAuth();
  const [permission, requestPermission] = useCameraPermissions();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [specialty, setSpecialty] = useState('');
  const [photo, setPhoto] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [showCamera, setShowCamera] = useState(false);
  const [cameraRef, setCameraRef] = useState<CameraView | null>(null);

  const handleTakePhoto = async () => {
    if (!permission?.granted) {
      const result = await requestPermission();
      if (!result.granted) {
        Alert.alert('Permiso denegado', 'Necesitamos acceso a la cámara para tomar tu foto');
        return;
      }
    }
    setShowCamera(true);
  };

  const capturePhoto = async () => {
    if (cameraRef) {
      try {
        const photoData = await cameraRef.takePictureAsync({
          quality: 0.7,
        });
        if (photoData) {
          setPhoto(photoData.uri);
          setShowCamera(false);
        }
      } catch (error) {
        console.error('Error taking photo:', error);
        Alert.alert('Error', 'No se pudo tomar la foto');
      }
    }
  };

  const handleRegister = async () => {
    if (!name.trim() || !email.trim() || !password.trim() || !phone.trim() || !address.trim() || !specialty.trim()) {
      Alert.alert('Error', 'Por favor completa todos los campos');
      return;
    }

    if (!photo) {
      Alert.alert('Foto requerida', 'Debes tomar una foto de tu rostro para registrarte');
      return;
    }

    setIsLoading(true);
    const success = await register({
      name: name.trim(),
      email: email.trim().toLowerCase(),
      password,
      phone: phone.trim(),
      address: address.trim(),
      specialty: specialty.trim(),
      photo
    });
    setIsLoading(false);

    if (success) {
      Alert.alert('Éxito', 'Cuenta creada exitosamente', [
        { text: 'OK', onPress: () => router.replace('/login') },
      ]);
    } else {
      Alert.alert('Error', 'El Usuario ya está registrado o hubo un problema');
    }
  };

  if (showCamera) {
    return (
      <View style={styles.container}>
        <StatusBar style="light" />
        <CameraView
          style={styles.camera}
          facing={'front' as CameraType}
          ref={setCameraRef}
        >
          <View style={styles.cameraOverlay}>
            <View style={styles.cameraHeader}>
              <TouchableOpacity
                style={styles.cameraCloseButton}
                onPress={() => setShowCamera(false)}
              >
                <X color={Colors.white} size={28} />
              </TouchableOpacity>
            </View>

            <View style={styles.cameraGuide}>
              <View style={styles.guideCircle} />
              <Text style={styles.cameraText}>Coloca tu rostro en el círculo</Text>
            </View>

            <View style={styles.cameraControls}>
              <TouchableOpacity style={styles.captureButton} onPress={capturePhoto}>
                <View style={styles.captureButtonInner} />
              </TouchableOpacity>
            </View>
          </View>
        </CameraView>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <LinearGradient
        colors={[Colors.primary, Colors.darkBlue, Colors.black]}
        style={styles.gradient}
      >
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={styles.keyboardView}
        >
          <ScrollView
            contentContainerStyle={styles.scrollContent}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          >
            <View style={styles.header}>
              <Text style={styles.title}>Registro</Text>
              <Text style={styles.subtitle}>Crea tu cuenta de trabajador</Text>
            </View>

            <View style={styles.form}>
              <TouchableOpacity style={styles.photoContainer} onPress={handleTakePhoto}>
                {photo ? (
                  <View style={styles.photoWrapper}>
                    <Image source={{ uri: photo }} style={styles.photoPreview} />
                    <View style={styles.photoCheck}>
                      <Check color={Colors.white} size={20} />
                    </View>
                  </View>
                ) : (
                  <View style={styles.photoPlaceholder}>
                    <Camera color={Colors.white} size={32} />
                    <Text style={styles.photoText}>Tomar foto del rostro</Text>
                    <Text style={styles.photoRequired}>* Obligatorio</Text>
                  </View>
                )}
              </TouchableOpacity>

              <View style={styles.inputContainer}>
                <User color={Colors.gray} size={20} style={styles.inputIcon} />
                <TextInput
                  style={styles.input}
                  placeholder="Nombre completo"
                  placeholderTextColor={Colors.gray}
                  value={name}
                  onChangeText={setName}
                />
              </View>

              <View style={styles.inputContainer}>
                <Mail color={Colors.gray} size={20} style={styles.inputIcon} />
                <TextInput
                  style={styles.input}
                  placeholder="Email"
                  placeholderTextColor={Colors.gray}
                  value={email}
                  onChangeText={setEmail}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  autoCorrect={false}
                />
              </View>

              <View style={styles.inputContainer}>
                <Lock color={Colors.gray} size={20} style={styles.inputIcon} />
                <TextInput
                  style={styles.input}
                  placeholder="Contraseña"
                  placeholderTextColor={Colors.gray}
                  value={password}
                  onChangeText={setPassword}
                  secureTextEntry
                  autoCapitalize="none"
                />
              </View>

              <View style={styles.inputContainer}>
                <Phone color={Colors.gray} size={20} style={styles.inputIcon} />
                <TextInput
                  style={styles.input}
                  placeholder="Teléfono"
                  placeholderTextColor={Colors.gray}
                  value={phone}
                  onChangeText={setPhone}
                  keyboardType="phone-pad"
                />
              </View>

              <View style={styles.inputContainer}>
                <Wrench color={Colors.gray} size={20} style={styles.inputIcon} />
                <TextInput
                  style={styles.input}
                  placeholder="Especialidad (ej: Carpintería)"
                  placeholderTextColor={Colors.gray}
                  value={specialty}
                  onChangeText={setSpecialty}
                />
              </View>

              <View style={styles.inputContainer}>
                <MapPin color={Colors.gray} size={20} style={styles.inputIcon} />
                <TextInput
                  style={styles.input}
                  placeholder="Dirección"
                  placeholderTextColor={Colors.gray}
                  value={address}
                  onChangeText={setAddress}
                  multiline
                />
              </View>

              <TouchableOpacity
                style={[styles.button, isLoading && styles.buttonDisabled]}
                onPress={handleRegister}
                disabled={isLoading}
              >
                <Text style={styles.buttonText}>
                  {isLoading ? 'Registrando...' : 'Crear cuenta'}
                </Text>
              </TouchableOpacity>

              <View style={styles.loginContainer}>
                <Text style={styles.loginText}>¿Ya tienes cuenta?</Text>
                <TouchableOpacity onPress={() => router.back()}>
                  <Text style={styles.loginLink}>Inicia sesión</Text>
                </TouchableOpacity>
              </View>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  gradient: {
    flex: 1,
  },
  keyboardView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    padding: 24,
    paddingTop: 60,
  },
  header: {
    alignItems: 'center',
    marginBottom: 32,
  },
  title: {
    fontSize: 32,
    fontWeight: '700' as const,
    color: Colors.white,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: Colors.lightGray,
  },
  form: {
    gap: 16,
  },
  photoContainer: {
    alignSelf: 'center',
    marginBottom: 8,
  },
  photoPlaceholder: {
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: Colors.white,
    borderStyle: 'dashed',
  },
  photoText: {
    color: Colors.white,
    fontSize: 14,
    marginTop: 8,
    textAlign: 'center',
  },
  photoRequired: {
    color: '#ff6b6b',
    fontSize: 12,
    marginTop: 4,
    fontWeight: '600' as const,
  },
  photoWrapper: {
    position: 'relative',
  },
  photoPreview: {
    width: 140,
    height: 140,
    borderRadius: 70,
    borderWidth: 3,
    borderColor: Colors.white,
  },
  photoCheck: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#4ade80',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: Colors.white,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 12,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  inputIcon: {
    marginRight: 12,
  },
  input: {
    flex: 1,
    height: 56,
    color: Colors.white,
    fontSize: 16,
  },
  button: {
    backgroundColor: Colors.white,
    height: 56,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8,
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  buttonText: {
    color: Colors.primary,
    fontSize: 18,
    fontWeight: '700' as const,
  },
  loginContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 16,
    marginBottom: 32,
    gap: 8,
  },
  loginText: {
    color: Colors.lightGray,
    fontSize: 15,
  },
  loginLink: {
    color: Colors.white,
    fontSize: 15,
    fontWeight: '700' as const,
  },
  camera: {
    flex: 1,
  },
  cameraOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
  },
  cameraHeader: {
    paddingTop: 60,
    paddingHorizontal: 24,
  },
  cameraCloseButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cameraGuide: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  guideCircle: {
    width: 280,
    height: 280,
    borderRadius: 140,
    borderWidth: 4,
    borderColor: Colors.white,
    borderStyle: 'dashed',
  },
  cameraText: {
    color: Colors.white,
    fontSize: 18,
    fontWeight: '600' as const,
    marginTop: 24,
    textAlign: 'center',
  },
  cameraControls: {
    paddingBottom: 60,
    alignItems: 'center',
  },
  captureButton: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  captureButtonInner: {
    width: 68,
    height: 68,
    borderRadius: 34,
    backgroundColor: Colors.primary,
  },
});