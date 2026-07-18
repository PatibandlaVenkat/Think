import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
} from 'react-native';

import {styles} from '../../styling/focus';

export default function FocusScreen() {
  const [selectedDuration, setSelectedDuration] = useState(25);

  const tasks = [
    { id: 1, title: 'Complete React Native UI', completed: false },
    { id: 2, title: 'Solve 2 LeetCode Problems', completed: false },
    { id: 3, title: 'Study Network+', completed: false },
  ];

  const getGreeting = () => {
    const hour = new Date().getHours();

    if (hour >= 5 && hour < 12) {
      return 'Good Morning 👋';
    }
    if (hour >= 12 && hour < 17) {
      return 'Good Afternoon 👋';
    }
    if (hour >= 17 && hour < 21) {
      return 'Good Evening 👋';
    }

    return 'Good Night 🌙';
  };

  const greeting=getGreeting();

  return (
    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={false}
    >
      <Text style={styles.greeting}>
        {greeting}
      </Text>

      <Text style={styles.heading}>
        Ready to focus today?
      </Text>

      <View style={styles.taskCard}>
        <Text style={styles.sectionTitle}>
          Today's Tasks
        </Text>

        {tasks.map(task => (
          <View key={task.id} style={styles.taskItem}>
            <View style={styles.circle} />
            <Text style={styles.taskText}>
              {task.title}
            </Text>
          </View>
        ))}
      </View>

      <View style={styles.durationCard}>
        <Text style={styles.sectionTitle}>
          Session Duration
        </Text>

        <View style={styles.durationContainer}>
          {[25, 45, 60].map(duration => (
            <TouchableOpacity
              key={duration}
              style={[
                styles.durationButton,
                selectedDuration === duration &&
                  styles.selectedDuration,
              ]}
              onPress={() =>
                setSelectedDuration(duration)
              }
            >
              <Text
                style={[
                  styles.durationText,
                  selectedDuration === duration &&
                    styles.selectedDurationText,
                ]}
              >
                {duration}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <TouchableOpacity style={styles.startButton}>
        <Text style={styles.startButtonText}>
          Start Focus Session
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}