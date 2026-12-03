import { YStack, Text } from "tamagui";
import { UnitData } from "../types";
import { StatRow } from "./StatRow";

interface PeriodCardProps {
  label: string;
  data: UnitData;
}

export function PeriodCard({ label, data }: PeriodCardProps) {
  const occupancyColor =
    data.occupancy_rate >= 70 ? "#00ff87" :
    data.occupancy_rate >= 45 ? "#c8b400" : "#ff4444";

  return (
    <YStack
      flex={1}
      backgroundColor="#060612"
      borderWidth={1}
      borderColor="#131326"
      borderRadius={6}
      padding={12}
      gap={6}
    >
      <Text fontSize={9} color="#3a3a6a" letterSpacing={1} marginBottom={4}>
        {label}
      </Text>
      <StatRow label="Listed"    value={data.total_listed}        color="#8888bb" />
      <StatRow label="Booked"    value={data.booked_count}        color="#ff6b6b" />
      <StatRow label="Available" value={data.available_count}     color="#00e5cc" />
      <StatRow label="Occupancy" value={`${data.occupancy_rate}%`} color={occupancyColor} />
    </YStack>
  );
}