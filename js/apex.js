// APEX SECURE - Core JS Utilities

// Simulate scan delay
function simulateScan(ms = 2000) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

// Animate number counter
function animateCounter(el, target, duration = 1500) {
  let start = 0;
  const step = target / (duration / 16);
  const timer = setInterval(() => {
    start += step;
    if (start >= target) { start = target; clearInterval(timer); }
    el.textContent = Math.round(start);
  }, 16);
}

// Random risk score helper
function getRiskLevel(score) {
  if (score < 35) return { level: 'LOW', cls: 'risk-low', color: '#00ff88', text: 'Safe — No significant threats detected.' };
  if (score < 70) return { level: 'MEDIUM', cls: 'risk-medium', color: '#ffaa00', text: 'Caution — Suspicious patterns detected.' };
  return { level: 'HIGH', cls: 'risk-high', color: '#ff003c', text: 'Danger — Critical threat indicators found!' };
}

// Render risk score UI
function renderRiskScore(containerId, score, details = []) {
  const r = getRiskLevel(score);
  const container = document.getElementById(containerId);
  if (!container) return;
  container.innerHTML = `
    <div class="risk-score">
      <div class="risk-circle ${r.cls}">
        <span class="score-num">${score}</span>
        <span class="score-pct">RISK</span>
      </div>
      <div class="risk-details">
        <h3 style="color:${r.color}">${r.level} RISK</h3>
        <p>${r.text}</p>
      </div>
    </div>
    <div class="indicators">
      ${details.map(d => `
        <div class="indicator">
          <span class="indicator-dot ${d.bad ? 'dot-red' : 'dot-green'}"></span>
          <span>${d.text}</span>
        </div>`).join('')}
    </div>
  `;
}

// Terminal log helper
function termLog(termId, msg, type = '') {
  const term = document.getElementById(termId);
  if (!term) return;
  const line = document.createElement('div');
  line.className = `t-line ${type ? 't-' + type : ''}`;
  line.textContent = msg;
  term.appendChild(line);
  term.scrollTop = term.scrollHeight;
}

// Show/hide loading state
function setLoading(loadId, resultId, show) {
  const load = document.getElementById(loadId);
  const res = document.getElementById(resultId);
  if (load) load.classList.toggle('show', show);
  if (res) res.classList.toggle('show', !show);
}

// Password strength analyzer
const commonPasswords = ['password', '123456', '12345678', '1234', 'qwerty', '12345', 'dragon', 'pussy', 'baseball', 'football', 'letmein', 'monkey', '696969', 'abc123', 'mustang', 'michael', 'shadow', 'master', 'jennifer', '111111', '2000', 'jordan', 'superman', 'harley', '1234567', 'fuckme', 'hunter', 'fuckyou', 'trustno1', 'ranger', 'buster', 'thomas', 'tigger', 'robert', 'soccer', 'fuck', 'batman', 'test', 'pass', 'killer', 'hockey', 'george', 'charlie', 'andrew', 'michelle', 'love', 'sunshine', 'jessica', 'asshole', '6969', 'pepper', 'daniel', 'access', '123456789', '654321', 'joshua', 'maggie', 'starwars', 'silver', 'william', 'dallas', 'yankees', '123123', 'ashley', '666666', 'hello', 'amanda', 'orange', 'biteme', 'freedom', 'computer', 'sexy', 'thunder', 'nicole', 'ginger', 'heather', 'hammer', 'summer', 'corvette', 'taylor', 'fucker', 'austin', '1111', 'merlin', 'matthew', '121212', 'golfer', 'cheese', 'princess', 'martin', 'chelsea', 'patrick', 'richard', 'diamond', 'yellow', 'bigdog', 'secret', 'asdfgh', 'sparky', 'cowboy', 'camaro', 'anthony', 'matrix', 'falcon', 'iloveyou', 'bailey', 'guitar', 'jackson', 'purple', 'scooter', 'phoenix', 'aaaaaa', 'morgan', 'tigers', 'porsche', 'mickey', 'maverick', 'cookie', 'nascar', 'peanut', 'justin', '131313', 'money', 'horny', 'samantha', 'panties', 'steelers', 'joseph', 'snoopy', 'boomer', 'whatever', 'iceman', 'smokey', 'gateway', 'dakota', 'cowboys', 'eagles', 'chicken', 'dick', 'black', 'zxcvbn', 'please', 'andrea', 'ferrari', 'knight', 'hardcore', 'melissa', 'compaq', 'coffee', 'booboo', 'bitch', 'johnny', 'bulldog', 'xxxxxx', 'welcome', 'james', 'player', 'ncc1701', 'wizard', 'scooby', 'charles', 'junior', 'internet', 'bigdick', 'mike', 'brandy', 'tennis', 'blowjob', 'banana', 'monster', 'spider', 'lakers', 'miller', 'rabbit', 'enter', 'mercedes', 'brandon', 'steven', 'fender', 'john', 'yamaha', 'diablo', 'chris', 'boston', 'tiger', 'marine', 'chicago', 'rangers', 'gandalf', 'winter', 'bigtits', 'barney', 'edward', 'raiders', 'porn', 'badboy', 'blowme', 'spanky', 'bigdaddy', 'johnson', 'chester', 'london', 'midnight', 'blue', 'fishing', '000000', 'hannah', 'slayer', '11111111', 'rachel', 'sexsex', 'redsox', 'thx1138', 'asdf', 'marlboro', 'panther', 'zxcvbnm', 'arsenal', 'oliver', 'qazwsx', 'mother', 'victoria', '7777777', 'jasper', 'angel', 'david', 'winner', 'crystal', 'golden', 'butthead', 'viking', 'jack', 'iwantu', 'shannon', 'murphy', 'angels', 'prince', 'cameron', 'girls', 'madison', 'wilson', 'carlos', 'hooters', 'willie', 'startrek', 'captain', 'maddog', 'jasmine', 'butter', 'booger', 'angela', 'golf', 'lauren', 'rocket', 'tiffany', 'theman', 'dennis', 'liverpoo', 'flower', 'forever', 'green', 'jackie', 'muffin', 'turtle', 'sophie', 'danielle', 'redskins', 'toyota', 'jason', 'sierra', 'winston', 'debbie', 'giants', 'packers', 'newyork', 'jeremy', 'casper', 'bubba', '112233', 'sandra', 'lovers', 'mountain', 'united', 'cooper', 'driver', 'tucker', 'helpme', 'fucking', 'pookie', 'lucky', 'maxwell', '8675309', 'bear', 'suckit', 'gators', '5150', '222222', 'shithead', 'fuckoff', 'jaguar', 'monica', 'fred', 'happy', 'hotdog', 'tits', 'gemini', 'lover', 'xxxxxxxx', '777777', 'canada', 'nathan', 'victor', 'florida', '88888888', 'nicholas', 'rosebud', 'metallic', 'doctor', 'trouble', 'success', 'stupid', 'tomcat', 'warrior', 'peaches', 'apples', 'fish', 'qwertyui', 'magic', 'buddy', 'dolphins', 'rainbow', 'gunner', '987654', 'freddy', 'alexis', 'braves', 'cock', '2112', '1212', 'cocacola', 'xavier', 'dolphin', 'testing', 'bond007', 'member', 'calvin', 'voodoo', '7777', 'samson', 'alex', 'apollo', 'fire', 'tester', 'walter', 'beavis', 'voyager', 'peter', 'porno', 'bonnie', 'rush2112', 'beer', 'apple', 'scorpio', 'jonathan', 'skippy', 'sydney', 'scott', 'red123', 'power', 'gordon', 'travis', 'beaver', 'star', 'jackass', 'flyers', 'boobs', '232323', 'zzzzzz', 'steve', 'rebecca', 'scorpion', 'doggie', 'legend', 'ou812', 'yankee', 'blazer', 'bill', 'runner', 'birdie', 'bitches', '555555', 'parker', 'topgun', 'asdfasdf', 'heaven', 'viper', 'animal', '2222', 'bigboy', '4444', 'arthur', 'baby', 'private', 'godzilla', 'donald', 'williams', 'lifehack', 'phantom', 'dave', 'rock', 'august', 'sammy', 'cool', 'brian', 'platinum', 'jake', 'bronco', 'paul', 'mark', 'frank', 'heka6w2', 'copper', 'billy', 'cumshot', 'garfield', 'willow', 'cunt', 'little', 'carter', 'slut', 'albert', '69696969', 'kitten', 'super', 'jordan23', 'eagle1', 'shelby', 'america', '11111', 'jessie', 'house', 'free', '123321', 'chevy', 'bullshit', 'white', 'broncos', 'horney', 'surfer', 'nissan', '999999', 'saturn', 'airborne', 'elephant', 'marvin', 'shit', 'action', 'adidas', 'qwert', 'kevin', '1313', 'explorer', 'walker', 'police', 'christin', 'december', 'benjamin', 'wolf', 'sweet', 'therock', 'king', 'online', 'dickhead', 'brooklyn', 'teresa', 'cricket', 'sharon', 'dexter', 'racing', 'penis', 'gregory', '0000', 'teens', 'redwings', 'dreams', 'michigan', 'hentai', 'magnum', '87654321', 'nothing', 'donkey', 'trinity', 'digital', '333333', 'stella', 'cartman', 'guinness', '123abc', 'speedy', 'buffalo'];
function analyzePassword(pw) {
  let score = 0;
  const checks = {
    length8: pw.length >= 8,
    length12: pw.length >= 12,
    upper: /[A-Z]/.test(pw),
    lower: /[a-z]/.test(pw),
    number: /[0-9]/.test(pw),
    special: /[^A-Za-z0-9]/.test(pw),
    noCommon: !commonPasswords.includes(pw.toLowerCase()),
  };
  if (checks.length8) score += 15;
  if (checks.length12) score += 20;
  if (checks.upper) score += 15;
  if (checks.lower) score += 10;
  if (checks.number) score += 15;
  if (checks.special) score += 20;
  if (checks.noCommon) score += 5;
  return { score: Math.min(score, 100), checks };
}

// URL risk analyzer
function analyzeURL(url) {
  const suspicious = [];
  let risk = 0;

  try {
    // Normalize URL
    const normalized = url.startsWith('http') ? url : 'https://' + url;
    const u = new URL(normalized);

    const host = u.hostname.toLowerCase();
    const full = (u.hostname + u.pathname + u.search).toLowerCase();

    // 1. HTTPS Check
    if (!normalized.startsWith('https://')) {
      suspicious.push({ bad: true, text: 'No HTTPS — connection is unencrypted' });
      risk += 20;
    } else {
      suspicious.push({ bad: false, text: 'HTTPS encryption present' });
    }

    // 2. IP Address instead of domain
    if (/^\d{1,3}(\.\d{1,3}){3}$/.test(host)) {
      suspicious.push({ bad: true, text: 'IP address used instead of domain name' });
      risk += 35;
    }

    // 3. Suspicious TLD
    const suspectTlds = ['xyz','tk','ml','ga','cf','gq','top','buzz','click'];
    const tld = host.split('.').pop();
    if (suspectTlds.includes(tld)) {
      suspicious.push({ bad: true, text: `High-risk TLD detected (.${tld})` });
      risk += 25;
    } else {
      suspicious.push({ bad: false, text: 'Standard domain TLD' });
    }

    // 4. Too many subdomains
    const subdomainCount = host.split('.').length - 2;
    if (subdomainCount > 2) {
      suspicious.push({ bad: true, text: 'Too many subdomains — possible phishing' });
      risk += 15;
    } else {
      suspicious.push({ bad: false, text: 'Subdomain structure looks normal' });
    }

    // 5. Hyphen abuse
    if ((host.match(/-/g) || []).length > 2) {
      suspicious.push({ bad: true, text: 'Excessive hyphens in domain' });
      risk += 15;
    }

    // 6. URL length
    if (url.length > 100) {
      suspicious.push({ bad: true, text: 'Unusually long URL — obfuscation attempt' });
      risk += 10;
    }

    // 7. Phishing keywords
    const phishWords = ['login','verify','secure','account','update','confirm','bank','password','signin'];
    const found = phishWords.filter(w => full.includes(w));
    if (found.length > 1) {
      suspicious.push({ bad: true, text: `Phishing keywords detected: ${found.join(', ')}` });
      risk += 20;
    }

    // 8. Suspicious query params
    if (u.search.includes('@') || u.search.includes('redirect=')) {
      suspicious.push({ bad: true, text: 'Suspicious redirect or @ symbol found' });
      risk += 20;
    }

    // 9. Known brand impersonation
    const brands = ['google','facebook','amazon','microsoft','netflix','paypal','apple'];
    const typos = ['g00gle','faceb00k','amaz0n','micros0ft','paypa1','netfl1x'];

    if (typos.some(t => host.includes(t))) {
      suspicious.push({ bad: true, text: 'Typosquatting (fake brand) detected' });
      risk += 40;
    }

    if (brands.some(b => full.includes(b)) && !host.includes(b)) {
      suspicious.push({ bad: true, text: 'Brand name used in URL path — possible impersonation' });
      risk += 25;
    }

    // 10. Homograph attack detection (Unicode)
    if (/[^\x00-\x7F]/.test(host)) {
      suspicious.push({ bad: true, text: 'Unicode characters detected (homograph attack)' });
      risk += 30;
    }

    // 11. Domain entropy (randomness detection)
    function entropy(str) {
      const map = {};
      for (let c of str) map[c] = (map[c] || 0) + 1;
      return Object.values(map).reduce((e, f) => {
        const p = f / str.length;
        return e - p * Math.log2(p);
      }, 0);
    }

    const ent = entropy(host.replace(/\./g, ''));
    if (ent > 4) {
      suspicious.push({ bad: true, text: 'High randomness in domain — likely auto-generated' });
      risk += 20;
    }

  } catch (err) {
    risk = 60;
    suspicious.push({ bad: true, text: 'Invalid or malformed URL' });
  }

  // Normalize score
  const score = Math.min(risk, 100);

  // Classification
  let verdict = 'Safe';
  if (score > 70) verdict = 'High Risk (Phishing Likely)';
  else if (score > 40) verdict = 'Suspicious';
  else verdict = 'Safe';

  return {
    score,
    verdict,
    confidence: score + '%',
    indicators: suspicious
  };
}

// Exports for use across pages
window.APEX = { simulateScan, animateCounter, getRiskLevel, renderRiskScore, termLog, setLoading, analyzePassword, analyzeURL };
