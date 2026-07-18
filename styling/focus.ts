import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
    paddingHorizontal: 20,
    paddingTop: 60,
  },

  greeting: {
    fontSize: 18,
    color: '#64748B',
    fontWeight: '500',
  },

  heading: {
    fontSize: 28,
    fontWeight: '700',
    color: '#0F172A',
    marginTop: 8,
    marginBottom: 24,
  },

  taskCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 18,
    marginBottom: 20,
    elevation: 2,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#0F172A',
    marginBottom: 15,
  },

  taskItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 14,
  },

  circle: {
    width: 18,
    height: 18,
    borderRadius: 9,
    borderWidth: 2,
    borderColor: '#14B8A6',
    marginRight: 12,
  },

  taskText: {
    fontSize: 16,
    color: '#334155',
  },

  durationCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 18,
    marginBottom: 24,
    elevation: 2,
  },

  durationContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  durationButton: {
    flex: 1,
    paddingVertical: 14,
    marginHorizontal: 4,
    borderRadius: 14,
    backgroundColor: '#F1F5F9',
    alignItems: 'center',
  },

  selectedDuration: {
    backgroundColor: '#14B8A6',
  },

  durationText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#334155',
  },

  selectedDurationText: {
    color: '#FFFFFF',
  },

  startButton: {
    backgroundColor: '#14B8A6',
    paddingVertical: 18,
    borderRadius: 18,
    alignItems: 'center',
    marginBottom: 40,
  },

  startButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
  },
});