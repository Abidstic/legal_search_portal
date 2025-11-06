from fastapi import APIRouter,HTTPException
import time
from app.data.mock_data import get_all_documents, get_document_by_id
from app.models.schemas import SearchQuery, SearchResponse, DocumentResult, ErrorResponse
from app.services.search import search_documents

router = APIRouter()

# endpoint to fetch all documents
@router.get("/documents",response_model=list[DocumentResult])
async def get_all_docs():

    documents = get_all_documents()

    if not documents:
        raise HTTPException(status_code=404, detail="No documents found")
    return [DocumentResult(**{**doc, 'relevance_score': 1.0}) for doc in documents]


# endpoint to search documents based on query
@router.post("/search",response_model=SearchResponse)
async def search_doc(query:SearchQuery):

    start_time = time.time()
    
    results =  search_documents(query.query)
    
    document_results = [DocumentResult(**doc) for doc in results]
    
    processing_time = time.time() - start_time
    
    return SearchResponse(
        success=True,
        query=query.query,
        total_found=len(document_results),
        results=document_results,
        processing_time=processing_time
    )

#end point to fetch document by id
@router.get("/documents/{doc_id}", response_model=DocumentResult)
async def get_doc_by_id(doc_id:int):

    document= get_document_by_id(doc_id)

    if document is None:
        raise HTTPException(status_code=404, detail="Document not found")

    document['relevance_score']=1.0
    return DocumentResult(**document)