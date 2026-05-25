const customerState = {
  currentBalance: 500,
  expectedSalary: 3450,
  scheduledBills: 1620,
  usualDiscretionarySpend: 1050,
  holidayPot: 300,
  connectedAmexBalance: -123.45,
  comfortBuffer: 500,
  flightCost: 1400,
};

const screens = {
  home: document.querySelector("#homeScreen"),
  search: document.querySelector("#searchScreen"),
  answer: document.querySelector("#answerScreen"),
  why: document.querySelector("#whyScreen"),
  plan: document.querySelector("#planScreen"),
};

const signalList = document.querySelector("#signalList");
const queryInput = document.querySelector("#queryInput");
const notesOverlay = document.querySelector("#notesOverlay");

const signalIcons = {
  salary: `
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="4" y="6" width="16" height="12" rx="2"></rect>
      <path d="M4 10h16"></path>
      <path d="M9 15h6"></path>
    </svg>
  `,
  bills: `
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M7 4h10v16l-2-1.3-2 1.3-2-1.3-2 1.3-2-1.3z"></path>
      <path d="M9 9h6"></path>
      <path d="M9 13h5"></path>
    </svg>
  `,
  spend: `
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 8h14v9H5z"></path>
      <path d="M8 11h5"></path>
      <circle cx="17" cy="13.5" r="1.5"></circle>
    </svg>
  `,
  pot: `
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M7 9h10l-1 9H8z"></path>
      <path d="M9 6h6"></path>
      <path d="M10 13h4"></path>
    </svg>
  `,
  card: `
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="4" y="7" width="16" height="10" rx="2"></rect>
      <path d="M4 10h16"></path>
      <path d="M7 14h4"></path>
    </svg>
  `,
  buffer: `
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="8"></circle>
      <path d="M8.5 12.5l2.2 2.2 4.8-5.4"></path>
    </svg>
  `,
};

function projectedAugustBalance(state) {
  return state.currentBalance + state.expectedSalary - state.scheduledBills - state.usualDiscretionarySpend - Math.abs(state.connectedAmexBalance);
}

function formatCurrency(value) {
  return new Intl.NumberFormat("en-GB", {
    style: "currency",
    currency: "GBP",
    maximumFractionDigits: Number.isInteger(value) ? 0 : 2,
  }).format(value);
}

function showScreen(screenName) {
  Object.values(screens).forEach((screen) => screen.classList.remove("screen-active"));
  screens[screenName].classList.add("screen-active");
}

function renderSignals() {
  const projected = projectedAugustBalance(customerState);
  const afterFlight = projected - customerState.flightCost;

  const signals = [
    {
      icon: "salary",
      label: "Expected salary",
      value: formatCurrency(customerState.expectedSalary),
      detail: "Based on recent salary payments",
    },
    {
      icon: "bills",
      label: "Scheduled bills",
      value: formatCurrency(customerState.scheduledBills),
      detail: "Rent, utilities, subscriptions, and direct debits",
    },
    {
      icon: "spend",
      label: "Usual discretionary spend",
      value: formatCurrency(customerState.usualDiscretionarySpend),
      detail: "Average spend before next payday",
    },
    {
      icon: "pot",
      label: "Holiday Pot",
      value: formatCurrency(customerState.holidayPot),
      detail: "Available, but not automatically used",
    },
    {
      icon: "card",
      label: "Connected Amex balance",
      value: formatCurrency(customerState.connectedAmexBalance),
      detail: "Included because Amex is connected to Monzo",
    },
    {
      icon: "buffer",
      label: "Projected buffer after flight",
      value: formatCurrency(afterFlight),
      detail: `${formatCurrency(customerState.comfortBuffer)} is your usual minimum buffer`,
    },
  ];

  signalList.innerHTML = signals
    .map(
      (signal) => `
        <div class="signal">
          <span class="signal-icon">${signalIcons[signal.icon]}</span>
          <div>
            <span>${signal.label}</span>
            <strong>${signal.value}</strong>
            <small>${signal.detail}</small>
          </div>
        </div>
      `,
    )
    .join("");
}

function runQuestion() {
  const question = queryInput.value.trim();
  if (!question) {
    queryInput.value = "Can I afford a £1,400 flight in August?";
  }
  showScreen("answer");
}

function resetDemo() {
  queryInput.value = "Can I afford a £1,400 flight in August?";
  notesOverlay.hidden = true;
  showScreen("home");
}

document.querySelector("#openSearchFromHome").addEventListener("click", () => showScreen("search"));
document.querySelector("#openSearchFromCard").addEventListener("click", () => showScreen("search"));
document.querySelector("#closeSearch").addEventListener("click", () => showScreen("home"));
document.querySelector("#backToSearch").addEventListener("click", () => showScreen("search"));
document.querySelector("#openWhy").addEventListener("click", () => {
  renderSignals();
  showScreen("why");
});
document.querySelector("#closeWhy").addEventListener("click", () => showScreen("answer"));
document.querySelector("#createPlan").addEventListener("click", () => showScreen("plan"));
document.querySelector("#restartFromPlan").addEventListener("click", resetDemo);
document.querySelector("#resetDemo").addEventListener("click", resetDemo);
document.querySelector("#openNotes").addEventListener("click", () => {
  notesOverlay.hidden = false;
});
document.querySelector("#closeNotes").addEventListener("click", () => {
  notesOverlay.hidden = true;
});
document.querySelector(".close-plan").addEventListener("click", resetDemo);
notesOverlay.addEventListener("click", (event) => {
  if (event.target === notesOverlay) {
    notesOverlay.hidden = true;
  }
});

document.querySelectorAll(".suggestion-query").forEach((button) => {
  button.addEventListener("click", () => {
    queryInput.value = button.querySelector("span:nth-child(2)").textContent.trim();
    runQuestion();
  });
});
