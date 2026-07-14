import { ReactNode, useEffect } from "react";
import {
  Modal,
  Pressable,
  Text,
  View,
} from "react-native";

import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from "react-native-reanimated";

import { styles } from "./BaseModal.styles";

type Props = {
  visible: boolean;

  title: string;

  children?: ReactNode;

  confirmText?: string;
  cancelText?: string;

  onConfirm: () => void;
  onCancel?: () => void;

  variant?: "primary" | "danger";
};

export default function BaseModal({
  visible,
  title,
  children,
  confirmText = "OK",
  cancelText,
  onConfirm,
  onCancel,
  variant = "primary",
}: Props) {
  const scale = useSharedValue(0.9);
  const opacity = useSharedValue(0);

  useEffect(() => {
    if (visible) {
      scale.value = withSpring(1, {
        damping: 16,
        stiffness: 180,
      });

      opacity.value = withTiming(1, {
        duration: 180,
      });
    } else {
      scale.value = 0.9;

      opacity.value = withTiming(0, {
        duration: 120,
      });
    }
  }, [visible]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      {
        scale: scale.value,
      },
    ],
    opacity: opacity.value,
  }));

  const overlayAnimatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
  }));

  return (
    <Modal
      visible={visible}
      transparent
      animationType="none"
    > 
    <Animated.View
      style={[
        styles.overlay,
        overlayAnimatedStyle,
      ]}>
      <Pressable
        style={styles.overlayPressable}
        onPress={onCancel}
      >
        <Animated.View
          style={[
            styles.container,
            animatedStyle,
          ]}
        >
          <Pressable>
            <Text style={styles.title}>
              {title}
            </Text>

            <View style={styles.content}>
              {children}
            </View>

            <View style={styles.buttons}>
              {cancelText && (
                <Pressable
                  style={[
                    styles.button,
                    styles.cancelButton,
                  ]}
                  onPress={onCancel}
                >
                  <Text style={styles.buttonText}>
                    {cancelText}
                  </Text>
                </Pressable>
              )}

              <Pressable
                style={[
                  styles.button,
                  variant === "danger"
                    ? styles.dangerButton
                    : styles.primaryButton,
                ]}
                onPress={onConfirm}
              >
                <Text style={styles.buttonText}>
                  {confirmText}
                </Text>
              </Pressable>
            </View>
          </Pressable>
        </Animated.View>
      </Pressable>
    </Animated.View>
    </Modal>
  );
}
export { styles as modalStyles }