import { XStack, Text } from "tamagui";


const VERDICT_COLORS: Record<string, { border: string; text: string; bg: string }> = {
    "GREAT IDEA": { border: "#00ff87", text: "#00ff87", bg: "#0d2b1a" },
    "GOOD IDEA":        { border: "#00e5cc", text: "#00e5cc", bg: "#0d2020" },
    "NEUTRAL":    { border: "#c8b400", text: "#c8b400", bg: "#1a1a0d" },
    "AVOID":      { border: "#ff4444", text: "#ff4444", bg: "#2b0d0d" },
  };

  interface VerdictBadgeProps {
    verdict: string;
  }

  export function VerdictBadge({ verdict }: VerdictBadgeProps) {
    const c = VERDICT_COLORS[verdict] || VERDICT_COLORS["NEUTRAL"];
    return (
      <XStack
        paddingHorizontal={8}
        paddingVertical={3}
        borderRadius={2}
        borderWidth={1}
        borderColor={c.border}
        backgroundColor={c.bg}
      >
        <Text fontSize={9} fontWeight="700" letterSpacing={1} color={c.text}>
          {verdict}
        </Text>
      </XStack>
    );
  }