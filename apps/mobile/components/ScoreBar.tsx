import { XStack } from "tamagui";

interface ScoreBarProps {
  value: number;
  color: string;
}

export function ScoreBar({ value, color }: ScoreBarProps) {
  return (
    <XStack height={4} backgroundColor="#1a1a2e" borderRadius={2} overflow="hidden">
      <XStack
        height={4}
        width={`${value}%`}
        backgroundColor={color}
        borderRadius={2}
      />
    </XStack>
  );
}