import sys
import json

def predict_risk(turbidity, pH):
    try:
        turbidity = float(turbidity)
        pH = float(pH)
    except:
        return "Unknown"

    if turbidity > 5 or pH < 6.5 or pH > 8.5:
        return "High"
    elif turbidity > 2:
        return "Medium"
    else:
        return "Low"

if __name__ == "__main__":
    if len(sys.argv) < 3:
        print(json.dumps({"error": "Missing parameters"}))
    else:
        turbidity = sys.argv[1]
        pH = sys.argv[2]
        risk = predict_risk(turbidity, pH)
        print(json.dumps({"risk": risk}))
