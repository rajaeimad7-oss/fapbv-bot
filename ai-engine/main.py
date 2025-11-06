from fastapi import FastAPI
from pydantic import BaseModel
app = FastAPI()

class Payload(BaseModel):
    symbol: str
    ohlcv: list = []

@app.get('/health')
def health():
    return {'status':'ok'}

@app.post('/infer')
def infer(p: Payload):
    # Dummy inference: always return HOLD
    return {'symbol': p.symbol, 'signal': 'HOLD', 'confidence': 0.42, 'reason': 'baseline-model'}
