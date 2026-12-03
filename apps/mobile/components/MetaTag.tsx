import { YStack, Text } from "tamagui";

interface MetaTagProps {
  label: string;
  value: string;
}

export function MetaTag({ label, value }: MetaTagProps) {
  return (
    <YStack
      backgroundColor="#07071a"
      borderWidth={1}
      borderColor="#0e0e22"
      borderRadius={4}
      paddingHorizontal={12}
      paddingVertical={6}
    >
      <Text fontSize={8} color="#3a3a6a" letterSpacing={1} marginBottom={2}>
        {label}
      </Text>
      <Text fontSize={11} color="#8888bb">{value}</Text>
    </YStack>
  );
}