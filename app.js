// AMEX Proactive Disruption Concierge Agent - Frontend Controller

// --- STATE MANAGEMENT ---
let currentTab = 'simulator';
let currentSlide = 0;
let currentScenario = 'platinum';
let isRunningScenario = false;
let logTimeoutIds = [];

// --- SLIDE PRESENTATION CONTENT ---
const slides = [
    {
        title: "AMEX Proactive Disruption Concierge",
        subtitle: "Autonomous Recovery, Benefit Stacking & Zero-Touch Insurance Claims",
        bullets: [
            "<strong>Transforming Pain into Loyalty:</strong> Turns flight delays and cancellations from a major frustration into a premium, memorable brand experience.",
            "<strong>Autonomous Execution:</strong> Solves travel disruptions within seconds—no manual forms, no phone queues, no user effort required.",
            "<strong>Strategic Integration:</strong> Stacks AMEX travel insurance policies, co-branded benefits, partner credits, and elite hotel statuses dynamically."
        ]
    },
    {
        title: "The Crisis of Travel Disruptions",
        subtitle: "The cost of traditional reactive models",
        bullets: [
            "<strong>Financial Strain:</strong> Travel disruptions cost card members and global air travelers over $8 Billion annually in direct and indirect losses.",
            "<strong>Support Friction:</strong> Mass cancellations overwhelm call centers, leading to 4-hour queues, customer frustration, and potential brand churn.",
            "<strong>Insurance Bureaucracy:</strong> Traditional claims require receipts, flight cancellation certificates, physical forms, and weeks of manual review."
        ]
    },
    {
        title: "The Innovation: Self-Healing Itineraries",
        subtitle: "Autonomous state recovery instead of simple notifications",
        bullets: [
            "<strong>Stateful Agency:</strong> Unlike typical apps that only alert users, our agent actively corrects and locks new GDS tickets.",
            "<strong>State Machine Model:</strong> Uses LangGraph to represent travel itineraries as state trees. A broken segment triggers local AI repair nodes.",
            "<strong>Seat & Class Safeguards:</strong> Enforces class matching (Business to Business) and preferences (e.g. Aisle/Window) dynamically."
        ]
    },
    {
        title: "Architectural Integration & Feasibility",
        subtitle: "How GDS webhooks connect to customer profiles securely",
        bullets: [
            "<strong>GDS Webhook Subscription:</strong> Direct integration with Amadeus Flight Status and Sabre Event APIs pushes flight status alerts.",
            "<strong>PNR Resolution:</strong> Resolves Passenger Name Record locators against the AMEX database to isolate the affected cardholder profile.",
            "<strong>PCI-DSS Compliance:</strong> AI models operate on tokenized member IDs. No raw credit card details or direct PII details are sent to the LLM."
        ]
    },
    {
        title: "Autonomous Rebooking Decision Engine",
        subtitle: "Safely executing reservations and ticket holds",
        bullets: [
            "<strong>Hold API Reservation:</strong> Utilizes the Amadeus Flight Order API to place a 2-hour free seat hold while policy check runs.",
            "<strong>Loyalty Prioritization:</strong> Automatically favors AMEX partner airlines (e.g. Delta) where cardholders possess elite loyalty status.",
            "<strong>Policy Budget Enforcers:</strong> Instantly processes bookings falling within card limits. Sends 1-tap options to the app if limits are exceeded."
        ]
    },
    {
        title: "Tiered Benefit Stacking (FHR & Elite Status)",
        subtitle: "Maximizing premium membership perks during flight delays",
        bullets: [
            "<strong>Lounge Redirection:</strong> Automatically displays active barcodes for the nearest Centurion Lounge, Delta Sky Club, or Priority Pass.",
            "<strong>Elite Hotel Privileges:</strong> Overnight re-routes automatically apply Hilton Gold/Diamond or Marriott Gold/Platinum status to secure upgrades and breakfast.",
            "<strong>Uber Cash Commutes:</strong> Integrates card rideshare credits to pre-arrange transfers from airport to hotel."
        ]
    },
    {
        title: "Zero-Touch Travel Delay Insurance",
        subtitle: "Eliminating claims paperwork for delays > 6 hours",
        bullets: [
            "<strong>Automated Verification:</strong> Checks delay lengths and card transaction histories to confirm travel insurance eligibility.",
            "<strong>Instant Claim Submission:</strong> Submits PNR timestamps and delay data straight to AMEX Assurance databases.",
            "<strong>Direct Statement Credit:</strong> Post up to $500 or Rs. 20,000 instantly to the statement balance, allowing stress-free expense purchases."
        ]
    },
    {
        title: "System Scalability & Implementation",
        subtitle: "Designed for weather surges and systemic outage spikes",
        bullets: [
            "<strong>Event Queueing:</strong> Incoming GDS webhooks are queued in Apache Kafka, preventing system overloading during mass cancellations.",
            "<strong>Stateless Executors:</strong> Autonomous agents run inside horizontally scaled Kubernetes pods, auto-scaling to meet traffic spikes.",
            "<strong>3-Phase Roadmap:</strong> 1) Shadow Mode testing (3 mos), 2) Pilot Launch with 10k members (3 mos), and 3) Global Scale rollout (6 mos)."
        ]
    },
    {
        title: "Business Value and ROI Impact",
        subtitle: "Measurable metrics driving card value and operational efficiency",
        bullets: [
            "<strong>70% Support Deflection:</strong> Shifting re-routing to autonomous processes prevents call center jams during peak cancellations.",
            "<strong>Drastic NPS Improvement:</strong> Direct recovery transforms travel stress into a powerful proof of AMEX card value.",
            "<strong>Lower Claims Cost:</strong> Automation eliminates human review costs for standard travel delay insurance filings."
        ]
    }
];

// --- SCENARIO DATA DEFINITIONS ---
const scenarios = {
    platinum: {
        cardholder: "SARAH JENKINS",
        cardType: "platinum-card-gradient",
        cardLabel: "platinum",
        cardNumber: "•••• •••• •••• 1007",
        origin: "LAX",
        destination: "ORD",
        flightNo: "DL 1245",
        status: "Cancelled",
        tripDate: "Jul 24, 2026",
        newFlight: "AA 452 (Seat 12C - Aisle)",
        newFlightTime: "Departs: 6:30 PM (No additional charge)",
        hotelName: "Ritz-Carlton Chicago (FHR)",
        hotelDesc: "Extended +1 night. Early check-in + 4 PM checkout applied via Marriott Bonvoy Elite status.",
        insurance: "$500 Statement Credit (Platinum Trip Interruption)",
        loungeName: "Amex Centurion Lounge (T4)",
        loungeDesc: "Terminal 4 (3 min walk from Gate B12)",
        logs: [
            { type: "system", text: "LIVE EVENT: Webhook received from Amadeus GDS Queue (CODE: F_CANCEL)." },
            { type: "info", text: "Payload context: Flight DL 1245 (LAX -> ORD) cancelled due to weather. PNR: AMX-554422." },
            { type: "prompt", text: "> Initiating AMEX Database PNR Scan..." },
            { type: "info", text: "Match found: Passenger Sarah Jenkins. Linked Account: US Platinum Charge Card." },
            { type: "agent", text: "[AI Agent] Loading preferences: Member prefers Aisle seat, partner Delta/SkyTeam flights first, Marriott properties." },
            { type: "prompt", text: "> Searching alternative airline routes (Amadeus Flight Offer Search)..." },
            { type: "info", text: "Found alternative: AA 452 (LAX -> ORD) departing 6:30 PM. Seat 12C (Aisle) available." },
            { type: "agent", text: "[AI Agent] Putting 2-hour hold on AA 452. Matching original Class of Service (Business)." },
            { type: "prompt", text: "> Analyzing schedule impact: Delay exceeds 6 hours. Travel Insurance activated." },
            { type: "success", text: "[Insurance Claims Engine] Submitted PNR proof. Issued instant $500 Statement Credit." },
            { type: "prompt", text: "> Coordinating accommodations..." },
            { type: "info", text: "Extending Ritz-Carlton Chicago FHR stay. Marriott Bonvoy Gold Gold Elite ID stacked." },
            { type: "success", text: "Reservation extended. Late check-out (4 PM) confirmed." },
            { type: "prompt", text: "> Fetching Terminal Lounge coordinates..." },
            { type: "info", text: "Location matched: Terminal 4, LAX. Centurion Lounge identified nearby." },
            { type: "agent", text: "[AI Agent] Issuing digital Centurion Lounge Entry Code." },
            { type: "prompt", text: "> Sending push notification..." },
            { type: "success", text: "Notification successfully dispatched to Card Member App." }
        ]
    },
    hilton: {
        cardholder: "RAJESH KUMAR",
        cardType: "gold-card-gradient",
        cardLabel: "hilton honors aspire",
        cardNumber: "•••• •••• •••• 5002",
        origin: "DEL",
        destination: "LHR",
        flightNo: "AI 101",
        status: "Delayed",
        tripDate: "Jul 24, 2026",
        newFlight: "AI 115 (Seat 2D - Business)",
        newFlightTime: "Departs: Tomorrow 8:00 AM (Rebooked automatically)",
        hotelName: "Taj Santacruz Mumbai (FHR Partner)",
        hotelDesc: "Taj Experience suite booked. Hilton Honors Diamond privileges matched for transfer stay.",
        insurance: "Rs. 20,000 Refund Credited (India Platinum Travel Protection)",
        loungeName: "Encalm Lounge (T3 DEL)",
        loungeDesc: "Terminal 3 (Lounge Section B, 2nd Level)",
        logs: [
            { type: "system", text: "LIVE EVENT: Webhook received from Sabre GDS (CODE: CON_MISSED)." },
            { type: "info", text: "Payload context: Delay on DEL -> BOM (AI 803) guarantees missed connection to BOM -> LHR (AI 101)." },
            { type: "prompt", text: "> Initiating AMEX DB Member Lookup..." },
            { type: "info", text: "Match found: Rajesh Kumar. Linked card: India Platinum Travel Credit Card." },
            { type: "agent", text: "[AI Agent] Fetching benefit matrix: Unlimited lounge visits, Taj vouchers stack active." },
            { type: "prompt", text: "> Querying rebooking routes..." },
            { type: "info", text: "Best alternative: Air India AI 115 departing tomorrow 8:00 AM. Class: Business." },
            { type: "agent", text: "[AI Agent] Rebooking confirmed. Issuing boarding ticket." },
            { type: "prompt", text: "> Triggering overnight hotel search at transfer hub..." },
            { type: "info", text: "Taj Santacruz Mumbai selected. Stacked milestone vouchers + $100 property credit." },
            { type: "success", text: " Taj Suite booked. Airport transfer shuttle confirmed." },
            { type: "prompt", text: "> Evaluating delay insurance coverage..." },
            { type: "success", text: "[Claims Engine] Delay exceeds 4-hour travel delay protection. Crediting Rs. 20,000 to statement." },
            { type: "prompt", text: "> Pulling airport lounge lounge pass..." },
            { type: "info", text: "DEL Terminal 3 lounge: Encalm Lounge access pass prepared." },
            { type: "success", text: "Event Recovery complete. Notifying member via SMS & App Push." }
        ]
    },
    delta: {
        cardholder: "DAVID CHEN",
        cardType: "delta-card-gradient",
        cardLabel: "delta reserve",
        cardNumber: "•••• •••• •••• 8841",
        origin: "JFK",
        destination: "SEA",
        flightNo: "DL 982",
        status: "Delayed",
        tripDate: "Jul 24, 2026",
        newFlight: "DL 982 (Original flight delayed)",
        newFlightTime: "Delayed 4.5 hours. Boarding gate updated to B28.",
        hotelName: "No Overnight (Daytime Delay)",
        hotelDesc: "No hotel booking required. Agent monitored schedule; flight departs same day.",
        insurance: "$15 Uber Cash Transit Credit & Lounge Voucher",
        loungeName: "Delta Sky Club (JFK T4)",
        loungeDesc: "Near Gate B32. Complimentary access for Delta Reserve Cardholder.",
        logs: [
            { type: "system", text: "LIVE EVENT: Flight status update received from FlightAware API." },
            { type: "info", text: "Payload context: DL 982 (JFK -> SEA) departure delayed 4 hours (Maintenance)." },
            { type: "prompt", text: "> Matching PNR codes in AMEX Database..." },
            { type: "info", text: "Match found: David Chen. Card: AMEX Delta SkyMiles Reserve." },
            { type: "agent", text: "[AI Agent] Checking status: Daytime delay. No overnight stay required. Rebooking not needed yet." },
            { type: "prompt", text: "> Activating lounge comfort protocols..." },
            { type: "info", text: "Card benefit: Delta Sky Club complimentary access at JFK Terminal 4." },
            { type: "success", text: "Generated Delta Sky Club priority entry barcode." },
            { type: "prompt", text: "> Stacking local airport credit vouchers..." },
            { type: "info", text: "Applying $15 Uber rideshare/Uber Eats credit for meal transit." },
            { type: "success", text: "Uber credit code dispatched: AMX-UBER-JFK-992." },
            { type: "agent", text: "[AI Agent] Monitoring gate status. Set timer for 30 minutes to check flight DL 982 again." },
            { type: "prompt", text: "> Sending gate notification..." },
            { type: "success", text: "Notification successfully pushed to member device." }
        ]
    }
};

// --- DOM ELEMENTS ---
const tabButtons = {
    simulator: document.getElementById('tab-simulator'),
    presentation: document.getElementById('tab-presentation'),
    architecture: document.getElementById('tab-architecture')
};

const tabContents = {
    simulator: document.getElementById('content-simulator'),
    presentation: document.getElementById('content-presentation'),
    architecture: document.getElementById('content-architecture')
};

const scenarioGroups = document.querySelectorAll('.scenario-btn-group');
const triggerCancelBtn = document.getElementById('trigger-cancel');
const triggerMissedBtn = document.getElementById('trigger-missed');
const triggerDelayBtn = document.getElementById('trigger-delay');
const clearConsoleBtn = document.getElementById('clear-console');
const agentConsole = document.getElementById('agent-console');

// Emulator Screens & Components
const emulatorTime = document.getElementById('emulator-time');
const screenHome = document.getElementById('screen-home');
const screenRecovery = document.getElementById('screen-recovery');
const screenChat = document.getElementById('screen-chat');

const memberCardArt = document.getElementById('member-card-art');
const memberCardLabel = memberCardArt.querySelector('.card-network-label');
const memberCardNum = memberCardArt.querySelector('.card-number');
const memberNameEl = document.getElementById('member-name');
const pushNotification = document.getElementById('push-notification');
const pushBody = document.getElementById('push-body');

const tripOrigin = document.getElementById('trip-origin');
const tripDestination = document.getElementById('trip-destination');
const tripFlightNo = document.getElementById('trip-flight-no');
const tripStatus = document.getElementById('trip-status');
const tripDateLabel = document.getElementById('trip-date-label');

const recoveryBackBtn = document.getElementById('recovery-back-btn');
const chatBackBtn = document.getElementById('chat-back-btn');
const btnAcceptRebook = document.getElementById('btn-accept-rebook');
const btnChatConcierge = document.getElementById('btn-chat-concierge');

// Recovery details elements
const recoveryNewFlight = document.getElementById('recovery-new-flight');
const recoveryHotelCard = document.getElementById('recovery-hotel-card');
const recoveryHotelName = document.getElementById('recovery-hotel-name');
const recoveryHotelDesc = document.getElementById('recovery-hotel-desc');
const recoveryInsuranceCard = document.getElementById('recovery-insurance-card');
const recoveryInsuranceText = recoveryInsuranceCard.querySelector('strong');
const recoveryLoungeCard = document.getElementById('recovery-lounge-card');
const recoveryLoungeName = recoveryLoungeCard.querySelector('strong');
const recoveryLoungeDesc = document.getElementById('recovery-lounge-desc');

// Chat UI elements
const chatMessages = document.getElementById('chat-messages');
const chatSuggestions = document.getElementById('chat-suggestions');
const chatInput = document.getElementById('chat-input');
const suggestConfirm = document.getElementById('suggest-confirm');
const suggestLater = document.getElementById('suggest-later');
const suggestAgent = document.getElementById('suggest-agent');

// Presentation Elements
const prevSlideBtn = document.getElementById('prev-slide');
const nextSlideBtn = document.getElementById('next-slide');
const slideIndicator = document.getElementById('slide-indicator');
const slideViewer = document.getElementById('slide-viewer');

// Modal Elements
const qrModal = document.getElementById('qr-modal');
const loungeQrBtn = document.getElementById('lounge-qr-btn');
const closeModalBtn = document.getElementById('close-modal');

// --- INITIALIZATION ---
window.addEventListener('DOMContentLoaded', () => {
    updateClock();
    setInterval(updateClock, 60000);
    setupTabs();
    setupScenarioToggles();
    setupSimulatorTriggers();
    setupEmulatorNavigation();
    setupPresentation();
    setupModal();
    loadScenarioData('platinum');
});

// Update Emulator Clock
function updateClock() {
    const now = new Date();
    let hours = now.getHours();
    let minutes = now.getMinutes();
    hours = hours < 10 ? '0' + hours : hours;
    minutes = minutes < 10 ? '0' + minutes : minutes;
    emulatorTime.textContent = `${hours}:${minutes}`;
}

// --- TABS CONTROLLER ---
function setupTabs() {
    Object.keys(tabButtons).forEach(tab => {
        tabButtons[tab].addEventListener('click', () => {
            // Set active buttons
            Object.keys(tabButtons).forEach(t => tabButtons[t].classList.remove('active'));
            tabButtons[tab].classList.add('active');

            // Toggle contents
            Object.keys(tabContents).forEach(t => tabContents[t].classList.remove('active'));
            tabContents[tab].classList.add('active');

            currentTab = tab;
        });
    });
}

// --- SCENARIO MANAGEMENT ---
function setupScenarioToggles() {
    scenarioGroups.forEach(group => {
        group.addEventListener('click', (e) => {
            if (isRunningScenario) return; // Lock selections during runs
            
            // Ignore click if user clicked the button directly (let trigger handler take care of it)
            if (e.target.classList.contains('trigger-btn')) return;

            scenarioGroups.forEach(g => g.classList.remove('active'));
            group.classList.add('active');

            const scenarioKey = group.getAttribute('data-scenario');
            currentScenario = scenarioKey;
            loadScenarioData(scenarioKey);
        });
    });
}

function loadScenarioData(key) {
    const data = scenarios[key];
    
    // Update card mockup
    memberCardArt.className = `amex-credit-card ${data.cardType}`;
    memberCardLabel.textContent = data.cardLabel;
    memberCardNum.textContent = data.cardNumber;
    memberNameEl.textContent = data.cardholder;
    
    // Update home screen trip card
    tripOrigin.textContent = data.origin;
    tripDestination.textContent = data.destination;
    tripFlightNo.textContent = data.flightNo;
    tripDateLabel.textContent = data.tripDate;
    tripStatus.textContent = data.status === 'Cancelled' ? 'On Time' : 'On Time'; // Default back to normal
    tripStatus.className = 'value status-green';
    
    // Reset notification and recovery screen
    pushNotification.classList.remove('show');
    showScreen('screen-home');
}

// --- SIMULATOR EVENT LOOP ---
function setupSimulatorTriggers() {
    triggerCancelBtn.addEventListener('click', () => triggerDisruption('platinum'));
    triggerMissedBtn.addEventListener('click', () => triggerDisruption('hilton'));
    triggerDelayBtn.addEventListener('click', () => triggerDisruption('delta'));

    clearConsoleBtn.addEventListener('click', () => {
        agentConsole.innerHTML = `
            <div class="console-line system"><i class="fa-solid fa-info-circle"></i> System logs cleared. Monitoring webhook queue.</div>
            <div class="console-line prompt">> Waiting for travel disruption events...</div>
        `;
    });
}

function triggerDisruption(scenarioKey) {
    if (isRunningScenario) return;
    
    isRunningScenario = true;
    currentScenario = scenarioKey;
    
    // Reset log timeouts if running again
    logTimeoutIds.forEach(id => clearTimeout(id));
    logTimeoutIds = [];
    
    // Set scenario groups visual active
    scenarioGroups.forEach(g => {
        g.classList.remove('active');
        if (g.getAttribute('data-scenario') === scenarioKey) {
            g.classList.add('active');
        }
    });
    
    loadScenarioData(scenarioKey);
    
    // Clear log area
    agentConsole.innerHTML = `
        <div class="console-line prompt">> Event received. Spawning autonomous recovery loop...</div>
    `;

    const data = scenarios[scenarioKey];
    let delay = 300;

    data.logs.forEach((logItem, index) => {
        const timeoutId = setTimeout(() => {
            const line = document.createElement('div');
            line.className = `console-line ${logItem.type}`;
            
            let icon = '';
            if (logItem.type === 'system') icon = '<i class="fa-solid fa-server"></i> ';
            if (logItem.type === 'success') icon = '<i class="fa-solid fa-check-circle"></i> ';
            if (logItem.type === 'error') icon = '<i class="fa-solid fa-times-circle"></i> ';
            if (logItem.type === 'agent') icon = '<i class="fa-solid fa-robot"></i> ';

            line.innerHTML = `${icon}${logItem.text}`;
            agentConsole.appendChild(line);
            agentConsole.scrollTop = agentConsole.scrollHeight;

            // Trigger visual UI state updates on phone emulator halfway through logs
            if (index === 4) {
                // Update home trip card status to show cancellation/delay
                tripStatus.textContent = data.status;
                tripStatus.className = `value ${data.status === 'Cancelled' ? 'status-red' : 'status-red'}`;
            }

            if (index === data.logs.length - 1) {
                // Done writing logs, show push notification banner
                triggerPushNotification(data);
                isRunningScenario = false;
            }
        }, delay);
        
        logTimeoutIds.push(timeoutId);
        delay += Math.random() * 600 + 400; // randomized reading speed
    });
}

function triggerPushNotification(data) {
    if (data.status === 'Cancelled') {
        pushBody.innerHTML = `<strong>Flight Cancellation Detected:</strong> We've rebooked you on flight ${data.newFlight.split('(')[0]} and extended your hotel. Tap to confirm details.`;
    } else if (data.status === 'Delayed') {
        if (data.origin === 'DEL') {
            pushBody.innerHTML = `<strong>Missed Connection Alert:</strong> Connections broken. Taj suite booked and rebooked for tomorrow. Tap to check route.`;
        } else {
            pushBody.innerHTML = `<strong>Lounge Access Ready:</strong> 4h delay on DL 982. Tap to scan Delta Sky Club pass & grab your $15 Uber credit.`;
        }
    }
    
    pushNotification.classList.add('show');
    
    // Auto slide up after 8s if not clicked
    setTimeout(() => {
        pushNotification.classList.remove('show');
    }, 8000);
}

// --- PHONE EMULATOR UI NAVIGATION ---
function setupEmulatorNavigation() {
    // Click Notification banner -> Opens Recovery details page
    pushNotification.addEventListener('click', () => {
        pushNotification.classList.remove('show');
        populateRecoveryScreen();
        showScreen('screen-recovery');
    });

    recoveryBackBtn.addEventListener('click', () => showScreen('screen-home'));
    chatBackBtn.addEventListener('click', () => showScreen('screen-recovery'));

    btnAcceptRebook.addEventListener('click', () => {
        // Accept and go back to home screen, show updated home flight info
        const data = scenarios[currentScenario];
        tripFlightNo.textContent = data.newFlight.split(' ')[0] + ' ' + data.newFlight.split(' ')[1];
        tripStatus.textContent = "Confirmed";
        tripStatus.className = "value status-green";
        
        // Add console log of acceptance
        const line = document.createElement('div');
        line.className = "console-line success";
        line.innerHTML = `<i class="fa-solid fa-user-check"></i> Cardholder accepted rebooking configuration. Final tickets requested.`;
        agentConsole.appendChild(line);
        agentConsole.scrollTop = agentConsole.scrollHeight;

        showScreen('screen-home');
    });

    btnChatConcierge.addEventListener('click', () => {
        initializeChat();
        showScreen('screen-chat');
    });
}

function showScreen(screenId) {
    const screens = document.querySelectorAll('.screen-view');
    screens.forEach(s => s.classList.remove('active'));
    document.getElementById(screenId).classList.add('active');
}

function populateRecoveryScreen() {
    const data = scenarios[currentScenario];
    
    recoveryNewFlight.textContent = data.newFlight;
    recoveryNewFlight.nextElementSibling.textContent = data.newFlightTime;

    // Hotel details configurations
    if (data.hotelName === "No Overnight (Daytime Delay)") {
        recoveryHotelCard.style.display = 'none';
    } else {
        recoveryHotelCard.style.display = 'block';
        recoveryHotelName.textContent = data.hotelName;
        recoveryHotelDesc.textContent = data.hotelDesc;
    }

    // Insurance Claim detail
    recoveryInsuranceText.textContent = data.insurance;

    // Lounge pass detail
    recoveryLoungeName.textContent = data.loungeName;
    recoveryLoungeDesc.textContent = data.loungeDesc;
}

// --- CHAT SYSTEM INTERACTIVE SIMULATION ---
function initializeChat() {
    const data = scenarios[currentScenario];
    chatMessages.innerHTML = `
        <div class="chat-msg agent">
            <div class="msg-bubble">
                Hello ${data.cardholder.split(' ')[0]}, I am your AMEX Proactive Travel Concierge. I've compiled your travel recovery plan. Your new flight is held. Would you like me to issue the ticket?
            </div>
            <span class="msg-time">Just now</span>
        </div>
    `;

    // Reset suggestion tags
    suggestConfirm.textContent = `Confirm ${data.newFlight.split(' ')[0]} ${data.newFlight.split(' ')[1]}`;
    suggestLater.textContent = "Find flights tomorrow";
    suggestAgent.textContent = "Talk to Human";

    // Setup interactive events on suggestions
    setupChatSuggestions();
}

function setupChatSuggestions() {
    const buttons = chatSuggestions.querySelectorAll('.suggestion-tag');
    buttons.forEach(btn => {
        // Clone to remove previous listeners
        const newBtn = btn.cloneNode(true);
        btn.parentNode.replaceChild(newBtn, btn);
    });

    // Re-bind click events
    document.getElementById('suggest-confirm').addEventListener('click', () => {
        handleUserMessage(document.getElementById('suggest-confirm').textContent, () => {
            setTimeout(() => {
                appendAgentMessage("Excellent decision. I have finalized your booking and confirmed your hotel room. Your digital boarding passes are loaded inside the home tab.");
                
                // update home screen parameters as well
                const data = scenarios[currentScenario];
                tripFlightNo.textContent = data.newFlight.split(' ')[0] + ' ' + data.newFlight.split(' ')[1];
                tripStatus.textContent = "Confirmed";
                tripStatus.className = "value status-green";
            }, 1000);
        });
    });

    document.getElementById('suggest-later').addEventListener('click', () => {
        handleUserMessage("Show me flight alternatives", () => {
            setTimeout(() => {
                appendAgentMessage("Searching GDS schedules... Here are alternative morning flight routes: 1) UA 192 departs 8:45 AM, 2) AA 12 departs 10:15 AM. Tap either to secure.");
            }, 1200);
        });
    });

    document.getElementById('suggest-agent').addEventListener('click', () => {
        handleUserMessage("Transfer to a human counselor", () => {
            setTimeout(() => {
                appendAgentMessage("Connecting you to a premium Centurion travel agent. Average wait time: < 30 seconds. Your current rebooking options have been transferred to their desk.");
            }, 1000);
        });
    });
}

function handleUserMessage(text, callback) {
    // Append member text bubble
    const userMsg = document.createElement('div');
    userMsg.className = 'chat-msg member';
    userMsg.innerHTML = `
        <div class="msg-bubble">${text}</div>
        <span class="msg-time">Just now</span>
    `;
    chatMessages.appendChild(userMsg);
    chatMessages.scrollTop = chatMessages.scrollHeight;

    // Run callback (usually mock agency answer)
    if (callback) callback();
}

function appendAgentMessage(text) {
    const agentMsg = document.createElement('div');
    agentMsg.className = 'chat-msg agent';
    agentMsg.innerHTML = `
        <div class="msg-bubble">${text}</div>
        <span class="msg-time">Just now</span>
    `;
    chatMessages.appendChild(agentMsg);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// --- PRESENTATION (PITCH DECK) CONTROLLER ---
function setupPresentation() {
    renderSlide(0);

    prevSlideBtn.addEventListener('click', () => {
        if (currentSlide > 0) {
            currentSlide--;
            renderSlide(currentSlide);
        }
    });

    nextSlideBtn.addEventListener('click', () => {
        if (currentSlide < slides.length - 1) {
            currentSlide++;
            renderSlide(currentSlide);
        }
    });
}

function renderSlide(index) {
    const slide = slides[index];
    slideIndicator.textContent = `Slide ${index + 1} of ${slides.length}`;
    
    // Add slide contents
    let bulletsHtml = slide.bullets.map(b => `<li>${b}</li>`).join('');
    
    slideViewer.innerHTML = `
        <div class="slide-content">
            <h2>${slide.title}</h2>
            <p class="description" style="font-size: 15px; margin-bottom: 24px; color: var(--gold-primary); font-weight: 500;">${slide.subtitle}</p>
            <ul>
                ${bulletsHtml}
            </ul>
        </div>
    `;
}

// --- MODAL CONTROLLER (LOUNGE PASS QR) ---
function setupModal() {
    loungeQrBtn.addEventListener('click', () => {
        // Update modal details based on current active cardholder
        const data = scenarios[currentScenario];
        const modalMeta = qrModal.querySelector('.lounge-details-meta');
        
        modalMeta.innerHTML = `
            <strong>${data.cardholder}</strong>
            <p>Cardholder Type: ${data.cardLabel.toUpperCase()}</p>
            <p>Lounge ID: ${data.loungeName}</p>
            <p>Valid Location: ${data.loungeDesc}</p>
        `;
        
        qrModal.classList.add('show');
    });

    closeModalBtn.addEventListener('click', () => qrModal.classList.remove('show'));
    qrModal.addEventListener('click', (e) => {
        if (e.target === qrModal) {
            qrModal.classList.remove('show');
        }
    });
}
