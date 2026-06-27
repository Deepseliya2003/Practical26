import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F8F8',
  },

  loaderContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  loaderText: {
    marginTop: 12,
    fontSize: 16,
  },

  header: {
    paddingHorizontal: 16,
    paddingTop: 20,
    paddingBottom: 10,
  },

  profileSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  greeting: {
    fontSize: 28,
    fontWeight: '700',
    color: '#000',
  },

  subGreeting: {
    color: '#888',
    marginTop: 4,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginTop: 20,
  },

  card: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    marginHorizontal: 16,
    marginVertical: 8,
    borderRadius: 12,
    padding: 10,
    elevation: 3,
  },

  cardImage: {
    width: 72,
    height: 72,
    borderRadius: 8,
  },

  cardBody: {
    flex: 1,
    marginHorizontal: 12,
  },

  title: {
    fontSize: 16,
    fontWeight: '700',
    color: '#222',
  },

  date: {
    color: '#52B85A',
    marginTop: 4,
  },

  location: {
    color: '#999',
    marginTop: 2,
  },

  tagRow: {
    flexDirection: 'row',
    marginTop: 8,
  },

  tag: {
    backgroundColor: '#F2F2F2',
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 4,
    marginRight: 8,
  },

  tagText: {
    fontSize: 12,
  },

  rightContainer: {
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    height: 72,
  },

  bottomIcons: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  iconButton: {
    marginLeft: 12,
  },

  arrowButton: {
    padding: 2,
  },

  emptyContainer: {
    alignItems: 'center',
    marginTop: 80,
  },

  retryButton: {
    backgroundColor: '#FF6B6B',
    paddingHorizontal: 25,
    paddingVertical: 10,
    borderRadius: 8,
    marginTop: 15,
  },

  retryButtonText: {
    color: '#fff',
    fontWeight: '600',
  },
  imageContainer: {
  width: 72,
  height: 72,
  borderRadius: 8,
  backgroundColor: '#F2F2F2',
  justifyContent: 'center',
  alignItems: 'center',
  overflow: 'hidden',
},

cardImage: {
  width: '100%',
  height: '100%',
},
});

export default styles;