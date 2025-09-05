import React, { useEffect } from 'react';
import { View, Text, StyleSheet, useWindowDimensions } from 'react-native';
import * as Updates from 'expo-updates';
import LinearGradient from 'react-native-linear-gradient';
import { MaterialIcons } from '@expo/vector-icons';
import Animated, { useSharedValue, useAnimatedStyle, withTiming, withRepeat, withSequence } from 'react-native-reanimated';

const PreviewScreen = ({ navigation }) => {
  const { width, height } = useWindowDimensions();
  const isPortrait = height >= width;

  // Анимации
  const titleOpacity = useSharedValue(0);
  const particle1Rotation = useSharedValue(0);
  const particle2Rotation = useSharedValue(0);
  const progressWidth = useSharedValue(0);
  const iconScale = useSharedValue(0.8);

  const titleAnimatedStyle = useAnimatedStyle(() => ({
    opacity: withTiming(titleOpacity.value, { duration: 1200 }),
  }));

  const particle1Style = useAnimatedStyle(() => ({
    transform: [{ rotate: `${particle1Rotation.value}deg` }, { translateX: isPortrait ? 80 : 60 }],
  }));

  const particle2Style = useAnimatedStyle(() => ({
    transform: [{ rotate: `${particle2Rotation.value}deg` }, { translateX: isPortrait ? 120 : 90 }],
  }));

  const progressAnimatedStyle = useAnimatedStyle(() => ({
    width: withTiming(progressWidth.value, { duration: 6000 }),
  }));

  const iconAnimatedStyle = useAnimatedStyle(() => ({
    transform: [
      { scale: withTiming(iconScale.value, { duration: 800 }) },
    ],
  }));

  useEffect(() => {
    // Анимации
    titleOpacity.value = withTiming(1, { duration: 1200 });
    particle1Rotation.value = withRepeat(withTiming(360, { duration: 3000 }), -1, false);
    particle2Rotation.value = withRepeat(withTiming(-360, { duration: 4000 }), -1, false);
    progressWidth.value = withTiming(isPortrait ? width - 80 : width - 60, { duration: 6000 });
    iconScale.value = withSequence(
      withTiming(1.2, { duration: 800 }),
      withTiming(0.8, { duration: 800 })
    );

    // Проверка обновлений
    const checkUpdates = async () => {
      try {
        const res = await Updates.checkForUpdateAsync();
        if (res.isAvailable) {
          await Updates.fetchUpdateAsync();
          await Updates.reloadAsync();
        }
      } catch (e) {
        console.log('Update error:', e);
      }
    };
    checkUpdates();

    // Переход на Welcome
    const timer = setTimeout(() => {
      navigation.navigate('Welcome');
    }, 6000);

    return () => clearTimeout(timer);
  }, [navigation, width, isPortrait]);

  // Волновой эффект для букв
  const titleText = 'Revesta Capital'.split('');
  const titleLetters = titleText.map((letter, index) => {
    const letterOpacity = useSharedValue(0);
    useEffect(() => {
      letterOpacity.value = withTiming(1, { duration: 800, delay: index * 100 });
    }, []);
    const letterStyle = useAnimatedStyle(() => ({
      opacity: withTiming(letterOpacity.value, { duration: 800 }),
    }));
    return (
      <Animated.Text key={index} style={[styles.titleLetter, letterStyle, { fontSize: isPortrait ? 36 : 30 }]}>
        {letter}
      </Animated.Text>
    );
  });

  return (
    <LinearGradient
      colors={['#6B46C1', '#D6BCFA', '#6B46C1']}
      style={styles.container}
      start={{ x: 0.5, y: 0 }}
      end={{ x: 0.5, y: 1 }}
      locations={[0, 0.5, 1]}
    >
      <View style={styles.centerContainer}>
        <Animated.View style={[styles.titleContainer, titleAnimatedStyle]}>
          <View style={styles.titleWrapper}>
            {titleLetters}
          </View>
        </Animated.View>

        <View style={styles.particleContainer}>
          <Animated.View style={[styles.particle, particle1Style, { backgroundColor: '#D6BCFA' }]} />
          <Animated.View style={[styles.particle, particle2Style, { backgroundColor: '#D6BCFA' }]} />
          <Animated.View style={[styles.iconContainer, iconAnimatedStyle]}>
            <MaterialIcons
              name="trending-up"
              size={isPortrait ? 80 : 64}
              color="#FFFFFF"
            />
          </Animated.View>
        </View>

        <View style={[styles.progressContainer, { width: isPortrait ? width - 80 : width - 60 }]}>
          <Animated.View style={[styles.progressBar, progressAnimatedStyle]} />
        </View>
      </View>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  centerContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    maxWidth: 600,
    width: '100%',
  },
  titleContainer: {
    marginBottom: 48,
  },
  titleWrapper: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
  titleLetter: {
    fontSize: 36,
    fontWeight: '800',
    color: '#FFFFFF',
    textShadowColor: 'rgba(0, 0, 0, 0.5)',
    textShadowOffset: { width: 0, height: 4 },
    textShadowRadius: 8,
  },
  particleContainer: {
    width: 240,
    height: 240,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  particle: {
    width: 12,
    height: 12,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#4C2A85',
    position: 'absolute',
  },
  iconContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  progressContainer: {
    height: 8,
    backgroundColor: 'rgba(75, 44, 133, 0.3)',
    borderRadius: 4,
    marginTop: 48,
    overflow: 'hidden',
  },
  progressBar: {
    height: '100%',
    backgroundColor: '#D6BCFA',
    borderRadius: 4,
  },
});

export default PreviewScreen;