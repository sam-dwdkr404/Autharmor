from fastapi import FastAPI, HTTPException, Depends, Request
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from datetime import datetime, timedelta
from typing import List
import models
from security import detector
from pydantic import BaseModel

app = FastAPI(title="AuthArmor API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

def get_db():
    db = models.SessionLocal()
    try:
        yield db
    finally:
        db.close()

class LoginRequest(BaseModel):
    username: str
    password: str

class AttackRequest(BaseModel):
    target_username: str
    attack_type: str
    intensity: int = 5

@app.post("/login")
async def login(request: Request, login_data: LoginRequest, db: Session = Depends(get_db)):
    ip = request.client.host
    user_agent = request.headers.get("user-agent", "")
    timestamp = datetime.utcnow()
    
    # Calculate threat score
    threat_score, reasons = detector.calculate_threat_score(
        ip, login_data.username, user_agent, timestamp
    )
    
    # Check if should block
    should_block = detector.should_block(ip, threat_score)
    
    # Simulate login logic (demo purposes)
    success = login_data.username == "admin" and login_data.password == "password123"
    
    if not success:
        detector.record_failed_attempt(ip, timestamp)
    
    # Record attempt
    attempt = models.LoginAttempt(
        username=login_data.username,
        ip_address=ip,
        user_agent=user_agent,
        timestamp=timestamp,
        success=success,
        blocked=should_block,
        threat_score=threat_score,
        reason="; ".join(reasons)
    )
    db.add(attempt)
    db.commit()
    
    if should_block:
        raise HTTPException(status_code=429, detail="IP blocked due to suspicious activity")
    
    return {
        "success": success,
        "threat_score": threat_score,
        "blocked": should_block,
        "message": "Login successful" if success else "Invalid credentials"
    }

@app.get("/dashboard/stats")
async def get_dashboard_stats(db: Session = Depends(get_db)):
    # Last 24 hours stats
    since = datetime.utcnow() - timedelta(hours=24)
    
    total_attempts = db.query(models.LoginAttempt).filter(
        models.LoginAttempt.timestamp > since
    ).count()
    
    blocked_attempts = db.query(models.LoginAttempt).filter(
        models.LoginAttempt.timestamp > since,
        models.LoginAttempt.blocked == True
    ).count()
    
    high_threat = db.query(models.LoginAttempt).filter(
        models.LoginAttempt.timestamp > since,
        models.LoginAttempt.threat_score > 50
    ).count()
    
    return {
        "total_attempts": total_attempts,
        "blocked_attempts": blocked_attempts,
        "high_threat_attempts": high_threat,
        "blocked_ips": len(detector.blocked_ips)
    }

@app.get("/dashboard/recent-attempts")
async def get_recent_attempts(db: Session = Depends(get_db)):
    attempts = db.query(models.LoginAttempt).order_by(
        models.LoginAttempt.timestamp.desc()
    ).limit(50).all()
    
    return [{
        "id": attempt.id,
        "username": attempt.username,
        "ip_address": attempt.ip_address,
        "timestamp": attempt.timestamp.isoformat(),
        "success": attempt.success,
        "blocked": attempt.blocked,
        "threat_score": attempt.threat_score,
        "reason": attempt.reason
    } for attempt in attempts]

@app.post("/simulate-attack")
async def simulate_attack(attack: AttackRequest, db: Session = Depends(get_db)):
    """Simulate different types of attacks for demo"""
    results = []
    
    for i in range(attack.intensity):
        fake_ip = f"192.168.1.{100 + i}"
        timestamp = datetime.utcnow()
        
        if attack.attack_type == "brute_force":
            username = attack.target_username
            threat_score = 60 + (i * 5)  # Escalating threat
        elif attack.attack_type == "credential_stuffing":
            username = f"user{i}@email.com"
            threat_score = 45 + (i * 3)
        else:  # bot_attack
            username = attack.target_username
            threat_score = 80
            
        attempt = models.LoginAttempt(
            username=username,
            ip_address=fake_ip,
            user_agent="AttackBot/1.0" if attack.attack_type == "bot_attack" else "Mozilla/5.0",
            timestamp=timestamp,
            success=False,
            blocked=threat_score > 70,
            threat_score=threat_score,
            reason=f"Simulated {attack.attack_type}"
        )
        db.add(attempt)
        results.append(f"Simulated attack {i+1}")
    
    db.commit()
    return {"message": f"Simulated {attack.intensity} {attack.attack_type} attempts", "results": results}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)