import { useState } from 'react';
import { YStack, XStack, Text, Input, Button, ScrollView, Card, Separator } from 'tamagui';
import { MarketResult } from '../types';
import { UnitCard } from '../components/UnitCard';
import { MetaTag } from '../components/MetaTag';

  const LOADING_PHASES = [
    "Connecting to market data sources...",
    "Identifying unit types...",
    "Scanning rental platforms...",
    "Simulating consumer searches...",
    "Analyzing this weekend's availability...",
    "Projecting next year's supply...",
    "Computing demand scores...",
    "Generating market report...",
  ];

  export function HomeScreen() {
    const [location, setLocation]     = useState("");
    const [idea, setIdea]             = useState("");
    const [loading, setLoading]       = useState(false);
    const [phaseIndex, setPhaseIndex] = useState(0);
    const [result, setResult]         = useState<MarketResult | null>(null);
    const [error, setError]           = useState<string | null>(null);
  
    const analyze = async () => {
      if (!location.trim() || !idea.trim()) return;
      setLoading(true);
      setResult(null);
      setError(null);
      setPhaseIndex(0);
  
      const timer = setInterval(() => {
        setPhaseIndex(i => (i < LOADING_PHASES.length - 1 ? i + 1 : i));
      }, 2000);
  
      try {
        // const response = await fetch("http://localhost:3000/api/analyze", {
          const response = await fetch("http://172.20.10.2:3000/api/analyze", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ location, idea }),
        });
  
        if (!response.ok) throw new Error(`API error: ${response.status}`);
        const data = await response.json();
        setResult(data);
      } catch (e: any) {
        setError(e.message);
      } finally {
        clearInterval(timer);
        setLoading(false);
      }
    };
  
    return (
      <ScrollView backgroundColor="#04040f" flex={1}>
        <YStack paddingHorizontal={24} paddingTop={64} paddingBottom={80} gap={24}>
  
          {/* Header */}
          <YStack gap={12} paddingBottom={24} borderBottomWidth={1} borderBottomColor="#0e0e22">
            <XStack alignItems="center" gap={8}>
              <YStack width={8} height={8} borderRadius={4} backgroundColor="#00ff87" />
              <Text fontSize={10} color="#3a3a6a" letterSpacing={2}>
                MARKET INTELLIGENCE
              </Text>
            </XStack>
            <Text fontSize={32} fontWeight="300" color="#e0e0ff" lineHeight={38}>
              Is your business idea{" "}
              <Text fontSize={32} fontWeight="600" color="#00ff87">
                worth the investment?
              </Text>
            </Text>
            <Text fontSize={14} color="#5a5a8a" lineHeight={22}>
              Enter your location and idea. The AI will scan rental marketplaces and surface supply/demand data across unit types.
            </Text>
          </YStack>
  
          {/* Inputs */}
          <YStack gap={16}>
            <YStack gap={8}>
              <Text fontSize={9} color="#3a3a6a" letterSpacing={2}>YOUR LOCATION</Text>
              <Input
                value={location}
                onChangeText={setLocation}
                placeholder="e.g. New York City, NY"
                placeholderTextColor="$gray6"
                backgroundColor="#07071a"
                borderColor="#1e1e3a"
                borderWidth={1}
                borderRadius={6}
                padding={14}
                fontSize={14}
                color="#e0e0ff"
                disabled={loading}
              />
            </YStack>
  
            <YStack gap={8}>
              <Text fontSize={9} color="#3a3a6a" letterSpacing={2}>BUSINESS IDEA</Text>
              <Input
                value={idea}
                onChangeText={setIdea}
                placeholder="e.g. Buy an RV to rent out on RVShare"
                placeholderTextColor="$gray10"
                backgroundColor="#07071a"
                borderColor="#1e1e3a"
                borderWidth={1}
                borderRadius={6}
                padding={14}
                fontSize={14}
                color="#e0e0ff"
                disabled={loading}
                multiline
              />
            </YStack>
  
            <Button
              onPress={analyze}
              disabled={loading || !location.trim() || !idea.trim()}
              backgroundColor={loading ? "#07071a" : "#00ff87"}
              borderWidth={loading ? 1 : 0}
              borderColor="#1e1e3a"
              borderRadius={6}
              paddingVertical={14}
              pressStyle={{ opacity: 0.8 }}
            >
              <Text
                fontWeight="700"
                fontSize={13}
                letterSpacing={1}
                color={loading ? "#3a3a6a" : "#04040f"}
              >
                {loading ? LOADING_PHASES[phaseIndex] : "ANALYZE MARKET →"}
              </Text>
            </Button>
          </YStack>
  
          {/* Error */}
          {error && (
            <YStack
              backgroundColor="#1a0606"
              borderWidth={1}
              borderColor="#3a1010"
              borderRadius={6}
              padding={12}
            >
              <Text fontSize={11} color="#ff6b6b">Error: {error}</Text>
            </YStack>
          )}
  
          {/* Results */}
          {result && (
            <YStack gap={24}>
              <Separator borderColor="#0e0e22" />
  
              <XStack flexWrap="wrap" gap={8}>
                <MetaTag label="MARKET"       value={result.location} />
                <MetaTag label="THIS WEEKEND" value={result.this_weekend} />
                <MetaTag label="NEXT YEAR"    value={result.next_year_weekend} />
                <MetaTag label="SOURCES"      value={result.platforms?.join(", ")} />
              </XStack>
  
              <YStack
                backgroundColor="#070714"
                borderWidth={1}
                borderColor="#1a1a3a"
                borderLeftWidth={3}
                borderLeftColor="#00ff87"
                borderRadius={6}
                padding={16}
              >
                <Text fontSize={13} color="#a0a0cc" lineHeight={22}>
                  {result.summary}
                </Text>
              </YStack>
  
              <YStack gap={16}>
                {result.units
                  ?.sort((a, b) => b.demand_score - a.demand_score)
                  .map(unit => (
                    <UnitCard key={unit.type} unit={unit} />
                  ))}
              </YStack>
  
              <Text fontSize={9} color="#2a2a4a" letterSpacing={1} lineHeight={16}>
                * Estimates based on AI market analysis. Validate with direct platform research before investing.
              </Text>
            </YStack>
          )}
        </YStack>
      </ScrollView>
    );
  }
  