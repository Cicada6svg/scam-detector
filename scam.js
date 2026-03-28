// ============================================
// ShieldNet Lite v2.0 - Fixed & Complete
// ============================================

let selectedType = 'sms';

// ============================================
// TYPE SELECTOR
// ============================================
function selectType(btn, type) {
  document.querySelectorAll('.type-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  selectedType = type;
}

// ============================================
// CHARACTER COUNTER
// ============================================
document.addEventListener('DOMContentLoaded', function () {
  var textarea = document.getElementById('inputText');
  if (textarea) {
    textarea.addEventListener('input', function () {
      document.getElementById('charCount').textContent = textarea.value.length;
    });
  }
  renderHistory();
  updateStats();
});

// ============================================
// SCAM PATTERNS
// ============================================
var SCAM_PATTERNS = [
  {
    key: 'urgency',
    weight: 15,
    color: '#f97316',
    icon: '⏰',
    label: 'Urgency / Pressure',
    patterns: [
      /urgent/i, /immediately/i, /act now/i,
      /limited time/i, /do not delay/i, /last chance/i,
      /hurry/i, /within \d+ hours/i, /expires today/i
    ]
  },
  {
    key: 'prize',
    weight: 25,
    color: '#eab308',
    icon: '🎰',
    label: 'Fake Prize / Lottery',
    patterns: [
      /you have won/i, /congratulations/i, /winner/i,
      /lottery/i, /prize/i, /jackpot/i, /claim your/i,
      /lucky draw/i, /been selected/i, /promotion/i
    ]
  },
  {
    key: 'mpesa',
    weight: 20,
    color: '#22c55e',
    icon: '💚',
    label: 'M-Pesa Impersonation',
    patterns: [
      /mpesa/i, /m-pesa/i, /safaricom/i, /paybill/i,
      /till number/i, /lipa na/i, /buy goods/i,
      /reverse.*transaction/i, /mpesa pin/i
    ]
  },
  {
    key: 'airtel',
    weight: 20,
    color: '#ef4444',
    icon: '❤️',
    label: 'Airtel Money Impersonation',
    patterns: [
      /airtel money/i, /airtel/i, /airtel pin/i,
      /airtel transfer/i, /airtel agent/i, /airtel promotion/i
    ]
  },
  {
    key: 'credentials',
    weight: 35,
    color: '#dc2626',
    icon: '🔑',
    label: 'PIN / OTP / Password Request',
    patterns: [
      /\bpin\b/i, /\botp\b/i, /password/i,
      /secret code/i, /verification code/i,
      /enter your/i, /provide your/i,
      /send your/i, /one.?time/i, /confirm your pin/i
    ]
  },
  {
    key: 'impersonation',
    weight: 25,
    color: '#8b5cf6',
    icon: '🎭',
    label: 'Authority Impersonation',
    patterns: [
      /safaricom agent/i, /safaricom support/i,
      /airtel agent/i, /airtel support/i,
      /bank official/i, /government official/i,
      /police/i, /kra/i, /revenue authority/i, /ministry/i
    ]
  },
  {
    key: 'refund',
    weight: 20,
    color: '#f59e0b',
    icon: '💸',
    label: 'Fake Refund / Overpayment',
    patterns: [
      /sent.*by mistake/i, /wrong number/i, /refund/i,
      /overpaid/i, /send back/i, /return the money/i,
      /accidentally sent/i, /mistake.*payment/i,
      /error.*transfer/i
    ]
  },
  {
    key: 'phishing',
    weight: 25,
    color: '#06b6d4',
    icon: '🎣',
    label: 'Phishing / Suspicious Links',
    patterns: [
      /click here/i, /click the link/i, /bit\.ly/i,
      /tinyurl/i, /verify your account/i,
      /login here/i, /update your account/i,
      /confirm your account/i, /follow this link/i,
      /http:\/\//i
    ]
  },
  {
    key: 'moneyRequest',
    weight: 20,
    color: '#f43f5e',
    icon: '💰',
    label: 'Money Transfer Request',
    patterns: [
      /send ksh/i, /send kes/i, /transfer \d+/i,
      /deposit \d+/i, /pay ksh/i, /registration fee/i,
      /processing fee/i, /activation fee/i,
      /advance fee/i, /send.*fee/i, /pay.*to receive/i,
      /pay.*to claim/i
    ]
  },
  {
    key: 'threat',
    weight: 35,
    color: '#b91c1c',
    icon: '⚠️',
    label: 'Threats / Intimidation',
    patterns: [
      /account.*blocked/i, /account.*suspended/i,
      /account.*closed/i, /legal action/i,
      /you will be arrested/i, /court/i,
      /failure to comply/i, /blacklisted/i,
      /lose your account/i, /deactivated/i
    ]
  },
  {
    key: 'investment',
    weight: 20,
    color: '#10b981',
    icon: '📈',
    label: 'Fake Investment',
    patterns: [
      /double your money/i, /guaranteed profit/i,
      /guaranteed returns/i, /passive income/i,
      /earn \d+ daily/i, /earn \d+ weekly/i,
      /invest.*and earn/i, /forex/i,
      /crypto.*guaranteed/i
    ]
  },
  {
    key: 'personalInfo',
    weight: 25,
    color: '#7c3aed',
    icon: '🪪',
    label: 'Personal Info Request',
    patterns: [
      /national id/i, /id number/i, /id card/i,
      /date of birth/i, /full name/i, /home address/i,
      /next of kin/i, /send.*photo/i, /send.*selfie/i,
      /copy of.*passport/i
    ]
  }
];

// ============================================
// SAFETY TIPS
// ============================================
var SAFETY_TIPS = [
  "Never share your M-Pesa or Airtel PIN with anyone.",
  "Safaricom and Airtel will NEVER ask for your PIN via SMS.",
  "Real prizes never require you to pay a fee to claim them.",
  "Always verify 'wrong transfer' claims in your own transaction history.",
  "Do not click unrecognized links in SMS messages.",
  "If someone claims to be an agent, hang up and call the official number.",
  "Block and report suspicious numbers immediately.",
  "Never send money to someone you have not verified in person.",
  "If it sounds too good to be true, it is almost certainly a scam.",
  "Safaricom's official number is 0722 000 100.",
  "Airtel's official number is 0733 000 100.",
  "Take a screenshot and report to DCI Kenya: 0800 722 203.",
  "Never give out your National ID number to unknown callers.",
  "Enable transaction confirmation prompts on your mobile money app.",
  "Always double-check the sender number against official numbers."
];

// ============================================
// ACTIONS BY RISK LEVEL
// ============================================
var ACTIONS = {
  safe: [
    "✅ No action needed — message appears safe.",
    "🔍 Stay alert and keep monitoring unusual messages.",
    "📖 Learn about scam tactics to stay protected."
  ],
  low: [
    "⚠️ Be cautious before responding.",
    "🔍 Verify the sender through official channels.",
    "🚫 Do not send money or share personal info yet."
  ],
  medium: [
    "🚫 Do NOT respond, send money, or share any info.",
    "📞 Call Safaricom (0722 000 100) or Airtel (0733 000 100) to verify.",
    "📸 Screenshot the message as evidence.",
    "🚨 Report to DCI Kenya: 0800 722 203."
  ],
  high: [
    "🚫 STOP — Do not respond or send any money.",
    "📵 Block this number immediately.",
    "📸 Screenshot the message as evidence.",
    "📞 Report to Safaricom Fraud: fraud@safaricom.co.ke",
    "🚨 Report to DCI Kenya: 0800 722 203.",
    "👮 Visit your nearest police station if threatened."
  ],
  critical: [
    "🚨 DANGER — This is almost certainly a scam!",
    "🚫 Do NOT send money, click links, or share any info.",
    "📵 Block this number IMMEDIATELY.",
    "📸 Screenshot everything as evidence.",
    "📞 Call Safaricom Fraud: 0722 000 100",
    "📞 Call Airtel: 0733 000 100",
    "🚨 Call DCI Kenya NOW: 0800 722 203",
    "👮 File a report at your nearest police station."
  ]
};

// ============================================
// REPORT CONTACTS
// ============================================
var REPORT_CONTACTS = {
  mpesa: [
    {
      org: '💚 Safaricom',
      contact: 'Call: 0722 000 100\nSMS: *444#\nEmail: fraud@safaricom.co.ke'
    },
    {
      org: '👮 DCI Kenya',
      contact: 'Call: 0800 722 203\nEmail: dci@dci.go.ke'
    },
    {
      org: '📡 CA Kenya',
      contact: 'Call: 0800 724 222\nEmail: info@ca.go.ke'
    }
  ],
  airtel: [
    {
      org: '❤️ Airtel Kenya',
      contact: 'Call: 0733 000 100\nDial: 0100\nEmail: airtelcare@ke.airtel.com'
    },
    {
      org: '👮 DCI Kenya',
      contact: 'Call: 0800 722 203\nEmail: dci@dci.go.ke'
    },
    {
      org: '📡 CA Kenya',
      contact: 'Call: 0800 724 222\nEmail: info@ca.go.ke'
    }
  ],
  all: [
    {
      org: '💚 Safaricom',
      contact: 'Call: 0722 000 100\nEmail: fraud@safaricom.co.ke'
    },
    {
      org: '❤️ Airtel Kenya',
      contact: 'Call: 0733 000 100\nEmail: airtelcare@ke.airtel.com'
    },
    {
      org: '👮 DCI Kenya',
      contact: 'Call: 0800 722 203\nEmail: dci@dci.go.ke'
    }
  ]
};

// ============================================
// MAIN ANALYZE FUNCTION
// ============================================
function analyze() {
  try {
    var textEl = document.getElementById('inputText');
    var phoneEl = document.getElementById('phoneNumber');
    var networkEl = document.getElementById('networkSelect');

    if (!textEl) { alert('Error: Text area not found!'); return; }

    var text = textEl.value.trim();
    var phone = phoneEl ? phoneEl.value.trim() : '';
    var network = networkEl ? networkEl.value : 'all';

    if (!text || text.length === 0) {
      alert('⚠️ Please paste a message to analyze.');
      return;
    }

    var totalScore = 0;
    var flagsFound = [];
    var categoryResults = [];
    var matchedWords = [];

    // Run pattern checks
    for (var i = 0; i < SCAM_PATTERNS.length; i++) {
      var category = SCAM_PATTERNS[i];
      var hit = false;

      for (var j = 0; j < category.patterns.length; j++) {
        var match = text.match(category.patterns[j]);
        if (match) {
          if (!hit) {
            totalScore += category.weight;
            hit = true;
            flagsFound.push(category.label);
          }
          if (match[0] && matchedWords.indexOf(match[0].trim()) === -1) {
            matchedWords.push(match[0].trim());
          }
        }
      }

      categoryResults.push({
        icon: category.icon,
        label: category.label,
        color: category.color,
        hit: hit
      });
    }

    // Cap score at 100
    var riskScore = Math.min(totalScore, 100);

    // Determine risk level
    var riskLevel, badgeClass, message, actionKey, riskColor;

    if (riskScore === 0) {
      riskLevel = '✅ SAFE';
      badgeClass = 'badge-safe';
      message = 'No scam indicators detected. This message appears safe. Always stay cautious and verify senders independently.';
      actionKey = 'safe';
      riskColor = '#22c55e';
    } else if (riskScore <= 20) {
      riskLevel = '🟡 LOW RISK';
      badgeClass = 'badge-low';
      message = 'Minor suspicious elements found. Proceed with caution and verify the sender.';
      actionKey = 'low';
      riskColor = '#eab308';
    } else if (riskScore <= 45) {
      riskLevel = '🟠 MEDIUM RISK';
      badgeClass = 'badge-medium';
      message = 'Several scam indicators detected. Do NOT share personal info or send money.';
      actionKey = 'medium';
      riskColor = '#f97316';
    } else if (riskScore <= 70) {
      riskLevel = '🔴 HIGH RISK';
      badgeClass = 'badge-high';
      message = 'This message is very likely a SCAM. Do not respond or send any money!';
      actionKey = 'high';
      riskColor = '#ef4444';
    } else {
      riskLevel = '🚨 CRITICAL - SCAM DETECTED';
      badgeClass = 'badge-critical';
      message = 'DANGER! This is almost certainly a scam. Block  the sender and report to authorities immediately!';
      actionKey = 'critical';
      riskColor = '#dc2626';
    }

    // ---- SHOW RESULT CARD ----
    var resultCard = document.getElementById('resultCard');
    resultCard.style.display = 'block';

    // ---- TIMESTAMP ----
    var timeEl = document.getElementById('analysisTime');
    if (timeEl) {
      timeEl.textContent = new Date().toLocaleString();
    }

    // ---- RISK METER ----
    var meterFill = document.getElementById('meterFill');
    if (meterFill) {
      meterFill.style.width = riskScore + '%';
      meterFill.style.background = riskColor;
    }

    // ---- SCORE CIRCLE ----
    var scoreCircle = document.getElementById('riskScoreCircle');
    var riskPercent = document.getElementById('riskPercent');
    if (scoreCircle && riskPercent) {
      riskPercent.textContent = riskScore;
      scoreCircle.style.borderColor = riskColor;
      scoreCircle.style.color = riskColor;
    }

    // ---- BADGE ----
    var badge = document.getElementById('riskBadge');
    if (badge) {
      badge.textContent = riskLevel;
      badge.className = 'badge ' + badgeClass;
    }

    // ---- SUMMARY MESSAGE ----
    var resultEl = document.getElementById('result');
    if (resultEl) {
      resultEl.textContent = message;
    }

    // ---- CATEGORY BREAKDOWN ----
    var breakdownGrid = document.getElementById('breakdownGrid');
    if (breakdownGrid) {
      breakdownGrid.innerHTML = '';
      for (var k = 0; k < categoryResults.length; k++) {
        var cat = categoryResults[k];
        var item = document.createElement('div');
        item.className = 'breakdown-item';
        item.innerHTML =
          '<div class="cat-name">' + cat.icon + ' ' + cat.label + '</div>' +
          '<div class="cat-bar">' +
            '<div class="cat-fill" style="width:' + (cat.hit ? '100' : '0') + '%;' +
            'background:' + (cat.hit ? cat.color : '#334155') + '"></div>' +
          '</div>' +
          '<div class="cat-score" style="color:' + (cat.hit ? cat.color : '#475569') + '">' +
            (cat.hit ? '⚠️ Detected' : '✅ Clear') +
          '</div>';
        breakdownGrid.appendChild(item);
      }
    }

    // ---- RED FLAGS ----
    var flagsList = document.getElementById('flagsList');
    if (flagsList) {
      flagsList.innerHTML = '';
      if (flagsFound.length === 0) {
        flagsList.innerHTML =
          '<li style="color:#6ee7b7;background:#0d2e22;' +
          'padding:9px 14px;border-radius:8px;">✅ No red flags found</li>';
      } else {
        for (var f = 0; f < flagsFound.length; f++) {
          var li = document.createElement('li');
          li.textContent = '🚩 ' + flagsFound[f];
          flagsList.appendChild(li);
        }
      }
    }

    // ---- HIGHLIGHTED MESSAGE ----
    var highlightedText = text;
    for (var w = 0; w < matchedWords.length; w++) {
      var word = matchedWords";
      if (word.length > 2) {
        var escaped = word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        var regex = new RegExp('(' + escaped + ')', 'gi');
        highlightedText = highlightedText.replace(
          regex,
          '<span class="highlight-word">$1</span>'
        );
      }
    }
    var highlightEl = document.getElementById('highlightedText');
    if (highlightEl) {
      highlightEl.innerHTML = highlightedText;
    }

    // ---- SAFETY TIPS (4 random) ----
    var tipsList = document.getElementById('tipsList');
    if (tipsList) {
      tipsList.innerHTML = '';
      var shuffledTips = SAFETY_TIPS.slice().sort(function () {
        return 0.5 - Math.random();
      }).slice(0, 4);
      for (var t = 0; t < shuffledTips.length; t++) {
        var tipLi = document.createElement('li');
        tipLi.textContent = '💡 ' + shuffledTips[t];
        tipsList.appendChild(tipLi);
      }
    }

    // ---- WHAT TO DO NOW ----
    var actionList = document.getElementById('actionList');
    if (actionList) {
      actionList.innerHTML = '';
      var actions = ACTIONS[actionKey];
      for (var a = 0; a < actions.length; a++) {
        var actionLi = document.createElement('li');
        actionLi.textContent = actions[a];
        actionList.appendChild(actionLi);
      }
    }

    // ---- REPORT CONTACTS ----
    var reportInfo = document.getElementById('reportInfo');
    if (reportInfo) {
      reportInfo.innerHTML = '';
      var contacts = REPORT_CONTACTS[network] || REPORT_CONTACTS['all'];
      for (var c = 0; c < contacts.length; c++) {
        var contactCard = document.createElement('div');
        contactCard.className = 'report-card';
        contactCard.innerHTML =
          '<div class="org-name">' + contacts[c].org + '</div>' +
          '<div class="contact">' +
          contacts[c].contact.replace(/\n/g, '<br/>') +
          '</div>';
        reportInfo.appendChild(contactCard);
      }

      // Add reported phone if provided
      if (phone && phone.length > 0) {
        var phoneCard = document.createElement('div');
        phoneCard.className = 'report-card';
        phoneCard.innerHTML =
          '<div class="org-name">📵 Reported Number</div>' +
          '<div class="contact">' + phone + '<br/>' +
          '<span style="color:#ef4444">Block this number immediately</span>' +
          '</div>';
        reportInfo.appendChild(phoneCard);
      }
    }

    // ---- SAVE HISTORY & UPDATE STATS ----
    saveHistory(text, riskLevel, riskScore, badgeClass, network);
    updateScanStats(riskScore);

    // ---- SCROLL TO RESULT ----
    setTimeout(function () {
      var rc = document.getElementById('resultCard');
      if (rc) rc.scrollIntoView({ behavior: 'smooth' });
    }, 100);

  } catch (err) {
    alert('❌ An error occurred: ' + err.message);
    console.error('ShieldNet Error:', err);
  }
}

// ============================================
// COPY REPORT
// ============================================
function copyReport() {
  var text = document.getElementById('inputText').value.trim();
  if (!text) {
    alert('⚠️ Analyze a message first before copying.');
    return;
  }

  var badge = document.getElementById('riskBadge').textContent;
  var score = document.getElementById('riskPercent').textContent;
  var message = document.getElementById('result').textContent;
  var time = new Date().toLocaleString();

  var flags = [];
  var flagItems = document.querySelectorAll('#flagsList li');
  for (var i = 0; i < flagItems.length; i++) {
    flags.push('  • ' + flagItems[i].textContent);
  }

  var report =
    '========================================\n' +
    '🔐 SHIELDNET LITE - SCAM ANALYSIS REPORT\n' +
    '========================================\n' +
    '📅 Date    : ' + time + '\n' +
    '📊 Risk    : ' + badge + '\n' +
    '🎯 Score   : ' + score + '/100\n' +
    '📝 Summary : ' + message + '\n\n' +
    '🚩 RED FLAGS:\n' + flags.join('\n') + '\n\n' +
    '📩 ORIGINAL MESSAGE:\n"' + text + '"\n\n' +
    '📢 REPORT TO:\n' +
    '  • Safaricom Fraud : 0722 000 100\n' +
    '  • Airtel Kenya    : 0733 000 100\n' +
    '  • DCI Kenya       : 0800 722 203\n' +
    '========================================\n' +
    'Generated by ShieldNet Lite 🔐';

  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(report).then(function () {
      alert('✅ Report copied to clipboard!');
    }).catch(function () {
      fallbackCopy(report);
    });
  } else {
    fallbackCopy(report);
  }
}

function fallbackCopy(text) {
  var el = document.createElement('textarea');
  el.value = text;
  el.style.position = 'fixed';
  el.style.opacity = '0';
  document.body.appendChild(el);
  el.focus();
  el.select();
  try {
    document.execCommand('copy');
    alert('✅ Report copied to clipboard!');
  } catch (e) {
    alert('❌ Could not copy. Please copy manually.');
  }
  document.body.removeChild(el);
}

// ============================================
// STATS FUNCTIONS
// ============================================
function updateScanStats(riskScore) {
  var stats = JSON.parse(
    localStorage.getItem('shieldnet_stats') ||
    '{"scans":0,"scams":0,"safe":0}'
  );
  stats.scans++;
  if (riskScore > 45) {
    stats.scams++;
  } else {
    stats.safe++;
  }
  localStorage.setItem('shieldnet_stats', JSON.stringify(stats));
  updateStats();
}

function updateStats() {
  var stats = JSON.parse(
    localStorage.getItem('shieldnet_stats') ||
    '{"scans":0,"scams":0,"safe":0}'
  );
  var rate = stats.scans > 0
    ? Math.round((stats.scams / stats.scans) * 100)
    : 0;

  var statScans = document.getElementById('statScans');
  var statScams = document.getElementById('statScams');
  var statSafe = document.getElementById('statSafe');
  var statRate = document.getElementById('statRate');
  var scanCount = document.getElementById('scanCount');
  var scamCount = document.getElementById('scamCount');

  if (statScans) statScans.textContent = stats.scans;
  if (statScams) statScams.textContent = stats.scams;
  if (statSafe)  statSafe.textContent  = stats.safe;
  if (statRate)  statRate.textContent  = rate + '%';
  if (scanCount) scanCount.textContent = '🔍 Scans: ' + stats.scans;
  if (scamCount) scamCount.textContent = '🚨 Scams Caught: ' + stats.scams;
}

// ============================================
// HISTORY FUNCTIONS
// ============================================
function saveHistory(text, riskLevel, score, badgeClass, network) {
  var history = JSON.parse(
    localStorage.getItem('shieldnet_history') || '[]'
  );
  var entry = {
    preview: text.substring(0, 70) + (text.length > 70 ? '...' : ''),
    riskLevel: riskLevel,
    score: score,
    badgeClass: badgeClass,
    network: network,
    time: new Date().toLocaleString()
  };
  history.unshift(entry);
  if (history.length > 15) history.pop();
  localStorage.setItem('shieldnet_history', JSON.stringify(history));
  renderHistory();
}

function renderHistory() {
  var history = JSON.parse(
    localStorage.getItem('shieldnet_history') || '[]'
  );
  var container = document.getElementById('historyList');
  if (!container) return;
  container.innerHTML = '';

  if (history.length === 0) {
    container.innerHTML =
      '<div class="empty-state">' +
      '<i class="fas fa-inbox"></i>' +
      '<p>No scans yet. Paste a message above to get started!</p>' +
      '</div>';
    return;
  }

  var colors = {
    'badge-safe':     { bg: '#14532d', color: '#86efac' },
    'badge-low':      { bg: '#713f12', color: '#fde68a' },
    'badge-medium':   { bg: '#7c2d12', color: '#fed7aa' },
    'badge-high':     { bg: '#7f1d1d', color: '#fecaca' },
    'badge-critical': { bg: '#450a0a', color: '#ff4444' }
  };

  for (var i = 0; i < history.length; i++) {
    var entry = history[i];
    var c = colors[entry.badgeClass] || colors['badge-safe'];
    var div = document.createElement('div');
    div.className = 'history-item';
    div.innerHTML =
      '<div class="h-preview">' + entry.preview + '</div>' +
      '<span class="h-badge" style="background:' + c.bg +
      ';color:' + c.color + '">' +
      entry.score + '% ' + entry.riskLevel +
      '</span>' +
      '<span class="h-time">' + entry.time + '</span>';
    container.appendChild(div);
  }
}

function clearHistory() {
  if (confirm('🗑️ Clear all scan history?')) {
    localStorage.removeItem('shieldnet_history');
    renderHistory();
  }
}

// ============================================
// CLEAR FORM
// ============================================
function clearAll() {
  var inputText = document.getElementById('inputText');
  var phoneNumber = document.getElementById('phoneNumber');
  var networkSelect = document.getElementById('networkSelect');
  var charCount = document.getElementById('charCount');
  var resultCard = document.getElementById('resultCard');

  if (inputText)    inputText.value = '';
  if (phoneNumber)  phoneNumber.value = '';
  if (networkSelect) networkSelect.value = 'all';
  if (charCount)    charCount.textContent = '0';
  if (resultCard)   resultCard.style.display = 'none';

  var typeBtns = document.querySelectorAll('.type-btn');
  for (var i = 0; i < typeBtns.length; i++) {
    typeBtns[i].classList.remove('active');
  }
  var firstBtn = document.querySelector('.type-btn');
  if (firstBtn) firstBtn.classList.add('active');
  selectedType = 'sms';
}

// ============================================
// START APP
// ============================================
window.onload = function () {
  renderHistory();
  updateStats();
};