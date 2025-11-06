from typing import List
from app.data.mock_data import get_all_documents, get_document_by_id
from app.core.config import settings

# calculate relevance scrore based on query and document content

def calculate_relevance_score(query: str, document: dict) -> float:
    
    query_words = query.lower().split()
    
    if not query_words:
        return 0.0
    
    searchable_text = (
        document.get('title', "") + " " +
        document.get('summary', "") + " " +
        document.get('content', "")
    ).lower()
    
    match_count = 0
    for word in query_words:
        if word in searchable_text:
            match_count += 1
    
    score = match_count / len(query_words)
    
    title_text = document.get('title', "").lower()
    title_matches = sum(1 for word in query_words if word in title_text)
    
    if title_matches > 0:
        title_bonus = (title_matches / len(query_words)) * 0.2
        score = min(1.0, score + title_bonus)
    
    return round(score, 2)


# search_documents and return results sorted by relevance score
def search_documents(query: str) -> List[dict]:

    all_documents = get_all_documents()
    
    docs_with_scores = []
    
    for doc in all_documents:
        score = calculate_relevance_score(query, doc)
        
        if score >= settings.MIN_RELEVANCE_SCORE:
            doc_copy = doc.copy()
            doc_copy['relevance_score'] = score
            docs_with_scores.append(doc_copy)
    
    docs_with_scores.sort(key=lambda x: x['relevance_score'], reverse=True)
    
    return docs_with_scores[:settings.MAX_RESULTS]