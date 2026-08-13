import React, { useState } from 'react';
import { 
  BookOpen, Layers, ShieldAlert, Cpu, Eye, Network, Terminal, CheckCircle2, 
  ChevronRight, Binary, Lock, Compass, ArrowRight, ShieldCheck, Zap
} from 'lucide-react';

interface MethodologyGuideProps {
  lang: 'ar' | 'en';
  onTrySample: (url: string) => void;
}

export const MethodologyGuide: React.FC<MethodologyGuideProps> = ({ lang, onTrySample }) => {
  const [activeSection, setActiveSection] = useState<number>(0);
  const isAr = lang === 'ar';

  const SECTIONS = [
    {
      id: 'lexical',
      icon: Binary,
      titleAr: '1. التحليل المعجمي والهندسي (Lexical & Syntactic Analysis)',
      titleEn: '1. Lexical & Syntactic Heuristic Analysis',
      badgeAr: 'المستوى الأساسي الفوري',
      badgeEn: 'Line-Rate Static Filter',
      summaryAr: 'فحص البنية الرياضية والنصية للرابط دون الحاجة لزيارة الموقع، ويشمل حساب الإنتروبيا وطول الرابط وتداخل النطاقات.',
      summaryEn: 'Zero-latency mathematical examination of URL structure without network queries, including Shannon entropy, length, and nesting.',
      contentAr: `
### ما هو التحليل المعجمي للروابط؟
التحليل المعجمي (Lexical Analysis) هو خط الدفاع الأول في أنظمة الحماية. يقوم بفحص الخصائص الشكلية للرابط فور وروده في حركة المرور (Line-rate processing) لاكتشاف الشذوذ النصي.

#### أهم المؤشرات والمعادلات الرياضية:
1. **إنتروبيا شانون (Shannon Entropy):**
   $$H(X) = -\\sum_{i=1}^{n} P(x_i) \\log_2 P(x_i)$$
   - النطاقات الطبيعية (مثل \`google.com\`) تتراوح إنتروبيتها بين **2.1 إلى 3.4**.
   - نطاقات هجمات التصيد والخوارزميات العشوائية (DGA) تتجاوز **4.0 إلى 4.8**، مما يدل على عشوائية مصطنعة للتهرب من القوائم السوداء.

2. **تداخل وتكديس النطاقات الفرعية (Subdomain Stacking):**
   - استغلال النطاق الفرعي لإخفاء الدومين الحقيقي:
   - مثال خبيث: \`login.microsoftonline.com.account-update.xyz\`
   - **القاعدة الذهبية:** الدومين الحقيقي الذي يستقبل الاتصال هو آخر مقطعين قبل مسار الرابط (في المثال: \`account-update.xyz\`) وليس \`microsoftonline.com\`.

3. **التمويه بعناوين الـ IP والمنافذ المخصصة (IP-based & Port Obfuscation):**
   - استخدام الـ IP المباشر بدلاً من اسم النطاق: \`http://198.51.100.42:8443\`
   - تمويه الـ IP بصيغ الـ Hex أو الـ Dword (مثل \`http://0x7f000001\` أو \`http://2130706433\`).

4. **توجيه الاعتماد برمز @ (Credential Redirection):**
   - الرابط: \`https://paypal.com@evil-attacker.com/login\`
   - المتصفح يتجاهل ما قبل \`@\` كبيانات مستخدم ويتجه فعلياً إلى \`evil-attacker.com\`.
      `,
      contentEn: `
### What is Lexical URL Analysis?
Lexical analysis represents the foundational static inspection layer in modern Secure Email Gateways (SEG) and Web Proxies, evaluating syntactic anomalies without establishing live socket connections.

#### Core Mathematical & Algorithmic Heuristics:
1. **Shannon Entropy Formula:**
   $$H(X) = -\\sum_{i=1}^{n} P(x_i) \\log_2 P(x_i)$$
   - Benign domains typically score between **2.1 - 3.4**.
   - Algorithmically Generated Domains (DGA) exceed **4.0 - 4.8**, exposing deliberate string obfuscation.

2. **Subdomain Stacking & Brand Camouflage:**
   - Attackers nest authoritative brand tokens inside multi-level subdomains.
   - Example: \`login.microsoftonline.com.account-update.xyz\`
   - The actual authoritative endpoint is always the final registered domain (\`account-update.xyz\`).

3. **IP Encoding & Non-Standard Port Anomalies:**
   - Raw IPv4 hosts and obfuscated hexadecimal/dword representations (\`0x7f000001\`).
   - High-numbered ephemeral ports (:8443, :8080) designed to evade standard corporate web egress policies.

4. **Authority Delimiter (@ Symbol Redirection):**
   - Format: \`https://trusted-bank.com@malicious-server.com/login\`
   - RFC 3986 treats everything preceding \`@\` as user authentication credentials, steering traffic to \`malicious-server.com\`.
      `,
      sampleUrl: 'https://login.microsoftonline.com.secure-auth-gateway.xyz/common/oauth2/v2.0/authorize',
    },
    {
      id: 'homograph',
      icon: Eye,
      titleAr: '2. هجمات الحروف المتشابهة واليونيكود (IDN Homograph & Punycode)',
      titleEn: '2. IDN Homograph & Punycode Attacks',
      badgeAr: 'خداع بصري متقدم',
      badgeEn: 'Visual Spoofing',
      summaryAr: 'استبدال حروف ASCII بأخرى متطابقة شكلياً من الأبجديات السيريلية أو اليونانية لخداع العين البشرية.',
      summaryEn: 'Substituting Latin ASCII characters with visually identical Cyrillic or Greek glyphs encoded via RFC 3492 Punycode.',
      contentAr: `
### ما هو هجوم الحروف المتشابهة (IDN Homograph Attack)؟
تسمح أسماء النطاقات الدولية (IDN) باستخدام لغات عالمية عبر معيار **Punycode (RFC 3492)**، الذي يبدأ بالبادئة \`xn--\`.

#### كيف يخدع المهاجمون المستخدمين؟
- الحرف اللاتيني **\`a\`** (U+0061) يبدو متطابقاً تماماً مع الحرف السيريلي **\`а\`** (U+0430).
- عندما يسجل المهاجم النطاق: \`раypal.com\` (باستخدام الحرف السيريلي \`а\`).
- للمستخدم العادي في شريط العنوان: يظهر الرابط تماماً كـ **\`paypal.com\`**!
- في نظام الـ DNS الحقيقي: يُترجم الرابط إلى **\`xn--ypal-43d.com\`** (خادم المهاجم الخبيث).

#### أفضل طريقة لاكتشاف الهجوم باحترافية:
1. **فحص الـ Mixed-Script:** رفض أي نطاق يدمج حروفاً من أبجديات مختلفة (Latin + Cyrillic).
2. **التحويل الإجباري إلى Punycode:** تحويل كل نطاق إلى تمثيله بالـ ASCII ومطابقته مع قوائم العلامات التجارية المحمية.
3. **مطابقة التشابه (Confusable Mapping):** تطبيق جدول مطابقة اليونيكود الصادر عن اتحاد Unicode Consortium (UTS #39).
      `,
      contentEn: `
### Understanding IDN Homograph Attacks
Internationalized Domain Names (IDN) enable multi-lingual web addresses transformed via **RFC 3492 Punycode** prefixed with \`xn--\`.

#### The Deception Mechanism:
- Latin ASCII **\`a\`** (U+0061) is visually indistinguishable from Cyrillic **\`а\`** (U+0430).
- An attacker registers \`раypal.com\` using the Cyrillic \`а\`.
- Rendered in browser address bars, it mimics authentic **\`paypal.com\`**.
- On wire-level DNS, it resolves to **\`xn--ypal-43d.com\`** (the adversary's command node).

#### Professional Detection Strategy:
1. **Mixed-Script Detection:** Flag domains combining disparate character scripts (e.g., Latin + Cyrillic).
2. **Mandatory Punycode Normalization:** Decode Punycode to canonical representations and compute Levenshtein / Jaro-Winkler distances against protected brand registries.
3. **Unicode UTS #39 Confusable Matching:** Enforce automated confusable tables to catch lookalike glyph substitutions.
      `,
      sampleUrl: 'https://раypal.com/signin/recovery-verification?account=verify_otp',
    },
    {
      id: 'infrastructure',
      icon: Network,
      titleAr: '3. استخبارات النطاقات والبنية التحتية (Passive DNS & WHOIS)',
      titleEn: '3. Passive DNS, WHOIS & Threat Infrastructure',
      badgeAr: 'استخبارات التهديدات',
      badgeEn: 'Threat Intelligence',
      summaryAr: 'ربط الرابط بالبنية التحتية العالمية: عمر النطاق، تدوير الـ IP السريع (Fast-Flux)، وسوء استغلال شهادات SSL المجانية.',
      summaryEn: 'Correlating link telemetry with global infrastructure: Domain age, Fast-Flux IP agility, bulletproof ASNs, and SSL DV exploitation.',
      contentAr: `
### تحليل البنية التحتية واستخبارات النطاقات
لا يمكن الاعتماد فقط على شكل الرابط؛ فالمهاجمون المحترفون يستخدمون بنية تحتية سريعة الزوال (Ephemeral Infrastructure).

#### ركائز التحليل الاحترافي:
1. **عمر النطاق (Domain Age & NRD):**
   - النطاقات المسجلة حديثاً (Newly Registered Domains - NRD) التي يقل عمرها عن **30 يوماً** تشكل مصدر أكثر من **70%** من حملات التصيد النشطة.
   - النطاقات المستهدفة لشركات كبرى تكون مسجلة منذ 10 إلى 25 سنة.

2. **سلوك تدوير العناوين السريع (Fast-Flux DNS):**
   - تغيير عنوان IP النطاق كل بضع دقائق (TTL منخفض جداً: 60 - 300 ثانية) لإخفاء الخادم الحقيقي خلف شبكة من الحواسيب المخترقة (Botnet Proxies).

3. **خداع شهادات SSL / TLS:**
   - **مفهوم خاطئ شائع:** "القفل الأخضر أو HTTPS يعني أن الموقع آمن".
   - **الواقع:** أكثر من **85%** من مواقع التصيد اليوم تستخدم شهادات مجانية آلية (Domain Validated - DV من Let's Encrypt أو Cloudflare) لإيهام الضحايا بالتشفير. المواقع البنكية الحقيقية تستخدم شهادات EV/OV موثقة الهوية المؤسسية.

4. **سمعة أرقام الـ ASN والاستضافة المضادة للرصاص (Bulletproof Hosting):**
   - استضافة النطاق على مزودين غير خاضعين للقوانين الدولية يرفضون الاستجابة لطلبات الإغلاق (Takedown requests).
      `,
      contentEn: `
### Infrastructure Correlation & Threat Intelligence
Advanced adversaries deploy resilient, transient infrastructure designed to outpace static reputation blacklists.

#### Core Investigation Dimensions:
1. **Domain Age & Newly Registered Domains (NRD):**
   - Domains under **30 days old** account for the vast majority of ephemeral phishing campaigns.
   - Genuine financial and cloud infrastructure displays decades of stable registration history.

2. **Fast-Flux DNS & Double-Flux Networks:**
   - Rapid rotation of A and NS records with ultra-low TTL values (60–300s), routing requests through compromised proxy layers.

3. **SSL/TLS DV Certificate Weaponization:**
   - **The Fallacy:** "HTTPS / Padlock implies trust".
   - **The Reality:** >85% of modern phishing kit deployments provision free automated Domain Validated (DV) certificates to instill false confidence.

4. **Autonomous System (ASN) & Bulletproof Host Profiling:**
   - Tracking adversary presence across high-abuse bulletproof hosting providers resilient to DMCA and abuse takedown notices.
      `,
      sampleUrl: 'https://metamask-dapp-sync-x99v2q.top/connect/wallet',
    },
    {
      id: 'sandboxing',
      icon: Terminal,
      titleAr: '4. التحليل الديناميكي في بيئة معزولة (Headless Sandboxing & DOM Analysis)',
      titleEn: '4. Headless Sandboxing & DOM Behavior Analysis',
      badgeAr: 'الفحص السلوكي المتقدم',
      badgeEn: 'Dynamic Execution',
      summaryAr: 'تشغيل الرابط داخل متصفح آمن معزول (Chromium) لتتبع سلاسل إعادة التوجيه وفحص عناصر الـ DOM وحقول كلمات المرور.',
      summaryEn: 'Executing URLs within isolated headless Chromium containers to trace multi-hop redirection chains and DOM password harvesters.',
      contentAr: `
### كيف يعمل التحليل الديناميكي للروابط؟
العديد من روابط التصيد الحديثة تطبق تقنيات **التمويه (Cloaking)** التي تعطي محللي الأمان صفحة بيضاء فارغة، بينما تفتح صفحة الدخول المزيفة للمستخدم الضحية فقط.

#### خطوات الفحص الديناميكي الاحترافي:
1. **تتبع سلاسل إعادة التوجيه الكاملة (Redirect Chain Tracking):**
   - تتبع قفزات الـ HTTP 301/302، وإعادة التوجيه عبر JavaScript (\`window.location\`) وعبر \`<meta http-equiv="refresh">\`.
   - كشف التوجيهات المفتوحة (Open Redirects) على مواقع حكومية أو جامعية مستغلة كطعم.

2. **فحص شجرة الـ DOM وحقول الإدخال:**
   - فحص وجود حقول \`<input type="password">\` أو حقول بطاقات ائتمان داخل صفحات مستضافة على نطاقات غير موثوقة.
   - التحقق من وجهة إرسال نموذج الـ HTML (\`<form action="https://evil-server.com/steal.php">\`).

3. **كشف تقنيات التهرب من بيئات التحليل (Anti-Sandbox / Evasion Detection):**
   - التحقق من بصمة المتصفح (Canvas Fingerprinting, WebGL).
   - تأخير تحميل الصفحة عمداً (Sleep timers) لإفشال مهلة فحص الخوادم الآلية (Timeouts).
   - حجب عناوين IP الخاصة بشركات الأمن السيبراني وعناوين الروبوتات (Bot/Crawler IP Blocking).
      `,
      contentEn: `
### Dynamic Sandboxing Architecture
Modern phishing kits implement advanced **Adversary Cloaking** that serves benign filler pages to security crawlers while delivering credential harvest payloads exclusively to legitimate victims.

#### Dynamic Triage Capabilities:
1. **Multi-Hop Redirection Tracing:**
   - Capturing HTTP 301/302 headers, JS-based \`window.location.replace()\`, and meta refresh directives.
   - Detecting chained Open-Redirect exploits on high-reputation government/educational web properties.

2. **DOM Tree & Input Field Heuristics:**
   - Identifying \`<input type="password">\` and credit card selectors hosted on unverified third-party origins.
   - Auditing \`<form action="...">\` destinations to verify cross-origin credential exfiltration.

3. **Anti-Sandbox & Bot Cloaking Countermeasures:**
   - Neutralizing client-side fingerprinting evasion (Canvas/WebGL checks, mouse movement requirements).
   - Handling artificial sleep delays and CAPTCHA evasion gates.
      `,
      sampleUrl: 'http://198.51.100.42:8443/online-banking/verify-identity/account_update.php',
    },
    {
      id: 'vision',
      icon: Eye,
      titleAr: '5. الرؤية الحاسوبية ومطابقة الهوية البصرية (Computer Vision & Visual Similarity)',
      titleEn: '5. Computer Vision & Visual Similarity Matching',
      badgeAr: 'ذكاء اصطناعي مرئي',
      badgeEn: 'Visual AI & Deep Learning',
      summaryAr: 'التقاط صورة للواجهة ومطابقتها بشبكات عصبية (Siamese Networks) مع تصاميم الشركات الأصلية لكشف التزييف الحرفي.',
      summaryEn: 'Capturing viewport screenshots and using Siamese Deep Neural Networks to compute visual distance against legitimate enterprise brands.',
      contentAr: `
### الذكاء الاصطناعي البصري لمكافحة التصيد
عندما يقوم المهاجم بنسخ كود HTML وتصميم صفحة تسجيل دخول Microsoft أو Google بالكامل، يصبح التحليل النصي وحده غير كافٍ.

#### التقنيات المتقدمة المستخدمة:
1. **الشبكات العصبية السيامية (Siamese Convolutional Neural Networks):**
   - مقارنة الصورة الملتقطة لصفحة الرابط مع قاعدة بيانات صور صفحات تسجيل الدخول الرسمية.
   - قياس مسافة التشابه البصري (Cosine / Euclidean Distance). إذا تجاوز التشابه **90%** بينما النطاق ليس النطاق الرسمي، يتم تصنيف الرابط كـ **تصيد احتيالي مؤكد (Confirmed Brand Phish)**.

2. **كشف الشعارات والرموز (YOLO / Object Detection):**
   - تدريب نماذج YOLOv8 على التعرف على شعارات آبل، مايكروسوفت، بنوك، ومنصات العملات الرقمية.

3. **تجزئة الأيقونة المصغرة (Favicon MurmurHash3):**
   - حساب بصمة MurmurHash3 لأيقونة الموقع (\`favicon.ico\`) والبحث عنها في محركات الاستخبارات مثل Shodan لاكتشاف الخوادم التي تستنسخ مواقع شهيرة.
      `,
      contentEn: `
### Computer Vision & Perceptual Matching
When attackers clone entire CSS/HTML layouts of Microsoft 365 or Google login portals, visual deep learning proves indispensable.

#### Industry Deep-Learning Techniques:
1. **Siamese Neural Networks (SNN):**
   - Computing perceptual similarity between sandboxed viewport screenshots and canonical brand login repositories.
   - If visual similarity exceeds **90%** while domain origin is unauthorized $\\rightarrow$ **Immediate Phishing Verdict**.

2. **Brand Logo Object Detection (YOLOv8):**
   - Real-time bounding-box detection of corporate trademarks (Apple, Microsoft, Banks, Crypto wallets).

3. **Favicon MurmurHash3 Signatures:**
   - Hashing \`favicon.ico\` assets using MurmurHash3 to correlate adversary infrastructure across internet scanners like Shodan.
      `,
      sampleUrl: 'https://accounts.google.com-auth-checkpoint.click/signin/v2/challenge/pwd',
    },
    {
      id: 'aitm',
      icon: ShieldAlert,
      titleAr: '6. كشف خوادم الوسيط العكسي وتجاوز الـ MFA (Adversary-in-the-Middle - Evilginx)',
      titleEn: '6. Adversary-in-the-Middle (AiTM / Evilginx) Detection',
      badgeAr: 'أخطر أنواع الهجمات الحالية',
      badgeEn: 'Modern Threat Vector',
      summaryAr: 'هجمات تستخدم خوادم وسيطة حية (Reverse Proxies) لتمرير التوثيق واعتراض كوكيز الجلسة ورموز التحقق الثنائي (MFA).',
      summaryEn: 'Reverse-proxy frameworks (Evilginx2, Modlishka) relaying live authentication traffic to steal session cookies and bypass legacy 2FA.',
      contentAr: `
### هجمات الوسيط في المنتصف (AiTM / Reverse Proxy Phishing)
تعتبر أداة **Evilginx2** و **Modlishka** التهديد الأكبر حالياً، حيث أنها لا تقوم بنسخ الموقع، بل تعمل كـ **خادم وسيط حقيقي** بين الضحية وبين خادم مايكروسوفت أو جوجل الفعلي.

#### كيف يتجاوز الهجوم التحقق الثنائي (MFA/2FA)؟
1. يدخل الضحية بريده وكلمة مروره ورمز الـ SMS / Authenticator.
2. يقوم خادم Evilginx بتمريرها فوراً إلى الخادم الأصلي في أجزاء من الثانية.
3. يستجيب الخادم الأصلي بإصدار **كوكيز جلسة مصادقة (Session / Refresh Token)**.
4. يعترض خادم الوسيط هذه الكوكيز ويخزنها للمهاجم، مما يتيح له الدخول دون الحاجة لأي كلمة مرور أو كود تحقق!

#### كيف تكشف هذه الهجمات وتتصدى لها باحترافية؟
1. **كشف مسارات الـ Phishlets:** فحص بصمات التوجيه الخاصة بأدوات Evilginx (تغيير أسماء الـ Headers، مسارات الـ Lures).
2. **فحص الـ Reverse Proxy Header Anomalies:** وجود ترويسات مثل \`X-Forwarded-For\` و \`Via\` غير متطابقة مع شبكة الخدمة الأصلية.
3. **الحل الجذري النهائي (FIDO2 / WebAuthn):**
   - مفاتيح الأمان الفيزيائية (YubiKey) وبروتوكول FIDO2 ترتبط تشفيرياً باسم النطاق الموجود في شريط المتصفح، مما يجعلها **مقاومة لهجمات التصيد والوسيط بنسبة 100%** (Phishing-Resistant MFA).
      `,
      contentEn: `
### Adversary-in-the-Middle (AiTM) Reverse-Proxy Phishing
Tools like **Evilginx2** and **Modlishka** represent today's most evasive phishing architecture. Rather than serving static clones, they proxy live TLS traffic between victims and authentic enterprise servers.

#### How AiTM Defeats Multi-Factor Authentication:
1. Victim enters credentials and TOTP/SMS codes into the proxy domain.
2. Evilginx relays requests instantly to Microsoft/Google identity servers.
3. Identity provider issues authenticated **Session / Refresh Tokens**.
4. The proxy intercepts session tokens, providing the attacker persistent account access without needing credentials again.

#### Detection & Defense Strategy:
1. **Phishlet Signature Telemetry:** Auditing modified response headers, rewritten canonical domain strings, and lure parameter structures.
2. **TLS Fingerprinting (JA3 / JA4):** Identifying proxy listener fingerprints differing from legitimate browser-to-cloud TLS parameters.
3. **Phishing-Resistant Authentication (FIDO2 / WebAuthn):**
   - Cryptographic binding of credentials to origin domains guarantees 100% immunity against AiTM proxy interception.
      `,
      sampleUrl: 'https://accounts.google.com-auth-checkpoint.click/signin/v2/challenge/pwd?authuser=0',
    },
    {
      id: 'ml',
      icon: Cpu,
      titleAr: '7. نماذج التعلم الآلي وهندسة الخصائص (Machine Learning & Feature Engineering)',
      titleEn: '7. Machine Learning & Feature Engineering Pipeline',
      badgeAr: 'النماذج الذكية التنبؤية',
      badgeEn: 'Predictive ML Modeling',
      summaryAr: 'تحويل الرابط إلى متجه رياضي من أكثر من 40 خاصية وتدريب نماذج XGBoost و Transformers لكشف الأنماط الخفية.',
      summaryEn: 'Vectorizing links into 40+ numerical features and training XGBoost, Random Forest, and URL-BERT transformers for zero-day classification.',
      contentAr: `
### هندسة الخصائص في الذكاء الاصطناعي السيبراني
لبناء مصنف آلي فائق الدقة (Classifier)، يتم استخراج مصفوفة خصائص متكاملة (Feature Vector):

#### أهم فئات الخصائص الرياضية:
1. **الخصائص المعجمية (Lexical Features):**
   - عدد النقاط، عدد الشرطات، نسبة الأرقام إلى الحروف، طول الـ Path، والإنتروبيا.
2. **خصائص المضيف (Host Features):**
   - هل هو IP؟ عدد الأيام منذ التسجيل، عدد خوادم الـ NameServers، مدة صلاحية شهادة SSL.
3. **خصائص المحتوى (Page Content Features):**
   - عدد حقول الـ Password، نسبة الروابط الخارجية (External Link Ratio)، وجود عناصر iFrame مخفية.
4. **نماذج معالجة اللغات الطبيعية (URL-BERT / LLMs):**
   - استخدام نماذج لغوية مدربة على ملايين الروابط لتحليل النية الدلالية (Semantic Intent) واكتشاف الخداع حتى في الروابط المبتكرة لأول مرة (Zero-day Phishing).
      `,
      contentEn: `
### Machine Learning Feature Vectorization
Building carrier-grade classifiers requires multi-dimensional feature extraction across lexical, network, and semantic domains:

#### Essential Feature Vectors:
1. **Lexical Dimensions:** Dot counts, hyphen frequencies, vowel/consonant ratios, path depth, Shannon entropy.
2. **Host & WHOIS Metrics:** Days since domain creation, registrar reputation, authoritative NS cluster size, SSL certificate lifetime.
3. **DOM Content Ratios:** Password input counts, external vs internal link distributions, hidden iframe overlays.
4. **Semantic Embeddings (URL-BERT & LLMs):** Transformer attention layers trained on millions of benign and malicious URLs to generalize against zero-day phishing variants.
      `,
      sampleUrl: 'https://login.microsoftonline.com.secure-auth-gateway.xyz/common/oauth2/v2.0/authorize',
    },
    {
      id: 'soc',
      icon: ShieldCheck,
      titleAr: '8. المنظومة المؤسسية الاحترافية للـ SOC / SOAR (Enterprise Automation)',
      titleEn: '8. Enterprise SOC / SOAR Production Blueprint',
      badgeAr: 'أفضل الممارسات العملية',
      badgeEn: 'Production SOC Architecture',
      summaryAr: 'الهيكلية المتكاملة لبناء خط دفاع مؤتمت في مراكز العمليات الأمنية (SOC) يجمع بين الـ SIEM وجدران الحماية والذكاء الاصطناعي.',
      summaryEn: 'Comprehensive end-to-end automated SOC pipeline integrating SIEM, SOAR playbooks, Threat Intel feeds, and automated sinkholing.',
      contentAr: `
### أفضل طريقة لبناء نظام فحص روابط احترافي في المؤسسات (SOC Blueprint)
لإدارة وتحليل التصيد على نطاق مؤسسي ضخم، يُطبق هذا الخط الدفاعي المؤتمت (Automated Pipeline):

\`\`\`
[ البريد / حركة المرور ]
       │
       ▼
[ فحص معجمي أولي (Lexical Heuristics + Entropy) ] ── (آمن) ──> [ السماح بالمرور ]
       │ (مشبوه)
       ▼
[ استعلام Threat Intel API (VirusTotal / Safe Browsing) ]
       │
       ▼
[ بيئة عزل ديناميكية (Headless Sandboxing + Visual AI) ]
       │
       ▼
[ تحليل الذكاء الاصطناعي وتحديد النية (Gemini 3.7 Flash) ]
       │
       ▼ (تأكيد التهديد)
[ تشغيل الـ SOAR Playbook الآلي ]:
  1. إضافة النطاق إلى DNS RPZ Sinkhole لحجب الوصول لجميع الموظفين.
  2. سحب وحذف البريد من كافة صناديق الوارد (M365 / Google Workspace).
  3. عزل الحواسيب التي قامت بفتح الرابط عبر الـ EDR تلقائياً.
  4. فرض تسجيل خروج وإعادة تعيين كلمات المرور وتفعيل FIDO2.
\`\`\`
      `,
      contentEn: `
### Enterprise SOC & SOAR Incident Response Blueprint
To analyze and mitigate phishing at enterprise scale, implement this automated multi-tiered defense architecture:

\`\`\`
[ Inbound Traffic / Email Gateway ]
       │
       ▼
[ Line-Rate Lexical & Entropy Filter ] ── (Benign) ──> [ Allow Traffic ]
       │ (Suspicious)
       ▼
[ Global Threat Intel APIs (VirusTotal / URLScan / SafeBrowsing) ]
       │
       ▼
[ Dynamic Headless Container (DOM Extraction + Visual AI) ]
       │
       ▼
[ Semantic Reasoning Engine (Gemini 3.7 Flash Threat Analyst) ]
       │
       ▼ (Confirmed Threat)
[ Automated SOAR Playbook Execution ]:
  1. Push domain to internal DNS RPZ Sinkhole to prevent outbound resolution.
  2. Purge malicious message across all enterprise mailboxes (M365/Google).
  3. EDR host isolation for any endpoint that resolved the URL.
  4. Force session revocation and mandate phishing-resistant FIDO2 enrollment.
\`\`\`
      `,
      sampleUrl: 'https://login.microsoftonline.com.secure-auth-gateway.xyz/common/oauth2/v2.0/authorize',
    },
  ];

  return (
    <div id="methodology-guide" className="space-y-6 w-full animate-fadeIn">
      {/* Intro Banner */}
      <div className="bg-slate-900/90 rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-2xl relative overflow-hidden backdrop-blur-2xl">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-2xl bg-blue-500/10 border border-blue-500/30 flex items-center justify-center shrink-0">
            <BookOpen className="w-6 h-6 text-blue-400" />
          </div>
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs font-bold uppercase tracking-widest text-blue-400">
                {isAr ? 'الدليل التخصصي المعتمد للمحللين والمهندسين' : 'SOC Analyst Masterclass Reference'}
              </span>
            </div>
            <h2 className="text-xl sm:text-3xl font-extrabold text-white">
              {isAr ? 'الطرق المتقدمة لتحليل روابط التصيد الاحتيالي باحترافية' : 'Advanced Methodologies for Professional URL Phishing Detection'}
            </h2>
            <p className="text-sm text-slate-300 mt-2 max-w-3xl leading-relaxed">
              {isAr
                ? 'دليل شامل ومفصل يغطي الأركان الـ 8 الأساسية لكشف الروابط الخبيثة: من الرياضيات والمعاجم إلى الرؤية الحاسوبية وخوادم الوسيط العكسي (AiTM) وأتمتة الـ SOC.'
                : 'Comprehensive masterclass covering the 8 foundational pillars of URL threat intelligence: from lexical entropy to computer vision, reverse proxies, and enterprise SOAR automation.'}
            </p>
          </div>
        </div>
      </div>

      {/* 2-Column Layout: Sidebar Section Tabs & Deep-Dive Content */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left / Navigation Menu */}
        <div className="lg:col-span-4 space-y-2">
          {SECTIONS.map((sec, idx) => {
            const Icon = sec.icon;
            const isSelected = activeSection === idx;
            return (
              <button
                key={sec.id}
                type="button"
                onClick={() => setActiveSection(idx)}
                className={`w-full text-left p-4 rounded-2xl border transition-all flex items-start gap-3.5 cursor-pointer ${
                  isSelected
                    ? 'bg-slate-900 border-blue-500/60 shadow-lg shadow-blue-500/10 text-white'
                    : 'bg-slate-900/60 border-slate-800 hover:bg-slate-850 text-slate-400 hover:text-slate-200'
                }`}
              >
                <div className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 mt-0.5 ${
                  isSelected ? 'bg-blue-500/20 text-blue-300 border border-blue-500/40' : 'bg-slate-800 text-slate-500'
                }`}>
                  <Icon className="w-4 h-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-blue-400">
                      {isAr ? sec.badgeAr : sec.badgeEn}
                    </span>
                  </div>
                  <h4 className="font-bold text-xs sm:text-sm text-slate-200 line-clamp-1">
                    {isAr ? sec.titleAr : sec.titleEn}
                  </h4>
                  <p className="text-[11px] text-slate-400 line-clamp-2 mt-0.5">
                    {isAr ? sec.summaryAr : sec.summaryEn}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Right / Main Guide Content Area */}
        <div className="lg:col-span-8 bg-slate-900/90 rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-xl">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-slate-800 mb-6">
            <div>
              <span className="text-xs font-bold text-blue-400 uppercase tracking-widest">
                {isAr ? SECTIONS[activeSection].badgeAr : SECTIONS[activeSection].badgeEn}
              </span>
              <h3 className="text-xl font-bold text-white mt-1">
                {isAr ? SECTIONS[activeSection].titleAr : SECTIONS[activeSection].titleEn}
              </h3>
            </div>

            <button
              type="button"
              onClick={() => onTrySample(SECTIONS[activeSection].sampleUrl)}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold bg-blue-600 hover:bg-blue-500 text-white shadow-md shadow-blue-500/25 transition shrink-0 cursor-pointer"
            >
              <Zap className="w-3.5 h-3.5" />
              <span>{isAr ? 'تجربة هذا السيناريو في الفاحص' : 'Inspect Sample in Scanner'}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Article Body */}
          <div className="prose prose-invert max-w-none text-slate-300 text-sm leading-relaxed space-y-4">
            <div className="whitespace-pre-line font-sans">
              {isAr ? SECTIONS[activeSection].contentAr : SECTIONS[activeSection].contentEn}
            </div>
          </div>

          {/* Practical Rule Callout Box */}
          <div className="mt-8 p-4 rounded-2xl bg-slate-950 border border-slate-800 flex items-start gap-3">
            <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
            <div>
              <h5 className="font-bold text-xs text-slate-200">
                {isAr ? 'نصيحة عملية لفرق الأمن السيبراني (Pro SOC Tip):' : 'Practitioner SOC Takeaway:'}
              </h5>
              <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                {isAr
                  ? 'لا تعتمد أبداً على طبقة فحص واحدة. التصيد المتقدم يتطلب الجمع بين الفحص المعجمي الفوري، والتحليل السلوكي في بيئة معزولة، ومطابقة الواجهات البصرية بالذكاء الاصطناعي لضمان نسبة كشف تفوق 99.8%.'
                  : 'Never rely on a single vector. High-assurance phishing defense demands layering line-rate lexical filters, headless dynamic sandboxing, and visual AI perception.'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
