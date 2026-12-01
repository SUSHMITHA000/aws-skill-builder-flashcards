// =========================================================================
// FLASHCARDS DATA STORE - AWS Cloud Practitioner Essentials
// Structure: { id, module: "Module X: Name", section: "Concept Y: Heading", front, back }
// =========================================================================
const FLASHCARDS_DATA = [
    // =====================================================================
    // MODULE 1: INTRODUCTION TO THE CLOUD
    // =====================================================================

    // --- Concept 1: What is Cloud Computing? ---
    {
        id: "m1-1",
        module: "Module 1: Introduction to the Cloud",
        section: "Concept 1: What is Cloud Computing?",
        front: "What is the four-part definition of cloud computing?",
        back: "On-demand delivery of IT resources over the internet with pay-as-you-go pricing."
    },
    {
        id: "m1-2",
        module: "Module 1: Introduction to the Cloud",
        section: "Concept 1: What is Cloud Computing?",
        front: "In cloud computing, what does 'on-demand delivery' mean?",
        back: "Customers can access computing resources (such as storage or compute power) within seconds and as needed, scaling usage up or down based on current requirements without lengthy provisioning processes."
    },
    {
        id: "m1-3",
        module: "Module 1: Introduction to the Cloud",
        section: "Concept 1: What is Cloud Computing?",
        front: "What are examples of 'IT resources' available in cloud computing?",
        back: "Servers, storage solutions, databases, networking components, and artificial intelligence and machine learning (AI/ML) tools used to build, deploy, and manage applications and services."
    },
    {
        id: "m1-4",
        module: "Module 1: Introduction to the Cloud",
        section: "Concept 1: What is Cloud Computing?",
        front: "What is the significance of delivering cloud resources 'over the internet'?",
        back: "The internet acts as a conduit allowing users to access and use IT resources remotely through web-based services from anywhere in the world, rather than maintaining local hardware or software."
    },
    {
        id: "m1-5",
        module: "Module 1: Introduction to the Cloud",
        section: "Concept 1: What is Cloud Computing?",
        front: "How does 'pay-as-you-go pricing' work in cloud computing?",
        back: "It is a usage-based model where users pay only for the resources they actually consume instead of committing to fixed, long-term contracts—providing cost efficiency and financial flexibility."
    },
    {
        id: "m1-6",
        module: "Module 1: Introduction to the Cloud",
        section: "Concept 1: What is Cloud Computing?",
        front: "What are the three main cloud deployment types?",
        back: "1. Cloud-based deployment\n2. On-premises deployment\n3. Hybrid deployment"
    },
    {
        id: "m1-7",
        module: "Module 1: Introduction to the Cloud",
        section: "Concept 1: What is Cloud Computing?",
        front: "Cloud-based Deployment: How does it work & what are the options?",
        back: "All parts of an application run in the cloud. You can:\n• Migrate existing resources to the cloud\n• Design & build new apps directly in the cloud\n• Use a combination of both (e.g., migrating data to the cloud and building virtual servers, databases, and networking around it)."
    },
    {
        id: "m1-8",
        module: "Module 1: Introduction to the Cloud",
        section: "Concept 1: What is Cloud Computing?",
        front: "On-premises Deployment: When is it used & what are its trade-offs?",
        back: "Deploying resources locally using virtualization and resource management tools (similar to legacy IT infrastructure).\n• Trade-off: Lacks most cloud computing benefits.\n• Why use it: Provides dedicated resources and low latency."
    },
    {
        id: "m1-9",
        module: "Module 1: Introduction to the Cloud",
        section: "Concept 1: What is Cloud Computing?",
        front: "Hybrid Deployment: When is it ideal & what else counts as hybrid?",
        back: "Cloud-based resources and on-premises infrastructure work together.\n• Best for: Keeping regulated or legacy apps on-premises while using the cloud for advanced data processing and analytics.\n• Note: Multi-cloud deployments are also considered hybrid deployments."
    },

    // --- Concept 2: Benefits of the AWS Cloud ---
    {
        id: "m2-1",
        module: "Module 1: Introduction to the Cloud",
        section: "Concept 2: Benefits of the AWS Cloud",
        front: "What are the six key benefits of the AWS Cloud?",
        back: "1. Trade fixed expense for variable expense\n2. Benefit from massive economies of scale\n3. Stop guessing capacity\n4. Increase speed and agility\n5. Stop spending money running and maintaining data centers\n6. Go global in minutes"
    },
    {
        id: "m2-2",
        module: "Module 1: Introduction to the Cloud",
        section: "Concept 2: Benefits of the AWS Cloud",
        front: "Benefit 1: How does 'Trade fixed expense for variable expense' work?",
        back: "Instead of investing heavily in data centers and servers upfront before knowing how you'll use them, you pay only when you consume computing resources and pay only for how much you consume—aligning expenses with actual usage for greater financial flexibility."
    },
    {
        id: "m2-3",
        module: "Module 1: Introduction to the Cloud",
        section: "Concept 2: Benefits of the AWS Cloud",
        front: "Benefit 2: What does 'Benefit from massive economies of scale' mean?",
        back: "Because AWS aggregates usage from hundreds of thousands of customers across its vast global infrastructure, it achieves lower pay-as-you-go prices per unit—giving startups and small businesses access to advanced technologies once limited to large enterprises."
    },
    {
        id: "m2-4",
        module: "Module 1: Introduction to the Cloud",
        section: "Concept 2: Benefits of the AWS Cloud",
        front: "Benefit 3: How does AWS help you 'Stop guessing capacity'?",
        back: "Eliminate guessing on infrastructure capacity needs before deploying an application. You can dynamically scale AWS Cloud resources up or down based on real-time demand, achieving optimal performance without over-provisioning (wasting money) or under-provisioning (hurting performance)."
    },
    {
        id: "m2-5",
        module: "Module 1: Introduction to the Cloud",
        section: "Concept 2: Benefits of the AWS Cloud",
        front: "Benefit 4: How does the cloud 'Increase speed and agility'?",
        back: "New IT resources are only a click away, reducing the time to make resources available to developers from weeks to minutes. Businesses can rapidly deploy applications, accelerate time to market, and respond faster to changing market conditions."
    },
    {
        id: "m2-6",
        module: "Module 1: Introduction to the Cloud",
        section: "Concept 2: Benefits of the AWS Cloud",
        front: "Benefit 5: Why 'Stop spending money running and maintaining data centers'?",
        back: "AWS eliminates the need to invest time and money in physical data centers, utilities, racking, stacking, and ongoing server maintenance—allowing you to reallocate resources to strategic business initiatives and customer differentiation."
    },
    {
        id: "m2-7",
        module: "Module 1: Introduction to the Cloud",
        section: "Concept 2: Benefits of the AWS Cloud",
        front: "Benefit 6: What does 'Go global in minutes' enable businesses to do?",
        back: "Businesses don't need to build their own international infrastructure to expand globally. Using AWS's global infrastructure, you can easily deploy applications and services across multiple geographic regions around the world in just minutes with lower latency for end users."
    },

    // --- Concept 3: Introduction to AWS Global Infrastructure ---
    {
        id: "m3-1",
        module: "Module 1: Introduction to the Cloud",
        section: "Concept 3: Introduction to AWS Global Infrastructure",
        front: "What is the AWS Global Infrastructure?",
        back: "Physical locations around the world that contain groups of data centers, organized into AWS Regions and Availability Zones (AZs) to deliver low-latency, fault-tolerant, and highly available cloud services."
    },
    {
        id: "m3-2",
        module: "Module 1: Introduction to the Cloud",
        section: "Concept 3: Introduction to AWS Global Infrastructure",
        front: "What is an AWS Region?",
        back: "A physical geographic location around the world (such as Paris, Tokyo, São Paulo, Dublin, or Ohio) that contains a minimum of three physically separate Availability Zones (AZs) to keep resources close to customers."
    },
    {
        id: "m3-3",
        module: "Module 1: Introduction to the Cloud",
        section: "Concept 3: Introduction to AWS Global Infrastructure",
        front: "What is an Availability Zone (AZ)?",
        back: "One or more discrete data centers within an AWS Region, each equipped with independent, redundant power, networking, and connectivity.\n• AZs are physically separated from one another so a single local disaster (like a power outage or flood) does not take down all AZs at once."
    },
    {
        id: "m3-4",
        module: "Module 1: Introduction to the Cloud",
        section: "Concept 3: Introduction to AWS Global Infrastructure",
        front: "What is the difference between High Availability and Fault Tolerance?",
        back: "• High Availability: Ensuring applications stay accessible with minimal downtime—if one component fails, another picks up the slack so service keeps running.\n• Fault Tolerance: Designing a system to continue operating seamlessly even if multiple components fail—building resilience into every layer so no single failure brings down the system."
    },
    {
        id: "m3-5",
        module: "Module 1: Introduction to the Cloud",
        section: "Concept 3: Introduction to AWS Global Infrastructure",
        front: "How do you achieve high availability and fault tolerance using AZs?",
        back: "Distribute your application resources across multiple Availability Zones (Multi-AZ). Because AZs are isolated with independent power and networking, if one AZ experiences an outage, your application continues operating without interruption."
    },
    {
        id: "m3-6",
        module: "Module 1: Introduction to the Cloud",
        section: "Concept 3: Introduction to AWS Global Infrastructure",
        front: "Why do some businesses operate across multiple AWS Regions?",
        back: "For disaster recovery and business continuity—if an entire Region experiences a large-scale outage or disaster, operations can failover to another geographic Region."
    },

    // --- Concept 4: The AWS Shared Responsibility Model ---
    {
        id: "m4-1",
        module: "Module 1: Introduction to the Cloud",
        section: "Concept 4: The AWS Shared Responsibility Model",
        front: "What is the core rule of the AWS Shared Responsibility Model?",
        back: "• AWS is responsible for security OF the cloud.\n• The customer is responsible for security IN the cloud.\n(Like a homebuilder building strong walls and locks, while the homeowner locks the doors.)"
    },
    {
        id: "m4-2",
        module: "Module 1: Introduction to the Cloud",
        section: "Concept 4: The AWS Shared Responsibility Model",
        front: "What is AWS responsible for ('Security OF the cloud')?",
        back: "Protecting the global infrastructure that runs all AWS Cloud services:\n• Hardware and physical facilities (Regions, AZs, Edge Locations, physical access controls)\n• Underlying software and hypervisor virtualization layer for compute, storage, database, and networking"
    },
    {
        id: "m4-3",
        module: "Module 1: Introduction to the Cloud",
        section: "Concept 4: The AWS Shared Responsibility Model",
        front: "What is the customer ALWAYS responsible for ('Security IN the cloud')?",
        back: "• Customer Data: Deciding which data to store on AWS and granting, managing, or revoking access to it\n• Client-side Data Encryption: Encrypting data before sending it to AWS and managing encryption keys (AWS has no back door into your systems)"
    },
    {
        id: "m4-4",
        module: "Module 1: Introduction to the Cloud",
        section: "Concept 4: The AWS Shared Responsibility Model",
        front: "Which security responsibilities vary by service ('Shared / Customer or AWS responsibility')?",
        back: "Depending on the AWS service used, responsibility shifts between AWS and the customer for:\n• Server-side data encryption\n• Network traffic protection\n• Platform, applications, and Identity & Access Management (IAM)\n• Operating system patching, network, and firewall configuration"
    },
    {
        id: "m4-5",
        module: "Module 1: Introduction to the Cloud",
        section: "Concept 4: The AWS Shared Responsibility Model",
        front: "Who is responsible for patching the guest Operating System (OS) on AWS?",
        back: "The customer (when managing their own OS, such as on virtual servers). AWS does not have a back door or login credentials to your OS—AWS may notify you of vulnerabilities, but you must deploy OS patches and secure your applications."
    },
    {
        id: "m4-6",
        module: "Module 1: Introduction to the Cloud",
        section: "Concept 4: The AWS Shared Responsibility Model",
        front: "Why is encrypting your data important even if access controls are configured?",
        back: "If access permissions are ever accidentally left open, encryption ensures anyone who reaches the data only sees unreadable, encrypted content."
    },

    // --- Concept 5: Cloud in Real Life ---
    {
        id: "m5-1",
        module: "Module 1: Introduction to the Cloud",
        section: "Concept 5: Cloud in Real Life",
        front: "Scenario Overview: How does a Seattle-based e-commerce company solve global latency using AWS?",
        back: "Because computing infrastructure farther from customers causes higher latency, the company expands from Seattle (1) into global AWS Regions—Ireland (2) and Singapore (3)—to host applications closer to European and Asian customers.",
        visual: `<svg viewBox="0 0 460 155" class="w-full max-w-md rounded-xl bg-slate-900/90 border border-slate-700 p-2">
            <rect width="460" height="155" rx="8" fill="#0f172a"/>
            <!-- Continents Stylized Backdrop -->
            <path d="M45,35 Q85,25 125,45 Q135,70 105,85 Q75,80 55,60 Z" fill="#1e293b" stroke="#334155" stroke-width="1.5"/>
            <path d="M195,30 Q245,20 275,45 Q265,75 225,75 Q195,65 195,30 Z" fill="#1e293b" stroke="#334155" stroke-width="1.5"/>
            <path d="M295,45 Q365,35 405,70 Q395,115 345,115 Q305,95 295,45 Z" fill="#1e293b" stroke="#334155" stroke-width="1.5"/>
            <!-- Connection Arcs -->
            <path d="M85,58 Q155,15 225,48" fill="none" stroke="#ff9900" stroke-width="2" stroke-dasharray="4 3"/>
            <path d="M225,48 Q295,20 365,88" fill="none" stroke="#2dd4bf" stroke-width="2" stroke-dasharray="4 3"/>
            <!-- Marker 1: Seattle -->
            <circle cx="85" cy="58" r="13" fill="#22c55e" fill-opacity="0.25" stroke="#4ade80" stroke-width="1.5"/>
            <circle cx="85" cy="58" r="7" fill="#6366f1"/>
            <text x="85" y="61" text-anchor="middle" fill="#fff" font-size="9" font-weight="bold">1</text>
            <text x="85" y="83" text-anchor="middle" fill="#e2e8f0" font-size="10" font-weight="600">Seattle (HQ)</text>
            <!-- Marker 2: Ireland -->
            <circle cx="225" cy="48" r="13" fill="#22c55e" fill-opacity="0.25" stroke="#4ade80" stroke-width="1.5"/>
            <circle cx="225" cy="48" r="7" fill="#6366f1"/>
            <text x="225" y="51" text-anchor="middle" fill="#fff" font-size="9" font-weight="bold">2</text>
            <text x="225" y="73" text-anchor="middle" fill="#e2e8f0" font-size="10" font-weight="600">Ireland (eu-west-1)</text>
            <!-- Marker 3: Singapore -->
            <circle cx="365" cy="88" r="13" fill="#22c55e" fill-opacity="0.25" stroke="#4ade80" stroke-width="1.5"/>
            <circle cx="365" cy="88" r="7" fill="#6366f1"/>
            <text x="365" y="91" text-anchor="middle" fill="#fff" font-size="9" font-weight="bold">3</text>
            <text x="365" y="113" text-anchor="middle" fill="#e2e8f0" font-size="10" font-weight="600">Singapore (Asia)</text>
        </svg>`
    },
    {
        id: "m5-2",
        module: "Module 1: Introduction to the Cloud",
        section: "Concept 5: Cloud in Real Life",
        front: "Global Expansion Step 1 (Ireland - eu-west-1): How does the company achieve high availability and fault tolerance?",
        back: "• Multi-Region: Deploying in Ireland alongside the US increases global high availability.\n• Multi-AZ: Deploying the same configuration across at least two Availability Zones (AZs) in Ireland enables automatic failover if one AZ goes down."
    },
    {
        id: "m5-3",
        module: "Module 1: Introduction to the Cloud",
        section: "Concept 5: Cloud in Real Life",
        front: "How does the Shared Responsibility Model help the e-commerce company in Ireland?",
        back: "• AWS Responsibility (Security OF the cloud): AWS secures the physical data centers and underlying hardware in Ireland.\n• Customer Responsibility (Security IN the cloud): The company focuses on encrypting customer data, managing access controls, and complying with credit card (PCI) regulations."
    },
    {
        id: "m5-4",
        module: "Module 1: Introduction to the Cloud",
        section: "Concept 5: Cloud in Real Life",
        front: "Global Expansion Step 2 (Singapore): What key business advantage does AWS provide for Asian expansion?",
        back: "• Speed & Agility: Instead of spending months or years building physical data centers overseas, the company deploys global operations in minutes.\n• Startup Advantage: Levels the playing field by allowing small teams to reach global audiences without massive upfront capital investment."
    },


    // --- Concept 6: Module 1 Summary & IT Controls ---
    {
        id: "m1-s1",
        module: "Module 1: Introduction to the Cloud",
        section: "Concept 6: Module 1 Summary & IT Controls",
        front: "Who uses cloud computing and for what types of real-world use cases?",
        back: "Organizations of every type, size, and industry use the cloud for data backup, disaster recovery, email, virtual desktops, software development/testing, big data analytics, and web apps:\n• Healthcare: Developing personalized patient treatments\n• Financial Services: Real-time fraud detection and prevention\n• Video Game Makers: Delivering online games to millions of global players"
    },
    {
        id: "m1-s2",
        module: "Module 1: Introduction to the Cloud",
        section: "Concept 6: Module 1 Summary & IT Controls",
        front: "Summary of Cloud Benefits: What are the four core benefits highlighted in the Module 1 summary?",
        back: "1. Agility: Spin up resources in minutes (compute, storage, IoT, ML, analytics) to experiment and go from idea to implementation faster.\n2. Elasticity: Provision only what you need now and scale up or down instantly instead of over-provisioning upfront.\n3. Cost Savings: Trade fixed expenses for lower variable expenses via economies of scale.\n4. Deploy Globally in Minutes: Expand to multiple geographic regions in clicks to reduce latency for end users."
    },
    {
        id: "m1-s3",
        module: "Module 1: Introduction to the Cloud",
        section: "Concept 6: Module 1 Summary & IT Controls",
        front: "How does 'Elasticity' differ from over-provisioning upfront?",
        back: "Instead of buying excess capacity upfront to handle future peak business activity, elasticity lets you provision only the resources you actually need right now and instantly grow or shrink capacity as demand changes."
    },
    {
        id: "m1-s4",
        module: "Module 1: Introduction to the Cloud",
        section: "Concept 6: Module 1 Summary & IT Controls",
        front: "What are the three main types of cloud computing models?",
        back: "1. Infrastructure as a Service (IaaS)\n2. Platform as a Service (PaaS)\n3. Software as a Service (SaaS)\nEach provides a different balance of control, flexibility, and management."
    },
    {
        id: "m1-s5",
        module: "Module 1: Introduction to the Cloud",
        section: "Concept 6: Module 1 Summary & IT Controls",
        front: "What is Infrastructure as a Service (IaaS)?",
        back: "• Provides the basic building blocks for cloud IT: networking features, computers (virtual or dedicated hardware), and data storage space.\n• Gives the highest level of flexibility and management control over IT resources, closely resembling traditional on-premises IT resources."
    },
    {
        id: "m1-s6",
        module: "Module 1: Introduction to the Cloud",
        section: "Concept 6: Module 1 Summary & IT Controls",
        front: "What is Platform as a Service (PaaS)?",
        back: "• Removes the need to manage underlying infrastructure (hardware and operating systems) so you can focus purely on deploying and managing applications.\n• Eliminates undifferentiated heavy lifting such as resource procurement, capacity planning, software maintenance, and OS patching."
    },
    {
        id: "m1-s7",
        module: "Module 1: Introduction to the Cloud",
        section: "Concept 6: Module 1 Summary & IT Controls",
        front: "What is Software as a Service (SaaS)?",
        back: "• Provides a complete end-user product run and managed entirely by the service provider (such as web-based email).\n• You do not manage underlying infrastructure or software maintenance—you only focus on how you use the software."
    },
    {
        id: "m1-s8",
        module: "Module 1: Introduction to the Cloud",
        section: "Concept 6: Module 1 Summary & IT Controls",
        front: "Shared Responsibility: What are the customer's responsibilities when using Amazon EC2 (IaaS)?",
        back: "Because Amazon EC2 is categorized as IaaS, the customer must perform all necessary security configuration and management tasks:\n• Managing and patching the guest operating system (updates & security patches)\n• Managing any installed application software or utilities\n• Configuring the AWS-provided firewall (security group) on each instance"
    },
    {
        id: "m1-s9",
        module: "Module 1: Introduction to the Cloud",
        section: "Concept 6: Module 1 Summary & IT Controls",
        front: "Shared Responsibility: How do responsibilities shift for abstracted services like Amazon S3 and Amazon DynamoDB?",
        back: "• AWS operates the infrastructure layer, operating system, and platforms while customers access endpoints to store and retrieve data.\n• Customers remain responsible for managing their data (including encryption options), classifying their assets, and using IAM tools to apply appropriate permissions."
    },
    {
        id: "m1-s10",
        module: "Module 1: Introduction to the Cloud",
        section: "Concept 6: Module 1 Summary & IT Controls",
        front: "IT Controls: What are 'Inherited Controls' vs. 'Customer Specific Controls'?",
        back: "• Inherited Controls: Controls a customer fully inherits from AWS—such as Physical and Environmental controls.\n• Customer Specific Controls: Controls that are solely the customer's responsibility based on the application deployed—such as Service and Communications Protection or Zone Security (routing/zoning data within specific security environments)."
    },
    {
        id: "m1-s11",
        module: "Module 1: Introduction to the Cloud",
        section: "Concept 6: Module 1 Summary & IT Controls",
        front: "IT Controls: What are 'Shared Controls' and what are the three key examples?",
        back: "Controls that apply to both infrastructure and customer layers in separate contexts:\n1. Patch Management: AWS patches infrastructure flaws; customers patch guest OS and applications.\n2. Configuration Management: AWS configures infrastructure devices; customers configure guest OS, databases, and apps.\n3. Awareness & Training: AWS trains AWS employees; customers train their own employees."
    },



    // =====================================================================
    // MODULE 2: COMPUTE IN THE CLOUD
    // =====================================================================

    // --- Concept 1: Amazon EC2 Overview ---
    {
        id: "m2-c1-1",
        module: "Module 2: Compute in the Cloud",
        section: "Concept 1: Amazon EC2 Overview",
        front: "What is 'Compute' in the cloud, and what is Amazon EC2?",
        back: "• Compute: The processing power needed to run applications, manage data, and perform calculations—delivered on-demand as virtual machines over the internet.\n• Amazon EC2 (Elastic Compute Cloud): AWS's resizable virtual server service that provides raw compute capacity (called EC2 instances) in the cloud."
    },
    {
        id: "m2-c1-2",
        module: "Module 2: Compute in the Cloud",
        section: "Concept 1: Amazon EC2 Overview",
        front: "How does the Client/Server model apply to Amazon EC2?",
        back: "Just like a customer ordering from a coffee shop employee, a client sends a request over the network to an EC2 instance (the server), the EC2 instance processes the work, and sends back a response (used in web apps, healthcare, manufacturing, insurance, and video streaming).",
        visual: `<svg viewBox="0 0 460 120" class="w-full max-w-md rounded-xl bg-slate-900/90 border border-slate-700 p-2">
            <rect width="460" height="120" rx="8" fill="#0f172a"/>
            <rect x="25" y="30" width="120" height="60" rx="8" fill="#1e293b" stroke="#60a5fa" stroke-width="1.5"/>
            <text x="85" y="57" fill="#fff" font-size="12" text-anchor="middle" font-weight="bold">Client</text>
            <text x="85" y="73" fill="#93c5fd" font-size="9" text-anchor="middle">User / App</text>
            <rect x="315" y="30" width="120" height="60" rx="8" fill="#1e293b" stroke="#ff9900" stroke-width="1.5"/>
            <text x="375" y="57" fill="#fff" font-size="12" text-anchor="middle" font-weight="bold">EC2 Instance</text>
            <text x="375" y="73" fill="#fcd34d" font-size="9" text-anchor="middle">Virtual Server</text>
            <path d="M150 47 H308 M302 42 L308 47 L302 52" stroke="#2dd4bf" stroke-width="1.8" fill="none"/>
            <text x="230" y="40" fill="#5eead4" font-size="9" text-anchor="middle">1. Sends Request</text>
            <path d="M310 73 H152 M158 68 L152 73 L158 78" stroke="#ff9900" stroke-width="1.8" fill="none"/>
            <text x="230" y="88" fill="#fdba74" font-size="9" text-anchor="middle">2. Processes &amp; Responds</text>
        </svg>`
    },
    {
        id: "m2-c1-3",
        module: "Module 2: Compute in the Cloud",
        section: "Concept 1: Amazon EC2 Overview",
        front: "What are the 4 manual challenges of running traditional on-premises servers?",
        back: "1. Spend money upfront to purchase hardware.\n2. Wait for the servers to be delivered to you.\n3. Install the servers in your physical data center.\n4. Make all the necessary configurations.\n(Result: Time-consuming, costly, and locks you into fixed capacity.)",
        visual: `<svg viewBox="0 0 460 130" class="w-full max-w-md rounded-xl bg-slate-900/90 border border-slate-700 p-2">
            <rect width="460" height="130" rx="8" fill="#0f172a"/>
            <text x="230" y="20" fill="#fca5a5" font-size="10" text-anchor="middle" font-weight="bold">Traditional On-Premises Bottlenecks</text>
            <g fill="#1e293b" stroke="#f87171" stroke-width="1.3">
                <rect x="12" y="34" width="96" height="68" rx="8"/>
                <rect x="125" y="34" width="96" height="68" rx="8"/>
                <rect x="238" y="34" width="96" height="68" rx="8"/>
                <rect x="351" y="34" width="96" height="68" rx="8"/>
            </g>
            <g fill="#fff" font-size="10" text-anchor="middle" font-weight="600">
                <text x="60" y="60">1. Buy Upfront</text>
                <text x="173" y="60">2. Wait Delivery</text>
                <text x="286" y="60">3. Rack &amp; Install</text>
                <text x="399" y="60">4. Configure</text>
            </g>
            <g fill="#94a3b8" font-size="8.5" text-anchor="middle">
                <text x="60" y="78">High CapEx</text>
                <text x="173" y="78">Weeks/Months</text>
                <text x="286" y="78">Data Center</text>
                <text x="399" y="78">Fixed Capacity</text>
            </g>
            <path d="M110 68 H123 M223 68 H236 M336 68 H349" stroke="#f87171" stroke-width="1.8"/>
            <text x="230" y="118" fill="#94a3b8" font-size="9" text-anchor="middle">Slow, rigid, and expensive before running a single app</text>
        </svg>`
    },
    {
        id: "m2-c1-4",
        module: "Module 2: Compute in the Cloud",
        section: "Concept 1: Amazon EC2 Overview",
        front: "What are the key benefits of using Amazon EC2 over on-premises servers?",
        back: "• Provision and launch EC2 instances within minutes.\n• Pay only for compute time used while an instance is running (NOT when stopped or terminated).\n• Scale up or down dynamically based on demand.\n• Stop or terminate instances as soon as a workload finishes.",
        visual: `<svg viewBox="0 0 460 135" class="w-full max-w-md rounded-xl bg-slate-900/90 border border-slate-700 p-2">
            <rect width="460" height="135" rx="8" fill="#0f172a"/>
            <circle cx="230" cy="68" r="34" fill="#1e293b" stroke="#ff9900" stroke-width="2"/>
            <text x="230" y="65" fill="#fff" font-size="11" text-anchor="middle" font-weight="bold">Amazon</text>
            <text x="230" y="79" fill="#ff9900" font-size="11" text-anchor="middle" font-weight="bold">EC2</text>
            <g stroke="#2dd4bf" stroke-width="1.4">
                <line x1="196" y1="56" x2="145" y2="38"/>
                <line x1="264" y1="56" x2="315" y2="38"/>
                <line x1="196" y1="80" x2="145" y2="98"/>
                <line x1="264" y1="80" x2="315" y2="98"/>
            </g>
            <g fill="#134e4a" stroke="#2dd4bf" stroke-width="1.2">
                <rect x="15" y="16" width="130" height="38" rx="7"/>
                <rect x="315" y="16" width="130" height="38" rx="7"/>
                <rect x="15" y="82" width="130" height="38" rx="7"/>
                <rect x="315" y="82" width="130" height="38" rx="7"/>
            </g>
            <g fill="#ccfbf1" font-size="9.5" text-anchor="middle" font-weight="600">
                <text x="80" y="33">Launch in Minutes</text>
                <text x="80" y="45" fill="#99f6e4" font-size="8">No upfront hardware</text>
                <text x="380" y="33">Scale Up or Down</text>
                <text x="380" y="45" fill="#99f6e4" font-size="8">Match real-time demand</text>
                <text x="80" y="99">Pay Only When Running</text>
                <text x="80" y="111" fill="#99f6e4" font-size="8">$0 compute when stopped</text>
                <text x="380" y="99">Stop Anytime</text>
                <text x="380" y="111" fill="#99f6e4" font-size="8">No long-term lock-in</text>
            </g>
        </svg>`
    },
    {
        id: "m2-c1-5",
        module: "Module 2: Compute in the Cloud",
        section: "Concept 1: Amazon EC2 Overview",
        front: "What are 'Multi-tenancy' and the 'Hypervisor' in Amazon EC2?",
        back: "• Multi-tenancy: Multiple virtual machines (EC2 instances) share the same underlying physical host machine.\n• Hypervisor: Virtualization software running on the host machine that isolates each VM from neighbors while securely sharing host CPU and memory.\n• Note: AWS manages the physical host, hypervisor, and instance-to-instance isolation.",
        visual: `<svg viewBox="0 0 460 135" class="w-full max-w-md rounded-xl bg-slate-900/90 border border-slate-700 p-2">
            <rect width="460" height="135" rx="8" fill="#0f172a"/>
            <g fill="#1e3a8a" stroke="#60a5fa" stroke-width="1.4">
                <rect x="30" y="14" width="120" height="40" rx="7"/>
                <rect x="170" y="14" width="120" height="40" rx="7"/>
                <rect x="310" y="14" width="120" height="40" rx="7"/>
            </g>
            <g fill="#fff" font-size="10.5" text-anchor="middle" font-weight="bold">
                <text x="90" y="33">EC2 Instance A</text>
                <text x="230" y="33">EC2 Instance B</text>
                <text x="370" y="33">EC2 Instance C</text>
            </g>
            <g fill="#bfdbfe" font-size="8.5" text-anchor="middle">
                <text x="90" y="46">Isolated VM</text>
                <text x="230" y="46">Isolated VM</text>
                <text x="370" y="46">Isolated VM</text>
            </g>
            <rect x="30" y="62" width="400" height="26" rx="6" fill="#312e81" stroke="#818cf8" stroke-width="1.4"/>
            <text x="230" y="79" fill="#e0e7ff" font-size="10.5" text-anchor="middle" font-weight="bold">Hypervisor (Resource Sharing &amp; Strict Isolation — Managed by AWS)</text>
            <rect x="30" y="95" width="400" height="26" rx="6" fill="#1e293b" stroke="#ff9900" stroke-width="1.4"/>
            <text x="230" y="112" fill="#fed7aa" font-size="10.5" text-anchor="middle" font-weight="bold">Shared Physical Host Hardware (Multi-Tenancy)</text>
        </svg>`
    },
    {
        id: "m2-c1-6",
        module: "Module 2: Compute in the Cloud",
        section: "Concept 1: Amazon EC2 Overview",
        front: "What is 'Vertical Scaling' in Amazon EC2, and what else can you customize on an instance?",
        back: "• Vertical Scaling: Resizing an EC2 instance to make it bigger or smaller (adding or reducing CPU and memory/RAM) as your workload changes.\n• Full Control: Choose Linux or Windows OS, install custom/third-party software or databases, and configure networking (public or private access)."
    },
    {
        id: "m2-c1-7",
        module: "Module 2: Compute in the Cloud",
        section: "Concept 1: Amazon EC2 Overview",
        front: "EC2 Workflow: What are the three main steps involved in using an Amazon EC2 instance?",
        back: "1. Launch an instance: Choose an AMI and instance type.\n2. Connect to the instance: Access it using SSH, RDP, or AWS Systems Manager.\n3. Use the instance: Run commands, install software, add storage, and organize files.",
        visual: `<svg viewBox="0 0 460 145" class="w-full max-w-md rounded-xl bg-slate-900/90 border border-slate-700 p-2">
            <rect width="460" height="145" rx="8" fill="#0f172a"/>
            <rect x="12" y="35" width="125" height="75" rx="9" fill="#1e293b" stroke="#ff9900" stroke-width="1.5"/>
            <rect x="167" y="35" width="125" height="75" rx="9" fill="#1e293b" stroke="#2dd4bf" stroke-width="1.5"/>
            <rect x="322" y="35" width="125" height="75" rx="9" fill="#1e293b" stroke="#818cf8" stroke-width="1.5"/>
            <g fill="#fff" text-anchor="middle" font-size="12" font-weight="600">
                <text x="74" y="64">1. Launch</text>
                <text x="229" y="64">2. Connect</text>
                <text x="384" y="64">3. Use</text>
            </g>
            <g fill="#94a3b8" text-anchor="middle" font-size="9">
                <text x="74" y="83">AMI + Instance Type</text>
                <text x="229" y="83">SSH / RDP / SSM</text>
                <text x="384" y="83">Run Applications</text>
            </g>
            <g stroke="#ff9900" stroke-width="2" fill="none">
                <path d="M140 72 H160 M155 67 L160 72 L155 77"/>
                <path d="M295 72 H315 M310 67 L315 72 L310 77"/>
            </g>
            <text x="230" y="130" fill="#94a3b8" text-anchor="middle" font-size="9">Amazon EC2: From provisioning to application usage</text>
        </svg>`
    },
    {
        id: "m2-c1-8",
        module: "Module 2: Compute in the Cloud",
        section: "Concept 1: Amazon EC2 Overview",
        front: "Launch Step: What is an Amazon Machine Image (AMI) vs. an Instance Type?",
        back: "• Amazon Machine Image (AMI): A template used to launch an EC2 instance; defines the operating system (Linux/Windows) and can include pre-installed software.\n• Instance Type: Determines the underlying hardware resources allocated to the instance—specifically CPU, memory (RAM), and network performance.",
        visual: `<svg viewBox="0 0 460 135" class="w-full max-w-md rounded-xl bg-slate-900/90 border border-slate-700 p-2">
            <rect width="460" height="135" rx="8" fill="#0f172a"/>
            <rect x="25" y="16" width="185" height="44" rx="8" fill="#312e81" stroke="#818cf8" stroke-width="1.5"/>
            <text x="117" y="35" fill="#fff" font-size="11.5" text-anchor="middle" font-weight="bold">1. Choose AMI</text>
            <text x="117" y="49" fill="#c7d2fe" font-size="9" text-anchor="middle">OS + Pre-installed Software</text>
            <rect x="250" y="16" width="185" height="44" rx="8" fill="#134e4a" stroke="#2dd4bf" stroke-width="1.5"/>
            <text x="342" y="35" fill="#fff" font-size="11.5" text-anchor="middle" font-weight="bold">2. Choose Instance Type</text>
            <text x="342" y="49" fill="#99f6e4" font-size="9" text-anchor="middle">CPU + Memory + Network</text>
            <path d="M117 60 V75 H342 V60 M230 75 V90" stroke="#ff9900" stroke-width="1.6" fill="none"/>
            <rect x="135" y="90" width="190" height="32" rx="7" fill="#1e293b" stroke="#ff9900" stroke-width="1.5"/>
            <text x="230" y="110" fill="#fff" font-size="11" text-anchor="middle" font-weight="bold">Running EC2 Instance</text>
        </svg>`
    },
    {
        id: "m2-c1-9",
        module: "Module 2: Compute in the Cloud",
        section: "Concept 1: Amazon EC2 Overview",
        front: "Connect Step: How do users, administrators, and applications connect to an EC2 instance?",
        back: "• Linux Instances: Connect via SSH (Secure Shell).\n• Windows Instances: Connect via RDP (Remote Desktop Protocol).\n• Simplified Access: Use AWS Systems Manager for secure, browser/CLI-based access without managing open SSH/RDP ports.\n• Applications: Interact with services running on the instance over the network.",
        visual: `<svg viewBox="0 0 460 140" class="w-full max-w-md rounded-xl bg-slate-900/90 border border-slate-700 p-2">
            <rect width="460" height="140" rx="8" fill="#0f172a"/>
            <rect x="145" y="12" width="170" height="35" rx="7" fill="#1e293b" stroke="#818cf8" stroke-width="1.5"/>
            <text x="230" y="34" fill="#fff" font-size="12" text-anchor="middle" font-weight="bold">User / Administrator</text>
            <path d="M230 47 V63 M80 63 H380 M80 63 V78 M230 63 V78 M380 63 V78" stroke="#94a3b8" stroke-width="1.5" fill="none"/>
            <rect x="20" y="78" width="120" height="46" rx="7" fill="#14532d" stroke="#4ade80"/>
            <rect x="170" y="78" width="120" height="46" rx="7" fill="#1e3a8a" stroke="#60a5fa"/>
            <rect x="320" y="78" width="120" height="46" rx="7" fill="#431407" stroke="#fb923c"/>
            <g fill="#fff" font-size="11" text-anchor="middle" font-weight="bold">
                <text x="80" y="98">Linux</text>
                <text x="230" y="98">Windows</text>
                <text x="380" y="98">Systems Mgr</text>
            </g>
            <text x="80" y="114" fill="#bbf7d0" font-size="9.5" text-anchor="middle">SSH</text>
            <text x="230" y="114" fill="#bfdbfe" font-size="9.5" text-anchor="middle">RDP</text>
            <text x="380" y="114" fill="#fed7aa" font-size="9.5" text-anchor="middle">Secure Session</text>
        </svg>`
    },
    {
        id: "m2-c1-10",
        module: "Module 2: Compute in the Cloud",
        section: "Concept 1: Amazon EC2 Overview",
        front: "Use Step: What tasks can you perform once connected to an EC2 instance?",
        back: "• Run commands and host applications\n• Install and configure software\n• Add and manage storage\n• Organize files and perform administrative tasks"
    },


    // --- Concept 2: Amazon EC2 Instance Types ---
    {
        id: "m2-c2-1",
        module: "Module 2: Compute in the Cloud",
        section: "Concept 2: Amazon EC2 Instance Types",
        front: "What are EC2 Instance Families, and what are the 5 main types?",
        back: "Instance types are grouped into families that offer different combinations of CPU, memory, storage, and networking capacity—just like different coffee machines tailored to specific orders:\n1. General purpose\n2. Compute optimized\n3. Memory optimized\n4. Accelerated computing\n5. Storage optimized",
        visual: `<div class="w-full max-w-md flex flex-col items-center gap-2">
            <svg viewBox="0 0 460 115" class="w-full rounded-xl bg-slate-900/90 border border-slate-700 p-2">
                <rect width="460" height="115" rx="8" fill="#0f172a"/>
                <line x1="50" y1="46" x2="410" y2="46" stroke="#22c55e" stroke-width="2"/>
                <g fill="#1e293b" stroke="#6366f1" stroke-width="1.4">
                    <rect x="12" y="20" width="78" height="58" rx="7"/>
                    <rect x="101" y="20" width="78" height="58" rx="7"/>
                    <rect x="191" y="20" width="78" height="58" rx="7"/>
                    <rect x="281" y="20" width="78" height="58" rx="7"/>
                    <rect x="370" y="20" width="78" height="58" rx="7"/>
                </g>
                <g fill="#6366f1">
                    <circle cx="51" cy="18" r="9"/><circle cx="140" cy="18" r="9"/><circle cx="230" cy="18" r="9"/><circle cx="320" cy="18" r="9"/><circle cx="409" cy="18" r="9"/>
                </g>
                <g fill="#fff" font-size="9" text-anchor="middle" font-weight="bold">
                    <text x="51" y="21">1</text><text x="140" y="21">2</text><text x="230" y="21">3</text><text x="320" y="21">4</text><text x="409" y="21">5</text>
                </g>
                <g fill="#e2e8f0" font-size="8.5" text-anchor="middle" font-weight="600">
                    <text x="51" y="45">General</text><text x="51" y="56">Purpose</text>
                    <text x="140" y="45">Compute</text><text x="140" y="56">Optimized</text>
                    <text x="230" y="45">Memory</text><text x="230" y="56">Optimized</text>
                    <text x="320" y="45">Accelerated</text><text x="320" y="56">Computing</text>
                    <text x="409" y="45">Storage</text><text x="409" y="56">Optimized</text>
                </g>
                <text x="230" y="100" fill="#94a3b8" font-size="9" text-anchor="middle">Match the instance family to your workload's resource bottleneck</text>
            </svg>
            <a href="https://docs.aws.amazon.com/ec2/latest/instancetypes/instance-type-names.html" target="_blank" rel="noopener noreferrer" onclick="event.stopPropagation()" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-500/15 border border-amber-400/40 text-amber-300 hover:bg-amber-500/25 text-xs font-medium transition">
                AWS Docs: EC2 Instance Type Naming Guide ↗
            </a>
        </div>`
    },
    {
        id: "m2-c2-2",
        module: "Module 2: Compute in the Cloud",
        section: "Concept 2: Amazon EC2 Instance Types",
        front: "1. General Purpose Instances: What do they provide and when should you use them?",
        back: "• Resource Balance: Provides a balanced mix of compute, memory, and networking resources.\n• Best Use Cases: Web services, code repositories, and diverse workloads—or as a starting point when you are unsure how a workload will perform ahead of time.",
        visual: `<svg viewBox="0 0 460 110" class="w-full max-w-md rounded-xl bg-slate-900/90 border border-slate-700 p-2">
            <rect width="460" height="110" rx="8" fill="#0f172a"/>
            <rect x="20" y="20" width="130" height="70" rx="8" fill="#1e293b" stroke="#60a5fa" stroke-width="1.5"/>
            <text x="85" y="51" fill="#fff" font-size="11" text-anchor="middle" font-weight="bold">General Purpose</text>
            <text x="85" y="66" fill="#93c5fd" font-size="8.5" text-anchor="middle">Balanced Resources</text>
            <g fill="#1e3a8a" stroke="#60a5fa" stroke-width="1.2">
                <rect x="175" y="16" width="85" height="34" rx="6"/>
                <rect x="270" y="16" width="85" height="34" rx="6"/>
                <rect x="365" y="16" width="80" height="34" rx="6"/>
                <rect x="175" y="60" width="270" height="32" rx="6" fill="#172554"/>
            </g>
            <g fill="#dbeafe" font-size="9" text-anchor="middle" font-weight="600">
                <text x="217" y="37">Equal CPU</text>
                <text x="312" y="37">Equal RAM</text>
                <text x="405" y="37">Equal Net</text>
                <text x="310" y="80" fill="#93c5fd">Ideal for: Web Services • Code Repos • Uncertain Workloads</text>
            </g>
        </svg>`
    },
    {
        id: "m2-c2-3",
        module: "Module 2: Compute in the Cloud",
        section: "Concept 2: Amazon EC2 Instance Types",
        front: "2. Compute Optimized Instances: What workloads are they designed for?",
        back: "• Resource Focus: High ratio of compute power (CPU) for compute-intensive tasks.\n• Best Use Cases: Gaming servers, high-performance computing (HPC), machine learning tasks, and scientific modeling.",
        visual: `<svg viewBox="0 0 460 110" class="w-full max-w-md rounded-xl bg-slate-900/90 border border-slate-700 p-2">
            <rect width="460" height="110" rx="8" fill="#0f172a"/>
            <rect x="20" y="20" width="145" height="70" rx="8" fill="#1e293b" stroke="#ff9900" stroke-width="1.6"/>
            <text x="92" y="51" fill="#fff" font-size="11" text-anchor="middle" font-weight="bold">Compute Optimized</text>
            <text x="92" y="66" fill="#fcd34d" font-size="8.5" text-anchor="middle">High-Performance CPU</text>
            <g fill="#431407" stroke="#fb923c" stroke-width="1.2">
                <rect x="185" y="16" width="125" height="34" rx="6"/>
                <rect x="320" y="16" width="125" height="34" rx="6"/>
                <rect x="185" y="58" width="125" height="34" rx="6"/>
                <rect x="320" y="58" width="125" height="34" rx="6"/>
            </g>
            <g fill="#fed7aa" font-size="9.5" text-anchor="middle" font-weight="600">
                <text x="247" y="37">Gaming Servers</text>
                <text x="382" y="37">HPC Workloads</text>
                <text x="247" y="79">Machine Learning</text>
                <text x="382" y="79">Scientific Modeling</text>
            </g>
        </svg>`
    },
    {
        id: "m2-c2-4",
        module: "Module 2: Compute in the Cloud",
        section: "Concept 2: Amazon EC2 Instance Types",
        front: "3. Memory Optimized Instances: What workloads are they designed for?",
        back: "• Resource Focus: Fast performance for workloads that process large datasets directly in memory (RAM).\n• Best Use Cases: Large in-memory databases, real-time big data analytics, and memory-heavy processing tasks.",
        visual: `<svg viewBox="0 0 460 110" class="w-full max-w-md rounded-xl bg-slate-900/90 border border-slate-700 p-2">
            <rect width="460" height="110" rx="8" fill="#0f172a"/>
            <rect x="20" y="20" width="145" height="70" rx="8" fill="#1e293b" stroke="#2dd4bf" stroke-width="1.6"/>
            <text x="92" y="51" fill="#fff" font-size="11" text-anchor="middle" font-weight="bold">Memory Optimized</text>
            <text x="92" y="66" fill="#5eead4" font-size="8.5" text-anchor="middle">High RAM Capacity</text>
            <g fill="#134e4a" stroke="#2dd4bf" stroke-width="1.2">
                <rect x="185" y="16" width="260" height="22" rx="5"/>
                <rect x="185" y="44" width="260" height="22" rx="5"/>
                <rect x="185" y="72" width="260" height="22" rx="5"/>
            </g>
            <g fill="#ccfbf1" font-size="9.5" text-anchor="middle" font-weight="600">
                <text x="315" y="31">Processing Large Datasets in Memory</text>
                <text x="315" y="59">High-Speed Data Analytics</text>
                <text x="315" y="87">In-Memory Databases</text>
            </g>
        </svg>`
    },
    {
        id: "m2-c2-5",
        module: "Module 2: Compute in the Cloud",
        section: "Concept 2: Amazon EC2 Instance Types",
        front: "4. Accelerated Computing Instances: How do they work and what are their use cases?",
        back: "• How They Work: Use hardware accelerators (co-processors like GPUs) to perform specialized functions far more efficiently than software running on standard CPUs.\n• Best Use Cases: Floating-point number calculations, graphics processing, machine learning, and data pattern matching.",
        visual: `<svg viewBox="0 0 460 110" class="w-full max-w-md rounded-xl bg-slate-900/90 border border-slate-700 p-2">
            <rect width="460" height="110" rx="8" fill="#0f172a"/>
            <rect x="20" y="18" width="155" height="74" rx="8" fill="#312e81" stroke="#818cf8" stroke-width="1.6"/>
            <text x="97" y="47" fill="#fff" font-size="11" text-anchor="middle" font-weight="bold">Accelerated Computing</text>
            <text x="97" y="62" fill="#c7d2fe" font-size="8.5" text-anchor="middle">Hardware Co-Processors</text>
            <text x="97" y="75" fill="#a5b4fc" font-size="8.5" text-anchor="middle">(e.g., GPUs)</text>
            <g fill="#1e1b4b" stroke="#818cf8" stroke-width="1.2">
                <rect x="195" y="16" width="250" height="22" rx="5"/>
                <rect x="195" y="44" width="250" height="22" rx="5"/>
                <rect x="195" y="72" width="250" height="22" rx="5"/>
            </g>
            <g fill="#e0e7ff" font-size="9.5" text-anchor="middle" font-weight="600">
                <text x="320" y="31">Floating-Point Calculations</text>
                <text x="320" y="59">Graphics Processing &amp; Machine Learning</text>
                <text x="320" y="87">Data Pattern Matching</text>
            </g>
        </svg>`
    },
    {
        id: "m2-c2-6",
        module: "Module 2: Compute in the Cloud",
        section: "Concept 2: Amazon EC2 Instance Types",
        front: "5. Storage Optimized Instances: What workloads are they designed for?",
        back: "• Resource Focus: High performance and fast read/write I/O for locally stored data.\n• Best Use Cases: Large databases, data warehousing, and I/O-intensive applications.",
        visual: `<svg viewBox="0 0 460 110" class="w-full max-w-md rounded-xl bg-slate-900/90 border border-slate-700 p-2">
            <rect width="460" height="110" rx="8" fill="#0f172a"/>
            <rect x="20" y="20" width="145" height="70" rx="8" fill="#1e293b" stroke="#4ade80" stroke-width="1.6"/>
            <text x="92" y="51" fill="#fff" font-size="11" text-anchor="middle" font-weight="bold">Storage Optimized</text>
            <text x="92" y="66" fill="#86efac" font-size="8.5" text-anchor="middle">High Local Storage I/O</text>
            <g fill="#14532d" stroke="#4ade80" stroke-width="1.2">
                <rect x="185" y="16" width="260" height="22" rx="5"/>
                <rect x="185" y="44" width="260" height="22" rx="5"/>
                <rect x="185" y="72" width="260" height="22" rx="5"/>
            </g>
            <g fill="#dcfce7" font-size="9.5" text-anchor="middle" font-weight="600">
                <text x="315" y="31">Large Local Databases</text>
                <text x="315" y="59">Data Warehousing</text>
                <text x="315" y="87">High-Speed I/O-Intensive Applications</text>
            </g>
        </svg>`
    },
    {
        id: "m2-c2-7",
        module: "Module 2: Compute in the Cloud",
        section: "Concept 2: Amazon EC2 Instance Types",
        front: "How should you choose an EC2 Instance Size, and are you locked into your initial choice?",
        back: "• Balancing Performance & Cost: Larger instance sizes provide more CPU, memory, and storage, but cost more—pick a size that meets performance needs without paying for unused capacity.\n• Flexibility to Pivot: You are NOT locked in; if an instance type or size doesn't deliver the performance you need, you can quickly change or resize it in the cloud."
    },
    {
        id: "m2-c2-8",
        module: "Module 2: Compute in the Cloud",
        section: "Concept 2: Amazon EC2 Instance Types",
        front: "Where can you check official AWS EC2 instance type naming conventions?",
        back: "AWS organizes instance names by family, generation, processor/capabilities, and size (e.g., m5.large). Click the reference link below to explore AWS's official naming guide.",
        visual: `<div class="w-full max-w-md flex justify-center pt-1">
            <a href="https://docs.aws.amazon.com/ec2/latest/instancetypes/instance-type-names.html" target="_blank" rel="noopener noreferrer" onclick="event.stopPropagation()" class="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-500/20 border border-amber-400/50 text-amber-200 hover:bg-amber-500/30 text-xs font-semibold transition">
                Open AWS EC2 Instance Type Names Documentation ↗
            </a>
        </div>`
    }



];