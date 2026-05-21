export type ConfidenceStatus =
  | 'CONFIRMED'
  | 'PARTIALLY_CONFIRMED'
  | 'UNVERIFIED'
  | 'CONTRADICTED'
  | 'OUTDATED';

export type ConnectionStatus = 'connected' | 'pending' | 'error' | 'not_configured';

export interface DataSource {
  id: string;
  name: string;
  status: ConnectionStatus;
  lastSync: string | null;
  description: string;
}

export interface KPI {
  id: string;
  label: string;
  value: string;
  delta: number;
  deltaLabel: string;
  source: string;
  confidence: ConfidenceStatus;
}

export interface MissingInfo {
  id: string;
  description: string;
  priority: 'high' | 'medium' | 'low';
}

export interface NextAction {
  id: string;
  label: string;
  reasoning: string;
  sourceArea: string;
  confidence: ConfidenceStatus;
}

export interface ProjectArea {
  slug: string;
  name: string;
  progress: number;
  confidence: ConfidenceStatus;
  missingInfoCount: number;
  nextAction: string;
  signals: string[];
  missingInfo: MissingInfo[];
}

export interface IntelligenceEntry {
  id: string;
  date: string;
  source: string;
  topic: string;
  facts: string[];
  confidence: ConfidenceStatus;
  relevance: 'high' | 'medium' | 'low';
  affectedArea: string;
  missingInfo: string[];
  nextAction: string;
  status: 'raw' | 'partial' | 'confirmed' | 'contradicted' | 'outdated';
}
