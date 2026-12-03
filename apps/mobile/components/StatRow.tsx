import { XStack, Text } from "tamagui";

interface StatRowProps {
  label: string;
  value: string | number;
  color: string;
}

export function StatRow({ label, value, color }: StatRowProps) {
  return (
    <XStack justifyContent="space-between" alignItems="center">
      <Text fontSize={10} color="#3a3a6a">{label}</Text>
      <Text fontSize={11} fontWeight="700" color={color}>{value}</Text>
    </XStack>
  );
}