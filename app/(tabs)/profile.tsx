import React, { useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  Image,
} from 'react-native';
import { Stack, useRouter } from 'expo-router';
import { useServices } from '../../context/ServicesContext';
import { useAuth } from '../../context/AuthContext';
import Colors from '../../constants/colors';
import {
  User,
  Star,
  DollarSign,
  CheckCircle,
  Award,
  TrendingUp,
  Calendar,
  Clock,
  LogOut,
} from 'lucide-react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import SERVER from '../../config/config';

export default function ProfileScreen() {
  const { workerStats } = useServices();
  const { user, logout } = useAuth();
  const router = useRouter();

  const handleLogout = () => {
    Alert.alert(
      'Cerrar Sesión',
      '¿Estás seguro que deseas cerrar sesión?',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Cerrar Sesión',
          style: 'destructive',
          onPress: async () => {
            await logout();
            router.replace('/login' as any);
          },
        },
      ]
    );
  };

  const getitems = async () => {
      const data = await AsyncStorage.getItem('@all_users');
      console.log(data);
    }

  useEffect(() => {
    getitems();
  },[])

  const achievements = [
    { icon: Award, label: 'Top Worker', color: Colors.warning },
    { icon: CheckCircle, label: '100% Completado', color: Colors.success },
    { icon: TrendingUp, label: 'En Crecimiento', color: Colors.primary },
  ];

  return (
    <View style={styles.container}>
      <Stack.Screen
        options={{
          headerShown: true,
          title: 'Mi Perfil',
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

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <View style={styles.avatarContainer}>
            {user?.photo ? (
              <Image source={{ uri: SERVER + user.photo }} style={styles.avatarImage} />
            ) : (
              <View style={styles.avatar}>
                <User color={Colors.white} size={48} />
              </View>
            )}
            <View style={styles.statusBadge}>
              <View style={styles.statusDot} />
            </View>
          </View>
          <Text style={styles.name}>{user?.name || 'Usuario'}</Text>
          <Text style={styles.subtitle}>{user?.specialty || 'Trabajador Profesional'}</Text>
          
          <View style={styles.ratingContainer}>
            <Star color={Colors.warning} size={24} fill={Colors.warning} />
            <Text style={styles.ratingText}>{workerStats.rating}</Text>
            <Text style={styles.ratingSubtext}>({workerStats.completed} reseñas)</Text>
          </View>
        </View>

        <View style={styles.statsGrid}>
          <View style={styles.statBox}>
            <View style={[styles.statIcon, { backgroundColor: Colors.primary + '20' }]}>
              <Calendar color={Colors.primary} size={24} />
            </View>
            <Text style={styles.statNumber}>{workerStats.totalJobs}</Text>
            <Text style={styles.statLabel}>Trabajos Totales</Text>
          </View>

          <View style={styles.statBox}>
            <View style={[styles.statIcon, { backgroundColor: Colors.success + '20' }]}>
              <CheckCircle color={Colors.success} size={24} />
            </View>
            <Text style={styles.statNumber}>{workerStats.completed}</Text>
            <Text style={styles.statLabel}>Completados</Text>
          </View>

          <View style={styles.statBox}>
            <View style={[styles.statIcon, { backgroundColor: Colors.warning + '20' }]}>
              <DollarSign color={Colors.warning} size={24} />
            </View>
            <Text style={styles.statNumber}>${workerStats.earnings}</Text>
            <Text style={styles.statLabel}>Ganancia Total</Text>
          </View>

          <View style={styles.statBox}>
            <View style={[styles.statIcon, { backgroundColor: Colors.primary + '20' }]}>
              <Clock color={Colors.primary} size={24} />
            </View>
            <Text style={styles.statNumber}>
              {workerStats.totalJobs - workerStats.completed}
            </Text>
            <Text style={styles.statLabel}>En Progreso</Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Logros</Text>
          <View style={styles.achievementsContainer}>
            {achievements.map((achievement, index) => {
              const Icon = achievement.icon;
              return (
                <View key={index} style={styles.achievementCard}>
                  <View style={[styles.achievementIcon, { backgroundColor: achievement.color + '20' }]}>
                    <Icon color={achievement.color} size={28} />
                  </View>
                  <Text style={styles.achievementLabel}>{achievement.label}</Text>
                </View>
              );
            })}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Información</Text>
          <View style={styles.infoCard}>
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Email</Text>
              <Text style={styles.infoValue}>{user?.email}</Text>
            </View>
            <View style={styles.divider} />
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Teléfono</Text>
              <Text style={styles.infoValue}>{user?.phone}</Text>
            </View>
            <View style={styles.divider} />
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Dirección</Text>
              <Text style={styles.infoValue}>{user?.address}</Text>
            </View>
          </View>
        </View>

        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <LogOut color={Colors.error} size={20} />
          <Text style={styles.logoutButtonText}>Cerrar Sesión</Text>
        </TouchableOpacity>
      </ScrollView>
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
    paddingBottom: 32,
  },
  header: {
    alignItems: 'center',
    paddingVertical: 32,
    backgroundColor: Colors.surface,
  },
  avatarContainer: {
    position: 'relative',
    marginBottom: 16,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarImage: {
    width: 100,
    height: 100,
    borderRadius: 50,
  },
  statusBadge: {
    position: 'absolute',
    bottom: 4,
    right: 4,
    backgroundColor: Colors.white,
    borderRadius: 12,
    padding: 4,
  },
  statusDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: Colors.success,
  },
  name: {
    fontSize: 24,
    fontWeight: '700' as const,
    color: Colors.black,
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    color: Colors.gray,
    marginBottom: 16,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  ratingText: {
    fontSize: 20,
    fontWeight: '700' as const,
    color: Colors.black,
  },
  ratingSubtext: {
    fontSize: 14,
    color: Colors.gray,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: 16,
    gap: 12,
  },
  statBox: {
    flex: 1,
    minWidth: '45%',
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
  statIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  statNumber: {
    fontSize: 24,
    fontWeight: '700' as const,
    color: Colors.black,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: Colors.gray,
    textAlign: 'center',
  },
  section: {
    paddingHorizontal: 16,
    marginTop: 8,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700' as const,
    color: Colors.black,
    marginBottom: 16,
  },
  achievementsContainer: {
    flexDirection: 'row',
    gap: 12,
  },
  achievementCard: {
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
  achievementIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  achievementLabel: {
    fontSize: 11,
    fontWeight: '600' as const,
    color: Colors.darkGray,
    textAlign: 'center',
  },
  infoCard: {
    backgroundColor: Colors.surface,
    borderRadius: 16,
    padding: 20,
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  infoLabel: {
    fontSize: 14,
    color: Colors.gray,
  },
  infoValue: {
    fontSize: 14,
    fontWeight: '600' as const,
    color: Colors.black,
  },
  divider: {
    height: 1,
    backgroundColor: Colors.veryLightGray,
    marginVertical: 16,
  },
  logoutButton: {
    marginHorizontal: 16,
    marginTop: 24,
    backgroundColor: Colors.error + '15',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 8,
  },
  logoutButtonText: {
    fontSize: 15,
    fontWeight: '600' as const,
    color: Colors.error,
  },
});