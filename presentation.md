# PRESENTATION: AMEX Autonomous Disruption Concierge
## *From Stranded Traveler to Premium Brand Advocate*

---

### Slide 1: Title Slide
*   **Title**: AMEX Proactive Disruption Concierge
*   **Subtitle**: Autonomous Recovery, Loyalty Stacking, & Zero-Touch Travel Insurance
*   **Presenter**: Hackathon Team
*   **Target Audience**: American Express Travel & Lifestyle Services Leadership

---

### Slide 2: The Travel Disruption Crisis
*   **The Problem**:
    *   Flight cancellations and delays cost travelers over $8 Billion annually in lost time.
    *   Manual rebooking leads to long airport lines, hours on hold, and extreme stress.
    *   Traditional travel insurance claims are tedious, requiring forms, receipts, and weeks of wait.
    *   Amex call centers experience severe bottlenecks during weather events.
*   **The Opportunity**: Turn a customer's worst travel moment into an unforgettable demonstration of Amex membership value.

---

### Slide 3: The Innovation - Proactive Self-Healing Itinerary
*   **Proactive vs. Informational**:
    *   Apps like FlightAware notify users of delays, but leave them stranded.
    *   Our AI Agent detects the issue and **modifies reservations autonomously** on the GDS.
    *   Using LangGraph, the itinerary behaves as a stateful, self-healing database. If a node breaks, the agent executes local GDS repairs in seconds.

---

### Slide 4: Architectural Data Integration & Feasibility
*   **Connecting GDS and Customer Profiles**:
    1.  **GDS Webhooks**: Flight statuses are pushed via real-time webhooks (Amadeus Enterprise API).
    2.  **PNR Matching**: Passenger Name Records link flight bookings directly to tokenized customer accounts.
    3.  **Data Security & PCI-DSS**: AI models never receive raw card details or PII. All data is processed using tokenized identifiers, guaranteeing compliance.

---

### Slide 5: Autonomous Rebooking Logic & Preferences
*   **Decision Matrix**:
    *   **Service Class Safeguard**: Rebooked tickets must meet or exceed original cabin class (e.g. Business Class -> First Class, never Downgrade).
    *   **Loyalty Multiplier**: Prioritizes airlines where the card member has elite status or co-branded partnerships (e.g. Delta Air Lines for Platinum/Reserve cards).
    *   **Seat Preferences**: Matches preferences (e.g. Window or Aisle) from the card member's profile.
    *   **Budget Policy Guardrails**: Automatic ticketing occurs if options are within card-tier insurance policies. If it exceeds, it pushes 1-tap options directly to the mobile app.

---

### Slide 6: Tiered Benefit Stacking (FHR & Elite Status)
*   **Stacking Benefits During Delays**:
    *   **Global Lounge Redirection**: If departure delay exceeds 2 hours, the app serves up a Centurion Lounge, Delta Sky Club, or Priority Pass barcode with turn-by-turn directions.
    *   **Elite Hotel Stacking**: Overnight delays automatically check rooms at Hilton or Marriott properties, using the automatic **Hilton Honors Gold/Diamond** or **Marriott Gold/Platinum** status from the Platinum card for room upgrades and free breakfast.
    *   **Uber Transit Integration**: Commutes to hotels are pre-arranged using the member's annual **Uber Cash credits**.

---

### Slide 7: Zero-Touch Travel Delay Insurance
*   **The Traditional Process**: Save receipts -> Download forms -> Upload boarding passes -> Wait 30 days.
*   **The Amex AI Process**:
    1.  Agent detects flight delay exceeds 6-hour travel protection threshold.
    2.  Agent verifies booking was paid with an eligible card (e.g., US Platinum).
    3.  Amex Assurance receives automated PNR delay data.
    4.  An **instant statement credit** (up to $500) is posted to the card member's account.
    5.  Notification sent: *"We've credited $250 to your account for food and essentials. No forms needed."*

---

### Slide 8: System Scalability & Implementation Roadmap
*   **Scalability Blueprint**:
    *   **Decoupled Ingestion**: Event webhooks are parsed by Apache Kafka, ensuring traffic spikes during storms don't overwhelm the system.
    *   **Stateless Executors**: Rebooking agents run on horizontally scaled Kubernetes pods.
*   **Roadmap**:
    *   *Phase 1 (Months 1-3)*: GDS connection & Write-only "Shadow Mode" to compare agent choices with human agents.
    *   *Phase 2 (Months 4-6)*: Pilot launch with 10k members, 1-tap confirmation.
    *   *Phase 3 (Months 7-12)*: Global production launch.

---

### Slide 9: Business Value and Impact
*   **For the Card Member**:
    *   Rebooking stress is eliminated before they even reach the customer service counter.
    *   Unmatched delight when their account is credited and travel is fixed in seconds.
*   **For American Express**:
    *   **70% Reduction** in inbound travel support calls during mass cancellation events.
    *   **Boost in Net Promoter Score (NPS)**, reinforcing AMEX as the premier card for travelers.
    *   **Brand Differentiation**: Competitors offer reactive insurance; AMEX offers proactive recovery.
