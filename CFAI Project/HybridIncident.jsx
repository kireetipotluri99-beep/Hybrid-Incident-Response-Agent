import React, { useState } from "react";

export default function HybridIncidentResponseAgent() {
  const incidentRules = {
    malware: {
      severity: "High",
      actions: [
        "Isolate infected system",
        "Run antivirus scan",
        "Block malicious IP",
        "Notify security team",
      ],
    },
    phishing: {
      severity: "Medium",
      actions: [
        "Block phishing email",
        "Reset affected passwords",
        "Warn employees",
        "Enable email filtering",
      ],
    },
    ddos: {
      severity: "Critical",
      actions: [
        "Enable traffic filtering",
        "Block attacker IPs",
        "Activate backup servers",
        "Notify ISP",
      ],
    },
    unauthorized_access: {
      severity: "High",
      actions: [
        "Lock compromised account",
        "Review login logs",
        "Enable MFA",
        "Notify administrator",
      ],
    },
  };

  const [logInput, setLogInput] = useState("");
  const [result, setResult] = useState(null);

  const detectIncident = (log) => {
    const lowerLog = log.toLowerCase();

    const malwareKeywords = [
      "virus",
      "trojan",
      "malware",
      "ransomware",
      "worm",
    ];

    const phishingKeywords = [
      "fake email",
      "phishing",
      "password scam",
      "credential theft",
      "suspicious email",
    ];

    const ddosKeywords = [
      "high traffic",
      "traffic flood",
      "ddos",
      "network overload",
      "packet flood",
    ];

    const accessKeywords = [
      "unknown login",
      "unauthorized",
      "failed login",
      "suspicious login",
      "brute force",
    ];

    if (malwareKeywords.some((word) => lowerLog.includes(word))) {
      return "malware";
    }

    if (phishingKeywords.some((word) => lowerLog.includes(word))) {
      return "phishing";
    }

    if (ddosKeywords.some((word) => lowerLog.includes(word))) {
      return "ddos";
    }

    if (accessKeywords.some((word) => lowerLog.includes(word))) {
      return "unauthorized_access";
    }

    return "normal";
  };

  const handleAnalyze = () => {
    if (!logInput.trim()) {
      alert("Enter a log message first.");
      return;
    }

    const incident = detectIncident(logInput);

    if (incident === "normal") {
      setResult({
        incident: "No Threat Detected",
        severity: "Low",
        actions: ["Monitor system"],
        decision: "No action required",
      });
      return;
    }

    const severity = incidentRules[incident].severity;
    const actions = incidentRules[incident].actions;

    let decision = "Monitor system";

    if (severity === "Critical" || severity === "High") {
      decision = actions[0];
    } else if (severity === "Medium") {
      decision = actions[1];
    }

    setResult({
      incident,
      severity,
      actions,
      decision,
    });
  };

  const getSeverityColor = (severity) => {
    switch (severity) {
      case "Critical":
        return "bg-red-600";
      case "High":
        return "bg-orange-500";
      case "Medium":
        return "bg-yellow-500 text-black";
      default:
        return "bg-green-600";
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white p-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10">
          <h1 className="text-4xl md:text-5xl font-bold mb-3">
            Hybrid Incident Response Agent
          </h1>
          <p className="text-slate-400 text-lg">
            AI-Based Cybersecurity Incident Detection and Response System
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-slate-900 rounded-3xl p-6 shadow-2xl border border-slate-800">
            <h2 className="text-2xl font-semibold mb-4">
              Incident Log Input
            </h2>

            <textarea
              value={logInput}
              onChange={(e) => setLogInput(e.target.value)}
              placeholder="Example: Server experiencing high traffic attack"
              className="w-full h-56 bg-slate-800 border border-slate-700 rounded-2xl p-4 outline-none resize-none text-white"
            />

            <button
              onClick={handleAnalyze}
              className="mt-5 w-full bg-blue-600 hover:bg-blue-700 transition-all duration-300 py-3 rounded-2xl text-lg font-semibold"
            >
              Analyze Incident
            </button>
          </div>

          <div className="bg-slate-900 rounded-3xl p-6 shadow-2xl border border-slate-800">
            <h2 className="text-2xl font-semibold mb-4">
              Response Dashboard
            </h2>

            {!result ? (
              <div className="text-slate-400 mt-10 text-center text-lg">
                No incident analyzed yet.
              </div>
            ) : (
              <div className="space-y-6">
                <div>
                  <h3 className="text-slate-400 mb-2">
                    Detected Incident
                  </h3>

                  <p className="text-2xl font-bold capitalize break-words">
                    {result.incident.replaceAll("_", " ")}
                  </p>
                </div>

                <div>
                  <h3 className="text-slate-400 mb-2">Severity</h3>

                  <span
                    className={`${getSeverityColor(
                      result.severity
                    )} px-4 py-2 rounded-full font-semibold inline-block`}
                  >
                    {result.severity}
                  </span>
                </div>

                <div>
                  <h3 className="text-slate-400 mb-3">
                    Generated Response Plan
                  </h3>

                  <ul className="space-y-3">
                    {result.actions.map((action, index) => (
                      <li
                        key={index}
                        className="bg-slate-800 p-4 rounded-xl border border-slate-700"
                      >
                        <span className="font-semibold mr-2">
                          {index + 1}.
                        </span>
                        {action}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="text-slate-400 mb-2">
                    Decision Engine Output
                  </h3>

                  <div className="bg-blue-600 p-4 rounded-2xl font-semibold text-lg">
                    {result.decision}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="mt-10 bg-slate-900 border border-slate-800 rounded-3xl p-6">
          <h2 className="text-2xl font-semibold mb-5">
            Example Test Logs
          </h2>

          <div className="grid md:grid-cols-2 gap-4">
            {[
              "System infected with virus activity",
              "User received fake email asking password",
              "Server experiencing high traffic attack",
              "Unknown login detected from another country",
              "Massive packet flood detected on server",
              "Suspicious email requesting banking credentials",
            ].map((sample, index) => (
              <button
                key={index}
                onClick={() => setLogInput(sample)}
                className="bg-slate-800 hover:bg-slate-700 text-left p-4 rounded-2xl transition-all duration-300 border border-slate-700"
              >
                {sample}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}