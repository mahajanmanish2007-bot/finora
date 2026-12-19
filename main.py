import csv
import io
import re
from datetime import date
from typing import Optional

from fastapi import FastAPI, File, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

app = FastAPI(title="Finora API", version="1.0.0")
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173", "*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class LoginRequest(BaseModel):
    email: str
    password: str


class SimulatorRequest(BaseModel):
    balance: float = 80000
    purchase: float = 12000
    emi: float = 0


class ChatRequest(BaseModel):
    message: str


@app.get("/api/health")
def health():
    return {"status": "ok", "service": "Finora API"}


@app.post("/api/auth/login")
def login(payload: LoginRequest):
    if not payload.email or len(payload.password) < 4:
        return {"success": False, "message": "Enter a valid email and password"}
    return {"success": True, "token": "demo-token", "user": {"name": "Manish", "email": payload.email}}


@app.get("/api/dashboard")
def dashboard():
    return {
        "balance": 80000,
        "netWorth": 482400,
        "monthlyIncome": 89500,
        "monthlySpend": 51860,
        "savingsRate": 32.6,
        "healthScore": 82,
        "updatedAt": date.today().isoformat(),
    }


def categorize(description: str) -> str:
    text = description.lower()
    if re.search(r"salary|credit|income|refund", text):
        return "Income"
    if re.search(r"zomato|swiggy|restaurant|cafe|coffee|snacks", text):
        return "Food"
    if re.search(r"uber|ola|metro|rail|bus|travel", text):
        return "Travel"
    if re.search(r"rent|electric|utility|mobile|broadband", text):
        return "Bills"
    if re.search(r"netflix|spotify|subscription|entertainment", text):
        return "Entertainment"
    return "Uncategorized"


@app.post("/api/transactions/import")
async def import_transactions(file: UploadFile = File(...)):
    if not file.filename.lower().endswith(".csv"):
        return {"success": False, "error": "Only CSV files are supported."}
    content = (await file.read()).decode("utf-8-sig")
    rows = [row for row in csv.reader(io.StringIO(content)) if any(cell.strip() for cell in row)]
    if len(rows) < 2:
        return {"success": False, "error": "CSV has no transaction rows."}
    headers = [header.strip().lower() for header in rows[0]]
    description_index = next((i for i, h in enumerate(headers) if re.search(r"description|merchant|narration|particular|transaction", h)), None)
    amount_index = next((i for i, h in enumerate(headers) if re.search(r"amount|debit|credit", h)), None)
    if description_index is None or amount_index is None:
        return {"success": False, "error": "Expected columns: description and amount."}
    transactions = []
    for fields in rows[1:]:
        if description_index >= len(fields) or amount_index >= len(fields):
            continue
        description = fields[description_index].strip()
        try:
            amount = float(fields[amount_index].replace(",", "").replace("₹", "").strip())
        except ValueError:
            continue
        if not description:
            continue
        transactions.append({
            "description": description,
            "category": categorize(description),
            "amount": amount,
        })
    if not transactions:
        return {"success": False, "error": "No valid transaction rows found."}
    return {"success": True, "count": len(transactions), "transactions": transactions}


@app.get("/api/transactions")
def transactions():
    return [
        {"description": "Zomato", "category": "Food", "amount": -650},
        {"description": "Uber", "category": "Travel", "amount": -380},
        {"description": "Salary", "category": "Income", "amount": 58000},
        {"description": "Ramesh Kumar", "category": "Uncategorized", "amount": -250},
    ]


@app.get("/api/predictions/cashflow")
def cashflow():
    return {
        "today": 80000,
        "dec28": 1200,
        "jan15": 36800,
        "incomeExpected": 58000,
        "recurringBills": 21318,
        "dailySpendEstimate": 15500,
    }


@app.get("/api/recurring")
def recurring():
    return [
        {"name": "HDFC Rent", "amount": 18000, "due": "1st"},
        {"name": "Netflix", "amount": 199, "due": "5th"},
        {"name": "Airtel", "amount": 719, "due": "18th"},
        {"name": "LIC premium", "amount": 2400, "due": "24th"},
    ]


@app.post("/api/simulator")
def simulator(payload: SimulatorRequest):
    projected = max(0, payload.balance - payload.purchase - payload.emi)
    return {
        "projectedBalance": projected,
        "warning": projected < 20000,
        "message": "Caution: this scenario may go below your safe balance." if projected < 20000 else "This scenario remains within your safe balance.",
    }


@app.post("/api/chat")
def chat(payload: ChatRequest):
    text = payload.message.lower()
    if "save" in text:
        answer = "Dining and subscriptions are the strongest demo savings opportunities. A reasonable first target is ₹3,400 per month."
    elif "forecast" in text:
        answer = "The demo forecast reaches a low point of ₹1,200 around Dec 28 and recovers after expected income."
    elif "recurring" in text:
        answer = "Recurring items include rent, Netflix, Airtel recharge, and LIC insurance."
    else:
        answer = "I can help with spending categories, forecasts, recurring payments, and affordability. Please ask one of those topics."
    return {"answer": answer}


class FraudRequest(BaseModel):
    value: str


@app.post("/api/fraud/scan")
def fraud_scan(payload: FraudRequest):
    value = payload.value.strip().lower()
    suspicious = any(token in value for token in ("unknown", "urgent", "gift", "prize", "otp", "lottery"))
    if suspicious:
        return {"risk": "high", "safe": False, "reasons": ["Suspicious or urgent language detected"], "message": "High-risk — do not proceed until independently verified."}
    return {"risk": "low", "safe": True, "reasons": [], "message": "No obvious demo fraud signals; verify the receiver independently."}
