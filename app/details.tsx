import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  Animated,
} from 'react-native';
import { Stack, useRouter } from 'expo-router';
import { useServices } from '../context/ServicesContext';
import Colors from '../constants/colors';
import {
  Hammer,
  Paintbrush,
  Wrench,
  Droplet,
  Zap,
  Trees,
  Sparkles,
  MapPin,
  Clock,
  User,
  Calendar,
  DollarSign,
  CheckCircle,
  SunDim
} from 'lucide-react-native';

const categoryIcons = {
  carpinteria: Hammer,
  pintura: Paintbrush,
  mecanica: Wrench,
  plomeria: Droplet,
  electricidad: Zap,
  jardineria: Trees,
  limpieza: Sparkles,
  polarizado: SunDim,
};

const categoryColors = {
  carpinteria: '#8B4513',
  pintura: '#EC4899',
  mecanica: '#6366F1',
  plomeria: '#06B6D4',
  electricidad: '#F59E0B',
  jardineria: '#10B981',
  limpieza: '#A855F7',
  polarizado: '#158506ff'
};

export default function DetailsScreen() {
  const router = useRouter();
  const { selectedService, acceptService, completeService } = useServices();
  const scaleAnim = React.useRef(new Animated.Value(1)).current;

  if (!selectedService) {
    return (
      <View style={styles.container}>
        <Stack.Screen
          options={{
            headerShown: true,
            title: 'Detalles',
            headerStyle: {
              backgroundColor: Colors.surface,
            },
            headerTintColor: Colors.black,
          }}
        />
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>No hay servicio seleccionado</Text>
        </View>
      </View>
    );
  }

  const Icon = categoryIcons[selectedService.category];
  const categoryColor = categoryColors[selectedService.category];

  const handleAccept = () => {
    Animated.sequence([
      Animated.timing(scaleAnim, {
        toValue: 0.95,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start();

    acceptService(selectedService.id);
    Alert.alert('¡Éxito!', 'Has aceptado el servicio', [
      {
        text: 'OK',
        onPress: () => router.back(),
      },
    ]);
  };

  const handleComplete = () => {
    Alert.alert(
      'Completar Servicio',
      '¿Estás seguro de que has completado este servicio?',
      [
        {
          text: 'Cancelar',
          style: 'cancel',
        },
        {
          text: 'Completar',
          onPress: () => {
            completeService(selectedService.id);
            Alert.alert('¡Completado!', 'El servicio ha sido marcado como completado', [
              {
                text: 'OK',
                onPress: () => router.back(),
              },
            ]);
          },
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <Stack.Screen
        options={{
          headerShown: true,
          title: 'Detalles del Servicio',
          headerStyle: {
            backgroundColor: Colors.surface,
          },
          headerTintColor: Colors.black,
          headerTitleStyle: {
            fontWeight: '700' as const,
            fontSize: 18,
          },
          headerShadowVisible: false,
        }}
      />

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={[styles.categoryHeader, { backgroundColor: categoryColor + '15' }]}>
          <View style={[styles.iconLarge, { backgroundColor: categoryColor }]}>
            <Icon color={Colors.white} size={36} />
          </View>
          <Text style={[styles.categoryName, { color: categoryColor }]}>
            {selectedService.category.charAt(0).toUpperCase() + selectedService.category.slice(1)}
          </Text>
        </View>

        <View style={styles.content}>
          <Text style={styles.title}>{selectedService.title}</Text>

          <View style={styles.statusContainer}>
            <View
              style={[
                styles.statusPill,
                {
                  backgroundColor:
                    selectedService.status === 'disponible'
                      ? Colors.success + '20'
                      : selectedService.status === 'en_progreso'
                      ? Colors.primary + '20'
                      : Colors.gray + '20',
                },
              ]}
            >
              <Text
                style={[
                  styles.statusText,
                  {
                    color:
                      selectedService.status === 'disponible'
                        ? Colors.success
                        : selectedService.status === 'en_progreso'
                        ? Colors.primary
                        : Colors.gray,
                  },
                ]}
              >
                {selectedService.status === 'disponible'
                  ? 'Disponible'
                  : selectedService.status === 'en_progreso'
                  ? 'En Progreso'
                  : 'Completado'}
              </Text>
            </View>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Descripción</Text>
            <Text style={styles.description}>{selectedService.description}</Text>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Información del Cliente</Text>
            <View style={styles.infoCard}>
              <View style={styles.infoRow}>
                <User color={Colors.gray} size={20} />
                <Text style={styles.infoText}>{selectedService.client}</Text>
              </View>
              <View style={styles.divider} />
              <View style={styles.infoRow}>
                <MapPin color={Colors.gray} size={20} />
                <Text style={styles.infoText}>{selectedService.address}</Text>
              </View>
            </View>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Detalles del Trabajo</Text>
            <View style={styles.detailsGrid}>
              <View style={styles.detailCard}>
                <Calendar color={Colors.primary} size={24} />
                <Text style={styles.detailLabel}>Fecha</Text>
                <Text style={styles.detailValue}>
                  {new Date(selectedService.date).toLocaleDateString('es-ES', {
                    day: 'numeric',
                    month: 'short',
                  })}
                </Text>
              </View>
              <View style={styles.detailCard}>
                <Clock color={Colors.primary} size={24} />
                <Text style={styles.detailLabel}>Duración</Text>
                <Text style={styles.detailValue}>{selectedService.estimatedDuration}</Text>
              </View>
              <View style={styles.detailCard}>
                <DollarSign color={Colors.success} size={24} />
                <Text style={styles.detailLabel}>Pago</Text>
                <Text style={[styles.detailValue, { color: Colors.success }]}>
                  ${selectedService.price}
                </Text>
              </View>
            </View>
          </View>
        </View>
      </ScrollView>

      {selectedService.status === 'disponible' && (
        <Animated.View style={[styles.footer, { transform: [{ scale: scaleAnim }] }]}>
          <TouchableOpacity style={styles.acceptButton} onPress={handleAccept}>
            <CheckCircle color={Colors.white} size={20} />
            <Text style={styles.acceptButtonText}>Aceptar Servicio</Text>
          </TouchableOpacity>
        </Animated.View>
      )}

      {selectedService.status === 'en_progreso' && (
        <View style={styles.footer}>
          <TouchableOpacity style={styles.completeButton} onPress={handleComplete}>
            <CheckCircle color={Colors.white} size={20} />
            <Text style={styles.completeButtonText}>Marcar como Completado</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 100,
  },
  categoryHeader: {
    alignItems: 'center',
    paddingVertical: 32,
  },
  iconLarge: {
    width: 80,
    height: 80,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  categoryName: {
    fontSize: 16,
    fontWeight: '700' as const,
  },
  content: {
    padding: 20,
  },
  title: {
    fontSize: 26,
    fontWeight: '700' as const,
    color: Colors.black,
    marginBottom: 16,
  },
  statusContainer: {
    marginBottom: 24,
  },
  statusPill: {
    alignSelf: 'flex-start',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  statusText: {
    fontSize: 13,
    fontWeight: '600' as const,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700' as const,
    color: Colors.black,
    marginBottom: 12,
  },
  description: {
    fontSize: 15,
    color: Colors.darkGray,
    lineHeight: 24,
  },
  infoCard: {
    backgroundColor: Colors.surface,
    borderRadius: 16,
    padding: 16,
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  infoText: {
    fontSize: 15,
    color: Colors.black,
    flex: 1,
  },
  divider: {
    height: 1,
    backgroundColor: Colors.veryLightGray,
    marginVertical: 16,
  },
  detailsGrid: {
    flexDirection: 'row',
    gap: 12,
  },
  detailCard: {
    flex: 1,
    backgroundColor: Colors.surface,
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  detailLabel: {
    fontSize: 12,
    color: Colors.gray,
    marginTop: 8,
    marginBottom: 4,
  },
  detailValue: {
    fontSize: 14,
    fontWeight: '700' as const,
    color: Colors.black,
    textAlign: 'center',
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 20,
    backgroundColor: Colors.surface,
    borderTopWidth: 1,
    borderTopColor: Colors.lightGray,
  },
  acceptButton: {
    backgroundColor: Colors.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    borderRadius: 12,
    gap: 8,
  },
  acceptButtonText: {
    fontSize: 16,
    fontWeight: '600' as const,
    color: Colors.white,
  },
  completeButton: {
    backgroundColor: Colors.success,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    borderRadius: 12,
    gap: 8,
  },
  completeButtonText: {
    fontSize: 16,
    fontWeight: '600' as const,
    color: Colors.white,
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyText: {
    fontSize: 15,
    color: Colors.gray,
  },
});