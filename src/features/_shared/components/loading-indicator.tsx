import { Spinner, useThemeColor } from "heroui-native";
import { Loader } from "lucide-react-native";
import { twMerge } from "tailwind-merge";
import { ICON_SIZE } from "~/features/_shared/constants";

export const LoadingIndicator = ({ mini }: { mini?: boolean }) => {
  const foreground = useThemeColor("foreground");

  return (
    <Spinner
      className={twMerge(!mini && "items-center justify-center flex-1 w-full")}
    >
      <Spinner.Indicator speed={0.8}>
        <Loader size={ICON_SIZE} color={mini ? "white" : foreground} />
      </Spinner.Indicator>
    </Spinner>
  );
};
