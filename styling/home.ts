import { StyleSheet } from 'react-native';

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

export default styles;