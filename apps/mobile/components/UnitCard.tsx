import { YStack, XStack, Text, Card } from "tamagui";
import { Unit } from "../types";
import { ScoreBar } from "./ScoreBar";
import { VerdictBadge } from "./VerdictBadge";
import { PeriodCard } from "./PeriodCard";

interface UnitCardProps {
  unit: Unit;
}

export function UnitCard({ unit }: UnitCardProps) {
  const demandColor =
    unit.demand_score >= 70 ? "#00ff87" :
    unit.demand_score >= 45 ? "#c8b400" : "#ff4444";

  return (
    <Card
      backgroundColor="#0a0a18"
      borderWidth={1}
      borderColor="#1e1e3a"
      borderRadius={8}
      padding={20}
      gap={16}
    >
      {/* Header */}
      <XStack justifyContent="space-between" alignItems="flex-start">
        <XStack alignItems="center" gap={10} flex={1}>
          <Text fontSize={28}>{unit.icon}</Text>
          <YStack flex={1}>
            <Text fontSize={13} fontWeight="700" color="#e0e0ff">
              {unit.type}
            </Text>
            <Text fontSize={11} color="#5a5a8a" marginTop={2}>
              {unit.insight}
            </Text>
          </YStack>
        </XStack>
        <VerdictBadge verdict={unit.verdict} />
      </XStack>

      {/* Demand score */}
      <YStack gap={6}>
        <XStack justifyContent="space-between">
          <Text fontSize={10} color="#5a5a8a" letterSpacing={1}>
            DEMAND SCORE
          </Text>
          <Text fontSize={13} fontWeight="700" color={demandColor}>
            {unit.demand_score}/100
          </Text>
        </XStack>
        <ScoreBar value={unit.demand_score} color={demandColor} />
      </YStack>

      {/* Period cards */}
      <XStack gap={12}>
        <PeriodCard label="THIS WEEKEND" data={unit.this_year} />
        <PeriodCard label="NEXT YEAR"    data={unit.next_year} />
      </XStack>
    </Card>
  );
}