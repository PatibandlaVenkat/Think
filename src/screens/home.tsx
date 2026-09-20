import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
} from 'react-native';

import styles from '../../styling/home';

export default function HomeScreen() {
  const getGreeting = () => {
    const hour = new Date().getHours();

    if (hour >= 5 && hour < 12) {
      return 'Good Morningje 👋';
    }
    if (hour >= 12 && hour < 17) {
      return 'Good Afternoon 👋';
    }
    if (hour >= 17 && hour < 21) {
      return 'Good Evening 👋';
    }

    return 'Good Night 🌙';
  };

  const greeting = getGreeting();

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