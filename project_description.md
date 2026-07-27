# AMEX Proactive Disruption Concierge Agent
### *Autonomous Travel Recovery & Tiered Benefit Orchestration*

Flight cancellations and missed connections cost global travelers millions of hours of anxiety and cost card issuers significant churn. The **AMEX Proactive Disruption Concierge Agent** is a next-generation AI-agent system that shifts travel insurance and concierge services from reactive, human-dependent systems into an instant, autonomous, and premium benefit. 

This agent detects travel disruptions in real-time and automatically handles rebooking flights, modifying hotel stays, routing travelers to lounges, pre-arranging transit, and filing travel insurance claims—all within seconds of a disruption, and all tailored to the cardholder's precise credit card benefits.

---

## 1. System Architecture & Technical Innovation

The solution uses an event-driven, agentic AI architecture built on modern orchestrators (e.g., LangGraph or AutoGen), integrating with travel Global Distribution Systems (GDS) and internal American Express databases.

```
       [ Live GDS / Flight Feeds ] 
                   │
                   ▼ (Webhook Event: Cancellation/Delay)
    ┌─────────────────────────────┐
    │  Disruption Event Ingestion │
    └──────────────┬──────────────┘
                   │
                   ▼ (Extract PNR locator)
    ┌─────────────────────────────┐      ┌─────────────────────────────┐
    │  Profile & Benefit Matcher  │◄────►│  AMEX Customer Profile DB   │
    └──────────────┬──────────────┘      │  (Card Tier, Loyalty IDs)   │
                   │                     └─────────────────────────────┘
                   ▼ (Matched Profile + Context)
    ┌─────────────────────────────┐      ┌─────────────────────────────┐
    │  Autonomous Concierge Agent │◄────►│  AMEX Benefit Rules Engine  │
    └──────────────┬──────────────┘      │  (FHR, Lounges, Policy Caps)│
                   │                     └─────────────────────────────┘
         ┌─────────┴─────────┐
         ▼                   ▼
    ┌──────────┐       ┌──────────┐
    │ Amadeus  │       │ Internal │
    │ Flight & │       │ Claim    │
    │ Hotel GDS│       │ Submitter│
    └────┬─────┘       └────┬─────┘
         │                  │
         ▼                  ▼
   (Hold/Ticket)      (Auto-Credit)
         │                  │
         └─────────┬────────┘
                   │
                   ▼
    ┌─────────────────────────────┐
    │ Notification & App Delivery │
    └─────────────────────────────┘
```

### Core Architecture Components
1.  **Disruption Event Ingestion**: Subscribes to live GDS queue streams (Amadeus Flight Status API / Sabre Event Notification Services).
2.  **Profile & Benefit Matcher**: Maps GDS PNR (Passenger Name Record) data to the AMEX profile database using passenger details, retrieving the cardholder's tier, lounge passes, and hotel elite loyalty identifiers.
3.  **Autonomous Concierge Agent**: A LangGraph state machine that evaluates recovery paths. It performs constraint satisfaction (budget caps, time windows, seat preferences, hotel availability).
4.  **AMEX Benefit Rules Engine**: A decision table mapping card tiers to specific automation workflows:
    *   **Platinum Card**: Fine Hotels + Resorts (FHR) credits, Centurion lounge access, complimentary Hilton/Marriott Gold status, 6-hour delay insurance ($500 limit).
    *   **Delta Reserve Card**: Delta Sky Club access, Delta companion certs, free bag waivers.
    *   **Hilton Honors Aspire Card**: Hilton Honors Diamond status, resort credits, airline credits.
5.  **Integration Connectors**: Interfaces with Amadeus/Sabre GDS for ticketing, Uber API for rideshare vouchers, and AMEX Insurance Systems for zero-touch claim processing.

### The Innovation: The "Self-Healing Itinerary" Design Pattern
Traditional travel apps are **informational**—they notify the user of a delay and leave them to solve it. This solution introduces a **transactional, stateful agent** that alters bookings autonomously. Using LangGraph, the agent represents the travel itinerary as a state machine. If any segment (node) breaks due to a flight status update, the agent performs a local repair operation (finds alternative flights, adjusts hotel check-ins) and commits the transaction back to the GDS, ensuring the itinerary remains contiguous.

---

## 2. Algorithms & Logic

### A. Disruption Detection Algorithm
The agent runs a polling/webhook listener that checks current flight statuses and evaluates connection feasibility:

```python
def check_connection_disruption(itinerary):
    minimum_connection_time = 45 # minutes standard
    for i in range(len(itinerary.flights) - 1):
        flight_1 = itinerary.flights[i]
        flight_2 = itinerary.flights[i+1]
        
        # Calculate actual arrival time of first leg
        actual_arrival_1 = flight_1.scheduled_arrival + flight_1.delay
        
        # Check if the connection is broken
        if actual_arrival_1 + minimum_connection_time > flight_2.scheduled_departure:
            return {
                "disruption_type": "MISSED_CONNECTION",
                "triggering_flight": flight_1.flight_number,
                "impacted_flight": flight_2.flight_number,
                "location": flight_1.arrival_airport,
                "rebooking_required": True
            }
            
    return {"rebooking_required": False}
```

### B. Autonomous Rebooking & Benefit Stacking Logic
Once a disruption is flagged, the agent executes alternative path searches:

```
                  [ START REBOOKING ]
                          │
                          ▼
           Search alternative flights on GDS
                          │
                          ▼
             Filter by Class of Service 
         (Must equal or exceed original ticket)
                          │
                          ▼
            Rank by Member Loyalty Status 
      (Prioritize Partner airlines, e.g., Delta)
                          │
                          ▼
          Is arrival delayed overnight?
             ├── YES ────► Book FHR Hotel (Hilton/Marriott Elite Status)
             └── NO  ─────► Proceed to Ticket Hold
                          │
                          ▼
        Evaluate cost vs. Card Policy Limits 
     (e.g., US Platinum = $1,500 flight recovery cap)
             ├── EXCEEDS ─► Send 3 Options to App for 1-Click Approval
             └── WITHIN ──► Auto-Ticket & Issue Digital Boarding Pass
                          │
                          ▼
           Auto-Submit Insurance Claim 
           (Direct-to-Statement Credit)
                          │
                          ▼
                   [ NOTIFY MEMBER ]
```

---

## 3. Card-Tier Specific Benefit Integrations

| Feature / Benefit | Personal Platinum Card ($895) | India Platinum Card (Rs. 66k) | Delta Reserve ($650) / Hilton Aspire ($550) |
| :--- | :--- | :--- | :--- |
| **Lounge Redirection** | Directs to Centurion/Delta Sky Club with entry pass. | Directs to Global Lounge Collection (complimentary). | Directs to Delta Sky Club / Priority Pass. |
| **Hotel Extension** | Book via Fine Hotels + Resorts (FHR) with late checkout. | Prioritize Taj Hotels (Welcome voucher stack). | Hilton Honors Diamond (Aspire) - automatic upgrade. |
| **Transit / Transfer** | Pre-books Uber using monthly $15 Uber Cash. | Arranges premium airport transport. | Resy/Rideshare credits applied. |
| **Insurance Claim** | Auto-files claim for >6h delay; credits $500 instantly. | Auto-files claim; credits Rs. 20,000. | Baggage/Trip delay insurance processed instantly. |

---

## 4. Technical Feasibility & Security Guardrails

### Integration with Legacy GDS Systems
The implementation leverages standard travel sector API platforms (specifically the Amadeus Enterprise APIs). The agent holds alternative reservations using the `Amadeus Flight Create Order` endpoint in a **hold state** (which reserves the seat without charge for up to 2 hours) before evaluating budget rules. This guarantees seat availability during the decision loop without incurring financial risk.

### Data Privacy & Regulatory Compliance (PCI-DSS / GDPR)
*   **Tokenization**: Card numbers and personal data are never processed directly by the AI models. All PNR parameters are mapped to tokenized AMEX internal customer IDs.
*   **Auditability**: The state transitions of the LangGraph agent are written to an immutable audit ledger, allowing full human review of the exact reasons why a specific flight or hotel was selected.

---

## 5. System Scalability

During major weather events, flight cancellations occur in waves, leading to spikes in traffic. The system is designed for high scalability:

*   **Event-Driven Pipeline**: Webhook signals from GDS platforms are ingested via a high-throughput queue (Apache Kafka or AWS Kinesis), decoupling ingestion from agent processing.
*   **Stateless Processing**: The rebooking agent runs as a stateless container inside a Kubernetes cluster (EKS/AKS). Containers auto-scale horizontally based on queue depth.
*   **Cached Inventory**: Frequently searched routes are queried and cached using Redis to reduce direct GDS API queries, minimizing external API costs and latency.

---

## 6. Business Value & ROI Model

### Strategic Churn Deflection
Premium cardholders (Centurion, Platinum) pay substantial annual fees for service quality. By proactively resolving disruptions before the traveler experiences stress, AMEX secures premium cardholder loyalty, directly reducing yearly card cancellation/churn rates.

### Operational Cost Savings
*   **Call Center Load Reduction**: During airline system outages, AMEX call centers experience volume spikes of up to 400%, leading to high staffing costs. Automating 70% of simple rebookings deflects this traffic, saving millions in emergency support center operations.
*   **Claims Processing Efficiency**: Automating trip delay travel insurance claims removes the cost of manual review, validation, and document verification by human adjusters.

---

## 7. Implementation Roadmap

```
[ Phase 1: Integration & Shadow Mode ] ─────► [ Phase 2: Pilot Launch ] ─────► [ Phase 3: Global Rollout ]
        - Duration: Months 1-3                          - Duration: Months 4-6                 - Duration: Months 7-12
        - Connect Amadeus GDS webhooks.                 - Rollout to 10,000 members.           - Support all card tiers.
        - Run Agent in write-only "Shadow Mode".        - Active flight rebookings.            - Full integration with
        - Compare AI choices to human recovery.         - Manual override triggers active.     - global airline alliances.
```
