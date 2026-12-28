/**
 * SITE CONTENT: all text on the page lives here. Brand: Creativedge (creativedge.digital).
 * Edit copy, links, numbers etc. without touching components.
 * Images are referenced by slot id from ./media.js.
 *
 * Two-tone text: arrays like ['muted part ', 'strong part'] render the first
 * item muted and the second strong (the reference's signature style).
 */

export const brand = {
  name: 'Creativedge',
  mark: 'Creativedge',
  wordmark: 'CREATIVEDGE',
  domain: 'creativedge.digital',
  role: 'Software, Apps & Games',
  timeZone: 'America/New_York',
  since: '18+ years',
  email: 'hello@creativedge.digital',
  // Phone, offices (footer.offices) and social links (nav.socials) show only when filled in.
  phone: null,
  copyright: '© 2026 Creativedge.digital. All Rights Reserved',
}

/* ---------------------------------------------------------- Navigation
 * Source: cubix.co main menu (every item, description, technology list and
 * page link as on cubix.co). Every link opens this site's own pages:
 * /services, /industries, /solutions, /work (content in ./<name>/pages) and
 * the company pages (/about, /careers, /blog... content in ./company/pages).
 * Blog, news and press listings link to their articles on cubix.co.
 */

export const nav = {
  // Left column of the mega menu; `id` picks the panel it opens.
  primary: [
    { id: 'services', label: 'Services', href: '/services' },
    { id: 'industries', label: 'Industries', href: '/industries' },
    { id: 'solutions', label: 'Solutions', href: '/solutions' },
    { id: 'work', label: 'Work', href: '/work' },
    { id: 'company', label: 'Company', href: '/about' },
    { id: 'contact', label: 'Contact', href: '/contact' },
  ],
  // Which primary items also show inline in the desktop bar.
  inline: ['services', 'industries', 'solutions', 'work', 'company', 'contact'],

  services: {
    categories: [
      {
        label: 'Software Engineering',
        href: '/services/software-development',
        items: [
          { title: 'Software Development', text: 'End-to-end custom software and scalable solutions', href: '/services/software-development' },
          { title: 'Software Consulting', text: 'Tech strategy, architecture, and digital roadmaps', href: '/services/software-consulting-services' },
          { title: 'IoT Development', text: 'Smart hardware integration and firmware engineering', href: '/services/iot-development-services' },
          { title: 'API Development', text: 'Secure custom API design and microservices systems', href: '/services/custom-api-development-services' },
          { title: 'Software Testing', text: 'Manual and automated QA and security testing too', href: '/services/software-testing-services' },
        ],
        // More cubix.co software engineering pages (from its service sitemap; not in its menu)
        more: [
          { title: 'Software Product Development', text: 'Market-ready products from idea to launch', href: '/services/software-product-development-services' },
          { title: 'Product Engineering', text: 'Engineering teams that build and scale products', href: '/services/product-engineering-services' },
          { title: 'Solution Architecture', text: 'Scalable system design for complex platforms', href: '/services/custom-solution-architecture-services' },
          { title: 'Discovery Phase', text: 'Scope, risks and roadmap before you build', href: '/services/discovery-phase-services-for-software-development' },
          { title: 'Business Analysis', text: 'Requirements turned into clear specifications', href: '/services/business-analysis-software-development-service' },
          { title: 'Agile Project Management', text: 'Sprint-based delivery with full visibility', href: '/services/agile-project-management-services' },
          { title: 'System Integration', text: 'Connect ERP, CRM and third-party systems', href: '/services/system-integration-services' },
          { title: 'Legacy Modernization', text: 'Move ageing software to modern stacks', href: '/services/legacy-modernization-services' },
          { title: 'Maintenance & Support', text: 'Updates, fixes and monitoring after launch', href: '/services/software-maintenance-services' },
          { title: 'Business Intelligence', text: 'Dashboards and reporting for better decisions', href: '/services/business-intelligence' },
          { title: 'Big Data Development', text: 'Pipelines and analytics for large datasets', href: '/services/big-data-development-service' },
          { title: 'SharePoint Development', text: 'Intranets, portals and document workflows', href: '/services/sharepoint-solutions' },
          { title: 'Web Development', text: 'Fast, secure websites and web platforms', href: '/services/web-development' },
          { title: 'Web App Development', text: 'Custom web applications for any workflow', href: '/services/web-application-development' },
          { title: 'Custom Web Development', text: 'Bespoke websites built around your brand', href: '/services/custom-web-development-services' },
          { title: 'React.js Development', text: 'Interactive front ends with React', href: '/services/reactjs' },
          { title: 'Angular Development', text: 'Enterprise-grade web apps with Angular', href: '/services/angular' },
          { title: 'Node.js Development', text: 'Scalable back ends and APIs with Node.js', href: '/services/nodejs' },
          { title: 'Python Development', text: 'Python apps, automation and data services', href: '/services/python' },
        ],
        tech: ['React', 'Next.js', 'Angular', 'Vue', 'Node.js', 'Python', '.NET', 'Swift', 'Kotlin', 'TypeScript', 'Unity', 'Unreal', 'AWS', 'Docker', 'MongoDB', 'PostgreSQL'],
      },
      {
        label: 'Application Development',
        href: '/services/mobile-app-development',
        items: [
          { title: 'Mobile Development', text: 'Tailored native applications for businesses globally', href: '/services/mobile-app-development' },
          { title: 'Android App Development', text: 'Custom applications optimized for Android ecosystems', href: '/services/android-app-development' },
          { title: 'iOS App Development', text: 'Premium, secure software built for Apple ecosystems', href: '/services/ios-app-development' },
          { title: 'React Native Development', text: 'Cross-platform applications using a single codebase', href: '/services/react-native-app-development' },
          { title: 'Cross-platform', text: 'Flexible multi-platform apps built for scalability', href: '/services/cross-platform-app-development' },
          { title: 'PWA', text: 'Fast, responsive progressive web apps for the browser', href: '/services/progressive-web-app-pwa-development-company' },
          { title: 'Hybrid', text: 'Versatile web-based apps running on multiple OS', href: '/services/hybrid-app-development-services' },
          { title: 'AR/VR', text: 'Immersive virtual and augmented reality frameworks', href: '/services/ar-vr-app-development' },
        ],
        // More cubix.co application development pages (from its service sitemap; not in its menu)
        more: [
          { title: 'Native App Development', text: 'High-performance iOS and Android apps', href: '/services/native-app-development' },
          { title: 'Flutter Development', text: 'Cross-platform apps from one Flutter codebase', href: '/services/flutter-app-development-services' },
          { title: 'Ionic Development', text: 'Hybrid apps built with Ionic', href: '/services/ionic-app-development' },
          { title: 'NativeScript Development', text: 'Native apps with JavaScript and NativeScript', href: '/services/nativescript-development-company' },
          { title: 'Enterprise Apps', text: 'Secure apps for large organisations', href: '/services/enterprise-app-development' },
          { title: 'Ecommerce Apps', text: 'Mobile shopping apps that convert', href: '/services/ecommerce-app-development' },
          { title: 'Mobile Banking Apps', text: 'Secure banking and fintech mobile apps', href: '/services/mobile-banking-app-development' },
          { title: 'IoT Apps', text: 'Apps that control and monitor smart devices', href: '/services/iot-app-development' },
          { title: 'Wearable Apps', text: 'Apps for watches, bands and wearables', href: '/services/wearable-app-development' },
          { title: 'Smartwatch Apps', text: 'watchOS and Wear OS app development', href: '/services/smartwatch-app-development' },
          { title: 'visionOS Development', text: 'Spatial apps for Apple Vision Pro', href: '/services/visionos-development' },
        ],
        tech: ['Swift', 'Kotlin', 'Flutter', 'React Native', 'Jetpack', 'Firebase', 'SQLite', 'MongoDB', 'REST APIs', 'GraphQL', 'AWS', 'Docker', 'Jenkins', 'Appium', 'XCTest'],
      },
      {
        label: 'Game Studio',
        href: '/services/game-studio',
        items: [
          { title: 'Game Development', text: 'Immersive games with multiplayer modes', href: '/services/game-development' },
          { title: 'Mobile Game Development', text: 'Immersive gaming experiences built for smartphones', href: '/services/mobile-game-development' },
          { title: '2D Game Development', text: 'Classic, vibrant visual worlds and dynamic gameplay', href: '/services/2d-game-development' },
          { title: '3D Game Development', text: 'Immersive environments using modern engines', href: '/services/3d-game-development' },
          { title: '3D Game Art Outsourcing', text: 'Stunning character models, assets, and environments', href: '/services/3d-art' },
          { title: 'Hire Game Developers', text: 'Access dedicated industry experts for your project', href: '/services/hire-game-developers' },
        ],
        // More cubix.co game studio pages (from its service sitemap; not in its menu)
        more: [
          { title: 'Video Game Development', text: 'Full-cycle game development services', href: '/services/video-game-development' },
          { title: 'Game Development Outsourcing', text: 'Extend your studio with our game teams', href: '/services/game-development-outsourcing' },
          { title: 'Unity Games', text: '2D, 3D, AR and VR games in Unity', href: '/services/unity-game-development' },
          { title: 'Unreal Games', text: 'High-fidelity games in Unreal Engine', href: '/services/unreal-game-development' },
          { title: 'C# Game Development', text: 'Games and tools built in C#', href: '/services/c-sharp-game-development' },
          { title: 'HTML5 Games', text: 'Instant-play games for any browser', href: '/services/html5-game-development' },
          { title: 'Web Games', text: 'Online games for desktop and mobile web', href: '/services/web-game-development' },
          { title: 'Browser Games', text: 'Lightweight games with no install', href: '/services/browser-game-development' },
          { title: 'PC Games', text: 'Games for Windows, Steam and more', href: '/services/pc-game-development' },
          { title: 'Console Games', text: 'Games for PlayStation, Xbox and Switch', href: '/services/console-game-development' },
          { title: 'iOS Games', text: 'iPhone and iPad games', href: '/services/ios-game-development' },
          { title: 'Android Games', text: 'Games for Android phones and tablets', href: '/services/android-game-development' },
          { title: 'Cross-Platform Games', text: 'One game across mobile, PC and web', href: '/services/cross-platform-game-development' },
          { title: 'Multiplayer Games', text: 'Real-time online multiplayer games', href: '/services/multiplayer-game-development' },
          { title: 'Indie Games', text: 'Creative games for indie publishers', href: '/services/indie-game-development' },
          { title: 'Hyper-Casual Games', text: 'Simple, addictive mobile games', href: '/services/hyper-casual-game-development' },
          { title: 'Arcade Games', text: 'Fast, replayable arcade experiences', href: '/services/arcade-game-development' },
          { title: 'PvP Games', text: 'Competitive player-versus-player games', href: '/services/pvp-game-development' },
          { title: 'MMORPG Games', text: 'Massive online role-playing worlds', href: '/services/mmorpg-game-development' },
          { title: 'RPG Games', text: 'Story-rich role-playing games', href: '/services/rpg-game-development' },
          { title: 'Racing Games', text: 'Realistic and arcade racing games', href: '/services/racing-game-development' },
          { title: 'Horror Games', text: 'Atmospheric horror and thriller games', href: '/services/horror-game-development' },
          { title: 'Zombie Survival Games', text: 'Survival games with zombie gameplay', href: '/services/zombie-survival-game-development' },
          { title: 'Tower Defense Games', text: 'Strategy games with tower defense mechanics', href: '/services/tower-defense-game-development' },
          { title: 'Board Games', text: 'Digital versions of classic board games', href: '/services/board-game-development' },
          { title: 'Escape Room Games', text: 'Puzzle-driven escape room games', href: '/services/escape-room-game-development' },
          { title: 'Casino Games', text: 'Casino games for real-money and social play', href: '/services/casino-game-development' },
          { title: 'Slot Games', text: 'Custom slot machine games', href: '/services/slot-game-development' },
          { title: 'Poker Games', text: 'Multiplayer poker platforms', href: '/services/poker-game-development' },
          { title: 'Gambling Games', text: 'Betting and gambling game platforms', href: '/services/gambling-game-development' },
          { title: 'NFT Games', text: 'Games with NFT-based in-game assets', href: '/services/nft-game-development' },
          { title: 'Blockchain Games', text: 'Games built on blockchain networks', href: '/services/blockchain-game-development' },
          { title: 'Play-to-Earn Games', text: 'Games that reward players with tokens', href: '/services/play-to-earn-game-development' },
          { title: 'Metaverse Games', text: 'Shared virtual worlds and experiences', href: '/services/metaverse-game-development-company' },
          { title: 'Game Level Design', text: 'Levels, maps and progression design', href: '/services/game-level-design' },
        ],
        tech: ['C-Sharp', 'Unity', 'Unreal', 'Spine', 'Blender', 'Zbrush'],
      },
      {
        label: 'AI Solutions',
        href: '/services/ai-solutions',
        items: [
          { title: 'AI Development', text: 'Machine learning models, NLP, and intelligent automation', href: '/services/artificial-intelligence' },
          { title: 'AI Agent Development', text: 'Autonomous intelligent systems optimizing workflows', href: '/services/ai-agent-development-company' },
          { title: 'AI Fitness App Development', text: 'Smart, personalized workout and health tracking apps', href: '/services/ai-fitness-app-development-services' },
          { title: 'AI Chatbot Development', text: 'Conversational support tools for customer engagement', href: '/services/ai-chatbot-development-company' },
          { title: 'NLP', text: 'Advanced language processing models and translation', href: '/services/natural-language-processing' },
          { title: 'Generative AI Development', text: 'Creative, smart systems generating custom assets now', href: '/services/generative-ai-services' },
          { title: 'Large Language Models', text: 'Custom LLM integrations for enterprise intelligence', href: '/services/large-language-model-development-company' },
          { title: 'Machine Learning', text: 'Predictive analytics models and automation systems', href: '/services/machine-learning-development-services' },
        ],
        tech: ['Node.js', 'Python', 'Scala', 'Php', 'Java', 'Spring', '.Net', 'Laravel', 'Mongodb', 'MySQL', 'MsSQL', 'Dynamodb', 'PostgreSQL', 'IBM', 'Redis', 'Elasticsearch'],
      },
      {
        label: 'Blockchain',
        href: '/services/blockchain-development',
        items: [
          { title: 'Blockchain Development', text: 'Smart contracts and NFT marketplaces', href: '/services/blockchain-development' },
          { title: 'Smart Contracts', text: 'Secure automated protocols driving trustless systems', href: '/services/smart-contract-development' },
          { title: 'DeFi', text: 'Decentralized financial platforms built for scaling', href: '/services/defi-staking-platform-development' },
          { title: 'Wallet Development', text: 'Secure crypto asset storage and transaction systems', href: '/services/crypto-wallet-development' },
          { title: 'NFT Marketplace', text: 'Digital asset trading hubs using ledger technology', href: '/services/nft-marketplace-development' },
          { title: 'Web3', text: 'Decentralized application architectures for future', href: '/services/web3-development' },
        ],
        // More cubix.co blockchain pages (from its service sitemap; not in its menu)
        more: [
          { title: 'DApp Development', text: 'Decentralized apps on leading chains', href: '/services/dapp-development-service' },
          { title: 'NFT Development', text: 'NFT minting, collections and smart contracts', href: '/services/nft-development-services' },
          { title: 'NFT Marketplace for Physical Assets', text: 'Tokenize and trade real-world goods', href: '/services/nft-marketplace-for-physical-assets' },
          { title: 'Crypto Exchange', text: 'Centralized crypto exchange platforms', href: '/services/cryptocurrency-exchange-development' },
          { title: 'Decentralized Exchange', text: 'DEX platforms with on-chain trading', href: '/services/decentralized-exchange-development' },
          { title: 'Crypto Banking', text: 'Banking software for digital assets', href: '/services/crypto-bank-development' },
          { title: 'Mobile Wallets', text: 'Secure mobile payment and crypto wallets', href: '/services/mobile-wallet-development' },
          { title: 'Blockchain Mobile Apps', text: 'Mobile apps powered by blockchain', href: '/services/blockchain-mobile-app-development-company' },
          { title: 'Blockchain Protocols', text: 'Custom chains and protocol engineering', href: '/services/blockchain-protocol-development' },
          { title: 'Stablecoin Development', text: 'Asset-backed and algorithmic stablecoins', href: '/services/stablecoin-development' },
          { title: 'Security Token Offering', text: 'STO platforms and compliant tokens', href: '/services/security-token-development' },
          { title: 'Asset Tokenization', text: 'Turn real assets into digital tokens', href: '/services/asset-tokenization-development' },
          { title: 'IDO Development', text: 'Initial DEX offering launchpads', href: '/services/ido-development' },
        ],
        tech: ['Hyperledger', 'Quorum', 'Cardano', 'Neblio', 'Bitcoin', 'Ethereum', 'Ripple'],
      },
      {
        label: 'Cloud',
        href: '/services/cloud-software-development-services',
        items: [
          { title: 'Cloud Strategy', text: 'Enterprise architecture design and roadmap planning', href: '/services/cloud-software-development-services' },
          { title: 'AWS', text: 'Scalable Amazon infrastructure hosting and management', href: '/services/aws-development-services' },
          { title: 'Cloud Migration', text: 'Seamless legacy transitions to modern environments', href: '/services/cloud-migration-consulting-and-services' },
          { title: 'DevOps', text: 'Continuous integration and pipeline delivery models', href: '/services/devops-software-development-services' },
        ],
        tech: ['Nginx', 'Docker', 'Kubernetes', 'Gradle', 'Jenkins', 'Digital Ocean', 'Aws', 'Appium', 'Azure', 'Rackspace', 'Linode', 'Firebase', 'Google Cloud', 'Oracle Cloud', 'Heroku'],
      },
      {
        label: 'eCommerce',
        href: '/services/custom-ecommerce-development-company',
        items: [
          { title: 'Magento', text: 'Enterprise digital storefronts with deep custom design', href: '/services/magento-development-services' },
          { title: 'WooCommerce', text: 'Flexible WordPress storefronts for growing businesses', href: '/services/woocommerce-development-services' },
          { title: 'B2B', text: 'Complex wholesale trading portals and configurations', href: '/services/b2b-ecommerce-website-development' },
          { title: 'Shopify', text: 'Rapid storefront deployment with seamless checkouts', href: '/services/shopify-website-development-services' },
          { title: 'Headless', text: 'Decoupled frontend systems for flexible e-commerce', href: '/services/headless-ecommerce-development' },
        ],
        tech: ['Wordpress', 'Magento', 'Shopify', 'Contentful'],
      },
      {
        label: 'Product',
        href: '/services/product-lifecycle-management-services',
        items: [
          { title: 'Product Design', text: 'User-centric interface layouts and visual concepts', href: '/services/product-design-services' },
          { title: 'MVP Development', text: 'Rapid functional prototypes built for market testing', href: '/services/mvp-software-development' },
          { title: 'PLM Services', text: 'End-to-end product lifecycle strategy and support', href: '/services/product-lifecycle-management-services' },
          { title: 'Wireframing & Prototyping', text: 'Interactive layout blueprints and UX flow designs', href: '/services/wireframing-and-prototyping-services' },
          { title: 'Web Design', text: 'Engaging digital experiences crafted for conversion', href: '/services/web-design-services' },
        ],
        // More cubix.co product pages (from its service sitemap; not in its menu)
        more: [
          { title: 'Mobile App Design', text: 'Intuitive, on-brand mobile app design', href: '/services/mobile-app-design-services' },
          { title: 'UI Design', text: 'Clean, consistent user interfaces', href: '/services/ui-design-services' },
          { title: 'UX Design', text: 'Research-led user experience design', href: '/services/ux-design-services' },
          { title: 'Graphic Design', text: 'Brand visuals, illustrations and assets', href: '/services/graphic-design-services' },
          { title: 'Responsive Web Design', text: 'Websites that work on every screen', href: '/services/responsive-website-design-services' },
          { title: 'Website Redesign', text: 'Refresh and modernise existing websites', href: '/services/website-redesign-services' },
        ],
        tech: ['React js', 'Next.Js', 'Angular', 'Vue', 'Typescript', 'Html5', 'CSS', 'Javascript', 'GraphQL', 'Apollo', 'MaterialUI', 'Rest API'],
      },
    ],
    all: { label: 'All Services', suffix: '/Creativedge', href: '/services' },
  },

  industries: {
    all: { label: 'All Industries', href: '/industries' },
    items: [
      { title: 'Automotive', text: 'Apps for IVI systems, connectivity, and ADAS.', href: '/industries/automotive' },
      { title: 'B2B Software', text: 'Tools for SaaS, enterprise apps, and workflows.', href: '/industries/b2b' },
      { title: 'Healthcare', text: 'Tools for telehealth, EMR, and patient tracking.', href: '/industries/healthcare' },
      { title: 'Education', text: 'Software for LMS, virtual classes, and learning.', href: '/industries/education' },
      { title: 'Ecommerce', text: 'Apps for online stores, checkouts, and payments.', href: '/industries/ecommerce' },
      { title: 'Food', text: 'Software for delivery apps, POS, and logistics.', href: '/industries/foodtech' },
      { title: 'Travel', text: 'Apps for bookings, flight portals, and hotels.', href: '/industries/travel' },
      { title: 'Fashion & Apparel', text: 'Systems for digital retail, stock, and clothes.', href: '/industries/fashion' },
      { title: 'CRM Development', text: 'Tools for lead tracking, sales, and dashboards.', href: '/industries/crm' },
      { title: 'Logistics', text: 'Software for shipping, storage, and logistics.', href: '/industries/logistics' },
      { title: 'Manufacturing', text: 'Tools for IoT, automation, and smart factories.', href: '/industries/manufacturing' },
      { title: 'Legal', text: 'Apps for case management, billing, and contracts.', href: '/industries/legal' },
      { title: 'Agriculture', text: 'Systems for smart farming, IoT, and tracking.', href: '/industries/agriculture' },
      { title: 'Finance', text: 'Apps for banking, insurance, lending, and crypto.', href: '/industries/finance' },
      { title: 'Real Estate', text: 'Tools for property listings, CRM, and tours.', href: '/industries/real-estate' },
      { title: 'Hospitality', text: 'Apps for room bookings, guest stays, and POS.', href: '/industries/hospitality' },
      // Not in the cubix menu, but live industry pages on cubix.co (industry sitemap); text from their hero.
      { title: 'Sports', text: 'Software for teams, clubs, gyms, and athletes.', href: '/industries/sports' },
      { title: 'iGaming', text: 'Player accounts, wallets, casino and sportsbooks.', href: '/industries/igaming' },
      { title: 'Event', text: 'Tools for registration, ticketing, and attendees.', href: '/industries/event' },
    ],
  },

  solutions: {
    all: { label: 'All Solutions', href: '/solutions' },
    items: [
      { title: 'Creativedge HappyForce', text: 'Tools for HR payrolls, recruiting, and attendance.', href: '/solutions/creativedge-happyforce' },
      { title: 'Creativedge Hero', text: 'RPG game solutions, map engines, and story design.', href: '/solutions/creativedge-hero' },
      { title: 'Creativedge Shop', text: 'Apps for online shops, checkouts, and e-retailers.', href: '/solutions/creativedge-shop' },
      { title: 'Creativedge Messenger', text: 'Apps for instant chat, files, and secure messages.', href: '/solutions/messenger-app' },
      { title: 'On-Demand Delivery', text: 'Apps for route tracking, shipping, and deliveries.', href: '/solutions/on-demand-delivery' },
      { title: 'Chat Bot', text: 'Apps for AI support, automated replies, and sales.', href: '/solutions/chat-bot' },
      { title: 'Creativedge Chain', text: 'Apps for Web3 tools, smart contracts, and wallets.', href: '/solutions/creativedge-chain' },
      { title: 'Social Platform', text: 'Apps for community feeds, timelines, and messages.', href: '/solutions/social-platform' },
      { title: 'Creativedge Insight Machine', text: 'Tools for big data, custom analytics, and reports.', href: '/solutions/creativedge-insight-machine' },
      { title: 'Event Management', text: 'Apps for booking seats, schedules, and ticketing.', href: '/solutions/event-management' },
      // Our own solution pages (not on cubix.co): content in ./solutions/pages
      { title: 'Food Delivery', text: 'Ordering, restaurant, rider and admin apps.', href: '/solutions/food-delivery', group: 'vertical' },
      { title: 'Grocery Delivery', text: 'Catalogues, picking, delivery slots and stock.', href: '/solutions/grocery-delivery', group: 'vertical' },
      { title: 'Taxi Booking', text: 'Rider, driver and dispatch apps with live fares.', href: '/solutions/taxi-booking', group: 'vertical' },
      { title: 'Telemedicine', text: 'Video visits, e-prescriptions and patient records.', href: '/solutions/telemedicine', group: 'vertical' },
      { title: 'E-Learning', text: 'Courses, live classes, quizzes and certificates.', href: '/solutions/e-learning', group: 'vertical' },
      { title: 'Fitness', text: 'Workouts, class booking, wearables and plans.', href: '/solutions/fitness', group: 'vertical' },
      { title: 'Car Rental', text: 'Bookings, digital KYC, handovers and fleet tools.', href: '/solutions/car-rental', group: 'vertical' },
      { title: 'Home Services', text: 'Booking, provider dispatch, payouts and reviews.', href: '/solutions/home-services', group: 'vertical' },
    ],
  },

  // Work panel lists `work.projects`; this is its footer link.
  workLink: { label: 'View all work', href: '/work' },

  company: [
    {
      title: 'Company',
      links: [
        { label: 'About', href: '/about' },
        { label: 'Process', href: '/about/process' },
        { label: 'Careers', href: '/careers' },
        { label: 'Clients', href: '/about/clients' },
        { label: 'University', href: '/university' },
        { label: 'Testimonials', href: '/about/testimonials' },
        { label: 'Manifesto', href: '/about/manifesto' },
        { label: 'Partner Program', href: '/partner-program' },
      ],
    },
    {
      title: 'Resources',
      links: [
        { label: 'Blog', href: '/blog' },
        { label: 'News & Updates', href: '/news' },
        { label: 'Press Release', href: '/press-release' },
        { label: 'Events', href: '/events' },
      ],
    },
  ],

  partners: {
    heading: "We partner with the world's technology leaders.",
    items: ['Adobe Solution Partner', 'Google Developer Agency', 'Microsoft', 'Amazon Web Services'],
  },
  awardsHeading: 'Awards, Recognition & Reviews',

  // e.g. { label: 'LinkedIn', href: 'https://www.linkedin.com/company/…' }: shown in the menu and in the JSON-LD
  socials: [],
  ctaButton: { label: 'Get in Touch', suffix: '/Creativedge' },
}

/* ---------------------------------------------------------------- Hero */
export const hero = {
  tagline: {
    strong: 'Creativedge designs and engineers software, mobile and gaming products',
    muted: 'for high‑growth businesses, from first prototype to launch and scale. 18+ years of experience and 1,300+ products shipped.', // non-breaking hyphen keeps the word together
  },
  heading: 'Software, Apps & Games — Built to Scale',
  // Left-aligned hero copy: badge → headline → lead (tagline) → buttons → rating.
  badge: { tag: 'New', text: 'AI Studio now taking projects', href: '/services/ai-solutions' },
  title: 'Software, apps & games, built to scale.',
  secondary: { label: 'See our work', href: '/work' },
  services: ['Software Development', 'Mobile App Development', 'Game Development'],
  rating: {
    score: '4.9',
    outOf: '/5',
    stars: 4.9,
    note: 'Rated on Clutch',
    highlight: '1,300+ products shipped',
  },
  avatars: ['avatar1', 'avatar2', 'avatar3', 'avatar4'],
  // Animated tile staircase behind the hero (HeroTiles.jsx). Icon names come
  // from ui/Icon.jsx; they fill the top tiles right to left.
  tiles: {
    icons: ['code', 'mobile', 'gamepad', 'sparkles', 'cube', 'cloud'],
    card: { title: 'Release shipped', meta: 'Live · iOS, Android & Web' },
  },
}

/* ---------------------------------------------------------- Logo strip */
export const clients = {
  label: 'Trusted by Global Brands, Across Every Industry',
  names: ['Politico', 'Walmart', 'Tissot', 'Sapient', 'DreamWorks', 'Canon', 'Converse', 'Nintendo', 'Sony', 'Suzuki', 'PayPal', 'Clinique', 'WFMU', 'Ray-Ban'],
}

/* --------------------------------------------------------------- About */
export const about = {
  index: '01',
  label: 'About Creativedge',
  meta: 'Since 2008',
  statement:
    'Creativedge builds software, apps and games for high‑growth businesses, with 18+ years of experience and 1,300+ products shipped.',
  card: {
    media: 'aboutImage',
    cta: { label: 'Get in Touch', suffix: '/Creativedge' },
    name: 'Creativedge',
    rows: [
      { label: 'Focus', value: 'Software, Apps & Games' },
      { label: 'Web', value: 'creativedge.digital' },
    ],
  },
  statsHeading: ['Eighteen Years of Delivery, ', 'Not Just Promises'],
  stats: [
    { value: 1300, suffix: '+', label: 'Completed projects', caption: 'Software, apps and games shipped for high-growth businesses.' },
    { value: 350, suffix: '+', label: 'Talented people', caption: 'Engineers across mobile, web, cross-platform, games and cloud.' },
    { value: 18, suffix: '+', label: 'Years of experience', caption: 'Eighteen years of delivery, not just promises.' },
    { value: 4.9, decimals: 1, suffix: '/5', label: 'Clutch rating', caption: 'Acclaimed as a top software and game development company 2026.' },
  ],
}

/* ---------------------------------------------------------- Case studies */
export const work = {
  index: '02',
  label: 'Case Studies',
  heading: ['Breakthrough, ', 'Engineered.'],
  intro: ['Five products, five different problems, ', 'built end-to-end.'],
  linkLabel: 'View all case studies',
  projects: [
    {
      client: 'Goobr',
      href: '/work/goobr',
      category: 'Social Networking',
      description: 'A cross-platform social network for pet owners, with AR filters, animations and real-time messaging.',
      tags: ['App Development', 'Social Networking'],
      media: 'case1',
      tone: 'forest',
    },
    {
      client: 'Tulsa Airport',
      href: '/work/tulsa-airport',
      category: 'Travel',
      description: 'The official airport website and app, unifying real-time flight tracking and service information.',
      tags: ['Web Development', 'App Development'],
      media: 'case2',
      tone: 'ocean',
    },
    {
      client: 'Party Shark',
      href: '/work/party-shark',
      category: 'Events',
      description: 'A React Native event-discovery app shipped in six months, connecting hosts, guests and local vendors.',
      tags: ['App Development', 'Social Networking'],
      media: 'case3',
      tone: 'ember',
    },
    {
      client: 'Wagmi',
      href: '/work/wagmi',
      category: 'Gaming',
      description: 'A PvP play-and-earn tower defense game where players own, trade and battle with NFT collectibles.',
      tags: ['Game Development', 'UX/UI Design'],
      media: 'case4',
      tone: 'night',
    },
    {
      client: 'Wedisphere',
      href: '/work/wedisphere-wedding-creative-networking-platform',
      category: 'AI Platform',
      description: 'An AI-powered networking platform for wedding creatives: mentorship, referrals, workshops and jobs.',
      tags: ['Game Development', 'UX/UI Design'],
      media: 'case5',
      tone: 'plum',
    },
  ],
}

/* ------------------------------------------------------------- Services */
export const services = {
  index: '03',
  label: 'Services',
  heading: ['Full-Stack ', 'Capability.'],
  intro: ['Under one roof: ', 'from architecture and design to testing and launch.'],
  contactCard: {
    label: 'Contact',
    heading: ['Got a project ', "that's more complicated ", 'than a case study?'],
    note: 'Free 30 minutes call to talk about your project.',
    cta: 'Contact us',
    media: 'contactAvatar',
  },
  items: [
    {
      title: 'Software Development',
      href: '/services/software-development',
      text: 'End-to-end custom software built around how your business operates, not a template stretched to fit. We handle architecture, IT consulting, and full-cycle product development.',
      tags: ['Custom Solutions', 'IT Consulting', 'Product Development', 'Software Architecture'],
    },
    {
      title: 'Web Development',
      href: '/services/web-design-services',
      text: 'Web platforms engineered for performance under real traffic, from custom web applications and CMS builds to headless and e-commerce architectures on Shopify and WooCommerce.',
      tags: ['Web Applications', 'CMS Development', 'Headless Commerce', 'E-commerce'],
    },
    {
      title: 'Mobile App Development',
      href: '/services/mobile-app-development',
      text: 'Native iOS and Android, cross-platform, and emerging-tech apps built by teams who ship to production, spanning Swift, Kotlin, Flutter and React Native.',
      tags: ['iOS Development', 'Android Development', 'Cross-Platform', 'Emerging Tech'],
    },
    {
      title: 'Data Science & AI',
      href: '/services/artificial-intelligence',
      text: 'AI agents, copilots, and custom LLM products designed to fit your existing workflows, plus computer vision and predictive analytics engineered for secure deployment at scale.',
      tags: ['AI Agents', 'LLM Development', 'Computer Vision', 'Predictive Analytics'],
    },
    {
      title: 'QA & Software Testing',
      href: '/services/software-testing-services',
      text: 'Manual and automated QA embedded into the development cycle, not bolted on before launch, covering functional, security, and performance testing across web, mobile, and game builds.',
      tags: ['Manual Testing', 'Automated Testing', 'Security Testing', 'Performance Testing'],
    },
    {
      title: 'UX/UI Design',
      href: '/services/product-design-services',
      text: 'Interfaces designed around how users behave, backed by research, wireframing, and prototyping, built for conversion, retention, and accessibility (WCAG 2.1).',
      tags: ['User Research', 'Wireframing', 'Prototyping', 'Accessibility'],
    },
  ],
  cta: { label: 'Start a Project', suffix: '/Creativedge' },
}

/* -------------------------------------------------------------- Studios */
export const studios = {
  index: '04',
  label: 'Studios',
  items: [
    {
      kicker: 'Game Studio',
      href: '/services/game-studio',
      heading: ['A Game Development Studio ', 'Built for Retention'],
      text: 'We use Unity and Unreal to build games players actually stick with, from prototype through live-ops. Original art direction, multiplayer backend systems and continuous balancing deliver polished gameplay, stable performance, and updates.',
      list: ['Game Development', 'Mobile Game Development', '2D Game Development', '3D Game Development'],
      cta: 'Build Games',
      media: 'studioGames',
      tone: 'ember',
      badge: 'Unity · Unreal',
    },
    {
      kicker: 'AI Solutions',
      href: '/services/ai-solutions',
      heading: ['AI Systems Designed ', 'Around Your Business'],
      text: 'We design AI agents, copilots, and automation pipelines that plug directly into how your teams already operate, combining custom LLM integration with computer vision and predictive analytics.',
      list: ['AI Agent Development', 'ML Development Services', 'LLM Development', 'Artificial Intelligence'],
      cta: 'Discover AI',
      media: 'studioAI',
      tone: 'ocean',
      badge: 'LLM · Vision · Analytics',
    },
    {
      kicker: 'Application Development',
      href: '/services/mobile-app-development',
      heading: ['Apps That Work Your Way, ', 'From Day One'],
      text: 'We build mobile and cross-platform apps that fit seamlessly into how your users already engage, combining intuitive UX with real-time analytics and adaptive personalization.',
      list: ['Android App Development', 'iOS App Development', 'Cross Platform App Development', 'Hybrid App Development'],
      cta: 'View More',
      media: 'studioApps',
      tone: 'plum',
      badge: 'iOS · Android · Cross-platform',
    },
  ],
  secondaryCta: 'Talk to Us',
}

/* ------------------------------------------------------------ Why us */
export const why = {
  index: '05',
  label: 'Why Choose Us',
  heading: ['Why Businesses ', 'Choose Creativedge?'],
  intro: ['Eighteen years of technical depth. ', "Here's what keeps clients with Creativedge past the first project."],
  reasons: [
    { tag: 'Local', title: 'Local Expertise', text: 'We build with real knowledge of local markets, users, and regulations.' },
    { tag: 'Strategy', title: 'Business First', text: 'We solve the business problem first; clean code and tech are the byproducts.' },
    { tag: 'Track record', title: 'Proven Experience', text: '1,300+ projects delivered across demanding industries and complex sectors.' },
    { tag: 'Security', title: 'Data Security', text: 'Security built in from day one, aligned with local rules and standards.' },
    { tag: 'Process', title: 'Clear Updates', text: 'Honest timelines, risks flagged early, and updates you never have to chase.' },
    { tag: 'Architecture', title: 'Built to Scale', text: "Architecture built for your next three years, so scaling doesn't mean starting over." },
  ],
  readyCard: {
    kicker: "Let's build",
    heading: ['Ready to turn your ', 'next idea into a product?'],
    text: 'Talk with Creativedge about web, mobile, AI, or game development, and leave with a clear path forward, not a follow-up call.',
    listLabel: 'What you get',
    list: ['Free 30-minute call', 'Clear roadmap', 'Milestones up front'],
    cta: "Let's Discuss",
  },
}

/* --------------------------------------------------------- Testimonials */
export const testimonials = {
  index: '06',
  label: 'Testimonials',
  heading: ['What Clients ', 'Say.'],
  intro: ['When the project is actually over: ', 'founders and teams on working with Creativedge.'],
  rating: { score: '4.9', outOf: '/5', stars: 4.9, note: 'Rated on', highlight: 'Clutch' },
  items: [
    {
      name: 'Hamed Al Zadjal',
      role: 'Digital Manager at Oman Oil Marketing Company',
      company: 'Oman Oil',
      location: 'Muscat, Oman',
      quote: 'They come up with really creative ideas and are always willing to give more than is required of them.',
      media: 'avatar1',
    },
    {
      name: 'Kimberly A. Dalius',
      role: 'Founder/CEO at Pauseitive LLC',
      company: 'Pauseitive',
      location: 'Florida, United States',
      quote: 'Cubix perfectly aligned with my vision, delivering an innovative product with precision, dedication, and excellence.',
      media: 'avatar2',
    },
    {
      name: 'Lauren Welsh',
      role: 'Pediatric Anesthesiologist, PreOpApp',
      company: 'PreOpApp',
      location: 'United States',
      quote: 'I highly recommend Cubix to anyone who has any crazy ideas about app creation. Thank you so much for helping support the development of PreOpApp™ Kids.',
      media: 'avatar3',
    },
  ],
  ratings: [
    { platform: 'Clutch', score: '4.9', text: 'Acclaimed as a top software and game development company 2026.' },
    { platform: 'DesignRush', score: '4.9', text: 'Recognized among top game and mobile app development companies 2026.' },
    { platform: 'GoodFirms', score: '5.0', text: 'Acknowledged among the top software and game consulting experts 2026.' },
    { platform: 'Trustpilot', score: '4.9', text: 'Ranked among the leading game and app development companies for 2026.' },
  ],
}

/* --------------------------------------------------------- Technologies */
export const technologies = {
  index: '07',
  label: 'Technologies',
  heading: ['350+ Engineers. ', 'Every Stack.'],
  intro: ['Deep, current expertise across mobile, web, games, databases and cloud, ', 'ready to plug into your roadmap.'],
  tabs: [
    {
      label: 'Mobile Apps',
      groups: [
        { title: 'iOS', items: ['Swift', 'UIKit', 'RxSwift', 'Combine', 'MVVM', 'Alamofire', 'Core Data'] },
        { title: 'Android', items: ['Kotlin', 'MVVM', 'RxJava', 'Java', 'Retrofit', 'Jetpack'] },
      ],
    },
    {
      label: 'Web Platforms',
      groups: [
        { title: 'Frontend', items: ['React', 'Next.js', 'Angular', 'Vue', 'TypeScript', 'GraphQL', 'REST API'] },
        { title: 'Backend', items: ['Node.js', 'Python', 'Scala', 'PHP', 'Java / Spring', '.NET', 'Laravel'] },
        { title: 'CMS', items: ['WordPress', 'Magento', 'Shopify', 'Contentful', 'Strapi'] },
      ],
    },
    {
      label: 'Cross Platforms',
      groups: [
        { title: 'React', items: ['Redux', 'MobX', 'RxJS', 'Redux Thunk'] },
        { title: 'Flutter', items: ['Bloc', 'Dart', 'MVVM', 'RxDart'] },
      ],
    },
    {
      label: 'Games',
      groups: [
        { title: 'Engines', items: ['Unreal', 'Unity', 'Godot', 'CryEngine'] },
        { title: 'Servers', items: ['Nakama', 'Photon', 'AWS', 'Jenkins'] },
      ],
    },
    {
      label: 'Database',
      groups: [{ title: 'Database', items: ['MongoDB', 'MySQL', 'MS SQL', 'DynamoDB', 'PostgreSQL', 'IBM', 'Redis', 'Elasticsearch'] }],
    },
    {
      label: 'Cloud & DevOps',
      groups: [
        { title: 'DevOps', items: ['Nginx', 'Docker', 'Kubernetes', 'Gradle', 'Jenkins'] },
        { title: 'Cloud', items: ['AWS', 'Azure', 'Firebase', 'Oracle Cloud', 'Heroku', 'Linode', 'Rackspace'] },
      ],
    },
  ],
  cta: { label: 'Talk to Us', suffix: '/Stack' },
}

export const consult = {
  kicker: 'High stakes, high speed.',
  heading: ["That's Creativedge. ", 'Before your next launch, we should talk.'],
  cta: 'Book a consultation',
  media: 'consultImage',
}

/* ----------------------------------------------------------- Compliance */
export const compliance = {
  index: '08',
  label: 'Security & Compliance',
  heading: ['Built for ', 'Industry Standards.'],
  intro: [
    "Compliance isn't an afterthought, ",
    "it's a design constraint we build around from day one.",
  ],
  items: [
    { title: 'HIPAA', text: 'For healthcare products: protection of PHI from day one, with access controls, encryption, audit trails and secure data handling.' },
    { title: 'ISO 9001', text: 'Quality management practices keep development, documentation, testing and delivery consistent across every project.' },
    { title: 'PCI DSS', text: 'For apps handling card payments: applicable payment security requirements to protect cardholder data.' },
    { title: 'ISO 27001', text: 'Information security management principles across the full development lifecycle.' },
    { title: 'GDPR', text: 'Consent management, lawful data processing, user rights and clear retention and deletion policies.' },
    { title: 'SOC 2', text: 'SOC 2-aligned controls: security, availability, confidentiality and data protection as a baseline.' },
    { title: 'CCPA/CPRA', text: 'Privacy controls for California users: personal information handling, consumer rights and disclosures.' },
    { title: 'Google Play Policies', text: "Built to Google Play's current requirements so Android launches don't stall at review." },
    { title: 'App Store Guidelines', text: "iOS products prepared against Apple's current guidelines to keep review cycles predictable." },
    { title: 'WCAG 2.1', text: 'Accessibility built in, so experiences work for people relying on assistive technologies.' },
    { title: 'NIST Security', text: 'Risk management around NIST practices: identify, protect, detect, respond and recover.' },
    { title: 'OWASP Mobile', text: 'Catching insecure storage, weak authentication and insecure communication before they ship.' },
  ],
  cta: { label: 'Start a Project', suffix: '/Secure' },
}

/* ------------------------------------------------------ Solutions index */
// cubix.co has no solutions index page; this copy is ours, in its voice.
export const solutionsIndex = {
  metaTitle: 'Solutions | Cubix',
  title: 'Ready-to-Launch Platforms, Built Around Your Business',
  text: ['Proven product foundations for food, grocery and parcel delivery, ride-hailing, telemedicine, e-learning, fitness, commerce, messaging, blockchain and more — customised to your workflows and scaled with your growth.'],
  gridHeading: ['Cubix ', 'Platforms'],
  verticalLabel: 'By Vertical',
  verticalHeading: ['App Solutions ', 'by Vertical'],
}

/* ----------------------------------------------------------- Industries */
export const industries = {
  index: '09',
  label: 'Industries We Serve',
  heading: ['Industry ', 'Expertise.'],
  intro: ['Real experience where compliance, scale and UX ', 'all have to work together.'],
  items: [
    { title: 'Automotive', tag: 'Connected', text: 'Custom API and connected-vehicle solutions that keep fleet, dealer, and driver systems talking in real time.', media: 'industry1', href: '/industries/automotive' },
    { title: 'Finance', tag: 'Fintech', text: 'Secure, scalable platforms for lending and banking that move fast without cutting corners on compliance.', media: 'industry2', href: '/industries/finance' },
    { title: 'Real Estate', tag: 'Proptech', text: 'Property management and listing platforms that turn manual workflows into searchable digital experiences.', media: 'industry3', href: '/industries/real-estate' },
    { title: 'Hospitality', tag: 'Guests', text: 'Guest-facing apps and booking systems that raise satisfaction scores without adding staff overhead.', media: 'industry4', href: '/industries/hospitality' },
    { title: 'Education', tag: 'Ed-tech', text: 'Ed-tech platforms built for engagement, LMS, and personalized learning paths students actually use.', media: 'industry5', href: '/industries/education' },
    { title: 'Healthcare', tag: 'Health', text: 'Patient-facing and operational tools built around real clinical workflows, not just feature checklists.', media: 'industry6', href: '/industries/healthcare' },
  ],
  linkLabel: 'See more',
  all: { label: 'All Industries', href: '/industries' },
}

/* ------------------------------------------------------------------ FAQ */
export const faq = {
  index: '10',
  label: 'FAQ',
  heading: ['Frequently ', 'Asked.'],
  intro: ['Straight answers, ', 'before you have to ask twice.'],
  items: [
    { q: 'How long does it take to build a software product?', a: "Timelines depend on scope, complexity, and integrations. A focused MVP typically runs a few months, while enterprise platforms take longer. You'll get a clear roadmap and milestones out of the initial consultation, not a vague estimate." },
    { q: 'Do you build custom software or use ready-made templates?', a: 'Fully custom, built around your business goals, workflows, and users. No generic templates; every decision is scoped to your requirements.' },
    { q: 'What services does Creativedge provide?', a: 'End-to-end software development: mobile apps, web platforms, custom software, game development, UX/UI design, and ongoing support, all under one roof, one accountable team.' },
    { q: 'How does your development process work?', a: "Discovery and planning first, then agile-sprint design and development, with regular demos and clear next steps through launch and beyond. You'll always know what's shipping next and why." },
    { q: 'Can you modernize or rebuild an existing product?', a: 'Yes, we refresh design, performance, architecture, and scalability on existing apps and platforms without disrupting your ongoing operations.' },
    { q: 'How do I get started with Creativedge?', a: "Reach out through our contact form or book a call. We'll discuss your goals, recommend the right approach, and outline a practical plan to move forward, no lengthy sales process required." },
    { q: 'Can Creativedge integrate with our existing software and systems?', a: 'Yes. Creativedge can connect new digital products with existing CRMs, ERPs, APIs, databases, payment systems, and third-party tools. Integration needs are reviewed during planning.' },
    { q: 'What engagement models does Creativedge offer?', a: 'Fixed-scope projects, time and materials, or dedicated development teams, depending on project scope, flexibility, and team requirements.' },
    { q: 'Do you provide support after the product launches?', a: 'Yes. Post-launch support can include bug fixes, performance monitoring, updates, security improvements, feature enhancements, and ongoing optimization.' },
    { q: 'How does Creativedge ensure product quality before launch?', a: 'Quality is built into the process through testing, reviews, and validation at each stage: functionality, usability, performance, security, and compatibility are checked before go-live.' },
  ],
  cta: "Let's talk",
}

/* ------------------------------------------------------ Contact + footer */
export const contact = {
  label: 'Contact',
  heading: ["Let's build something ", 'that outlasts ', 'the trend cycle.'],
  intro: ['Have an idea in mind: website, game, app, or software product? ', 'Let us make it real.'],
  availability: { filled: 3, total: 5, label: 'Free 30-min call', note: 'Reply within 1 business day' },
  form: {
    fields: [
      { name: 'name', label: 'Name*', placeholder: 'Jane Smith', type: 'text', required: true, autoComplete: 'name' },
      { name: 'email', label: 'Email*', placeholder: 'jane@company.com', type: 'email', required: true, autoComplete: 'email' },
      { name: 'phone', label: 'Phone number', placeholder: '+1 555 000 0000', type: 'tel', autoComplete: 'tel' },
      { name: 'company', label: 'Company name', placeholder: 'Company Inc.', type: 'text', autoComplete: 'organization' },
      { name: 'message', label: 'Message', placeholder: 'I want to build an app that…', type: 'textarea' },
    ],
    submit: 'Send my message',
    incomplete: 'Form incomplete',
    error: 'Something went wrong. Please try again, or email hello@creativedge.digital.',
    success: "Thanks! Your message is in. We'll reply within one business day.",
    privacy: "We'll keep your info to reply. See our",
  },
  awardsLabel: 'What we have achieved earlier',
  awards: [
    'ET Leadership Excellence Awards North 2025',
    'Deloitte Technology Fast 50 2024 India',
    'Times Business Awards: Tech Company of the Year',
    "The Economic Times India's Growth Champions 2023",
  ],
}

export const footer = {
  columns: [
    { title: 'Company', links: [{ label: 'About Us', href: '/about' }, { label: 'Careers', href: '/careers' }, { label: 'Testimonials', href: '/about/testimonials' }, { label: 'Process', href: '/about/process' }, { label: 'Blog', href: '/blog' }, { label: 'Contact', href: '/contact' }] },
    { title: 'Services', links: [{ label: 'Mobile App Development', href: '/services/mobile-app-development' }, { label: 'Game Development', href: '/services/game-studio' }, { label: 'Blockchain Development', href: '/services/blockchain-development' }, { label: 'AI Development', href: '/services/ai-solutions' }, { label: 'All Services', href: '/services' }] },
    { title: 'Industries', links: [{ label: 'Healthcare', href: '/industries/healthcare' }, { label: 'Finance', href: '/industries/finance' }, { label: 'Ecommerce', href: '/industries/ecommerce' }, { label: 'Education', href: '/industries/education' }, { label: 'All Industries', href: '/industries' }] },
    { title: 'Solutions', links: [{ label: 'On-Demand Delivery', href: '/solutions/on-demand-delivery' }, { label: 'Creativedge Shop', href: '/solutions/creativedge-shop' }, { label: 'Chat Bot', href: '/solutions/chat-bot' }, { label: 'Creativedge Chain', href: '/solutions/creativedge-chain' }, { label: 'All Solutions', href: '/solutions' }] },
  ],
  // e.g. { city: 'London', address: '…' }: shown in the footer, the menu and the JSON-LD
  offices: [],
  legal: [{ label: 'Privacy Policy', href: '/privacy-policy' }, { label: 'Terms of Use', href: '/terms-of-use' }],
  prompt: 'Prefer email? Write to us.',
}

export const bookCall = {
  heading: "Let's talk",
  text: 'Free 30 minutes call to talk about your project. We reply within one business day.',
  fields: {
    name: 'Your name',
    email: 'Email address',
    budget: 'Project type',
    message: 'About your project',
  },
  budgets: ['App', 'Web', 'Game', 'AI', 'Software'],
  submit: 'Book a consultation',
  success: "Thanks! Your request is in. We'll be in touch soon.",
  error: 'Something went wrong. Please try again, or email hello@creativedge.digital.',
}

/* ----------------------------------------------------------------- SEO
 * Site-wide defaults for titles, meta tags, social cards and JSON-LD
 * (see src/seo/meta.js). Each page adds its own title/description.
 * The public URL comes from VITE_SITE_URL (.env), default in src/seo/meta.js.
 */
export const seo = {
  siteName: 'Creativedge',
  legalName: 'Creativedge.digital',
  defaultTitle: 'Creativedge — Software, Apps & Games, Built to Scale',
  defaultDescription:
    'Creativedge designs and engineers software, mobile apps, games, AI and blockchain products for high-growth businesses. 18+ years and 1,300+ products shipped.',
  locale: 'en_US',
  twitter: null, // e.g. '@handle': adds twitter:site
  logo: '/favicon.svg',
  foundingDate: '2008',
  // Social card per section of the site: /media/og/<name>.jpg (from npm run og)
  images: { default: 'default', services: 'services', industries: 'industries', solutions: 'solutions', work: 'work', company: 'company' },
}

/* ----------------------------------------------------------------- CRO
 * Conversion copy shared by every inner-page hero and the contact flow.
 * Every claim here comes from Cubix's own content (ratings, stats, process).
 */
export const cro = {
  heroCta: { label: 'Book a Free Call', suffix: '/Creativedge' }, // label + suffix ≈ 30 characters: fits the hero's last column
  proof: [
    { value: '4.9/5', label: 'Rated on Clutch' },
    { value: '1,300+', label: 'Products shipped' },
    { value: '18+ yrs', label: 'Building software' },
  ],
  // Shown under the contact form's submit button
  assurance: ['Reply within 1 business day', 'NDA before every project', 'Free 30-minute call'],
  topicLabel: 'Regarding',
}

/* ------------------------------------------------------ Index pages */
export const servicesIndex = {
  metaTitle: 'Software, App & Game Development Services | Cubix',
  title: 'Software, Apps & Games — Built to Scale',
  text: ['Cubix designs and engineers software, mobile, and gaming products for high-growth businesses. Explore every service across our eight practices.'],
}

export const workIndex = {
  metaTitle: 'Work & Case Studies | Cubix',
  title: 'Case Studies',
  text: ['See how Cubix has helped its clients achieve their vision of digital innovation.'],
  label: 'Case Studies',
  heading: ['All ', 'Case Studies'],
}
