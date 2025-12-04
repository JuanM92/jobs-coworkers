import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  StatusBar,

} from 'react-native';
import { Stack, useRouter } from 'expo-router';
import { useServices } from '../../context/ServicesContext';
import ServiceCard from '../../components/ServiceCard';
import Colors from '../../constants/colors';
import { ServiceStatus } from '../../types/service';

const filters: { label: string; value: ServiceStatus | 'todos' }[] = [
  { label: 'Todos', value: 'todos' },
  { label: 'Disponibles', value: 'disponible' },
  { label: 'En Progreso', value: 'en_progreso' },
  { label: 'Completados', value: 'completado' },
];

export default function HomeScreen() {
  const router = useRouter();
  const { filteredServices, filterStatus, setFilterStatus, setSelectedService, workerStats } =
    useServices();

  const handleServicePress = (service: typeof filteredServices[0]) => {
    setSelectedService(service);
    router.push('/details');
  };

  return (
    <View style={styles.container}>
      <Stack.Screen
        options={{
          headerShown: true,
          title: 'Mis Servicios',
          headerStyle: {
            backgroundColor: Colors.surface,
          },
          headerTintColor: Colors.black,
          headerTitleStyle: {
            fontWeight: '700' as const,
            fontSize: 20,
          },
          headerShadowVisible: false,
        }}
      />
      <StatusBar barStyle="dark-content" />

      <View style={styles.statsContainer}>
        <View style={styles.statCard}>
          <Text style={styles.statValue}>{workerStats.totalJobs}</Text>
          <Text style={styles.statLabel}>Total</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statValue}>{workerStats.completed}</Text>
          <Text style={styles.statLabel}>Completados</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={[styles.statValue, { color: Colors.primary }]}>
            {workerStats.rating}★
          </Text>
          <Text style={styles.statLabel}>Rating</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={[styles.statValue, { color: Colors.success }]}>
            ${workerStats.earnings}
          </Text>
          <Text style={styles.statLabel}>Ganado</Text>
        </View>
      </View>

      <View style={styles.filtersContainer}>
        {filters.map(filter => (
          <TouchableOpacity
            key={filter.value}
            onPress={() => setFilterStatus(filter.value)}
            style={[
              styles.filterButton,
              filterStatus === filter.value && styles.filterButtonActive,
            ]}
          >
            <Text
              style={[
                styles.filterText,
                filterStatus === filter.value && styles.filterTextActive,
              ]}
            >
              {filter.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <FlatList
        data={filteredServices}
        renderItem={({ item }) => (
          <ServiceCard service={item} onPress={() => handleServicePress(item)} />
        )}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>No hay servicios en esta categoría</Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  statsContainer: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingVertical: 16,
    gap: 12,
  },
  statCard: {
    flex: 1,
    backgroundColor: Colors.surface,
    borderRadius: 12,
    padding: 12,
    alignItems: 'center',
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  statValue: {
    fontSize: 18,
    fontWeight: '700' as const,
    color: Colors.black,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 11,
    color: Colors.gray,
    fontWeight: '500' as const,
  },
  filtersContainer: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    gap: 8,
    marginBottom: 16,
  },
  filterButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.lightGray,
  },
  filterButtonActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  filterText: {
    fontSize: 13,
    fontWeight: '600' as const,
    color: Colors.darkGray,
  },
  filterTextActive: {
    color: Colors.white,
  },
  listContent: {
    paddingHorizontal: 16,
    paddingBottom: 20,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  emptyText: {
    fontSize: 15,
    color: Colors.gray,
  },
});