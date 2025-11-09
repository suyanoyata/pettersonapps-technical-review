import { Spinner, useThemeColor } from "heroui-native";
import { Loader } from "lucide-react-native";

export const LoadingIndicator = () => {
  const foreground = useThemeColor("foreground");

  return (
    <Spinner className="items-center justify-center flex-1 w-full">
      <Spinner.Indicator speed={0.8}>
        <Loader size={18} color={foreground} />
      </Spinner.Indicator>
    </Spinner>
  );
};
