import { Image } from "expo-image";
import { styles } from "./SwipeCard.styles";

type Props = {
  uri: string;
};

export default function SwipeCard({ uri }: Props) {
  return (
    <Image
      source={{ uri }}
      contentFit="cover"
      style={styles.image}
    />
  );
}