// src/components/common/Toggle.tsx
import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet, TouchableOpacity, ViewStyle } from 'react-native';
import { Colors, Shadows } from '../../theme';

const W = 48, H = 26, THUMB = 20, PAD = 3;

interface Props {
  value: boolean;
  onValueChange: (v: boolean) => void;
  disabled?: boolean;
  style?: ViewStyle;
  accessibilityLabel?: string;
}

export const Toggle: React.FC<Props> = ({ value, onValueChange, disabled, style, accessibilityLabel }) => {
  const anim = useRef(new Animated.Value(value ? 1 : 0)).current;
  useEffect(() => {
    Animated.spring(anim, { toValue: value ? 1 : 0, useNativeDriver: false, bounciness: 4 }).start();
  }, [value, anim]);

  return (
    <TouchableOpacity
      activeOpacity={0.8} onPress={() => !disabled && onValueChange(!value)}
      accessibilityRole="switch" accessibilityLabel={accessibilityLabel}
      accessibilityState={{ checked: value, disabled }} disabled={disabled} style={style}
    >
      <Animated.View style={[styles.track, {
        backgroundColor: anim.interpolate({ inputRange: [0, 1], outputRange: [Colors.skeleton, Colors.primary] }),
        opacity: disabled ? 0.5 : 1,
      }]}>
        <Animated.View style={[styles.thumb, {
          left: anim.interpolate({ inputRange: [0, 1], outputRange: [PAD, W - THUMB - PAD] }),
        }]} />
      </Animated.View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  track: { width: W, height: H, borderRadius: H / 2, justifyContent: 'center' },
  thumb: {
    position: 'absolute', width: THUMB, height: THUMB,
    borderRadius: THUMB / 2, backgroundColor: Colors.white,
    top: PAD, ...Shadows.card,
  },
});
