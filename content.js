const ENCRYPTION_KEY_SEED = 0.6789;  // Default seed
const CHAOS_PARAMETER = 3.99;        // Default chaos parameter

// --- Chaos key stream generator using Logistic Map ---
function generateChaoticKey(length, seed = ENCRYPTION_KEY_SEED, r = CHAOS_PARAMETER) {
  const keyStream = [];
  let x = seed;
  for (let i = 0; i < length; i++) {
    x = r * x * (1 - x); // logistic map equation
    const byte = Math.floor(x * 256) % 256;
    keyStream.push(byte);
  }
  return keyStream;
}

// --- Encrypt using chaotic key stream ---
function encryptText(plainText, seed = ENCRYPTION_KEY_SEED, r = CHAOS_PARAMETER) {
  const keyStream = generateChaoticKey(plainText.length, seed, r);
  const encrypted = [];
  for (let i = 0; i < plainText.length; i++) {
    const charCode = plainText.charCodeAt(i);
    encrypted.push(charCode ^ keyStream[i]); // XOR each char with chaotic byte
  }
  return btoa(String.fromCharCode(...encrypted)); // base64 encode result
}

// --- Decrypt using chaotic key stream ---
function decryptText(base64, seed = ENCRYPTION_KEY_SEED, r = CHAOS_PARAMETER) {
  try {
    const encrypted = atob(base64);
    const keyStream = generateChaoticKey(encrypted.length, seed, r);
    const decrypted = [];
    for (let i = 0; i < encrypted.length; i++) {
      const byte = encrypted.charCodeAt(i);
      decrypted.push(byte ^ keyStream[i]);
    }
    return String.fromCharCode(...decrypted);
  } catch (e) {
    alert("Decryption failed.");
    return null;
  }
}

// --- Detect sensitive data using regex ---
function detectSensitive(text) {
  const patterns = [
    /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z]{2,}\b/gi, // email
    /\b\d{10,}\b/g,                                      // phone numbers
    /\b(pass(word)?|secret|key|otp|pin)[^\s]{0,10}\b/gi  // sensitive keywords
  ];
  let matches = [];
  patterns.forEach((regex) => {
    const found = text.match(regex);
    if (found) matches.push(...found);
  });
  return matches;
}

// --- Mask and encrypt detected sensitive info ---
function processInput(input) {
  let value = input.value || input.innerText;
  if (!value) return;

  const sensitive = detectSensitive(value);
  if (sensitive.length === 0) return;

  let map = {};
  try {
    map = JSON.parse(input.dataset.encryptedMap || "{}");
  } catch {}

  sensitive.forEach((word) => {
    const encrypted = encryptText(word);
    const masked = "********_" + Object.keys(map).length;
    const regex = new RegExp(word, "g");
value = value.replace(regex, masked);
map[masked] = encrypted;

    value = value.replace(regex, masked);
    map[masked + "_" + encrypted.slice(0, 5)] = encrypted;
  });

  input.dataset.encryptedMap = JSON.stringify(map);

  if (input.value !== undefined) {
    input.value = value;
  } else {
    input.innerText = value;
  }
}

// --- Prompt user for seed and decrypt masked text ---
function decryptMaskedText() {
  const seed = parseFloat(prompt("Enter secret seed to decrypt (e.g., 0.6789):"));
  if (!seed || isNaN(seed)) return;

  const inputs = document.querySelectorAll("input, textarea, [contenteditable='true']");
  inputs.forEach((input) => {
    let value = input.value || input.innerText;
    let map = {};
    try {
      map = JSON.parse(input.dataset.encryptedMap || "{}");
    } catch {}

    Object.entries(map).forEach(([_, encrypted]) => {
      const decrypted = decryptText(encrypted, seed);
      if (decrypted) {
        Object.entries(map).forEach(([masked, encrypted]) => {
  const decrypted = decryptText(encrypted, seed);
  if (decrypted) {
    value = value.replace(masked, decrypted);
  }
});

      }
    });

    if (input.value !== undefined) {
      input.value = value;
    } else {
      input.innerText = value;
    }

    input.dataset.encryptedMap = "{}";
  });
}

// --- Attach input listeners ---
function monitorAllInputs() {
  const attach = (input) => {
    input.addEventListener("input", () => processInput(input));
  };

  const observe = () => {
    const allInputs = document.querySelectorAll(
      "input[type='text'], input[type='email'], textarea, [contenteditable='true']"
    );
    allInputs.forEach(attach);
  };

  const observer = new MutationObserver(observe);
  observer.observe(document.body, { childList: true, subtree: true });

  observe();
}

monitorAllInputs();

// --- Listen for decrypt command from background script ---
chrome.runtime.onMessage.addListener((request) => {
  if (request.action === "decrypt") {
    decryptMaskedText();
  }
});
