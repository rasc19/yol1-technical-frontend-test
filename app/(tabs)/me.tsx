import { Image } from 'expo-image';
import { Platform, StyleSheet } from 'react-native';

import { Collapsible } from '@/components/ui/collapsible';
import { ExternalLink } from '@/components/external-link';
import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Fonts } from '@/constants/theme';

export default function TabTwoScreen() {
  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#D0D0D0', dark: '#353636' }}
      headerImage={
        <IconSymbol
          size={310}
          color="#808080"
          name="chevron.left.forwardslash.chevron.right"
          style={styles.headerImage}
        />
      }>
      <ThemedView style={styles.titleContainer}>
        <ThemedText
          type="title"
          style={{
            fontFamily: Fonts.rounded,
          }}>
          Roysbert Salinas
        </ThemedText>
      </ThemedView>
      <ThemedText>Software Engineer</ThemedText>
      <ThemedText>roysbertsalinas@gmail.com</ThemedText>
      <ThemedText>+58 412-293-5156</ThemedText>
      <Collapsible title="Resume">
        <ThemedText>
          Software engineer with 10 years of professional experience, focused on the full development lifecycle. Highly skilled in building web and mobile solutions, proficient in multiple programming languages, databases, and server administration across diverse environments. My contribution goes beyond my responsibilities; I am also actively dedicated to supporting and helping my team with their tasks, driving collective success. Passionate about technology and programming.
        </ThemedText>
      </Collapsible>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  headerImage: {
    color: '#808080',
    bottom: -90,
    left: -35,
    position: 'absolute',
  },
  titleContainer: {
    flexDirection: 'row',
    gap: 8,
  },
});
