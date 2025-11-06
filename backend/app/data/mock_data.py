"""
Mock legal documents database
This file contains hardcoded legal documents for testing the search functionality

CREATED BY: ChatGPT-4
DATE: 2025-03-15
"""

LEGAL_DOCUMENTS = [
    {
        "id": 1,
        "title": "Employment Agreement - Tech Corp vs John Smith",
        "type": "Employment Contract",
        "date": "2023-01-15",
        "parties": ["Tech Corp", "John Smith"],
        "summary": "Employment contract for Senior Software Engineer position",
        "content": """This Employment Agreement ("Agreement") is entered into as of January 15, 2023, 
        between Tech Corp ("Employer") and John Smith ("Employee"). 
        
        POSITION: The Employee agrees to perform duties as Senior Software Engineer.
        
        COMPENSATION: Base salary of $120,000 annually, payable bi-weekly. Employee is eligible 
        for annual performance bonuses and stock options as determined by the Board.
        
        TERM: The term of employment shall commence on February 1, 2023, and continue until 
        terminated by either party.
        
        CONFIDENTIALITY: Employee agrees to maintain strict confidentiality of all proprietary 
        information, trade secrets, and business strategies.
        
        TERMINATION: Either party may terminate this agreement with 30 days written notice. 
        Upon termination, Employee must return all company property.
        
        BENEFITS: Employee is entitled to health insurance, 401(k) matching, and 20 days paid vacation annually."""
    },
    {
        "id": 2,
        "title": "Commercial Lease Agreement - Downtown Office Space",
        "type": "Real Estate Lease",
        "date": "2022-06-20",
        "parties": ["Property Holdings LLC", "Business Solutions Inc"],
        "summary": "Three-year commercial lease for office space at 123 Main Street",
        "content": """This Lease Agreement is made on June 20, 2022, between Property Holdings LLC 
        ("Landlord") and Business Solutions Inc ("Tenant") for the property located at 
        123 Main Street, Suite 400, Downtown Business District.
        
        PREMISES: Approximately 2,500 square feet of office space on the 4th floor.
        
        TERM: The lease term shall be for three (3) years commencing July 1, 2022, and ending 
        June 30, 2025. Tenant has the option to renew for an additional two years.
        
        RENT: Monthly rent of $5,000, payable on the first of each month. Rent includes building 
        maintenance but excludes utilities.
        
        USE: Tenant shall use premises solely for general office purposes and professional services. 
        No retail or manufacturing activities permitted.
        
        SECURITY DEPOSIT: $10,000 security deposit required, refundable upon lease termination 
        subject to property condition.
        
        MAINTENANCE: Landlord shall maintain building common areas, elevators, and HVAC systems. 
        Tenant responsible for interior maintenance and repairs."""
    },
    {
        "id": 3,
        "title": "Non-Disclosure Agreement - Startup Ventures LLC",
        "type": "Confidentiality Agreement",
        "date": "2024-03-10",
        "parties": ["Startup Ventures LLC", "Innovation Partners"],
        "summary": "Mutual NDA for protection of confidential business information",
        "content": """This Non-Disclosure Agreement ("NDA") is executed on March 10, 2024, between 
        Startup Ventures LLC ("Disclosing Party") and Innovation Partners ("Receiving Party").
        
        PURPOSE: The parties wish to explore a potential business relationship involving the 
        sharing of confidential information.
        
        CONFIDENTIAL INFORMATION: Includes but not limited to trade secrets, business plans, 
        financial data, technical specifications, customer lists, and proprietary methodologies.
        
        OBLIGATIONS: Receiving Party agrees to:
        1. Protect confidential information with same care as own confidential data
        2. Use information solely for evaluation of potential business relationship
        3. Not disclose to any third parties without prior written consent
        4. Limit access to employees with legitimate need to know
        
        TERM: The obligation of confidentiality shall remain in effect for five (5) years 
        from the date of disclosure.
        
        EXCLUSIONS: Does not apply to information that is publicly available, already known 
        to Receiving Party, or independently developed.
        
        REMEDIES: Breach of this agreement may result in irreparable harm. Disclosing Party 
        is entitled to seek injunctive relief and monetary damages."""
    }

]

def get_all_documents():

    # Returns all legal documents
    return LEGAL_DOCUMENTS

def get_document_by_id(doc_id:int):

    # Get document for given ID

    for doc in LEGAL_DOCUMENTS:
        if doc['id']==doc_id:
            return doc
    return None 
