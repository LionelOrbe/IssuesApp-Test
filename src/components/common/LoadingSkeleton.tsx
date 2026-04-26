// src/components/common/LoadingSkeleton.tsx
import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet, View } from 'react-native';
import { Colors, Radii, Spacing } from '../../theme';

const SkeletonBlock: React.FC<{
  width: number | string;
  height: number;
  style?: any;
}> = ({ width, height, style }) => {
  const opacity = useRef(new Animated.Value(0.3)).current;

  useEffect(() => {
    const anim = Animated.loop(
      Animated.sequence([
        Animated.timing(opacity, {
          toValue: 0.7,
          duration: 800,
          useNativeDriver: true,
        }),
        Animated.timing(opacity, {
          toValue: 0.3,
          duration: 800,
          useNativeDriver: true,
        }),
      ]),
    );
    anim.start();
    return () => anim.stop();
  }, [opacity]);

  return (
    <Animated.View
      style={[
        styles.block,
        { width: width as any, height, opacity },
        style,
      ]}
    />
  );
};

const IssueCardSkeleton: React.FC = () => (
  <View style={styles.card}>
    <View style={styles.topRow}>
      <SkeletonBlock width={60} height={10} style={{ borderRadius: 4 }} />
      <View style={{ flexDirection: 'row', gap: 6 }}>
        <SkeletonBlock width={52} height={20} style={{ borderRadius: 10 }} />
        <SkeletonBlock width={44} height={20} style={{ borderRadius: 10 }} />
      </View>
    </View>
    <SkeletonBlock width="90%" height={14} style={{ marginBottom: 6, borderRadius: 4 }} />
    <SkeletonBlock width="60%" height={14} style={{ marginBottom: 16, borderRadius: 4 }} />
    <View style={styles.bottomRow}>
      <SkeletonBlock width={80} height={20} style={{ borderRadius: 4 }} />
      <SkeletonBlock width={70} height={10} style={{ borderRadius: 4 }} />
    </View>
  </View>
);

export const LoadingSkeleton: React.FC<{ count?: number }> = ({ count = 5 }) => (
  <View style={styles.container}>
    {Array.from({ length: count }).map((_, i) => (
      <IssueCardSkeleton key={i} />
    ))}
  </View>
);

const styles = StyleSheet.create({
  container: {
    paddingTop: Spacing[2],
  },
  card: {
    backgroundColor: Colors.bgCard,
    borderRadius: Radii.lg,
    padding: Spacing[4],
    marginHorizontal: Spacing[4],
    marginBottom: Spacing[2],
    borderWidth: 1,
    borderColor: Colors.borderDefault,
  },
  block: {
    backgroundColor: Colors.borderDefault,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing[3],
  },
  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
});
