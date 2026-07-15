import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';

export default function HomeScreen() {

              const getGreeting = () => {
        const hour = new Date().getHours();
        if (hour >= 5 && hour < 12) {
          return "Good Morning 👋";
        }
        if (hour >= 12 && hour < 17) {
          return "Good Afternoon 👋";
        }
        if (hour >= 17 && hour < 21) {
          return "Good Evening 👋";
        }
        return "Good Night 🌙";
      };

      const greeting=getGreeting();
  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.greeting}>{greeting}</Text>
        <Text style={styles.subText}>Let's stay focused today</Text>
      </View>

      {/* Focus Score Card */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Focus Score</Text>
        <View style={styles.scoreCircle}>
          <Text style={styles.scoreText}>82%</Text>
        </View>
      </View>

      {/* Screen Time Card */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Screen Time Today</Text>
        <Text style={styles.timeText}>3h 42m</Text>

        <Text style={styles.goalText}>Goal: 2h 30m</Text>

        <View style={styles.progressBackground}>
          <View style={styles.progressFill} />
        </View>
      </View>

      {/* Focus Button */}
      <TouchableOpacity style={styles.focusButton}>
        <Text style={styles.buttonText}>Start Focus Session</Text>
      </TouchableOpacity>

      {/* Streak Card */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>🔥 Current Streak</Text>
        <Text style={styles.streakText}>5 Days</Text>
      </View>

      {/* Quote Card */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>💡 Daily Quote</Text>
        <Text style={styles.quote}>
          "Small progress is still progress."
        </Text>
      </View>
    </ScrollView>
  );
}

const PRIMARY = '#14B8A6';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#e5eaef',
  },

  header: {
    paddingHorizontal: 20,
    paddingTop: 50,
    paddingBottom: 20,
  },

  greeting: {
    fontSize: 28,
    fontWeight: '700',
    color: '#0F172A',
  },

  subText: {
    marginTop: 5,
    fontSize: 16,
    color: '#64748B',
  },

  card: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 20,
    marginBottom: 16,
    padding: 20,
    borderRadius: 20,
    elevation: 3,
  },

  cardTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#334155',
    marginBottom: 15,
  },

  scoreCircle: {
    width: 130,
    height: 130,
    borderRadius: 65,
    borderWidth: 10,
    borderColor: PRIMARY,
    alignSelf: 'center',
    justifyContent: 'center',
    alignItems: 'center',
  },

  scoreText: {
    fontSize: 32,
    fontWeight: 'bold',
    color: PRIMARY,
  },

  timeText: {
    fontSize: 32,
    fontWeight: '700',
    color: '#0F172A',
  },

  goalText: {
    marginTop: 10,
    color: '#64748B',
  },

  progressBackground: {
    marginTop: 15,
    height: 10,
    backgroundColor: '#E2E8F0',
    borderRadius: 10,
  },

  progressFill: {
    width: '70%',
    height: '100%',
    backgroundColor: PRIMARY,
    borderRadius: 10,
  },

  focusButton: {
    backgroundColor: PRIMARY,
    marginHorizontal: 20,
    marginBottom: 16,
    paddingVertical: 18,
    borderRadius: 18,
    alignItems: 'center',
  },

  buttonText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 18,
  },

  streakText: {
    fontSize: 28,
    fontWeight: '700',
    color: PRIMARY,
  },

  quote: {
    fontSize: 16,
    lineHeight: 24,
    color: '#475569',
    fontStyle: 'italic',
  },
});