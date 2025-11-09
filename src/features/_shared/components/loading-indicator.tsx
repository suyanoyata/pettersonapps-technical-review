import { Spinner, useThemeColor } from "heroui-native";
import { Loader } from "lucide-react-native";
import { ICON_SIZE } from "~/features/_shared/constants";

export const LoadingIndicator = () => {
  const foreground = useThemeColor("foreground");

  return (
    <Spinner className="items-center justify-center flex-1 w-full">
      <Spinner.Indicator speed={0.8}>
        <Loader size={ICON_SIZE} color={foreground} />
      </Spinner.Indicator>
    </Spinner>
  );
};
