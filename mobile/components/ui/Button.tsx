import { Pressable, Text, View } from "react-native";

type ButtonVariant = "primary" | "outline" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

interface ButtonProps {
  children: React.ReactNode;
  onPress?: () => void;
  variant?: ButtonVariant;
  size?: ButtonSize;
  disabled?: boolean;
  className?: string;
  leftIcon?: React.ReactNode;
}

const variantStyles: Record<ButtonVariant, string> = {
  primary: "bg-primary-500 active:bg-primary-600",
  outline: "bg-transparent border-2 border-primary-500 active:bg-primary-50",
  ghost: "bg-transparent active:bg-gray-100",
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: "py-2 px-3",
  md: "py-3 px-5",
  lg: "py-4 px-6",
};

const textVariantStyles: Record<ButtonVariant, string> = {
  primary: "text-white",
  outline: "text-primary-500",
  ghost: "text-gray-700",
};

const textSizeStyles: Record<ButtonSize, string> = {
  sm: "text-sm",
  md: "text-base",
  lg: "text-lg",
};

export function Button({
  children,
  onPress,
  variant = "primary",
  size = "md",
  disabled = false,
  className = "",
  leftIcon,
}: ButtonProps) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      className={`
        rounded-[14px] font-semibold flex-row items-center justify-center
        ${variantStyles[variant]}
        ${sizeStyles[size]}
        ${disabled ? "opacity-50" : ""}
        ${className}
      `}
    >
      {leftIcon ? <View className="mr-2">{leftIcon}</View> : null}
      <Text
        className={`font-semibold ${textVariantStyles[variant]} ${textSizeStyles[size]}`}
      >
        {children}
      </Text>
    </Pressable>
  );
}
