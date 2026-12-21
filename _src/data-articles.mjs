// Insights articles. Status "draft" articles are published with a review note until INTHOS approves them.
export const articles = [
{
  slug: 'why-hotels-in-bali-need-strong-it-infrastructure', topic: 'IT Infrastructure', date: '2026-12-21', minutes: 6,
  title: 'Why Every Hotel in Bali Needs a Strong IT Infrastructure',
  seoTitle: 'Why Every Hotel in Bali Needs Strong IT Infrastructure | INTHOS',
  description: 'How network, Wi-Fi, servers and support affect guest experience and operations in Bali hotels, and practical steps to build reliable hotel IT infrastructure.',
  intro: 'In a Bali hotel, almost every guest touchpoint depends on IT: the booking that arrives through a channel manager, check-in on the PMS, the key card, the Wi-Fi password, the dinner bill on the POS. When infrastructure is weak, problems surface at the worst moments.',
  body: `<h2>IT is now part of the guest experience</h2>
<p>Guests rarely praise a hotel for its network, but they notice immediately when it fails. Slow Wi-Fi is one of the most common complaints in online reviews, and remote workers increasingly choose properties based on connectivity. Behind the scenes, reservations, housekeeping, F&amp;B and finance all rely on systems that need a stable network to function.</p>
<h2>Challenges specific to Bali properties</h2>
<ul><li><b>Spread-out layouts.</b> Villas, pavilions, gardens and pool areas are hard to cover with Wi-Fi designed for a single building.</li>
<li><b>Power and connectivity interruptions.</b> Storms and outages make UPS protection, backup internet links and failover more important.</li>
<li><b>Heat and humidity.</b> Network equipment in poorly ventilated cabinets fails earlier.</li>
<li><b>Layered history.</b> Many properties have been extended or renovated several times, with equipment from different contractors and little documentation.</li></ul>
<h2>The building blocks of strong hotel IT</h2>
<h3>1. A documented, segmented network</h3>
<p>Guest Wi-Fi, staff devices, PMS and POS, CCTV and smart devices should sit on separate network segments. This improves both performance and security.</p>
<h3>2. Wi-Fi designed for coverage and capacity</h3>
<p>Professional access points, placed based on a site survey, with enough capacity for peak occupancy.</p>
<h3>3. Resilient internet and power</h3>
<p>A secondary internet link and UPS protection for core equipment keep critical systems running during interruptions.</p>
<h3>4. Managed servers, devices and backups</h3>
<p>Patching, monitoring and tested backups prevent small issues from becoming outages.</p>
<h3>5. Clear support arrangements</h3>
<p>Staff should know who to call, and your IT provider should know your systems before something breaks.</p>
<h2>Practical recommendations</h2>
<ol><li>Create an up-to-date inventory of network devices, servers and critical systems.</li>
<li>Review guest Wi-Fi feedback and test coverage in rooms and outdoor areas.</li>
<li>Check that backups run and that a restore has been tested recently.</li>
<li>Confirm that guest and business networks are separated.</li>
<li>Agree a maintenance schedule rather than relying on reactive fixes.</li></ol>`,
  links: [['/solutions/it-services-for-hotels-bali/', 'IT Services for Hotels in Bali'], ['/it-assessment-audit-bali/', 'IT Assessment & Audit'], ['/inthos-it/', 'INTHOS IT']],
},
{
  slug: 'top-cybersecurity-risks-hotels-villas', topic: 'Cybersecurity', date: '2026-12-21', minutes: 7,
  title: 'Top 10 Cybersecurity Risks Facing Hotels and Villas',
  seoTitle: 'Top 10 Cybersecurity Risks for Hotels and Villas | INTHOS',
  description: 'The ten most common cybersecurity risks for hotels and villas, from phishing and weak passwords to flat networks and untested backups, with practical ways to reduce them.',
  intro: 'Hospitality businesses hold guest identities, payment-related processes and booking data, and they operate with busy teams, shared devices and many third-party systems. These are the risks we see most often, and what to do about each.',
  body: `<h2>The ten risks</h2>
<h3>1. Phishing and fake booking messages</h3><p>Emails and messages that imitate guests, OTAs or suppliers to steal passwords or deliver malware. <b>Reduce it:</b> email filtering, link protection and staff awareness training.</p>
<h3>2. Business email compromise</h3><p>Attackers take over a mailbox and redirect supplier payments or deposits. <b>Reduce it:</b> MFA on all accounts and a call-back rule for any change in bank details.</p>
<h3>3. Weak and shared passwords</h3><p>Shared front-desk logins and reused passwords make it impossible to know who did what. <b>Reduce it:</b> individual accounts, a password manager and MFA.</p>
<h3>4. Flat networks</h3><p>When guest Wi-Fi, CCTV and office PCs share one network, one compromised device can reach everything. <b>Reduce it:</b> network segmentation on a properly configured firewall.</p>
<h3>5. Unpatched systems</h3><p>Out-of-date PCs, servers, routers and cameras carry known vulnerabilities. <b>Reduce it:</b> a regular patching routine and vulnerability scanning.</p>
<h3>6. Ransomware</h3><p>Encrypted systems can stop check-ins, POS and accounting. <b>Reduce it:</b> endpoint protection, restricted admin rights and offline or immutable backups.</p>
<h3>7. Untested backups</h3><p>Backups that run but have never been restored often fail when needed. <b>Reduce it:</b> scheduled restore tests and a documented recovery plan.</p>
<h3>8. Third-party and vendor access</h3><p>Remote access tools left open for vendors are a common entry point. <b>Reduce it:</b> controlled, logged access that is enabled only when needed.</p>
<h3>9. Lost or stolen devices</h3><p>Laptops and phones with company email and data. <b>Reduce it:</b> device encryption and mobile device management.</p>
<h3>10. No incident plan</h3><p>Without a plan, teams lose valuable time deciding who to call. <b>Reduce it:</b> a short incident response plan with roles and contacts.</p>
<h2>Where to start</h2>
<div class="callout"><p>If you do only three things this quarter: turn on MFA for every account, separate guest and business networks, and test a restore from backup.</p></div>`,
  links: [['/solutions/cybersecurity-for-hotels/', 'Cybersecurity for Hotels'], ['/inthos-secure/', 'INTHOS SECURE'], ['/it-assessment-audit-bali/', 'IT Assessment & Audit']],
},
{
  slug: 'whatsapp-ai-hotel-guest-communication', topic: 'AI', date: '2026-12-21', minutes: 6,
  title: 'How WhatsApp AI Can Improve Hotel Guest Communication',
  seoTitle: 'How WhatsApp AI Improves Hotel Guest Communication | INTHOS',
  description: 'How a WhatsApp AI assistant helps hotels and villas answer guests faster, capture booking enquiries and escalate to staff, plus what to plan before launching one.',
  intro: 'For many guests, especially in Asia, Europe and Australia, WhatsApp is the natural way to contact a hotel or villa. That creates a steady stream of messages, many of them repeating the same questions. A well-designed AI assistant can handle the routine part of those conversations.',
  body: `<h2>What guests ask most</h2>
<p>Across hotels and villas, a large share of messages concern check-in and check-out times, airport transfers, directions, availability and rates, breakfast, parking and facilities. These questions have clear, approved answers, which makes them a good fit for automation.</p>
<h2>What a WhatsApp AI assistant can do</h2>
<ul><li>Reply immediately, including outside office hours.</li>
<li>Answer from approved property information only.</li>
<li>Collect booking details such as dates, number of guests and special requests.</li>
<li>Reply in the guest's language where supported.</li>
<li>Escalate to staff for bookings, complaints, payments or anything unusual.</li></ul>
<h2>What it should not do</h2>
<p>An assistant should not invent policies, promise availability it cannot check, or handle sensitive payment details in chat. Good design defines these limits explicitly.</p>
<h2>Planning a launch</h2>
<ol><li><b>Choose the right WhatsApp setup.</b> Automation requires the WhatsApp Business Platform through an approved provider, not the standard app.</li>
<li><b>Prepare a knowledge base.</b> Collect accurate property information, policies and FAQs.</li>
<li><b>Define escalation rules.</b> Decide which topics go to which team, and when.</li>
<li><b>Decide on integrations.</b> Availability checks need a PMS or booking engine that supports integration.</li>
<li><b>Test with real questions.</b> Use past conversations to test before going live.</li>
<li><b>Review and improve.</b> Check conversations weekly in the first months.</li></ol>
<div class="callout"><p>The goal is not to remove people from guest communication, but to give your team more time for the conversations that need them.</p></div>`,
  links: [['/solutions/whatsapp-ai-for-villas/', 'WhatsApp AI for Villas'], ['/solutions/ai-automation-for-hotels/', 'AI Automation for Hotels'], ['/inthos-ai/', 'INTHOS AI']],
},
{
  slug: 'ai-automation-reduce-hotel-admin-work', topic: 'AI', date: '2026-12-21', minutes: 6,
  title: 'How AI Automation Can Reduce Hotel Administrative Work',
  seoTitle: 'How AI Automation Reduces Hotel Administrative Work | INTHOS',
  description: 'Where hotel teams lose time to manual admin, which tasks AI and workflow automation can take over, and how to start safely.',
  intro: 'Hotel teams spend a surprising amount of time copying data between systems, sending routine notifications and compiling reports. These tasks are necessary but rarely add value for guests. Automation can take many of them over.',
  body: `<h2>Where time goes</h2>
<ul><li>Re-entering booking or guest data between systems.</li><li>Sending the same confirmations, reminders and internal notifications.</li><li>Compiling daily and weekly reports from several sources.</li><li>Sorting and routing emails and enquiries.</li><li>Screening job applications in busy hiring seasons.</li></ul>
<h2>Automation versus AI</h2>
<p><b>Workflow automation</b> (for example with n8n) moves data between systems based on clear rules: when a booking arrives, create a task; every morning, send a report. <b>AI</b> adds the ability to understand text: classifying an email, summarising a conversation or drafting a reply. Most successful projects combine both.</p>
<h2>Good first candidates</h2>
<ol><li><b>Daily management summary</b> compiled automatically from PMS, POS and other sources.</li>
<li><b>Enquiry routing</b> that classifies incoming emails and sends them to the right team.</li>
<li><b>Guest pre-arrival messages</b> triggered by booking data.</li>
<li><b>Recruitment screening</b> that summarises applications against your criteria.</li>
<li><b>Maintenance requests</b> captured from messages and logged as tasks.</li></ol>
<h2>Starting safely</h2>
<ul><li>Start with one process that is frequent, rule-based and easy to measure.</li><li>Keep a human review step until results are consistently reliable.</li><li>Document what the automation does and who owns it.</li><li>Limit access to the data each workflow actually needs.</li></ul>`,
  links: [['/solutions/ai-automation-for-hotels/', 'AI Automation for Hotels'], ['/inthos-ai/', 'INTHOS AI'], ['/services/', 'AI service packages']],
},
{
  slug: 'hotel-wifi-design-guide-for-owners', topic: 'Networks', date: '2026-12-21', minutes: 6,
  title: 'Hotel Wi-Fi Design: What Hotel Owners Should Know',
  seoTitle: 'Hotel Wi-Fi Design Guide for Owners | INTHOS',
  description: 'What hotel owners should know about Wi-Fi design: coverage versus capacity, access point placement, internet bandwidth, guest network security and ongoing management.',
  intro: 'Wi-Fi is one of the most visible parts of hotel technology and one of the most common sources of guest complaints. Good Wi-Fi is less about buying expensive equipment and more about design, configuration and management.',
  body: `<h2>Coverage is not the same as capacity</h2>
<p>Full signal bars do not guarantee a good connection. A restaurant at breakfast or a conference room at full occupancy needs enough capacity for many devices at once. Design has to consider both where guests are and how many devices they bring.</p>
<h2>Key design decisions</h2>
<h3>Access point placement</h3><p>Access points should be placed based on a site survey that accounts for walls, materials and outdoor areas. One access point in a corridor rarely serves rooms well.</p>
<h3>Internet bandwidth</h3><p>Wi-Fi cannot be faster than the internet connection behind it. Size bandwidth for peak occupancy, and consider a second provider for resilience.</p>
<h3>Guest network security</h3><p>Guest devices should be isolated from each other and from hotel systems. A captive portal can present terms and collect consent where appropriate.</p>
<h3>Outdoor areas</h3><p>Pools, gardens and beach areas need outdoor-rated equipment and separate planning.</p>
<h3>Management and monitoring</h3><p>Cloud-managed systems allow problems to be spotted and fixed remotely, often before guests notice.</p>
<h2>Questions to ask your provider</h2>
<ol><li>Has a site survey been done, and can we see the coverage plan?</li><li>How many concurrent users is the design built for?</li><li>Are guest, staff and device networks separated?</li><li>How is the network monitored, and who responds to alerts?</li><li>What happens when the main internet link fails?</li></ol>`,
  links: [['/solutions/it-services-for-hotels-bali/', 'IT Services for Hotels in Bali'], ['/solutions/it-support-for-villas-bali/', 'IT Support for Villas in Bali'], ['/inthos-it/', 'INTHOS IT']],
},
{
  slug: 'microsoft-365-security-hospitality', topic: 'Cybersecurity', date: '2026-12-21', minutes: 7,
  title: 'Microsoft 365 Security for Hospitality Businesses',
  seoTitle: 'Microsoft 365 Security for Hotels and Hospitality | INTHOS',
  description: 'Practical Microsoft 365 security for hospitality businesses: MFA, Conditional Access, Entra ID, Defender, email protection and secure sharing.',
  intro: 'Many hotels and hospitality groups run email, files and collaboration on Microsoft 365. Its security features are powerful, but many are not enabled or configured by default. These are the settings that matter most.',
  body: `<h2>1. Multi-factor authentication for everyone</h2>
<p>MFA blocks most attacks that rely on stolen passwords. Apply it to every account, with particular attention to administrators, finance and reservations.</p>
<h2>2. Conditional Access</h2>
<p>With the appropriate Microsoft Entra ID licences, Conditional Access policies can require MFA, block legacy sign-in methods, restrict access by location or require compliant devices for sensitive data.</p>
<h2>3. Protect administrator accounts</h2>
<p>Use separate admin accounts, keep their number small and review them regularly. Remove access promptly when staff or vendors leave.</p>
<h2>4. Email protection</h2>
<ul><li>Configure SPF, DKIM and DMARC for your domains to reduce spoofing.</li><li>Use Microsoft Defender for Office 365 features where licensed, such as Safe Links and Safe Attachments.</li><li>Flag external emails and watch for forwarding rules created by attackers.</li></ul>
<h2>5. Secure sharing</h2>
<p>Review external sharing settings in SharePoint and OneDrive, and use expiry dates for guest links.</p>
<h2>6. Devices</h2>
<p>Use Microsoft Intune or a similar tool to keep devices encrypted, updated and protected with Defender for Endpoint where licensed.</p>
<h2>7. Monitoring and staff awareness</h2>
<p>Review sign-in alerts and risky user reports, and train staff to recognise phishing that targets Microsoft 365 credentials.</p>
<div class="callout"><p>Licensing matters: some features require Microsoft 365 Business Premium or specific add-ons. A short review can identify what you already pay for but do not use.</p></div>`,
  links: [['/inthos-secure/', 'INTHOS SECURE'], ['/solutions/cybersecurity-for-hotels/', 'Cybersecurity for Hotels'], ['/inthos-it/', 'Microsoft 365 administration']],
},
{
  slug: 'why-hotels-invest-managed-it-services', topic: 'Managed IT', date: '2026-12-21', minutes: 5,
  title: 'Why Hotels Should Invest in Managed IT Services',
  seoTitle: 'Why Hotels Should Invest in Managed IT Services | INTHOS',
  description: 'The difference between reactive IT support and managed IT services for hotels, what a managed service should include, and how to evaluate a provider.',
  intro: 'Many hotels still call for IT help only when something breaks. Managed IT services take a different approach: proactive monitoring, maintenance and planning under an agreed scope.',
  body: `<h2>Reactive support versus managed IT</h2>
<p>With reactive support, problems are fixed after guests and staff are affected, costs are unpredictable and knowledge of your systems sits with whoever happened to fix the last issue. Managed IT aims to prevent problems, keep systems documented and give management predictable costs.</p>
<h2>What a managed IT service typically includes</h2>
<ul><li>Monitoring of network devices, servers, internet links and backups.</li><li>Patching and maintenance of devices and systems.</li><li>Helpdesk support for staff, remotely and on site.</li><li>Vendor coordination with PMS, POS and internet providers.</li><li>Documentation, asset records and regular reporting.</li><li>Planning for upgrades and replacements.</li></ul>
<h2>Benefits for hotels</h2>
<ol><li>Fewer disruptions to guests and operations.</li><li>Clearer budgets and planned investment.</li><li>Better security through consistent maintenance.</li><li>Less dependence on one person's knowledge.</li></ol>
<h2>Evaluating a provider</h2>
<ul><li>Do they understand hospitality systems and operating hours?</li><li>Is the scope clearly defined, including what is not included?</li><li>How do they report on the health of your systems?</li><li>How do they handle handover if you change provider?</li></ul>`,
  links: [['/inthos-it/', 'INTHOS IT'], ['/solutions/it-services-for-hotels-bali/', 'IT Services for Hotels in Bali'], ['/services/', 'Managed IT packages']],
},
{
  slug: 'digital-transformation-villas-resorts', topic: 'Digital', date: '2026-12-21', minutes: 6,
  title: 'Digital Transformation for Villas and Resorts',
  seoTitle: 'Digital Transformation for Villas and Resorts | INTHOS',
  description: 'A practical view of digital transformation for villas and resorts: direct booking, connected systems, digital guest experience, data and automation.',
  intro: 'Digital transformation can sound abstract. For a villa or resort it usually means a few concrete changes: winning more direct bookings, connecting systems that currently do not talk to each other, and using data to run the business better.',
  body: `<h2>Start with business goals</h2>
<p>Begin with what you want to improve: more direct bookings, less manual work, better guest reviews or clearer reporting for owners. Technology choices follow from those goals.</p>
<h2>Five areas to consider</h2>
<h3>1. Website and direct booking</h3><p>A fast, mobile-first website with a clear booking journey reduces reliance on commission-based channels.</p>
<h3>2. Connected core systems</h3><p>Linking PMS, channel manager, booking engine and accounting removes double entry and errors.</p>
<h3>3. Digital guest experience</h3><p>Pre-arrival messages, digital guest information and simple ways to request services.</p>
<h3>4. Automation and AI</h3><p>Automated enquiry handling, follow-ups and reports free time for guest-facing work.</p>
<h3>5. Data and reporting</h3><p>Dashboards that show occupancy, revenue and costs without manual spreadsheets.</p>
<h2>A phased approach</h2>
<ol><li>Assess current systems, processes and pain points.</li><li>Prioritise changes by impact and effort.</li><li>Fix foundations first: reliable infrastructure and security.</li><li>Implement in phases and measure results.</li><li>Train staff and refine.</li></ol>`,
  links: [['/inthos-os/', 'INTHOS OS'], ['/solutions/hospitality-technology-consulting/', 'Hospitality Technology Consulting'], ['/solutions/it-support-for-villas-bali/', 'IT Support for Villas in Bali']],
},
{
  slug: 'integrate-pms-pos-crm-systems', topic: 'Integration', date: '2026-12-21', minutes: 6,
  title: 'How to Integrate PMS, POS and CRM Systems',
  seoTitle: 'How to Integrate Hotel PMS, POS and CRM Systems | INTHOS',
  description: 'A practical guide to integrating hotel PMS, POS and CRM systems: integration options, data mapping, vendor coordination, testing and ongoing support.',
  intro: 'When PMS, POS and CRM systems are not connected, staff re-type charges, guest profiles are incomplete and reports disagree. Integration fixes this, but it needs careful planning.',
  body: `<h2>Common integration goals</h2>
<ul><li>Post outlet charges from POS to the guest folio in the PMS.</li><li>Build complete guest profiles from stays, spending and enquiries.</li><li>Feed accounting and reporting without manual exports.</li><li>Trigger guest communications from booking events.</li></ul>
<h2>Integration options</h2>
<h3>Vendor-certified interfaces</h3><p>Many PMS and POS vendors offer certified interfaces for common connections. These are usually the most reliable option, though they may carry fees.</p>
<h3>APIs</h3><p>Modern cloud systems provide APIs that allow custom integrations and automation platforms to exchange data.</p>
<h3>Middleware and automation tools</h3><p>Platforms such as n8n can connect systems, transform data and handle retries and alerts.</p>
<h3>File-based exports</h3><p>Scheduled exports remain a pragmatic option when no API is available.</p>
<h2>Steps to a successful integration</h2>
<ol><li>Document each system, version and vendor contact.</li><li>Define which data moves where, and which system is the source of truth.</li><li>Confirm what each vendor supports and any costs.</li><li>Test with realistic data in a non-production environment where possible.</li><li>Monitor integrations and assign ownership for errors.</li><li>Handle personal data in line with privacy obligations.</li></ol>`,
  links: [['/inthos-os/', 'INTHOS OS'], ['/solutions/hospitality-technology-consulting/', 'Technology Consulting'], ['/solutions/ai-automation-for-hotels/', 'AI Automation for Hotels']],
},
{
  slug: 'building-ai-powered-hospitality-business', topic: 'AI', date: '2026-12-21', minutes: 7,
  title: 'Building an AI-Powered Hospitality Business',
  seoTitle: 'Building an AI-Powered Hospitality Business | INTHOS',
  description: 'How hotels, villas and hospitality groups can adopt AI step by step: foundations, priority use cases, governance, staff involvement and measuring results.',
  intro: 'AI is moving quickly from experiment to everyday tool. For hospitality businesses the question is no longer whether to use AI, but where it creates real value and how to adopt it responsibly.',
  body: `<h2>Foundations first</h2>
<p>AI depends on reliable systems and good data. Before investing in advanced use cases, make sure infrastructure is stable, systems are secure and key data is accessible and accurate.</p>
<h2>Choose use cases by value and risk</h2>
<p>Good early use cases are frequent, well-defined and low-risk: answering routine guest questions, routing enquiries, summarising reviews or compiling reports. Higher-risk uses, such as anything involving payments or sensitive personal data, need stronger controls.</p>
<h2>A practical adoption roadmap</h2>
<ol><li><b>Discover:</b> map processes and identify where time is spent.</li><li><b>Prioritise:</b> rank opportunities by value, feasibility and risk.</li><li><b>Pilot:</b> launch one or two use cases with clear success measures.</li><li><b>Scale:</b> extend what works and integrate with core systems.</li><li><b>Govern:</b> review accuracy, data handling and costs regularly.</li></ol>
<h2>Governance and trust</h2>
<ul><li>Define what AI may and may not do in each process.</li><li>Keep humans responsible for decisions that affect guests and staff.</li><li>Be transparent with guests when they are talking to an assistant.</li><li>Choose providers with appropriate data protection terms.</li></ul>
<h2>Involve your team</h2>
<p>Staff know where the repetitive work is. Involving them early improves design and adoption, and helps position AI as support rather than replacement.</p>`,
  links: [['/inthos-ai/', 'INTHOS AI'], ['/solutions/ai-automation-for-hotels/', 'AI Automation for Hotels'], ['/solutions/hospitality-technology-consulting/', 'AI adoption roadmap consulting']],
},
];
