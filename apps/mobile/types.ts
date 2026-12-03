export interface UnitData {
    total_listed: number;
    booked_count: number;
    available_count: number;
    occupancy_rate: number;
  }
  
  export interface Unit {
    type: string;
    icon: string;
    this_year: UnitData;
    next_year: UnitData;
    demand_score: number;
    verdict: "STRONG BUY" | "BUY" | "NEUTRAL" | "AVOID";
    insight: string;
  }
  
  export interface MarketResult {
    business: string;
    location: string;
    platforms: string[];
    this_weekend: string;
    next_year_weekend: string;
    units: Unit[];
    summary: string;
  }