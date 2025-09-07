from datetime import datetime, timedelta
from collections import defaultdict
import re

class ThreatDetector:
    def __init__(self):
        self.failed_attempts = defaultdict(list)  # IP -> [timestamps]
        self.blocked_ips = set()
        
    def calculate_threat_score(self, ip, username, user_agent, timestamp):
        score = 0
        reasons = []
        
        # Check failed attempts from this IP
        recent_fails = [t for t in self.failed_attempts[ip] 
                       if timestamp - t < timedelta(minutes=5)]
        
        if len(recent_fails) > 5:
            score += 50
            reasons.append("High failure rate")
            
        if len(recent_fails) > 10:
            score += 30
            reasons.append("Brute force pattern")
            
        # Check for bot patterns
        bot_patterns = ['bot', 'crawler', 'spider', 'scraper']
        if any(pattern in user_agent.lower() for pattern in bot_patterns):
            score += 40
            reasons.append("Bot user agent")
            
        # Check for suspicious timing (too fast)
        if len(recent_fails) > 0:
            time_diff = (timestamp - recent_fails[-1]).total_seconds()
            if time_diff < 1:  # Less than 1 second between attempts
                score += 30
                reasons.append("Automated timing")
        
        return min(score, 100), reasons
    
    def should_block(self, ip, threat_score):
        if threat_score > 70:
            self.blocked_ips.add(ip)
            return True
        return ip in self.blocked_ips
    
    def record_failed_attempt(self, ip, timestamp):
        self.failed_attempts[ip].append(timestamp)
        # Keep only recent attempts
        cutoff = timestamp - timedelta(hours=1)
        self.failed_attempts[ip] = [t for t in self.failed_attempts[ip] if t > cutoff]

detector = ThreatDetector()