import { UrlBreakdown, LexicalAnalysis, SimulatedThreatIntel } from '../types';

// High risk TLDs frequently abused in bulletproof hosting & phishing campaigns
const HIGH_RISK_TLDS = new Set([
  'xyz', 'top', 'work', 'click', 'buzz', 'cfd', 'rest', 'gq', 'tk', 'ml', 'ga', 
  'cf', 'icu', 'cam', 'monster', 'sbs', 'quest', 'cyou', 'beauty', 'hair', 'skin',
  'stream', 'live', 'cc', 'ru', 'su', 'ws', 'link', 'press', 'vip', 'surf'
]);

// URL Shorteners
const URL_SHORTENERS = new Set([
  'bit.ly', 'tinyurl.com', 't.co', 'is.gd', 'cutt.ly', 'ow.ly', 'buff.ly', 
  'shorturl.at', 'rb.gy', 'rebrand.ly', 'tiny.cc', 'shorte.st', 'v.gd', 'qr.ae'
]);

// Sensitive keywords associated with credential harvesting & social engineering
const SENSITIVE_KEYWORDS = [
  'login', 'signin', 'sign-in', 'log-in', 'secure', 'security', 'verify', 'verification',
  'account', 'update', 'banking', 'online-banking', 'authenticate', 'auth', '2fa', 'mfa',
  'recovery', 'reset', 'password', 'passcode', 'credential', 'webscr', 'cmd=_login',
  'support', 'billing', 'invoice', 'payment', 'wallet', 'metamask', 'phantom', 'ledger',
  'binance', 'coinbase', 'paypal', 'appleid', 'microsoft', 'office365', 'outlook', 'netflix',
  'dhl', 'fedex', 'usps', 'parcel', 'tracking', 'tax', 'refund', 'kyc', 'confirm'
];

// Open redirect parameter keys
const REDIRECT_PARAM_KEYS = [
  'redirect', 'redirect_to', 'redirect_uri', 'url', 'uri', 'dest', 'destination',
  'next', 'target', 'return', 'return_to', 'r', 'u', 'goto', 'link', 'forward', 'out'
];

// Confusable Unicode characters map (Homograph / IDN attacks)
const CONFUSABLES_MAP: Record<string, { latin: string; script: string; name: string }> = {
  // Cyrillic
  '\u0430': { latin: 'a', script: 'Cyrillic', name: 'Cyrillic Small Letter A' },
  '\u0410': { latin: 'A', script: 'Cyrillic', name: 'Cyrillic Capital Letter A' },
  '\u0435': { latin: 'e', script: 'Cyrillic', name: 'Cyrillic Small Letter Ie' },
  '\u0415': { latin: 'E', script: 'Cyrillic', name: 'Cyrillic Capital Letter Ie' },
  '\u043E': { latin: 'o', script: 'Cyrillic', name: 'Cyrillic Small Letter O' },
  '\u041E': { latin: 'O', script: 'Cyrillic', name: 'Cyrillic Capital Letter O' },
  '\u0440': { latin: 'p', script: 'Cyrillic', name: 'Cyrillic Small Letter Er' },
  '\u0420': { latin: 'P', script: 'Cyrillic', name: 'Cyrillic Capital Letter Er' },
  '\u0441': { latin: 'c', script: 'Cyrillic', name: 'Cyrillic Small Letter Es' },
  '\u0421': { latin: 'C', script: 'Cyrillic', name: 'Cyrillic Capital Letter Es' },
  '\u0445': { latin: 'x', script: 'Cyrillic', name: 'Cyrillic Small Letter Ha' },
  '\u0425': { latin: 'X', script: 'Cyrillic', name: 'Cyrillic Capital Letter Ha' },
  '\u0443': { latin: 'y', script: 'Cyrillic', name: 'Cyrillic Small Letter U' },
  '\u0456': { latin: 'i', script: 'Cyrillic', name: 'Cyrillic Small Letter Byelorussian-Ukrainian I' },
  '\u0458': { latin: 'j', script: 'Cyrillic', name: 'Cyrillic Small Letter Je' },
  '\u0455': { latin: 's', script: 'Cyrillic', name: 'Cyrillic Small Letter Dze' },
  '\u0432': { latin: 'B', script: 'Cyrillic', name: 'Cyrillic Small Letter Ve' },
  '\u043C': { latin: 'M', script: 'Cyrillic', name: 'Cyrillic Small Letter Em' },
  '\u0442': { latin: 'T', script: 'Cyrillic', name: 'Cyrillic Small Letter Te' },
  '\u043D': { latin: 'H', script: 'Cyrillic', name: 'Cyrillic Small Letter En' },
  '\u044F': { latin: 'R', script: 'Cyrillic', name: 'Cyrillic Small Letter Ya' },
  // Greek
  '\u03B1': { latin: 'a', script: 'Greek', name: 'Greek Small Letter Alpha' },
  '\u03BF': { latin: 'o', script: 'Greek', name: 'Greek Small Letter Omicron' },
  '\u03C1': { latin: 'p', script: 'Greek', name: 'Greek Small Letter Rho' },
  '\u03BD': { latin: 'v', script: 'Greek', name: 'Greek Small Letter Nu' },
  '\u03BA': { latin: 'k', script: 'Greek', name: 'Greek Small Letter Kappa' },
};

/**
 * Calculate Shannon Entropy of a string: H(X) = - sum(P(x) * log2(P(x)))
 * High entropy (> 4.2) in domains often indicates algorithmic domain generation (DGA) or obfuscation.
 */
export function calculateShannonEntropy(str: string): number {
  if (!str || str.length === 0) return 0;
  const frequencies: Record<string, number> = {};
  for (let i = 0; i < str.length; i++) {
    const char = str[i];
    frequencies[char] = (frequencies[char] || 0) + 1;
  }
  const len = str.length;
  let entropy = 0;
  for (const char in frequencies) {
    const p = frequencies[char] / len;
    entropy -= p * Math.log2(p);
  }
  return Number(entropy.toFixed(3));
}

/**
 * Check if a string is a standard or obfuscated IPv4/IPv6 address
 */
export function isIpAddress(host: string): boolean {
  // standard IPv4
  const ipv4Regex = /^(\d{1,3}\.){3}\d{1,3}$/;
  if (ipv4Regex.test(host)) return true;
  // Hex / Dword IP format e.g. 0x7f000001 or 2130706433
  if (/^0x[0-9a-fA-F]+$/.test(host) || /^\d{8,11}$/.test(host)) return true;
  // IPv6
  if (host.includes(':') && /^[0-9a-fA-F:]+$/.test(host)) return true;
  return false;
}

/**
 * Safely parse a raw URL string into component breakdown
 */
export function parseUrlSafe(rawInput: string): UrlBreakdown {
  let cleanInput = rawInput.trim();
  if (!cleanInput) {
    return {
      raw: '',
      isValid: false,
      protocol: '',
      hostname: '',
      port: '',
      pathname: '',
      search: '',
      hash: '',
      subdomain: '',
      registeredDomain: '',
      tld: '',
      ipAddress: null,
      queryParams: {},
    };
  }

  // Prepend protocol if absent for URL object parsing
  let urlToParse = cleanInput;
  if (!/^https?:\/\//i.test(urlToParse) && !/^ftp:\/\//i.test(urlToParse)) {
    urlToParse = 'http://' + cleanInput;
  }

  try {
    const url = new URL(urlToParse);
    const hostname = url.hostname.toLowerCase();
    
    // Split domain parts
    const hostParts = hostname.split('.');
    let tld = '';
    let registeredDomain = '';
    let subdomain = '';

    if (isIpAddress(hostname)) {
      registeredDomain = hostname;
    } else if (hostParts.length >= 2) {
      // Handle two-part TLDs like .co.uk, .com.sa, etc.
      const isDoubleTld = hostParts.length >= 3 && 
        ['co', 'com', 'org', 'net', 'gov', 'edu', 'ac'].includes(hostParts[hostParts.length - 2]);
      
      if (isDoubleTld && hostParts.length >= 3) {
        tld = `${hostParts[hostParts.length - 2]}.${hostParts[hostParts.length - 1]}`;
        registeredDomain = `${hostParts[hostParts.length - 3]}.${tld}`;
        subdomain = hostParts.slice(0, hostParts.length - 3).join('.');
      } else {
        tld = hostParts[hostParts.length - 1];
        registeredDomain = hostParts.slice(-2).join('.');
        subdomain = hostParts.slice(0, -2).join('.');
      }
    } else {
      registeredDomain = hostname;
    }

    const queryParams: Record<string, string> = {};
    url.searchParams.forEach((value, key) => {
      queryParams[key] = value;
    });

    return {
      raw: cleanInput,
      isValid: true,
      protocol: url.protocol.replace(':', ''),
      hostname,
      port: url.port,
      pathname: url.pathname,
      search: url.search,
      hash: url.hash,
      subdomain,
      registeredDomain,
      tld,
      ipAddress: isIpAddress(hostname) ? hostname : null,
      queryParams,
    };
  } catch {
    return {
      raw: cleanInput,
      isValid: false,
      protocol: '',
      hostname: cleanInput,
      port: '',
      pathname: '',
      search: '',
      hash: '',
      subdomain: '',
      registeredDomain: cleanInput,
      tld: '',
      ipAddress: null,
      queryParams: {},
    };
  }
}

/**
 * Perform comprehensive Lexical & Syntactic Heuristic URL inspection
 */
export function analyzeLexicalFeatures(breakdown: UrlBreakdown): LexicalAnalysis {
  const { raw, hostname, pathname, search, registeredDomain, subdomain, tld, port, queryParams } = breakdown;
  
  // Entropy check
  const domainEntropy = calculateShannonEntropy(registeredDomain.split('.')[0] || hostname);
  let entropyLabel: 'LOW' | 'NORMAL' | 'HIGH' | 'SUSPICIOUS_DGA' = 'NORMAL';
  if (domainEntropy > 4.1) entropyLabel = 'SUSPICIOUS_DGA';
  else if (domainEntropy > 3.6) entropyLabel = 'HIGH';
  else if (domainEntropy < 2.0) entropyLabel = 'LOW';

  // Subdomains count
  const subdomainsList = subdomain ? subdomain.split('.').filter(Boolean) : [];
  const subdomainCount = subdomainsList.length;

  // Check IP host
  const isIp = isIpAddress(hostname);

  // Shortener
  const isShortener = URL_SHORTENERS.has(hostname) || URL_SHORTENERS.has(registeredDomain);
  const shortenerProvider = isShortener ? hostname : undefined;

  // Suspicious TLD
  const cleanTld = tld.toLowerCase();
  const suspiciousTld = HIGH_RISK_TLDS.has(cleanTld);
  let tldRiskLevel: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL' = 'LOW';
  if (suspiciousTld) tldRiskLevel = 'HIGH';
  if (['top', 'xyz', 'click', 'cfd', 'buzz'].includes(cleanTld)) tldRiskLevel = 'CRITICAL';

  // Homograph / Punycode Analysis
  const homographDetails: LexicalAnalysis['homographDetails'] = [];
  for (let i = 0; i < raw.length; i++) {
    const char = raw[i];
    if (CONFUSABLES_MAP[char]) {
      const info = CONFUSABLES_MAP[char];
      homographDetails.push({
        char,
        index: i,
        codePoint: `U+${char.charCodeAt(0).toString(16).toUpperCase().padStart(4, '0')}`,
        script: info.script,
        confusedWith: info.latin,
      });
    }
  }
  const isPunycode = hostname.includes('xn--');
  const homographDetected = homographDetails.length > 0 || isPunycode;

  // Sensitive Keywords
  const fullUrlLower = raw.toLowerCase();
  const sensitiveKeywordsFound = SENSITIVE_KEYWORDS.filter(kw => {
    // Check if keyword is in subdomain, path, or query
    return fullUrlLower.includes(kw);
  });

  // Anomalies
  const anomalyFlags: string[] = [];
  const atSymbolRedirection = raw.includes('@');
  if (atSymbolRedirection) {
    anomalyFlags.push('Contains @ credential routing delimiter (obscuring actual destination host)');
  }

  const doubleSlashInPath = pathname.includes('//');
  if (doubleSlashInPath) {
    anomalyFlags.push('Contains abnormal double slash // sequence inside path');
  }

  const hexEncodingDetected = /%[0-9a-fA-F]{2}/.test(raw);
  if (hexEncodingDetected) {
    anomalyFlags.push('Contains URL-encoded hexadecimal characters (%xx) commonly used to evade static filters');
  }

  if (raw.length > 120) {
    anomalyFlags.push(`Abnormally long URL (${raw.length} characters) intended to hide real domain offscreen on mobile`);
  }

  if (subdomainCount >= 3) {
    anomalyFlags.push(`Excessive subdomain nesting (${subdomainCount} levels) disguising target brand`);
  }

  if (hostname.split('-').length > 3) {
    anomalyFlags.push('Excessive hyphenation in domain name (typosquatting / brand chaining)');
  }

  // Non-standard port
  const portAnomaly = Boolean(port && !['80', '443', '8080', '8443'].includes(port));
  if (portAnomaly) {
    anomalyFlags.push(`Unusual network port :${port} detected`);
  }

  // Open redirect suspect
  let openRedirectSuspect = false;
  let redirectParamKey: string | undefined;
  for (const key of Object.keys(queryParams)) {
    if (REDIRECT_PARAM_KEYS.includes(key.toLowerCase())) {
      const val = queryParams[key];
      if (/^https?:\/\//i.test(val) || val.startsWith('//')) {
        openRedirectSuspect = true;
        redirectParamKey = key;
        anomalyFlags.push(`Potential Open Redirect parameter identified: "${key}=${val}"`);
        break;
      }
    }
  }

  return {
    entropy: domainEntropy,
    entropyLabel,
    urlLength: raw.length,
    domainLength: hostname.length,
    subdomainCount,
    isIpHost: isIp,
    isShortener,
    shortenerProvider,
    suspiciousTld,
    tldRiskLevel,
    homographDetected,
    homographDetails,
    punycodeDomain: isPunycode ? hostname : (homographDetected ? `xn--${hostname.replace(/[^a-z0-9.-]/gi, '')}` : hostname),
    hasSensitiveKeywords: sensitiveKeywordsFound.length > 0,
    sensitiveKeywords: sensitiveKeywordsFound,
    hasSpecialCharAnomalies: anomalyFlags.length > 0,
    anomalyFlags,
    portAnomaly,
    openRedirectSuspect,
    redirectParamKey,
    atSymbolRedirection,
    doubleSlashRedirection: doubleSlashInPath,
    hexEncodingDetected,
  };
}

/**
 * Generate simulated DNS, WHOIS, Passive DNS, SSL & Threat Intelligence reputation profile
 */
export function generateThreatIntel(breakdown: UrlBreakdown, lexical: LexicalAnalysis): SimulatedThreatIntel {
  const host = breakdown.hostname;
  const isSuspicious = lexical.suspiciousTld || lexical.homographDetected || lexical.isIpHost || lexical.entropy > 4.0 || lexical.subdomainCount >= 3;
  
  // Seeded deterministic numbers for consistency
  let hash = 0;
  for (let i = 0; i < host.length; i++) {
    hash = (hash << 5) - hash + host.charCodeAt(i);
    hash |= 0;
  }
  const absHash = Math.abs(hash);

  const domainAgeDays = isSuspicious ? (absHash % 28) + 1 : (absHash % 4000) + 90;
  const now = new Date();
  const createdDate = new Date(now.getTime() - domainAgeDays * 24 * 60 * 60 * 1000);

  const registrars = isSuspicious
    ? ['NameCheap, Inc. (Privacy Protected)', 'Tucows Domains Inc.', 'Regery Services LLC', 'Hostinger Operations, UAB', 'Public Domain Registry']
    : ['MarkMonitor Inc.', 'GoDaddy.com, LLC', 'Google LLC', 'Amazon Registrar, Inc.', 'Cloudflare, Inc.'];
  const registrar = registrars[absHash % registrars.length];

  const sslIssuers = isSuspicious
    ? ["Let's Encrypt Authority X3 (Free/DV)", 'cPanel, Inc. Certification Authority', 'Cloudflare Inc ECC CA-3 (Free DV)', 'ZeroSSL RSA Domain CA']
    : ['DigiCert Global Root G2 (EV/Enterprise)', 'Sectigo RSA Extended Validation CA', 'GlobalSign Extended Validation CA', 'Amazon RSA 2048 M02'];
  const sslIssuer = sslIssuers[absHash % sslIssuers.length];

  const sslType = isSuspicious ? 'DV' : (absHash % 2 === 0 ? 'EV' : 'OV');

  const ip1 = (absHash % 200) + 20;
  const ip2 = (absHash % 250) + 1;
  const ip3 = (absHash % 250) + 1;
  const ip4 = (absHash % 250) + 1;
  const mainIp = `${ip1}.${ip2}.${ip3}.${ip4}`;

  const countries = isSuspicious
    ? [{ country: 'Russia', city: 'Moscow', asn: 'AS200593 (Fast-Flux Bulletproof Host)' },
       { country: 'Seychelles', city: 'Victoria', asn: 'AS44050 (Offshore Hosting)' },
       { country: 'Panama', city: 'Panama City', asn: 'AS62240 (Anonymous Proxy)' },
       { country: 'Netherlands', city: 'Amsterdam', asn: 'AS49981 (WorldStream B.V.)' }]
    : [{ country: 'United States', city: 'San Jose', asn: 'AS15169 (Google LLC)' },
       { country: 'United States', city: 'Seattle', asn: 'AS16509 (Amazon.com)' },
       { country: 'United States', city: 'San Francisco', asn: 'AS13335 (Cloudflare Inc)' },
       { country: 'Germany', city: 'Frankfurt', asn: 'AS24940 (Hetzner Online GmbH)' }];

  const geo = countries[absHash % countries.length];

  return {
    domainAgeDays,
    creationDate: createdDate.toISOString().split('T')[0],
    registrar,
    sslIssuer,
    sslValid: true,
    sslType,
    sslExpiryDays: (absHash % 90) + 1,
    ipGeoLocation: {
      ip: mainIp,
      country: geo.country,
      city: geo.city,
      asn: geo.asn,
      isCloudProvider: !isSuspicious,
      isTorExitNode: isSuspicious && (absHash % 5 === 0),
      isVpnProxy: isSuspicious && (absHash % 3 === 0),
    },
    threatFeedHits: [
      { source: 'VirusTotal Threat Intel', listed: isSuspicious, category: isSuspicious ? 'Phishing / Malware Harvester' : 'Clean' },
      { source: 'Google Safe Browsing API', listed: isSuspicious && (absHash % 2 === 0), category: 'Deceptive Site (Social Engineering)' },
      { source: 'PhishTank Community Feed', listed: isSuspicious, category: 'Verified Phishing Submission' },
      { source: 'OpenPhish Global Threat Feed', listed: isSuspicious && (absHash % 3 === 0), category: 'Targeted Brand Phish' },
      { source: 'Spamhaus DBL (Domain Block List)', listed: isSuspicious && (absHash % 4 === 0), category: 'Spam / Phishing Domain' },
    ],
    fastFluxDetected: isSuspicious && (absHash % 3 === 0),
    resolvedIps: [mainIp, `${ip1}.${ip2}.${(ip3 + 1) % 255}.${ip4}`, `${ip1}.${(ip2 + 2) % 255}.${ip3}.${ip4}`],
  };
}
