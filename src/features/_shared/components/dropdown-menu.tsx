import { Button, Select, useSelect } from "heroui-native";
import { twMerge } from "tailwind-merge";

const DropdownMenu = ({ children }: { children: React.ReactNode }) => {
  return <Select>{children}</Select>;
};

const DropdownMenuTrigger = ({ children }: { children: React.ReactNode }) => {
  return <Select.Trigger asChild>{children}</Select.Trigger>;
};

const DropdownMenuContent = ({
  children,
  align = "end",
  placement = "bottom"
}: {
  children?: React.ReactNode;
  align?: "start" | "center" | "end";
  placement?: "top" | "bottom" | "left" | "right";
}) => {
  return (
    <Select.Portal>
      <Select.Overlay />
      <Select.Content
        className="p-0.5 w-52 rounded-2xl light:border-foreground/5"
        presentation="popover"
        placement={placement}
        align={align}
      >
        {children}
      </Select.Content>
    </Select.Portal>
  );
};

type DropdownMenuItemProps = {
  label: string;
  closeOnPress?: boolean;
  onPress?: () => void;
  icon?: React.ReactNode;
  titleClassName?: string;
};

const DropdownMenuItem = ({
  titleClassName,
  icon,
  onPress,
  label,
  closeOnPress = true
}: DropdownMenuItemProps) => {
  const { onOpenChange } = useSelect();

  return (
    <Button
      layout={null}
      onPress={() => {
        onPress?.();

        if (closeOnPress) {
          onOpenChange(false);
        }
      }}
      size="sm"
      className="h-10 px-2 justify-start rounded-xl bg-transparent"
      variant="ghost"
    >
      {icon}
      <Button.Label className={twMerge(titleClassName, "ml-1")}>
        {label}
      </Button.Label>
    </Button>
  );
};

export {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger
};
