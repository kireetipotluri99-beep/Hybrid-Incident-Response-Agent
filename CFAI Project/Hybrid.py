

import time
import random



INCIDENT_RULES = {
    "malware": {
        "severity": "High",
        "actions": [
            "Isolate infected system",
            "Run antivirus scan",
            "Block malicious IP",
            "Notify security team"
        ]
    },

    "phishing": {
        "severity": "Medium",
        "actions": [
            "Block phishing email",
            "Reset affected passwords",
            "Warn employees",
            "Enable email filtering"
        ]
    },

    "ddos": {
        "severity": "Critical",
        "actions": [
            "Enable traffic filtering",
            "Block attacker IPs",
            "Activate backup servers",
            "Notify ISP"
        ]
    },

    "unauthorized_access": {
        "severity": "High",
        "actions": [
            "Lock compromised account",
            "Review login logs",
            "Enable MFA",
            "Notify administrator"
        ]
    }
}


class DetectionEngine:

    def detect(self, log):

        print("\n[DETECTION ENGINE]")
        lower_log = log.lower()

        malware_keywords = [
            "virus",
            "trojan",
            "malware",
            "ransomware",
            "worm",
        ]
        phishing_keywords = [
            "fake email",
            "phishing",
            "password scam",
            "credential theft",
            "suspicious email",
        ]
        ddos_keywords = [
            "high traffic",
            "traffic flood",
            "ddos",
            "network overload",
            "packet flood",
        ]
        access_keywords = [
            "unknown login",
            "unauthorized",
            "failed login",
            "suspicious login",
            "brute force",
        ]

        if any(keyword in lower_log for keyword in malware_keywords):
            return "malware"
        elif any(keyword in lower_log for keyword in phishing_keywords):
            return "phishing"
        elif any(keyword in lower_log for keyword in ddos_keywords):
            return "ddos"
        elif any(keyword in lower_log for keyword in access_keywords):
            return "unauthorized_access"
        else:
            return "normal"



class ReasoningEngine:

    def analyze(self, incident):

        print("\n[REASONING ENGINE]")

        if incident in INCIDENT_RULES:

            severity = INCIDENT_RULES[incident]["severity"]

            print(f"Reasoning Trace:")
            print(f"- Incident Type Detected : {incident}")
            print(f"- Matched Rule Severity : {severity}")

            return severity

        return "Low"



class PlanningEngine:

    def generate_plan(self, incident):

        print("\n[PLANNING ENGINE]")

        if incident in INCIDENT_RULES:

            actions = INCIDENT_RULES[incident]["actions"]

            print("Generated Response Plan:")

            for step, action in enumerate(actions, start=1):
                print(f"{step}. {action}")

            return actions

        return ["Monitor system"]



class DecisionEngine:

    def choose_action(self, severity, actions):

        print("\n[DECISION ENGINE]")

        if severity == "Critical":
            decision = actions[0]

        elif severity == "High":
            decision = actions[0]

        elif severity == "Medium":
            decision = actions[1]

        else:
            decision = "Monitor system"

        print(f"Chosen Action : {decision}")

        return decision



class ResponseExecutor:

    def execute(self, action):

        print("\n[EXECUTION ENGINE]")

        print(f"Executing Action -> {action}")

        time.sleep(2)

        print("Action Completed Successfully.")



class HybridIncidentResponseAgent:

    def __init__(self):

        self.detector = DetectionEngine()
        self.reasoner = ReasoningEngine()
        self.planner = PlanningEngine()
        self.decision_maker = DecisionEngine()
        self.executor = ResponseExecutor()

    def process_incident(self, log):

        print("\n===================================")
        print(" HYBRID INCIDENT RESPONSE AGENT ")
        print("===================================")

        print(f"\nIncoming Log : {log}")

        incident = self.detector.detect(log)

        if incident == "normal":
            print("\nNo threat detected.")
            return

        print(f"Detected Incident : {incident}")

        severity = self.reasoner.analyze(incident)

        actions = self.planner.generate_plan(incident)

        final_action = self.decision_maker.choose_action(
            severity,
            actions
        )

        self.executor.execute(final_action)

        print("\nIncident Response Completed.")



if __name__ == "__main__":

    agent = HybridIncidentResponseAgent()

    sample_logs = [
        "System infected with virus activity",
        "User received fake email asking password",
        "Server experiencing high traffic attack",
        "Unknown login detected from another country"
    ]

    log = random.choice(sample_logs)

    agent.process_incident(log)