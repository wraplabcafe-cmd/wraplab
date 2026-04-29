import { View, ViewProps } from "react-native";
import { cardShadow } from "@/constants/theme";

interface CardProps extends ViewProps {
  children: React.ReactNode;
  className?: string;
}

export function Card({ children, className = "", style, ...props }: CardProps) {
  return (
    <View
      className={`bg-white rounded-[18px] border border-gray-100 ${className}`}
      style={[cardShadow, style]}
      {...props}
    >
      {children}
    </View>
  );
}
