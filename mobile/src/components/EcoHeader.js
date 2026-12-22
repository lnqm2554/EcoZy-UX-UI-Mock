import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { THEME } from '../theme';

export default function EcoHeader({ contextCode, title, subtitle }) {
  return (
    <View style={styles.header}>
      {/* iOS Status Bar Mock */}
      <View style={styles.statusBar}>
        <Text style={styles.timeText}>9:41</Text>
        <View style={styles.statusIcons}>
          <MaterialCommunityIcons name="signal-cellular-3" size={14} color="#FFF" />
          <MaterialCommunityIcons name="wifi" size={14} color="#FFF" style={{ marginLeft: 6 }} />
          <MaterialCommunityIcons name="battery-high" size={16} color="#FFF" style={{ marginLeft: 6 }} />
        </View>
      </View>

      {/* Screen Context Label */}
      <View style={styles.contextRow}>
        <Text style={styles.contextText}>{contextCode}</Text>
        <View style={styles.onlineBadge}>
          <View style={styles.dot} />
          <Text style={styles.onlineText}>Đà Nẵng • Trạm Xanh</Text>
        </View>
      </View>

      {/* Heading Title */}
      <Text style={styles.titleText}>{title}</Text>
      {subtitle ? <Text style={styles.subText}>{subtitle}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    backgroundColor: 'transparent',
    paddingTop: 12,
    paddingBottom: 20,
    paddingHorizontal: 20,
  },
  statusBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  timeText: {
    color: '#FFF',
    fontSize: 13,
    fontWeight: '700',
  },
  statusIcons: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  contextRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  contextText: {
    color: THEME.colors.mintLight,
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.8,
    textTransform: 'uppercase',
  },
  onlineBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.12)',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 10,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: THEME.colors.mint,
    marginRight: 6,
  },
  onlineText: {
    color: '#FFF',
    fontSize: 10,
    fontWeight: '600',
  },
  titleText: {
    color: '#FFF',
    fontSize: 23,
    fontWeight: '800',
    letterSpacing: -0.3,
  },
  subText: {
    color: THEME.colors.mintLight,
    fontSize: 13,
    marginTop: 4,
  },
});
