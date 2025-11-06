//Defined types for different API responses and requests

export interface DocumentResult{
  id: number;
  title: string;
  type: string;
  date: string;
  parties: string[];
  summary: string;
  content: string;
  relevance_score: number;
}

export interface SearchQuery{
    query: string;
}

export interface SearchResponse {
  success: boolean;
  query: string;
  total_found: number;
  results: DocumentResult[];
  processing_time: number;
}


export interface ErrorDetail {
  loc: (string | number)[];
  msg: string;
  type: string;
}

export interface ErrorResponse {
  detail: ErrorDetail[] | string;
}