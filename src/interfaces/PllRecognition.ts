export interface PllCase {
  // omitted for sections that have no numbered cases
  title?: string;
  points: string[];
}

export interface PllSection {
  title: string;
  cases: PllCase[];
}
