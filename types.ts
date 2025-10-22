
export enum Verdict {
  SAFE = 'SAFE',
  MALICIOUS = 'MALICIOUS',
  SUSPICIOUS = 'SUSPICIOUS',
}

export interface AnalysisResult {
  verdict: Verdict;
  explanation: string;
  threats: string[];
}
