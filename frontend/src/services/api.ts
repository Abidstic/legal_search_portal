import axios from 'axios';
import type { SearchQuery, SearchResponse, DocumentResult } from '../types';

// Base URL for the API
const API_BASE_URL= import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8001/api';

// create an axios instance
const apiClient =axios.create({
    baseURL: API_BASE_URL,
    headers:{
        'Content-Type':'application/json',
    },
});


//function to get all documents
export const getAllDocuments= async(): Promise <DocumentResult[]>=>{
try {
    const response = await apiClient.get<DocumentResult[]>('/documents');
    return response.data;
    
} catch (error) {
    if(axios.isAxiosError(error)) {
      throw new Error(error.response?.data?.detail || error.message || 'Error fetching documents');
    }
    throw new Error('An unexpected error occurred');
}
}

//function to search documents by query
export const searchDocuments= async (query:string):Promise<SearchResponse>=>{

    try {
        const requestBody:SearchQuery={query};
        const response = await apiClient.post<SearchResponse>('/search',requestBody);
        return response.data;
    } catch (error) {
       if (axios.isAxiosError(error)) {
      throw new Error(error.response?.data?.detail || error.message || 'No Documents found');
    }
    throw new Error('An unexpected error occurred');
        
    }
};

//function to get document by ID
export const getDocumentById= async (docId:number):Promise<DocumentResult>=>{

    try {
        const response = await apiClient.get<DocumentResult>(`/documents/${docId}`);
        return response.data;
        
    } catch (error) {
         if (axios.isAxiosError(error)) {
      throw new Error(error.response?.data?.detail || error.message || 'Document not found');
    }
    throw new Error('An unexpected error occurred');
        
    }
};
