import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({ 
    container: {
    flex: 1,
    backgroundColor: '#F2F2F7',
  },

  // ── Profile header ──────────────────────────────
  headerCard: {
    backgroundColor: '#fff',
    paddingHorizontal: 16,
    paddingTop: 20,
    paddingBottom: 0,
    marginBottom: 0,
  },
  avatarRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    marginBottom: 16,
  },
  avatar: {
    overflow: 'hidden',
  },
  avatarImg: {
    width: 64,
    height: 64,
  },
  avatarInitials: {
    fontSize: 26,
    fontWeight: '600',
    color: '#030303',
  },
  avatarInitials1: {
    fontSize: 16,
    fontWeight: '600',
    color: '#030303',
  },
  userName: {
    fontSize: 22,
    fontWeight: '700',
    color: '#000',
    letterSpacing: -0.4,
  },
  userEmail: {
    fontSize: 14,
    color: '#8E8E93',
    marginTop: 2,
  },
  editBtn: {
    backgroundColor: '#F2F2F7',
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 7,
  },
  editBtnText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#000',
  },
  statsRow: {
    flexDirection: 'row',
    borderTopWidth: 0.5,
    borderTopColor: '#E5E5EA',
    paddingTop: 14,
    paddingBottom: 14,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statBorder: {
    borderLeftWidth: 0.5,
    borderLeftColor: '#E5E5EA',
  },
  statNum: {
    fontSize: 18,
    fontWeight: '700',
    color: '#000',
  },
  statLabel: {
    fontSize: 11,
    color: '#8E8E93',
    marginTop: 2,
  },

  // ── Section title ────────────────────────────────
  sectionTitle: {
    fontSize: 13,
    fontWeight: '600',
    color: '#8E8E93',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 6,
  },

  // ── Event cards ──────────────────────────────────
  card: {
    backgroundColor: '#fff',
    marginHorizontal: 12,
    marginBottom: 8,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'flex-start',
    padding: 12,
    gap: 10,
  },
  imageContainer: {
    width: 56,
    height: 56,
    borderRadius: 8,
    backgroundColor: '#1a1a1a',
    overflow: 'hidden',
    flexShrink: 0,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardImage: {
    width: 56,
    height: 56,
  },
  cardBody: {
    flex: 1,
    minWidth: 0,
  },
  title: {
    fontSize: 14,
    fontWeight: '600',
    color: '#000',
    marginBottom: 3,
  },
  date: {
    fontSize: 12,
    color: '#34C759',
    fontWeight: '500',
    marginBottom: 2,
  },
  location: {
    fontSize: 11,
    color: '#8E8E93',
    marginBottom: 6,
  },
  tagRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 4,
  },
  tag: {
    backgroundColor: '#F2F2F7',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 20,
  },
  tagText: {
    fontSize: 11,
    color: '#3C3C43',
    fontWeight: '500',
  },
  rightContainer: {
    flexShrink: 0,
    height: 56,
    alignItems: 'flex-end',
    justifyContent: 'space-between',
  },
  bottomIcons: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },

  // ── Empty state ──────────────────────────────────
 emptyState: {
    alignItems: 'center',
    marginTop: 80,
    paddingHorizontal: 32,
  },
  emptyText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#3C3C43',
    marginTop: 12,
  },
  emptySubText: {
    fontSize: 13,
    color: '#8E8E93',
    marginTop: 4,
    textAlign: 'center',
  },
});                        // ← close StyleSheet.create()

export default styles;  