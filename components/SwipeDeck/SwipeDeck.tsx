import { View } from "react-native";
import Animated, {
  interpolate,
  interpolateColor,
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from "react-native-reanimated";
import {
  Gesture,
  GestureDetector,
} from "react-native-gesture-handler";
import SwipeCard from "../SwipeCard/SwipeCard";
import { styles } from "./SwipeDeck.styles";

const SWIPE_THRESHOLD = 170;

type Props = {
  currentUri: string;
  nextUri?: string;
  onKeep: () => void;
  onDelete: () => void;
};

export default function SwipeDeck({
  currentUri,
  nextUri,
  onKeep,
  onDelete,
}: Props) {
  const translateX = useSharedValue(0);
  const isAnimatingAway = useSharedValue(false);

  const nextContainerStyle = useAnimatedStyle(() => ({
    opacity: isAnimatingAway.value ? 0 : 1,
  }));

  const gesture = Gesture.Pan()
    .onUpdate((event) => {
      translateX.value = event.translationX;
    })
    .onEnd(() => {
      if (translateX.value > SWIPE_THRESHOLD) {
        isAnimatingAway.value = true;

        translateX.value = withTiming(
          1000,
          { duration: 250 },
          () => {
            runOnJS(onKeep)();
          }
        );
      } else if (translateX.value < -SWIPE_THRESHOLD) {
        isAnimatingAway.value = true;

        translateX.value = withTiming(
          -1000,
          { duration: 250 },
          () => {
            runOnJS(onDelete)();
          }
        );
      } else {
        translateX.value = withSpring(0);
      }
    });

  const currentCardStyle = useAnimatedStyle(() => {
    const rotate = `${translateX.value / 20}deg`;

    const shadowColor = interpolateColor(
      translateX.value,
      [-200, -50, 0, 50, 200],
      [
        "#ff3b30",
        "#ff8a80",
        "#000000",
        "#81c784",
        "#34c759",
      ]
    );

    const shadowRadius = interpolate(
      Math.abs(translateX.value),
      [0, 200],
      [5, 10]
    );

    const shadowOpacity = interpolate(
      Math.abs(translateX.value),
      [0, 200],
      [0.15, 0.7]
    );

    const elevation = interpolate(
      Math.abs(translateX.value),
      [0, 200],
      [5, 10]
    );

    return {
      borderRadius: 20,

      shadowColor,
      shadowRadius,
      shadowOpacity,
      shadowOffset: {
        width: 0,
        height: 0,
      },

      elevation,

      transform: [
        {
          translateX: translateX.value,
        },
        {
          rotate,
        },
      ],
    };
  });

  const keepStyle = useAnimatedStyle(() => ({
    opacity: interpolate(
      translateX.value,
      [0, 150],
      [0, 1]
    ),
  }));

  const deleteStyle = useAnimatedStyle(() => ({
    opacity: interpolate(
      translateX.value,
      [-150, 0],
      [1, 0]
    ),
  }));

  const nextCardStyle = useAnimatedStyle(() => {
    const scale = interpolate(
      Math.abs(translateX.value),
      [0, 200],
      [0.95, 0.96]
    );

    const opacity = interpolate(
      Math.abs(translateX.value),
      [0, 200],
      [0.7, 1]
    );

    return {
      transform: [{ scale }],
      opacity,
    };
  });

  return (
    <View style={styles.container}>
      {nextUri && (
        <Animated.View
          key={nextUri}
          style={[
            styles.nextCard,
            nextCardStyle,
            nextContainerStyle,
          ]}
        >
          <SwipeCard uri={nextUri} />
        </Animated.View>
      )}

      <GestureDetector gesture={gesture}>
        <Animated.View style={currentCardStyle}>
          <SwipeCard uri={currentUri} />

          <Animated.Text
            style={[
              styles.keepText,
              keepStyle,
            ]}
          >
            KEEP
          </Animated.Text>

          <Animated.Text
            style={[
              styles.deleteText,
              deleteStyle,
            ]}
          >
            DELETE
          </Animated.Text>
        </Animated.View>
      </GestureDetector>
    </View>
  );
}