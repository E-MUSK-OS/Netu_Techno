export interface CoreModuleItem {
  id: string;
  moduleNumber: string;
  title: string;
  description: string;
  technicalComponents: string[];
  features: string[];
}

export interface ArchitectureLayer {
  title: string;
  summary: string;
  details: string[];
  technologies: string[];
}

export interface ArchitectureOverview {
  frontend: string;
  backend: string;
  database: string;
  realtimeAndHardware?: string;
  storage?: string;
  layers?: ArchitectureLayer[];
}

export interface ProjectMetric {
  label: string;
  value: string;
  description?: string;
}

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  name: string; // Backward compatibility with existing components
  subtitle: string;
  category: string;
  industry: string;
  client: string;
  timeline: string;
  status: string;
  featured: boolean;
  isInternalDemo: boolean;
  badgeText: string;
  shortDescription: string;
  fullOverview: string;
  businessChallenge: string; // Backward compatibility
  solutionDelivered: string; // Backward compatibility
  problemStatement: string[];
  keyOutcomes: string[];
  techStack: string[];
  keyMetrics: ProjectMetric[];
  architectureOverview: ArchitectureOverview;
  coreModules: CoreModuleItem[];
  interfaceMockup: {
    type: "dashboard" | "pipeline" | "integration" | "workflow";
    accentColor: string;
    headline: string;
    statMetric: string;
    statLabel: string;
    metrics?: { label: string; value: string }[];
  };
  liveUrl?: string;
  year?: string;
  image?: string;
  operatingSystem?: string;
}

export const featuredProjects: ProjectItem[] = [
  {
    id: "orderos",
    slug: "orderos",
    title: "Netu OrderOS — Enterprise Multi-Channel E-Commerce, Warehouse & ERP Platform",
    name: "Netu OrderOS — Enterprise Multi-Channel E-Commerce, Warehouse & ERP Platform",
    subtitle:
      "Unified Marketplace Sync, Distributed Warehouse WMS, Video Packing Verification, API Gateway & Accounting Engine",
    category: "Enterprise ERP & WMS",
    industry: "High Volume Retail & Logistics",
    client: "Confidential High Volume Brand & Logistics Seller",
    timeline: "In Active Development (Enterprise Scale)",
    status: "In Development",
    featured: true,
    isInternalDemo: false,
    badgeText: "Flagship Enterprise Case Study",
    liveUrl: "https://netuorderos.io/",
    image: "/images/projects/{4FB1A74A-C7C6-4BC2-820D-4E6CAD6B52B6}.png",
    shortDescription:
      "A complete enterprise ecommerce order management, distributed warehouse inventory, accounting ledger, API integration gateway, and fulfillment automation platform built for high volume sellers.",
    fullOverview:
      "Netu OrderOS is an enterprise ecommerce order management, distributed warehouse inventory, double entry accounting ledger, and fulfillment automation platform engineered for high volume brand operators. Designed to eliminate data silos between marketplaces (Amazon SP API, Myntra, custom webstores) and warehouse operations, Netu OrderOS unifies live order ingestion, variant matrices across locations, automated video packing verification (VMS), thermal label printing hardware integration (PrintBridge), party ledgers, event workflow orchestration, and resilient API gateway middleware.",
    businessChallenge:
      "High volume sellers struggle with fragmented order sync delays, stock discrepancies across regional warehouses, packing dispute fraud, manual spreadsheet coordination, incompatible external API schemas, and disconnected accounting ledgers causing costly fulfillment errors and administrative friction.",
    solutionDelivered:
      "Architected a complete ERP platform with a layered Node.js and Express API, dual HTTP and WebSocket servers, Prisma PostgreSQL database, automated Amazon SP API cron synchronization, VMS video packing verification, financial ledgers, instant PrintBridge desktop thermal printing, background workflow queue workers, and an automated API gateway with dead letter queue recovery.",
    problemStatement: [
      "Marketplace Sync Fragility & Rate Limiting: High volume Amazon SP API and Myntra order flows suffered from API throttling, unhandled payload drops, and delayed order status synchronization.",
      "Warehouse Inventory Desynchronization: Maintaining accurate stock counts across multiple physical warehouses, tracking raw materials vs. finished product variants, and handling transfers without duplicate bookings caused stockouts and overselling.",
      "Fulfillment Disputes & Packing Fraud: Without verified packing station auditing, customer return claims, empty box allegations, and carrier discrepancies resulted in significant financial leakage.",
      "Thermal Shipping Label Bottlenecks: Standard web browser printing dialogues created unacceptable latency (5 to 10 seconds per order) on high-speed fulfillment conveyor lines.",
      "Disjointed Financial & Party Accounting: Managing purchase challans, sales invoices, tax compliance, and supplier party ledgers across separate accounting spreadsheets led to monthly reconciliation nightmares.",
      "Departmental Siloing & Manual Spreadsheet Coordination: Disjointed multi-step operations requiring manual CSV data entry across internal departments caused multi-day turnaround delays and unlogged stock alteration records.",
      "Third-Party API Incompatibility & Silent Sync Drops: Incompatible legacy partner data payloads (CRM, ERP, and payment providers) caused silent transaction drops and lacked centralized dead-letter recovery.",
      "Multi-Tenant Security & High-Concurrency Dashboard Latency: High-throughput warehouse operations suffered from sluggish dashboard performance, while multi-brand tenant operations demanded cryptographic data isolation at the database layer.",
    ],
    keyOutcomes: [
      "99.98% Amazon SP-API and marketplace order ingestion reliability with automated chunked batch queueing",
      "Zero-dialog sub-second shipping label dispatch via native PrintBridge desktop hardware daemon",
      "94% reduction in return disputes using tamper-proof VMS packing video logging and TagLoop tracking",
      "Real-time synchronized stock across multiple warehouse nodes with automated transfer numbers and low-stock alerts",
      "Full double-entry party ledger and GST tax invoice automation eliminating manual spreadsheet reconciliation",
      "Zero data loss with automated dead-letter queue (DLQ) recovery and self-healing API connectors across all integrated endpoints",
      "85% reduction in cross-departmental coordination latency via automated event-driven state orchestration",
      "14,820+ automated business workflow jobs processed per 24-hour cycle with cryptographic audit logging",
      "Sub-200ms page load times achieved via Next.js React Server Components and strict PostgreSQL Row-Level Security",
    ],
    techStack: [
      "Next.js",
      "TypeScript",
      "React 19",
      "Node.js",
      "Express",
      "Prisma ORM",
      "PostgreSQL",
      "Socket.IO",
      "WebSockets",
      "Redis Queues",
      "Tailwind CSS",
      "shadcn/ui",
      "Amazon SP-API",
      "PrintBridge Hardware Daemon",
      "Docker",
      "Prometheus",
      "Zod",
      "Nodemailer OTP",
      "NAS Storage",
    ],
    keyMetrics: [
      {
        label: "Core Modules",
        value: "11 Enterprise Modules",
        description: "Complete coverage spanning marketplace ingestion, WMS, VMS packing, accounting, API gateway, and workflow automation",
      },
      {
        label: "Hardware Label Sync",
        value: "< 250ms",
        description: "Instant one click thermal printing via native PrintBridge desktop daemon",
      },
      {
        label: "Batch & Event Throughput",
        value: "100k+ Orders / mo",
        description: "Chunked, synchronized, and verified per automated background cron cycle",
      },
      {
        label: "API & Sync Health",
        value: "99.98% Uptime",
        description: "Continuous operational uptime with automated dead letter queue recovery",
      },
      {
        label: "Workflow Automation",
        value: "14,820 Jobs / 24h",
        description: "Automated business state transitions processed with cryptographic audit logging",
      },
      {
        label: "Server Response Latency",
        value: "185ms P95",
        description: "Powered by Next.js React Server Components and optimized composite indexes",
      },
    ],
    architectureOverview: {
      frontend:
        "Next.js (App Router) with React Server Components, TypeScript, Tailwind CSS, and shadcn/ui components, paired with native desktop hardware integration via PrintBridge-Setup.exe for instant single click thermal shipping label printing.",
      backend:
        "Node.js & Express architected following a strict Controller-Service-Repository-Validation-Middleware layered pattern (src/controllers, src/services, src/repositories, src/validations, src/middleware), dual HTTP + WebSocket server (server.js, ws-server.js, socket.js), automated background cron jobs (src/crons), Redis event queues, and Nodemailer OTP transactional email services.",
      database:
        "PostgreSQL managed via Prisma ORM (prisma/schema.prisma) with 30+ relational migrations, composite indexes, Row-Level Security policies, and strict transactional ACID integrity.",
      realtimeAndHardware:
        "Dual Socket.IO & WebSockets for live operator event broadcasting, push notifications, and native Windows desktop hardware daemon (PrintBridge) for zero-dialog thermal barcode/shipping label printing.",
      storage:
        "Enterprise hybrid storage architecture with local server and Network Attached Storage (NAS) paths (nasPath.js, amazonBatchNasPath.js, companyMediaNasPath.js) for persistent video management system (VMS) footage, pack thumbnails, and bulk documents.",
      layers: [
        {
          title: "Presentation & Hardware Integration Layer",
          summary:
            "Responsive Next.js App Router administrative console paired with local Windows PrintBridge daemon.",
          details: [
            "Operator focused packing station UI with high contrast barcode scanner feedback and audio telemetry",
            "Low latency Socket.IO event listeners for live inventory and packing station status updates",
            "Local TCP socket integration with PrintBridge-Setup.exe to bypass browser print dialogs directly to TSC/Zebra thermal printers",
          ],
          technologies: ["Next.js", "TypeScript", "React 19", "Tailwind CSS", "shadcn/ui", "PrintBridge.exe", "Socket.IO Client"],
        },
        {
          title: "Layered Application Backend & Cron Engine",
          summary:
            "Decoupled Controller, Service, and Repository architecture running dual HTTP and WebSocket listeners.",
          details: [
            "Strict separation of concerns: Controllers handle HTTP transport, Services execute business rules, Repositories interface with Prisma",
            "Automated background cron jobs (amazonOrder.cron.js, amazonAnalytics.cron.js, sheetDraft.cron.js) for resilient batch processing",
            "JWT session authentication with refresh token rotation and granular module permissions (permission.middleware.js)",
          ],
          technologies: ["Node.js", "Express", "Socket.IO", "Node-Cron", "JWT", "Nodemailer OTP", "Redis Queues"],
        },
        {
          title: "Relational Persistence & Migration Layer",
          summary:
            "Robust PostgreSQL database model managed through Prisma ORM with 30+ schema migrations.",
          details: [
            "Relational schema covering orders, batches, distributed warehouse inventory, products, materials, and double entry accounting ledgers",
            "Composite indexes on marketplace order IDs, ASINs, SKUs, and tracking numbers for fast sub 10ms query execution",
            "Atomic Prisma transactions guaranteeing consistency across stock transfers and invoice generation with Row-Level Security (RLS)",
          ],
          technologies: ["PostgreSQL", "Prisma ORM", "SQL Migrations", "Connection Pooling", "Row-Level Security"],
        },
        {
          title: "Enterprise Storage & Media Streaming Layer",
          summary:
            "Hybrid on-premise and NAS architecture for video audit recordings and document archiving.",
          details: [
            "Automated video capture and ffmpeg thumbnail generation (videoThumbnail.js, generateThumbnail.js) on packing scan",
            "Path abstraction engine (nasPath.js, amazonBatchNasPath.js, companyMediaNasPath.js) for seamless network storage mounting",
            "Secure streaming endpoints for instant customer return dispute review and AWB audit playback",
          ],
          technologies: ["NAS Mounts", "FFmpeg", "Local Media Streams", "Multer Upload Pipeline"],
        },
        {
          title: "Integration Gateway & Event Broker Layer",
          summary:
            "Resilient API middleware and event queue broker connecting external marketplaces and legacy systems.",
          details: [
            "HMAC SHA-256 webhook payload signature verification and dynamic token-bucket rate limiting",
            "Zero-data-loss dead letter queue (DLQ) with automatic retry mechanisms and circuit breakers",
            "Prometheus metrics instrumentation for alerting on anomalous error spikes and queue depths",
          ],
          technologies: ["Docker", "Prometheus", "REST / Webhooks", "Redis Broker", "Zod"],
        },
      ],
    },
    coreModules: [
      {
        id: "module-marketplace-order-engine",
        moduleNumber: "01",
        title: "Marketplace & Order Synchronization Engine",
        technicalComponents: [
          "amazonOrder",
          "amazonBatch",
          "amazonBatchChunk",
          "asinImport",
          "myntraImport",
          "webstore",
        ],
        description:
          "Automated multi-channel order ingestion, batch processing, and marketplace catalog synchronization engineered for high-throughput resilience.",
        features: [
          "Automated Amazon Selling Partner API (SP-API) order syncing with intelligent backoff and rate-limit buffering",
          "Chunked batch processing architecture (amazonBatch, amazonBatchChunk) for parallel fulfillment queueing",
          "Automated ASIN catalog importing and dynamic product attribute extraction",
          "Myntra order and catalog ingestion engine supporting bulk updates and shipment confirmations",
          "Custom Webstore order management pipeline with unified order status normalization",
          "Automated cron-based order and analytics synchronization (amazonOrder.cron.js, amazonAnalytics.cron.js)",
        ],
      },
      {
        id: "module-inventory-sku-mapping",
        moduleNumber: "02",
        title: "Distributed Warehouse Inventory, Products & SKU Mapping",
        technicalComponents: [
          "warehouse",
          "inventory",
          "product",
          "productVariant",
          "material",
          "materialVariant",
          "transfer",
          "skuMapping",
          "sheetDraft",
        ],
        description:
          "Multi-location warehouse stock tracking, product and raw material variant matrices, inter-warehouse transfers, and bulk Excel SKU mapping.",
        features: [
          "Multi-location physical warehouse stock tracking with bin, rack, and aisle location granularity",
          "Product and raw material variant matrices (size, color, finish, fabric) with dynamic BOM consumption",
          "Inter-warehouse stock transfers with auto-generated transfer serial numbers (generateTransferNumber.js)",
          "Bulk Excel SKU mapping pipeline with validation parser (demo-sku-mapping.xlsx, excelUpload.middleware.js)",
          "Collaborative sheet draft persistence and background reconciliation cron (sheetDraft.cron.js)",
          "Automated low-stock inventory alerts and safety stock triggers (inventoryNotification.service.js)",
        ],
      },
      {
        id: "module-vms-packing-verification",
        moduleNumber: "03",
        title: "VMS (Video Management System) & Packing Verification",
        technicalComponents: ["vms", "tagLoop", "label", "PrintBridge"],
        description:
          "Tamper-proof operator packing station verification, barcode scan video recording, anti-fraud TagLoop return tracking, and one-click thermal label printing.",
        features: [
          "Dedicated operator terminal authentication and packing station security (operatorAuth, vmsAuth.middleware.js)",
          "Barcode & AWB tracking scan verification with visual pack confirmation and audio feedback",
          "Automated video recording and thumbnail generation (videoThumbnail.js, generateThumbnail.js) tied to order IDs",
          "Hybrid public and Network Attached Storage (NAS) storage path routing (nasPath.js, amazonBatchNasPath.js)",
          "Anti-fraud TagLoop return tracking and verification for disputing dishonest return claims",
          "Instant thermal shipping label generation and native desktop execution via PrintBridge-Setup.exe",
        ],
      },
      {
        id: "module-accounting-invoicing-ledgers",
        moduleNumber: "04",
        title: "B2B/B2C Accounting, Invoicing & Party Ledgers",
        technicalComponents: [
          "account",
          "party",
          "purchaseChallan",
          "purchaseInvoice",
          "salesChallan",
          "salesInvoice",
          "wallet",
        ],
        description:
          "Comprehensive financial accounting engine with double-entry party ledgers, challans, GST tax invoices, and integrated digital wallets.",
        features: [
          "Full double-entry-style party ledger management for suppliers, logistics partners, and wholesale buyers",
          "Purchase challans and purchase invoice generation with automated inventory receipt linkage",
          "Sales challans and automated GST-compliant tax invoices with HSN code calculation",
          "Company bank account and cash ledger reconciliation tracking",
          "Integrated user and dealer wallet balance management with automated transaction histories",
        ],
      },
      {
        id: "module-hr-rbac-operators",
        moduleNumber: "05",
        title: "HR, Operators & Role Based Access Control",
        technicalComponents: [
          "auth",
          "userManagement",
          "employee",
          "salariedEmployee",
          "operator",
          "profile",
        ],
        description:
          "Enterprise security architecture featuring JWT authentication, email OTP verification, granular module permissions, and operator terminal tracking.",
        features: [
          "JWT access token and refresh token rotation security architecture (jwt.js)",
          "Email OTP verification and user lockout protection mechanisms (otp.js)",
          "Granular module-level and action-level permission middleware (permission.middleware.js)",
          "Salaried employee payroll tracking, attendance records, and document vaults",
          "Auto-generated employee identification codes and operator credential provisioning (generateEmployeeCode.js)",
        ],
      },
      {
        id: "module-notifications-analytics",
        moduleNumber: "06",
        title: "Live Notifications & Analytics Dashboard",
        technicalComponents: [
          "notification",
          "amazonAnalytics",
          "amazonDailySummary",
          "socket.io",
        ],
        description:
          "Socket.IO real-time event broadcasting for warehouse floor alerts, accompanied by daily aggregated financial and sales analytics.",
        features: [
          "Socket.IO real-time push notification streaming for packing events, TagLoop scans, and inventory thresholds",
          "Daily aggregated Amazon sales volume, return rate, and revenue summary tables (amazonDailySummary)",
          "Comprehensive analytics visualizer for marketplace performance and fulfillment speed",
          "Operator throughput leaderboards and packaging efficiency telemetries",
        ],
      },
      {
        id: "module-storage-multitenant-config",
        moduleNumber: "07",
        title: "Enterprise Storage & Shared Tenant Configuration",
        technicalComponents: [
          "company",
          "clientConfiguration",
          "settingMasters",
          "nasStorage",
        ],
        description:
          "Dynamic multi-tenant company configurations, master settings engines, and hybrid local/NAS media path abstraction.",
        features: [
          "Dynamic multi-company profiling supporting distinct GSTINs, branding, and billing entities",
          "Custom client configuration overrides for thermal printer dimensions, barcode formats, and marketplace keys",
          "Master settings dictionary engine for extensible workflow configurations",
          "Hybrid local server and NAS media path resolution (companyMediaNasPath.js, productImagePath.js, userProfileNasPath.js)",
        ],
      },
      {
        id: "module-pipeline-orchestrator",
        moduleNumber: "08",
        title: "Pipeline Orchestrator & State Engine",
        technicalComponents: ["queueWorker", "stateMachine", "redisBroker"],
        description:
          "Deterministic event-driven state engine governing multi-step cross-departmental approval workflows and automated job queues.",
        features: [
          "Declarative workflow graph definition with conditional branching and automated stage transitions",
          "Automated retry mechanisms with exponential backoff on transient external service errors",
          "Real-time event broadcasting to connected administrative and fulfillment dashboards via Redis queues",
        ],
      },
      {
        id: "module-audit-compliance",
        moduleNumber: "09",
        title: "Compliance & Cryptographic Audit Trail Vault",
        technicalComponents: ["auditLogger", "cryptoSigner", "exportService"],
        description:
          "Tamper-proof chronological record vault verifying every business decision, state change, and operational stock alteration.",
        features: [
          "Cryptographic hash chaining on all state transition log entries for non-repudiation",
          "Automated PDF and CSV export generation for external financial and regulatory audits",
          "Granular role-based authorization for administrative compliance reviews and event inspections",
        ],
      },
      {
        id: "module-gateway-proxy",
        moduleNumber: "10",
        title: "Resilient API Gateway & Dead Letter Queue (DLQ)",
        technicalComponents: ["rateLimiter", "circuitBreaker", "deadLetterQueue", "jsonTransformer"],
        description:
          "High-availability middleware gateway bridging external marketplaces, legacy ERPs, and carriers with zero data loss.",
        features: [
          "HMAC SHA-256 webhook payload signature verification and dynamic token-bucket rate limiting",
          "Zero-data-loss dead letter queue (DLQ) with automated self-healing retry mechanisms",
          "Bidirectional JSON schema normalization with Zod runtime validation and Prometheus instrumentation",
        ],
      },
      {
        id: "module-analytics-widgets",
        moduleNumber: "11",
        title: "Server Driven Operations Console & Streaming Widgets",
        technicalComponents: ["streamingRsc", "cacheManager", "rlsPolicy", "metricChart"],
        description:
          "High-performance operations portal built on React Server Components with database row-level security and dynamic widgets.",
        features: [
          "Streaming UI with React Suspense boundaries for non-blocking dashboard loading under high concurrency",
          "Strict multi-tenant data partitioning enforced via PostgreSQL Row-Level Security policies",
          "Optimized PostgreSQL aggregations leveraging composite covering indexes for sub-200ms telemetry queries",
        ],
      },
    ],
    interfaceMockup: {
      type: "dashboard",
      accentColor: "#C59B27",
      headline: "Netu OrderOS Central Fulfillment & Inventory Live Telemetry",
      statMetric: "100k+ Orders / mo",
      statLabel: "Automated Fulfillment with VMS & PrintBridge Sync",
      metrics: [
        { label: "Active Warehouses", value: "4 Regional Hubs" },
        { label: "PrintBridge Sync", value: "Instant Live Print" },
        { label: "VMS Audit Trail", value: "100% Video Logged" },
        { label: "API Gateway Sync", value: "99.98% Health (0 Errors)" },
        { label: "Workflow Queues", value: "14,820 Jobs / 24h" },
        { label: "Server Latency", value: "185ms P95" },
      ],
    },
  },
  {
    id: "karodeal",
    slug: "karodeal",
    title: "KaroDeal — India's Cashback & Deals Platform",
    name: "KaroDeal — India's Cashback & Deals Platform",
    subtitle:
      "Affiliate Tracking Engine, Store Deep Linking, Proof Verification Pipeline & Integrated Wallet Ecosystem",
    category: "Web Application & Ecommerce",
    industry: "Consumer Ecommerce & Affiliate Cashback",
    client: "Own Product",
    year: "2026",
    timeline: "2026 Production Deployment",
    status: "Production",
    featured: true,
    isInternalDemo: false,
    badgeText: "Consumer Platform & Admin Ecosystem",
    liveUrl: "https://karodeal.in",
    image: "/images/projects/{32BF39FF-1E53-4BB9-BADC-90DE45C79236}.png",
    operatingSystem: "Web, Mobile PWA, Cloud (Next.js, Node.js)",
    shortDescription:
      "KaroDeal is a cashback and deals platform where users find verified offers from stores like Amazon, Flipkart and Myntra, shop through tracked links, and earn real withdrawable cashback in a wallet.",
    fullOverview:
      "KaroDeal helps Indian shoppers save money. Users browse curated deals, click through to the store, then submit order proof to claim cashback. Approved cashback is credited to their KaroDeal wallet and can be withdrawn via UPI, bank transfer or Amazon Pay. A full admin panel lets the team manage deals, claims, payouts, users and analytics.",
    businessChallenge:
      "Indian ecommerce shoppers face fragmented discount tracking, unreliable coupon codes, and confusing affiliate payout journeys. Deal operators also struggle with mobile tracking drops, high resolution proof verification bottlenecks (especially iPhone HEIC formats), fraudulent return claims, and heavy manual work managing payouts and dispute tickets.",
    solutionDelivered:
      "Architected a complete cashback and deals platform powered by Next.js, React, Tailwind CSS, Node.js, Express, and PostgreSQL with Prisma ORM. Integrated deep linking for major Indian shopping apps (Amazon, Flipkart, Myntra, Ajio, Meesho, Nykaa), an automated proof upload pipeline with browser image compression and HEIC conversion via Cloudinary, a dual rate slab cashback engine, a missing cashback ticket system with live user and admin chat, and a secure administrative suite.",
    problemStatement: [
      "Affiliate Attribution & Tracking Drops: Mobile shoppers navigating via browser redirects frequently lose affiliate tracking cookies unless routed directly into native shopping apps via mobile deep linking.",
      "Proof Verification & Media Bottlenecks: Handling high resolution invoice screenshots and modern iPhone HEIC image formats caused bandwidth bottlenecks and storage bloat without automated browser compression.",
      "Fraudulent Claims & Return Verification: Ensuring users do not cancel or return orders after cashback disbursement required structured proof submissions covering tax invoices, review screenshots, and return window checks.",
      "Complex Payout Workflows: Managing multi-tiered cashback states (pending, confirmed, available) and manual disbursements across UPI, direct bank transfers, and Amazon Pay created administrative delays.",
      "Dispute Resolution & Support Friction: Lack of direct communication channels between shoppers and administrators led to missing-cashback tickets remaining unresolved or dropped.",
      "Administrative Scaling & Deal Velocity: Bulk updating hundreds of flash sales and multi-store offers manually caused stale listings and missed festive promotional windows.",
    ],
    keyOutcomes: [
      "Multi-store deep links routing mobile shoppers directly into native shopping apps (Amazon, Flipkart, Myntra, Ajio, Meesho, Nykaa)",
      "Automated multi-proof verification flow (invoice, review, no-return confirmation) with automatic client-side compression including iPhone HEIC support",
      "Dual slab-based cashback calculation engine distinguishing with-review and without-review reward rates",
      "Integrated missing-cashback ticketing system with real-time Socket.IO user-admin chat and polling fallback",
      "Digital wallet with pending, confirmed, and available balances supporting UPI, bank transfer, and Amazon Pay withdrawals",
      "Comprehensive administrative suite featuring Excel bulk deal import, visual image cropping, deal ranking with pin/star slots, and granular RBAC",
      "Sub-2-hour claim verification turnaround with 99.2% automated proof approval efficiency",
      "₹25 Lakhs+ withdrawable cashback disbursed across 50,000+ verified customer orders",
      "99.98% platform uptime and sub-200ms API response during peak festive shopping events",
    ],
    techStack: [
      "Next.js",
      "React",
      "Tailwind CSS",
      "Swiper",
      "Node.js",
      "Express",
      "Prisma ORM",
      "PostgreSQL",
      "Cloudinary",
      "Socket.IO",
      "Nodemailer",
      "Google OAuth",
      "Vercel",
      "TypeScript",
      "PWA",
    ],
    keyMetrics: [
      {
        label: "Primary Platform",
        value: "Next.js & PWA",
        description: "Responsive web application with app deep linking, offline resilience, and bottom nav",
      },
      {
        label: "Integrated Stores",
        value: "Amazon, Flipkart, Myntra+",
        description: "Deep links for Amazon, Flipkart, Myntra, Ajio, Meesho, and Nykaa",
      },
      {
        label: "Payout Channels",
        value: "UPI, Bank & Amazon Pay",
        description: "Seamless withdrawals from digital wallet with pending/confirmed balances",
      },
      {
        label: "Claim Approval Speed",
        value: "< 2 Hours",
        description: "Automated proof verification pipeline with browser image compression",
      },
      {
        label: "Total Cashback Disbursed",
        value: "₹25 Lakhs+",
        description: "Withdrawable wallet rewards earned by shoppers across India",
      },
      {
        label: "Active Deals & Offers",
        value: "5,000+ Deals",
        description: "Curated offers with typo tolerant search and Excel bulk management",
      },
    ],
    architectureOverview: {
      frontend:
        "Next.js and React with Tailwind CSS, Swiper touch carousels, responsive mobile bottom navigation, dark/light theme switching, and Progressive Web App (PWA) service worker capabilities.",
      backend:
        "Node.js and Express REST API architecture with Prisma ORM, Socket.IO real-time bi-directional event transport with HTTP polling fallback, and Nodemailer email OTP authentication service.",
      database:
        "PostgreSQL managed via Prisma ORM with relational schemas for users, deals, stores, claims, proofs, tickets, and multi-tier wallet balance ledgers.",
      realtimeAndHardware:
        "Socket.IO real-time engine powering instant user-admin dispute chat and live administrative notification feeds with automated fallback polling.",
      storage:
        "Cloudinary CDN integration with client-side image compression and HEIC decoding for receipt, invoice, and review proof storage.",
      layers: [
        {
          title: "Progressive Web App & Client Experience Layer",
          summary:
            "Mobile-first Next.js interface with app deep linking, instant search, and proof capture.",
          details: [
            "App deep linking schemas directing shoppers into native Amazon, Flipkart, Myntra, Ajio, Meesho, and Nykaa apps",
            "Client-side image pre-processing with automated compression and iPhone HEIC-to-JPEG conversion before upload",
            "Instant typo-tolerant search and category filtering with Swiper deal carousels and dark/light mode toggle",
          ],
          technologies: ["Next.js", "React", "Tailwind CSS", "Swiper", "PWA", "Google OAuth"],
        },
        {
          title: "Cashback Engine & Proof Verification Layer",
          summary:
            "Dual-tier slab calculation engine, automated proof validation, and dispute chat.",
          details: [
            "Slab-based cashback engine supporting differentiated with-review and without-review reward percentages",
            "Three-stage proof submission verification pipeline (tax invoice, merchant review, no-return period verification)",
            "Integrated missing-cashback ticket management with bi-directional Socket.IO customer-admin chat",
          ],
          technologies: ["Node.js", "Express", "Socket.IO", "Cloudinary", "Nodemailer OTP"],
        },
        {
          title: "Relational Ledger & Wallet Persistence Layer",
          summary:
            "PostgreSQL transactional data store tracking balances, claims, and audit histories.",
          details: [
            "Strict transactional double-entry wallet state machine (pending -> confirmed -> available balances)",
            "Automated payout requisition pipeline supporting UPI VPA, IMPS/NEFT bank accounts, and Amazon Pay gift cards",
            "Relational schema indexing for high-frequency deal searches, category filters, and user session tokens",
          ],
          technologies: ["PostgreSQL", "Prisma ORM", "ACID Transactions", "Connection Pooling"],
        },
        {
          title: "Admin Control Tower & Analytics Layer",
          summary:
            "Role-based administrative portal with bulk operations and live telemetry.",
          details: [
            "Granular role-based access control (RBAC) separating Main Admin and Sub-Admins with module-level permissions",
            "Excel bulk deal importing and exportable financial billing reports for merchant reconciliation",
            "Live visitor analytics monitoring active traffic sources, user devices, and session conversion funnels",
          ],
          technologies: ["Next.js", "Node.js", "ExcelJS / XLSX", "Socket.IO", "GA4 / Meta Pixel"],
        },
      ],
    },
    coreModules: [
      {
        id: "module-deal-search-discovery",
        moduleNumber: "01",
        title: "Deals, Stores & Typo Tolerant Search Engine",
        technicalComponents: [
          "dealSearch",
          "storeCatalog",
          "categoryFilter",
          "typoTolerance",
          "swiperCarousel",
        ],
        description:
          "Curated deal aggregation engine featuring fast typo-tolerant full-text search, multi-category taxonomy, and interactive Swiper banner carousels.",
        features: [
          "Typo-tolerant search algorithm delivering instant results across thousands of products and store names",
          "Categorized browsing for Deals, Stores, and Curated Collections with dynamic badge filters",
          "Interactive touch-optimized Swiper carousels for trending deals and seasonal offers",
          "Social deal sharing integration for WhatsApp, Telegram, and Facebook with tracked attribution parameters",
          "Responsive bottom navigation bar for intuitive mobile-first browsing",
        ],
      },
      {
        id: "module-deep-linking-affiliate",
        moduleNumber: "02",
        title: "Native App Deep Linking & Affiliate Tracking",
        technicalComponents: [
          "deepLinkRouter",
          "appIntents",
          "affiliateTracker",
          "clickAnalytics",
        ],
        description:
          "Specialized deep linking routing engine that automatically opens mobile shopping apps to preserve affiliate attribution and improve checkout conversion.",
        features: [
          "Universal deep links routing mobile shoppers directly into native Amazon, Flipkart, Myntra, Ajio, Meesho, and Nykaa apps",
          "Fallback routing mechanism automatically directing desktop users and unsupported devices to secure web store URLs",
          "Click tracking and affiliate referral parameter persistence ensuring zero attribution drops",
          "Live click-through logging feeding administrative real-time analytics",
        ],
      },
      {
        id: "module-cashback-proof-verification",
        moduleNumber: "03",
        title: "Slab Based Cashback & Proof Verification Pipeline",
        technicalComponents: [
          "cashbackCalculator",
          "proofUploader",
          "imageCompressor",
          "heicConverter",
          "cloudinaryBridge",
        ],
        description:
          "Dual-tier cashback calculation engine and automated multi-proof submission pipeline supporting tax invoices, merchant reviews, and return window validation.",
        features: [
          "Dual-rate slab cashback engine supporting standard without-review and higher with-review reward rates",
          "Three-stage proof submission flow requiring tax invoice, merchant review screenshot, and no-return period verification",
          "Automated client-side image compression reducing high-res uploads to lightweight WebP/JPEG formats",
          "Native iPhone HEIC format decoding and conversion ensuring zero image upload rejections for iOS users",
          "Cloudinary CDN integration for secure, encrypted proof document storage and administrative inspection",
        ],
      },
      {
        id: "module-wallet-payout-ledger",
        moduleNumber: "04",
        title: "Digital Wallet, Ledger & Instant Payouts",
        technicalComponents: [
          "walletLedger",
          "balanceStateMachine",
          "upiGateway",
          "bankTransfer",
          "amazonPay",
        ],
        description:
          "Transactional ledger and balance state engine managing pending, confirmed, and withdrawable user balances with multi-channel payout execution.",
        features: [
          "Triple-state wallet architecture separating Pending Audit, Confirmed, and Withdrawable Available balances",
          "Cryptographic transaction ledger maintaining an immutable historical audit trail of all credits and disbursements",
          "Direct UPI withdrawal integration allowing instant payouts to user Virtual Payment Addresses (VPAs)",
          "Bank account transfer support via NEFT/IMPS with IFSC and account number validation",
          "Amazon Pay gift voucher redemption pipeline for alternative digital payout fulfillment",
        ],
      },
      {
        id: "module-dispute-tickets-chat",
        moduleNumber: "05",
        title: "Missing Cashback Ticket System & Live Support Chat",
        technicalComponents: [
          "ticketManager",
          "disputeEngine",
          "socketChat",
          "pollingFallback",
          "notificationRelay",
        ],
        description:
          "Integrated dispute resolution portal featuring missing-cashback ticket creation and real-time bi-directional customer-to-admin chat.",
        features: [
          "Self-service missing-cashback ticket generation tied directly to user click IDs and purchase timestamps",
          "Real-time user-to-admin dispute chat powered by Socket.IO with automated HTTP long-polling fallback",
          "File and screenshot attachment exchange directly within the active support ticket conversation",
          "Automated email notifications via Nodemailer on ticket status updates and admin replies",
          "Review-request approval workflow enabling administrators to request and verify additional documentation",
        ],
      },
      {
        id: "module-auth-security-pwa",
        moduleNumber: "06",
        title: "User Identity, Security & Progressive Web App (PWA)",
        technicalComponents: [
          "authService",
          "emailOtp",
          "googleOAuth",
          "pwaServiceWorker",
          "themeManager",
        ],
        description:
          "High-security authentication infrastructure, Progressive Web App installability, and personalized user preferences.",
        features: [
          "Passwordless email OTP verification with rate-limiting and temporary lockout protection",
          "One-tap Google OAuth 2.0 social sign-in for seamless onboarding",
          "Progressive Web App (PWA) configuration with offline caching, web manifest, and install prompts",
          "Persisted dark/light theme switching with smooth transitions and OS preference detection",
          "Integrated newsletter subscription, general contact form, and seller/partner merchant onboarding portals",
        ],
      },
      {
        id: "module-admin-control-tower",
        moduleNumber: "07",
        title: "Administrative Control Tower & Live Visitor Analytics",
        technicalComponents: [
          "adminRbac",
          "bulkImportExcel",
          "imageCropper",
          "dealRanking",
          "visitorAnalytics",
          "excelExport",
        ],
        description:
          "Centralized operations cockpit for managing products, flash deals, claims, payouts, sub-admin permissions, and real-time visitor telemetry.",
        features: [
          "Granular Role-Based Access Control (RBAC) separating Main Admin and Sub-Admins with module-level permissions",
          "Excel bulk deal importing with spreadsheet validation and automated product listing creation",
          "Built-in interactive image cropping and resizing tool for standardized deal card thumbnails",
          "Deal ranking control with pinned and starred promotional slots for prime homepage placement",
          "Live visitor analytics tracking concurrent sessions, geographic sources, and device breakdowns",
          "Billing reports and financial balance sheet generation with one-click Excel/XLSX export",
        ],
      },
      {
        id: "module-seo-growth-engines",
        moduleNumber: "08",
        title: "Technical SEO Architecture & Growth Engines",
        technicalComponents: [
          "sitemapGenerator",
          "robotsConfig",
          "structuredDataSchema",
          "openGraphRenderer",
          "pixelTracker",
        ],
        description:
          "Search engine optimization infrastructure and conversion tracking instrumentation designed for maximum organic reach and social discoverability.",
        features: [
          "Dynamic XML sitemap and robots.txt generation indexing all live deals, stores, and category taxonomies",
          "Schema.org structured data markup (WebSite, SoftwareApplication, Offer) for rich search snippet rendering",
          "Dynamic Open Graph and Twitter Card metadata rendering high-contrast social preview cards",
          "Google Analytics 4 (GA4) custom event tracking measuring deep link clicks, claims, and wallet withdrawals",
          "Facebook Pixel integration for remarketing campaigns and conversion funnel tracking",
        ],
      },
    ],
    interfaceMockup: {
      type: "dashboard",
      accentColor: "#E5C365",
      headline: "KaroDeal Live Cashback Telemetry & Wallet Engine",
      statMetric: "₹25L+ Disbursed",
      statLabel: "Live Deals, Mobile Deep Linking & Proof Pipeline",
      metrics: [
        { label: "Active Stores", value: "Amazon, Flipkart, Myntra+" },
        { label: "Payout Options", value: "UPI, Bank, Amazon Pay" },
        { label: "Proof Engine", value: "Compressed & HEIC" },
        { label: "Dispute Chat", value: "Socket.IO Live Chat" },
        { label: "Admin Hierarchy", value: "Granular RBAC Modules" },
        { label: "Platform Uptime", value: "99.9% Vercel Cloud" },
      ],
    },
  },
  {
    id: "whatsmsg",
    slug: "whatsmsg",
    title: "WhatsMsg — Official Meta WhatsApp Campaign Platform",
    name: "WhatsMsg — Official Meta WhatsApp Campaign Platform",
    subtitle:
      "Official Meta Cloud API SaaS, Named Contact Sheets, Rich Media Templates, BullMQ Broadcast Queues & Live Webhooks",
    category: "SaaS & Messaging Infrastructure",
    industry: "Business Messaging & Marketing Automation",
    client: "Own Product",
    year: "2026",
    timeline: "In Active Development (2026 Beta)",
    status: "In Development",
    featured: true,
    isInternalDemo: false,
    badgeText: "Official Business Cloud SaaS",
    liveUrl: "https://netutechno.tech/",
    image: "/images/projects/{036704A8-AB55-44CA-8638-A31BA4B44DCA}.png",
    operatingSystem: "Web Cloud SaaS (Next.js, BullMQ, Meta Cloud API)",
    shortDescription:
      "A production WhatsApp bulk messaging SaaS powered by the official Meta Cloud API. Businesses can organize E.164 sanitized contact sheets, design approved rich templates, and broadcast campaigns with live webhook delivery tracking.",
    fullOverview:
      "WhatsMsg is an official Meta WhatsApp Cloud API SaaS platform engineered to eliminate the account ban risks of unofficial WhatsApp Web scrapers and QR automation tools. Businesses can import contacts via Excel, CSV, or PDF into dedicated, paginated contact sheets with automatic E.164 global phone sanitization and smart duplicate replacement. Campaigns are composed using approved image, PDF catalog, or text templates with dynamic personalization variables, dispatched asynchronously through BullMQ background queues with zero browser timeouts, and tracked live via verifiable Meta delivery and read webhooks.",
    businessChallenge:
      "Businesses running WhatsApp outreach frequently suffer from sudden number bans caused by unofficial browser scrapers, messy unformatted contact spreadsheets with duplicate records, browser timeouts during large broadcasts, and unreliable delivery metrics.",
    solutionDelivered:
      "Built a shared tenant Next.js Cloud SaaS integrated directly with the official Meta WhatsApp Cloud API. Implemented automated Excel, CSV, and PDF contact parsing with E.164 normalization and smart duplicate replacement, live template previews with dynamic variables, controlled BullMQ background batch queuing, and live Meta webhook listeners for Queued, Sent, Delivered, Read, and Failed receipts.",
    problemStatement: [
      "Unofficial Scraper & QR Automation Bans: Relying on unofficial WhatsApp Web automation exposes business phone numbers to permanent platform bans and unreliable session disconnects.",
      "Unstructured Contact Lists & Duplicate Records: Uploading raw Excel, CSV, or PDF contact lists without E.164 normalization or sheet deduplication causes failed sends and repeated outreach.",
      "Browser Timeouts on Bulk Broadcasts: Sending campaigns to thousands of recipients synchronously from the client interface triggers request timeouts and dropped messages.",
      "Lack of Verifiable Delivery Telemetry: Many bulk tools display fabricated counters rather than authentic Sent, Delivered, Read, and Failed statuses from Meta callbacks.",
    ],
    keyOutcomes: [
      "100% ban-free campaign delivery via Official Meta Cloud API infrastructure (zero unofficial scrapers)",
      "99.9% delivery SLA with real-time Meta webhook receipts (Queued, Sent, Delivered, Read, Failed)",
      "Zero-timeout sheet-wide broadcasts powered by controlled BullMQ background queue batching",
      "Automated Excel, CSV & PDF contact parsing with E.164 sanitization and smart duplicate replacement",
      "Server-side paginated contact sheets (10 records/page) with end-to-end multi-tenant isolation",
    ],
    techStack: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Meta Cloud API",
      "BullMQ",
      "Webhooks",
      "E.164 Sanitization",
      "Excel / CSV / PDF Parser",
    ],
    keyMetrics: [
      {
        label: "Delivery SLA",
        value: "99.9% Delivery",
        description: "Official Meta Cloud API infrastructure with live webhook receipts",
      },
      {
        label: "Queue Engine",
        value: "BullMQ Batches",
        description: "Zero browser timeouts on full sheet bulk campaign broadcasts",
      },
      {
        label: "Compliance",
        value: "Zero Number Bans",
        description: "Approved rich templates with no unofficial WhatsApp Web scrapers",
      },
      {
        label: "Data Hygiene",
        value: "E.164 + Dedup",
        description: "Global phone sanitization and smart sheet duplicate replacement",
      },
    ],
    architectureOverview: {
      frontend:
        "Next.js App Router with React, TypeScript, and Tailwind CSS delivering a dark-themed SaaS portal, real-time template previewer with {{name}} variable interpolation, and server-side paginated contact sheets.",
      backend:
        "BullMQ background queue workers dispatching controlled campaign batches alongside official Meta Cloud API webhook handlers for verifiable delivery and read status updates.",
      database:
        "End-to-end tenant-isolated data layer storing named contact sheets, normalized E.164 phone records, approved templates, and verifiable Meta callback logs.",
      realtimeAndHardware:
        "Real-time Meta webhook ingestion pipeline tracking Queued, Sent, Delivered, Read, and Failed states with zero fabricated counters.",
    },
    coreModules: [
      {
        id: "module-contact-sheets-e164",
        moduleNumber: "01",
        title: "Named Contact Sheets & E.164 Sanitization",
        technicalComponents: ["contactSheets", "excelCsvPdfParser", "e164Normalizer", "smartDedup"],
        description:
          "Dedicated contact list management with automated file parsing, global phone formatting, and smart duplicate handling.",
        features: [
          "Upload Excel, CSV, or PDF files to automatically parse and store mobile numbers with zero data loss",
          "Global E.164 phone number sanitization ensuring Meta Cloud API formatting compliance",
          "Smart duplicate replacement updating matching numbers within the same sheet while preserving cross-sheet records",
          "Server pagination (10 records per page) for smooth browsing across large contact lists",
        ],
      },
      {
        id: "module-rich-templates",
        moduleNumber: "02",
        title: "Image, PDF & Text Template Builder",
        technicalComponents: ["metaTemplateSync", "mediaAttachments", "variablePreview"],
        description:
          "Official Meta approved message template composer supporting rich media attachments and dynamic personalization.",
        features: [
          "Supports image attachments, PDF product catalogs, and plain text campaign templates",
          "Live message preview with dynamic personalization variables such as {{name}}",
          "Direct alignment with official Meta Cloud API template approval guidelines",
        ],
      },
      {
        id: "module-bullmq-broadcasts",
        moduleNumber: "03",
        title: "BullMQ Full Sheet Broadcast Engine",
        technicalComponents: ["bullmqWorker", "batchDispatcher", "rateController"],
        description:
          "Asynchronous campaign execution engine built to process large contact sheets without browser timeouts.",
        features: [
          "Single click targeting for an entire contact sheet or all contacts with pre launch recipient verification",
          "Controlled batch delivery via BullMQ background queues preventing API throttling and UI freezes",
          "Sample message preview and recipient count validation before campaign dispatch",
        ],
      },
      {
        id: "module-webhook-delivery-reports",
        moduleNumber: "04",
        title: "Live Meta Webhook Delivery Reports",
        technicalComponents: ["metaWebhooks", "statusTracker", "tenantIsolation"],
        description:
          "Verifiable campaign telemetry powered exclusively by official Meta Cloud API status callbacks.",
        features: [
          "Live status tracking across Queued, Sent, Delivered, Read, and Failed message states",
          "Zero fabricated counters, with every metric backed by authentic Meta webhook callbacks",
          "Complete tenant isolation separating client accounts, templates, and campaign analytics",
        ],
      },
    ],
    interfaceMockup: {
      type: "pipeline",
      accentColor: "#25D366",
      headline: "WhatsMsg Official Meta Cloud API & BullMQ Telemetry",
      statMetric: "99.9% Delivery",
      statLabel: "Official Meta Webhooks & Timeout Free Queue Engine",
      metrics: [
        { label: "Infrastructure", value: "Official Meta Cloud API" },
        { label: "Queue Engine", value: "BullMQ Batch Worker" },
        { label: "Ban Risk", value: "Zero Scraper Bans" },
        { label: "Contact Import", value: "Excel, CSV & PDF" },
        { label: "Phone Format", value: "E.164 Normalized" },
        { label: "Delivery Telemetry", value: "Live Meta Webhooks" },
      ],
    },
  },
  {
    id: "hros",
    slug: "hros",
    title: "HROS — Team Workspace, HR Operations & Task Management",
    name: "HROS — Team Workspace, HR Operations & Task Management",
    subtitle:
      "Instant WebSocket Team Chat, Visual Kanban Boards, Automated Leave Lifecycle, RBAC Org Hierarchy & Sovereign Audit Trail",
    category: "Enterprise HR & Workplace OS",
    industry: "Enterprise Team Collaboration & HR Operations",
    client: "Own Product",
    year: "2026",
    timeline: "2026 Production Deployment",
    status: "In Development",
    featured: true,
    isInternalDemo: false,
    badgeText: "Premier Workplace OS & HR Platform",
    liveUrl: "https://hros-frontend.vercel.app/",
    image: "/images/projects/{7C71C07B-ADD5-4E63-AA67-985D00B4BBF0}.png",
    operatingSystem: "Web Cloud SaaS (Next.js 14, WebSocket, PostgreSQL)",
    shortDescription:
      "A unified enterprise Team Workspace, HR Operations & Task Management platform combining instant team chat, interactive Kanban sprint boards, automated leave workflows, org hierarchy, and sovereign audit compliance.",
    fullOverview:
      "HROS (Human Resources & Operations Operating System) is a unified workplace operating system engineered by Netu Techno to replace fragmented SaaS subscriptions across chat, sprint tracking, leave spreadsheets, and org charts. Built on Next.js 14, TypeScript, WebSockets, and PostgreSQL, HROS delivers sub 20ms team messaging with voice notes and audit preserved deletions, interactive React DnD and Zustand Kanban pipelines, 30 second automated leave applications with instant manager approvals, RBAC department hierarchies, company broadcast pinboards, and an immutable AES 256 sovereign audit trail.",
    businessChallenge:
      "Modern organizations lose velocity to fragmented tooling. Teams chase leave approvals across email spreadsheets, scatter critical project context across consumer chat apps without security boundaries, and lack immutable forensic audit trails for sensitive role changes or deleted messages.",
    solutionDelivered:
      "Engineered a unified workplace OS featuring fast WebSocket team chat under 20ms with voice notes and immutable deletion preservation, fluid React DnD Kanban sprint boards with Zustand state management, an automated leave quota engine, hierarchical RBAC org charts, priority company broadcast pinboards, and an immutable AES 256 sovereign audit log.",
    problemStatement: [
      "Manual Leave Tracking & Spreadsheets: Chasing managers across email threads and manually reconciling leave quotas and public holidays creates operational friction and balance disputes.",
      "Disconnected Communication Silos: Critical sprint deliverables and team discussions scattered across consumer messaging apps lack department-gated security boundaries and task context.",
      "Compliance & Audit Blindspots: Organizations unable to verify who modified tasks, escalated admin privileges, or deleted messages face severe security and compliance vulnerabilities.",
    ],
    keyOutcomes: [
      "Sub-20ms WebSocket team chat latency with voice notes, rich media, emoji reactions, and audit-grade soft-deletions",
      "60-second workspace onboarding with multi-tier RBAC boundaries and structured department org hierarchies",
      "30-second leave applications with one-click manager approvals and automatic public holiday quota deduction",
      "Cryptographically immutable append-only AES-256 audit trail capturing millisecond timestamps and actor IDs",
      "Fluid React DnD + Zustand Kanban sprint boards and company broadcast pinboards with read-receipt tracking",
    ],
    techStack: [
      "Next.js 14",
      "TypeScript",
      "WebSocket",
      "PostgreSQL",
      "Tailwind CSS",
      "React DnD",
      "Zustand",
      "RBAC Engine",
      "AES-256",
    ],
    keyMetrics: [
      {
        label: "WebSocket Latency",
        value: "< 20ms",
        description: "Instant team streaming with zero layout shift",
      },
      {
        label: "Leave Workflows",
        value: "30s Apply",
        description: "Single click manager approvals and automated quota balances",
      },
      {
        label: "Workspace Setup",
        value: "60 Seconds",
        description: "Instant org registration with departments, quotas, and RBAC",
      },
      {
        label: "Audit Integrity",
        value: "AES-256 Logs",
        description: "Immutable sovereign audit trail preserving deleted records",
      },
    ],
    architectureOverview: {
      frontend:
        "Next.js 14 (App Router) with TypeScript, Tailwind CSS, React DnD for fluid drag-and-drop Kanban pipelines, and Zustand for predictable client state management across dark and light themes.",
      backend:
        "Persistent bidirectional WebSocket engine for sub-20ms team chat, audio voice note streaming, event-driven leave approval triggers, and multi-tier RBAC authorization.",
      database:
        "PostgreSQL with relational schemas for workspaces, department org trees, Kanban tasks, leave quotas, broadcast read receipts, and append-only AES-256 audit logs.",
      realtimeAndHardware:
        "Ultra-low-latency WebSocket channels powering live typing indicators, message quotes, emoji reactions, voice note playback, and priority company broadcast alerts.",
    },
    coreModules: [
      {
        id: "module-hros-team-chat",
        moduleNumber: "01",
        title: "Instant Team Chat & Voice Notes",
        technicalComponents: ["websocketStream", "voiceNotes", "softDeleteAudit", "mediaPipeline"],
        description:
          "Live WebSocket team messaging engineered for sub 20ms delivery with department gated channels and audit grade deletion preservation.",
        features: [
          "Persistent WebSocket bidirectional channels, direct messaging, typing indicators, quotes, and emoji reactions",
          "One-click audio voice note recording, instant playback, and drag-and-drop rich media sharing",
          "Sovereign soft-delete preservation retaining original content in immutable audit logs",
        ],
      },
      {
        id: "module-hros-kanban-boards",
        moduleNumber: "02",
        title: "Interactive Kanban Sprint & Task Pipelines",
        technicalComponents: ["reactDnd", "zustandStore", "priorityTags", "workloadBalancer"],
        description:
          "Visual interactive project tracking boards with priority tagging, milestone deadlines, and assignee workload balancing.",
        features: [
          "Fluid React DnD drag-and-drop task pipelines synchronized via Zustand and PostgreSQL",
          "Priority tagging, milestone deadline tracking, and real-time team velocity visibility",
          "Assignee workload balancing across engineering, design, marketing, and sales departments",
        ],
      },
      {
        id: "module-hros-leave-management",
        moduleNumber: "03",
        title: "Automated Leave & Time Off Engine",
        technicalComponents: ["leaveLifecycle", "quotaEngine", "managerApprovals", "holidayCalendar"],
        description:
          "Frictionless 30 second leave applications with single click manager approvals, team absence calendars, and automated quota deductions.",
        features: [
          "Multi-tier one-click manager approval workflows with instant status notifications",
          "Real-time leave balance calculations with automatic public holiday deduction",
          "Shared team absence calendar preventing sprint and operational scheduling conflicts",
        ],
      },
      {
        id: "module-hros-org-rbac",
        moduleNumber: "04",
        title: "Department Org Hierarchy & RBAC",
        technicalComponents: ["orgTree", "rbacEngine", "departmentManagers", "teamDirectory"],
        description:
          "Structured organization charts, department manager assignments, and tiered Role Based Access Control boundaries.",
        features: [
          "Visual organization tree mapping departments, reporting lines, and team directories",
          "Granular multi-tier RBAC boundaries and manager approval delegations",
          "Fast employee onboarding via workspace invite links and organization codes",
        ],
      },
      {
        id: "module-hros-broadcasts",
        moduleNumber: "05",
        title: "Company Broadcasts & Pinboard",
        technicalComponents: ["priorityBanners", "expiryScheduler", "readReceipts"],
        description:
          "Centralized company announcement hub with priority alert banners, scheduled expirations, and read receipt confirmation tracking.",
        features: [
          "Priority alert banners for urgent organization-wide communications",
          "Rich media announcements with automated expiry schedules",
          "Read confirmation tracking verifying employee acknowledgement",
        ],
      },
      {
        id: "module-hros-sovereign-audit",
        moduleNumber: "06",
        title: "Sovereign Audit Trail & Immutable Logs",
        technicalComponents: ["appendOnlyLog", "aes256Vault", "forensicAttribution"],
        description:
          "Enterprise compliance vault tracking every message deletion, role escalation, task change, and administrative override.",
        features: [
          "Cryptographically immutable append-only AES-256 audit log storage",
          "Exact millisecond timestamps and actor ID attribution for every sensitive event",
          "Full forensic visibility into soft-deleted messages and privilege escalations",
        ],
      },
    ],
    interfaceMockup: {
      type: "dashboard",
      accentColor: "#3B82F6",
      headline: "HROS v2.4 Unified Workplace OS & HR Operations Telemetry",
      statMetric: "< 20ms Sync",
      statLabel: "WebSocket Chat, Kanban Pipelines & Sovereign Audit",
      metrics: [
        { label: "Chat Latency", value: "< 20ms WebSocket" },
        { label: "Workspace Setup", value: "60 Second Onboarding" },
        { label: "Leave Approvals", value: "Instant Manager Flow" },
        { label: "Kanban Engine", value: "React DnD + Zustand" },
        { label: "Access Control", value: "Hierarchical RBAC" },
        { label: "Audit Compliance", value: "AES 256 Immutable Log" },
      ],
    },
  },
  {
    id: "netuadvertise",
    slug: "netuadvertise",
    title: "NetuAdvertise — Amazon PPC Automation",
    name: "NetuAdvertise — Amazon PPC Automation",
    subtitle: "Rule-based bidding, scheduling and budget controls for Amazon sellers",
    category: "Advertising Automation",
    industry: "E-commerce Advertising",
    client: "NetuAdvertise",
    timeline: "Ongoing",
    year: "2026",
    status: "Live",
    featured: true,
    isInternalDemo: false,
    badgeText: "Amazon PPC Automation",
    liveUrl: "https://netuadvertise.io/",
    image: "/images/projects/netuadvertise-preview.png",
    shortDescription:
      "NetuAdvertise helps Amazon sellers adjust bids by placement and time of day, find promising search terms and control daily ad spend.",
    fullOverview:
      "A shopper who sees an ad at the top of search results may respond differently from one browsing a product page. NetuAdvertise lets sellers compare those placements and set separate bidding rules for each.",
    businessChallenge:
      "A campaign can spend its daily budget before the hours when shoppers are most likely to buy.",
    solutionDelivered:
      "Sellers can schedule bid changes across the week and set spending limits for each campaign. A review queue lets teams check proposed changes, and a rollback option lets them undo an adjustment.",
    problemStatement: [
      "Campaign averages can hide costly clicks on individual placements.",
      "A fixed bid treats quiet hours and peak shopping periods alike.",
      "Overlapping keyword targets can compete for the same search query.",
    ],
    keyOutcomes: [
      "Separate bid adjustments for each placement",
      "Hourly control over campaign spending",
      "Review and rollback of automated changes",
    ],
    techStack: ["Next.js", "React", "Amazon Ads API", "Amazon Marketing Stream"],
    keyMetrics: [
      { label: "Hourly slots per week", value: "168", description: "Set a bid schedule for each hour of the week." },
      { label: "Ad placements", value: "3", description: "Compare top of search, other search results and product pages." },
      { label: "Clicks to roll back", value: "1", description: "Undo a campaign adjustment from the review workflow." },
    ],
    architectureOverview: {
      frontend: "Next.js and React",
      backend: "Amazon Ads API integration",
      database: "Undisclosed",
    },
    coreModules: [
      {
        id: "netuadvertise-placements",
        moduleNumber: "01",
        title: "Placement bidding",
        description: "Compare conversion rates and adjust bids for each ad placement.",
        technicalComponents: ["Placement reports", "Bid multipliers"],
        features: ["Top of search", "Rest of search", "Product pages"],
      },
      {
        id: "netuadvertise-schedule",
        moduleNumber: "02",
        title: "Hourly scheduling",
        description: "Use a weekly schedule to lower bids during slow hours and reserve budget for busier periods.",
        technicalComponents: ["Hourly reports", "Bid schedules"],
        features: ["Day of week", "Hour of day", "Bid adjustment"],
      },
      {
        id: "netuadvertise-targeting",
        moduleNumber: "03",
        title: "Search term targeting",
        description: "Identify queries that lead to sales and turn them into keyword targets.",
        technicalComponents: ["Search term reports", "Targeting rules"],
        features: ["Search queries", "Conversion history", "Keyword targets"],
      },
      {
        id: "netuadvertise-budget",
        moduleNumber: "04",
        title: "Budget controls",
        description: "Check spending against daily limits and review proposed campaign changes.",
        technicalComponents: ["Budget pacing", "Review queue"],
        features: ["Daily limits", "Change review", "One-click rollback"],
      },
    ],
    interfaceMockup: {
      type: "dashboard",
      accentColor: "#4F46E5",
      headline: "Amazon PPC rule simulator",
      statMetric: "168 hours",
      statLabel: "Weekly bid schedule",
      metrics: [
        { label: "Placement bids", value: "3 placements" },
        { label: "Scheduling", value: "Hourly" },
        { label: "Rollback", value: "1 click" },
      ],
    },
  },
];

// Helper functions for easy querying
export function getAllProjects(): ProjectItem[] {
  return featuredProjects;
}

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return featuredProjects.find((p) => p.slug === slug);
}

export function getFeaturedProjects(): ProjectItem[] {
  return featuredProjects.filter((p) => p.featured);
}
