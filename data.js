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
    },



    // --- Concept 3: How to Provision AWS Resources ---
    {
        id: "m2-c3-1",
        module: "Module 2: Compute in the Cloud",
        section: "Concept 3: How to Provision AWS Resources",
        front: "How do all interactions with AWS services work under the hood, and what are the 3 primary ways to invoke them?",
        back: "In AWS, every action (launching, stopping, or modifying resources) is an API call.\nYou can invoke AWS APIs through three primary methods:\n1. AWS Management Console (visual web interface)\n2. AWS Command Line Interface / AWS CLI (terminal & scripts)\n3. AWS Software Development Kit / AWS SDK (programming languages)",
        visual: `<svg viewBox="0 0 460 135" class="w-full max-w-md rounded-xl bg-slate-900/90 border border-slate-700 p-2">
            <rect width="460" height="135" rx="8" fill="#0f172a"/>
            <g fill="#1e293b" stroke="#6366f1" stroke-width="1.5">
                <rect x="20" y="14" width="125" height="44" rx="7"/>
                <rect x="167" y="14" width="125" height="44" rx="7"/>
                <rect x="315" y="14" width="125" height="44" rx="7"/>
            </g>
            <g fill="#fff" font-size="11" text-anchor="middle" font-weight="bold">
                <text x="82" y="34">AWS Console</text>
                <text x="230" y="34">AWS CLI</text>
                <text x="377" y="34">AWS SDK</text>
            </g>
            <g fill="#a5b4fc" font-size="8.5" text-anchor="middle">
                <text x="82" y="48">Visual Web UI</text>
                <text x="230" y="48">Terminal / Scripts</text>
                <text x="377" y="48">Code (Python, Java...)</text>
            </g>
            <path d="M82 58 V74 H377 V58 M230 58 V88" stroke="#22c55e" stroke-width="1.8" fill="none"/>
            <rect x="115" y="88" width="230" height="33" rx="7" fill="#134e4a" stroke="#2dd4bf" stroke-width="1.5"/>
            <text x="230" y="109" fill="#ccfbf1" font-size="11" text-anchor="middle" font-weight="bold">AWS Cloud APIs (Behind the Scenes)</text>
        </svg>`
    },
    {
        id: "m2-c3-2",
        module: "Module 2: Compute in the Cloud",
        section: "Concept 3: How to Provision AWS Resources",
        front: "AWS Management Console: What is it good for, and why avoid it for repetitive production deployments?",
        back: "• Good For: Learning AWS services, visual workflows, search, setting up test environments, viewing bills, monitoring alarms/resources (including via the mobile app with multiple logged-in identities).\n• Production Drawback: Manual point-and-click configuration across multiple screens is slow and prone to human error (e.g., forgetting a checkbox or misspelling a setting)."
    },
    {
        id: "m2-c3-3",
        module: "Module 2: Compute in the Cloud",
        section: "Concept 3: How to Provision AWS Resources",
        front: "AWS CLI & AWS CloudShell: How do they work and what are their key benefits?",
        back: "• AWS CLI: Manage AWS services directly from a terminal across Windows, macOS, and Linux using text-based commands—enabling repeatable automation via scripts.\n• AWS CloudShell: A browser-based, managed cloud terminal with the AWS CLI already pre-installed and ready to run.",
        visual: `<svg viewBox="0 0 460 120" class="w-full max-w-md rounded-xl bg-slate-900/90 border border-slate-700 p-2">
            <rect width="460" height="120" rx="8" fill="#0f172a"/>
            <rect x="18" y="12" width="424" height="96" rx="7" fill="#020617" stroke="#334155" stroke-width="1.4"/>
            <circle cx="34" cy="25" r="4" fill="#ef4444"/><circle cx="47" cy="25" r="4" fill="#f59e0b"/><circle cx="60" cy="25" r="4" fill="#22c55e"/>
            <text x="230" y="28" fill="#64748b" font-size="9" text-anchor="middle" font-family="monospace">AWS CloudShell / Terminal</text>
            <text x="30" y="52" fill="#4ade80" font-size="10.5" font-family="monospace">$ aws ec2 run-instances ...</text>
            <text x="44" y="66" fill="#94a3b8" font-size="9" font-family="sans-serif">→ Programmatically launches new EC2 instances</text>
            <text x="30" y="86" fill="#38bdf8" font-size="10.5" font-family="monospace">$ aws ec2 describe-availability-zones</text>
            <text x="44" y="100" fill="#94a3b8" font-size="9" font-family="sans-serif">→ Lists all Availability Zones in the current Region</text>
        </svg>`
    },
    {
        id: "m2-c3-4",
        module: "Module 2: Compute in the Cloud",
        section: "Concept 3: How to Provision AWS Resources",
        front: "AWS SDK: What is it and when should developers use it?",
        back: "• Purpose: Simplifies integrating AWS services directly into your application code by providing language-specific APIs.\n• Supported Languages: Python, Java, C++, .NET, JavaScript, and more (with official documentation and sample code).\n• Example: Running a Python script in VS Code to programmatically list all EC2 instances in a Region."
    },
    {
        id: "m2-c3-5",
        module: "Module 2: Compute in the Cloud",
        section: "Concept 3: How to Provision AWS Resources",
        front: "Why is Amazon EC2 considered an 'unmanaged' service, and what are the customer's responsibilities?",
        back: "Because EC2 gives you direct control over virtual machines (IaaS), you must perform all OS and application security configuration and management tasks:\n• Configuring security & IAM access control\n• Managing the guest operating system (OS) and applying updates/patches\n• Managing installed platforms, applications, and customer data (client/server-side encryption)\n• Configuring network traffic protection and firewalls (security groups)",
        visual: `<svg viewBox="0 0 460 155" class="w-full max-w-md rounded-xl bg-slate-900/90 border border-slate-700 p-2">
            <rect width="460" height="155" rx="8" fill="#0f172a"/>
            <text x="230" y="17" fill="#e2e8f0" font-size="10" text-anchor="middle" font-weight="bold">Unmanaged Service (Amazon EC2) — Shared Responsibility</text>
            <!-- Customer Layer -->
            <rect x="16" y="25" width="130" height="82" rx="6" fill="#0c4a6e" stroke="#38bdf8" stroke-width="1.3"/>
            <text x="81" y="62" fill="#fff" font-size="10.5" text-anchor="middle" font-weight="bold">Customer</text>
            <text x="81" y="76" fill="#bae6fd" font-size="9" text-anchor="middle">Security IN the Cloud</text>
            <g fill="#082f49" stroke="#0284c7" stroke-width="1">
                <rect x="156" y="25" width="288" height="18" rx="4"/>
                <rect x="156" y="46" width="288" height="18" rx="4"/>
                <rect x="156" y="67" width="288" height="18" rx="4"/>
                <rect x="156" y="88" width="288" height="19" rx="4"/>
            </g>
            <g fill="#e0f2fe" font-size="8.5" text-anchor="middle" font-weight="600">
                <text x="300" y="37">Customer Data &amp; Client/Server-Side Encryption</text>
                <text x="300" y="58">Platform &amp; Application Management</text>
                <text x="300" y="79">Guest OS Patching &amp; Updates</text>
                <text x="300" y="100">Network Traffic &amp; Firewall (Security Groups)</text>
            </g>
            <!-- AWS Layer -->
            <rect x="16" y="113" width="130" height="34" rx="6" fill="#78350f" stroke="#fbbf24" stroke-width="1.3"/>
            <text x="81" y="128" fill="#fff" font-size="10.5" text-anchor="middle" font-weight="bold">AWS</text>
            <text x="81" y="140" fill="#fde68a" font-size="8.5" text-anchor="middle">Security OF the Cloud</text>
            <rect x="156" y="113" width="288" height="34" rx="4" fill="#451a03" stroke="#d97706" stroke-width="1"/>
            <text x="300" y="127" fill="#fef3c7" font-size="8.5" text-anchor="middle" font-weight="600">Virtualization Software (Compute, Storage, DB, Net)</text>
            <text x="300" y="140" fill="#fde68a" font-size="8.5" text-anchor="middle" font-weight="600">Physical Hardware &amp; AWS Global Infrastructure</text>
        </svg>`
    },
    {
        id: "m2-c3-6",
        module: "Module 2: Compute in the Cloud",
        section: "Concept 3: How to Provision AWS Resources",
        front: "What is the key difference between Unmanaged and Managed AWS services?",
        back: "• Unmanaged Services (e.g., Amazon EC2): Give you full control over the virtual server, meaning you handle OS patching, updates, software setup, and firewall rules.\n• Managed Services: AWS takes over underlying operational tasks like OS patching, maintenance, and scaling so you can focus on your data and application logic."
    },



    // --- Concept 4: Launching an EC2 Instance & AMIs ---
    {
        id: "m2-c4-1",
        module: "Module 2: Compute in the Cloud",
        section: "Concept 4: Launching an EC2 Instance & AMIs",
        front: "EC2 Launch Demo: What are the 7 key configurations set when launching an EC2 web server?",
        back: "1. Instance Name: Label to easily identify the instance.\n2. AMI: Template defining the OS (e.g., Amazon Linux AMI).\n3. Instance Type: Compute/memory size (e.g., Free Tier t2.micro: 1 vCPU, 1 GB RAM).\n4. Key Pair: Public/private keys for secure login.\n5. Network Settings: Firewall rules (e.g., allow HTTP traffic from the internet).\n6. Storage (EBS): Disk space (e.g., 8 GB gp3 Elastic Block Store volume).\n7. User Data (Advanced Details): Startup script to install/activate software (e.g., Nginx web server).",
        visual: `<svg viewBox="0 0 460 130" class="w-full max-w-md rounded-xl bg-slate-900/90 border border-slate-700 p-2">
            <rect width="460" height="130" rx="8" fill="#0f172a"/>
            <text x="230" y="18" fill="#fcd34d" font-size="10" text-anchor="middle" font-weight="bold">EC2 Web Server Launch Checklist</text>
            <g fill="#1e293b" stroke="#ff9900" stroke-width="1.2">
                <rect x="12" y="28" width="102" height="36" rx="6"/>
                <rect x="123" y="28" width="102" height="36" rx="6"/>
                <rect x="234" y="28" width="102" height="36" rx="6"/>
                <rect x="345" y="28" width="103" height="36" rx="6"/>
                <rect x="45" y="74" width="115" height="36" rx="6" stroke="#2dd4bf"/>
                <rect x="172" y="74" width="115" height="36" rx="6" stroke="#2dd4bf"/>
                <rect x="299" y="74" width="115" height="36" rx="6" stroke="#2dd4bf"/>
            </g>
            <g fill="#fff" font-size="9" text-anchor="middle" font-weight="600">
                <text x="63" y="44">1. Name</text><text x="63" y="56" fill="#94a3b8" font-size="8">Instance Tag</text>
                <text x="174" y="44">2. AMI</text><text x="174" y="56" fill="#94a3b8" font-size="8">Amazon Linux</text>
                <text x="285" y="44">3. Type</text><text x="285" y="56" fill="#94a3b8" font-size="8">t2.micro (1vCPU)</text>
                <text x="396" y="44">4. Key Pair</text><text x="396" y="56" fill="#94a3b8" font-size="8">Pub / Priv Keys</text>
                <text x="102" y="90">5. Network</text><text x="102" y="102" fill="#99f6e4" font-size="8">Allow HTTP</text>
                <text x="229" y="90">6. Storage</text><text x="229" y="102" fill="#99f6e4" font-size="8">8 GB gp3 EBS</text>
                <text x="356" y="90">7. User Data</text><text x="356" y="102" fill="#99f6e4" font-size="8">Install Nginx</text>
            </g>
        </svg>`
    },
    {
        id: "m2-c4-2",
        module: "Module 2: Compute in the Cloud",
        section: "Concept 4: Launching an EC2 Instance & AMIs",
        front: "How does an EC2 Key Pair work when logging into an instance?",
        back: "A key pair consists of two cryptographic keys used for secure login:\n• Public Key: Injected directly into the EC2 instance by AWS at launch.\n• Private Key: Kept securely by you on your local machine to authenticate when connecting."
    },
    {
        id: "m2-c4-3",
        module: "Module 2: Compute in the Cloud",
        section: "Concept 4: Launching an EC2 Instance & AMIs",
        front: "What is EC2 'User Data' used for during instance launch?",
        back: "Located under Advanced Details, User Data lets you pass a startup script that runs automatically when the instance boots—such as installing and activating the Nginx web server on a generic Amazon Linux AMI so it immediately serves web traffic via its Public IP."
    },
    {
        id: "m2-c4-4",
        module: "Module 2: Compute in the Cloud",
        section: "Concept 4: Launching an EC2 Instance & AMIs",
        front: "What are the 5 core components included inside an Amazon Machine Image (AMI)?",
        back: "An AMI is a pre-built virtual machine template that includes:\n1. Operating system (OS)\n2. Storage setup\n3. Architecture type\n4. Permissions for launching\n5. Any extra pre-installed software\n(You can use one AMI to launch many identical EC2 instances.)",
        visual: `<svg viewBox="0 0 460 135" class="w-full max-w-md rounded-xl bg-slate-900/90 border border-slate-700 p-2">
            <rect width="460" height="135" rx="8" fill="#0f172a"/>
            <rect x="18" y="22" width="165" height="90" rx="8" fill="#134e4a" stroke="#2dd4bf" stroke-width="1.6"/>
            <text x="100" y="42" fill="#fff" font-size="11.5" text-anchor="middle" font-weight="bold">AMI Blueprint</text>
            <g fill="#ccfbf1" font-size="8.5" text-anchor="middle">
                <text x="100" y="57">• Operating System</text>
                <text x="100" y="69">• Storage &amp; Architecture</text>
                <text x="100" y="81">• Launch Permissions</text>
                <text x="100" y="93">• Pre-installed Software</text>
            </g>
            <path d="M188 52 L270 32 M188 67 L270 67 M188 82 L270 102" stroke="#4ade80" stroke-width="1.6" stroke-dasharray="4 3"/>
            <g fill="#14532d" stroke="#4ade80" stroke-width="1.4">
                <rect x="275" y="16" width="165" height="28" rx="6"/>
                <rect x="275" y="53" width="165" height="28" rx="6"/>
                <rect x="275" y="90" width="165" height="28" rx="6"/>
            </g>
            <g fill="#dcfce7" font-size="10" text-anchor="middle" font-weight="600">
                <text x="357" y="34">EC2 Instance 1 (Identical)</text>
                <text x="357" y="71">EC2 Instance 2 (Identical)</text>
                <text x="357" y="108">EC2 Instance 3 (Identical)</text>
            </g>
        </svg>`
    },
    {
        id: "m2-c4-5",
        module: "Module 2: Compute in the Cloud",
        section: "Concept 4: Launching an EC2 Instance & AMIs",
        front: "What are the three ways to obtain and use AMIs?",
        back: "1. Create your own: Build a custom AMI with specific configurations and software tailored to your application.\n2. Use available AWS AMIs: Pre-configured by AWS for common operating systems and software.\n3. Purchase from AWS Marketplace: Third-party vendor AMIs pre-packaged with specialized software for specific use cases.",
        visual: `<svg viewBox="0 0 460 120" class="w-full max-w-md rounded-xl bg-slate-900/90 border border-slate-700 p-2">
            <rect width="460" height="120" rx="8" fill="#0f172a"/>
            <g fill="#1e293b" stroke="#38bdf8" stroke-width="1.5">
                <rect x="16" y="22" width="132" height="76" rx="8"/>
                <rect x="164" y="22" width="132" height="76" rx="8" stroke="#ff9900"/>
                <rect x="312" y="22" width="132" height="76" rx="8" stroke="#818cf8"/>
            </g>
            <g fill="#fff" font-size="10.5" text-anchor="middle" font-weight="bold">
                <text x="82" y="50">1. Create Your Own</text>
                <text x="230" y="50">2. AWS AMIs</text>
                <text x="378" y="50">3. AWS Marketplace</text>
            </g>
            <g fill="#94a3b8" font-size="8.5" text-anchor="middle">
                <text x="82" y="67">Custom OS &amp; App</text>
                <text x="82" y="79">Tailored Setup</text>
                <text x="230" y="67">Pre-configured by AWS</text>
                <text x="230" y="79">Common OS &amp; Tools</text>
                <text x="378" y="67">Third-Party Vendors</text>
                <text x="378" y="79">Specialized Software</text>
            </g>
        </svg>`
    },
    {
        id: "m2-c4-6",
        module: "Module 2: Compute in the Cloud",
        section: "Concept 4: Launching an EC2 Instance & AMIs",
        front: "How does 'AMI Repeatability' maintain consistency and efficiency when scaling applications?",
        back: "Because every instance launched from the same AMI has an identical configuration and automated deployment:\n• Same Configuration & Consistent Environments: Dev, test, and production match identically.\n• Reduced Errors: Eliminates manual setup mistakes.\n• Scaling with Confidence: Streamlines launching and managing large-scale fleets of instances.",
        visual: `<svg viewBox="0 0 460 115" class="w-full max-w-md rounded-xl bg-slate-900/90 border border-slate-700 p-2">
            <rect width="460" height="115" rx="8" fill="#0f172a"/>
            <path d="M16 57 H432 L446 57" stroke="#22c55e" stroke-width="3" fill="none"/>
            <g fill="#1e293b" stroke="#22c55e" stroke-width="1.4">
                <rect x="14" y="25" width="98" height="64" rx="7"/>
                <rect x="125" y="25" width="98" height="64" rx="7"/>
                <rect x="236" y="25" width="98" height="64" rx="7"/>
                <rect x="347" y="25" width="99" height="64" rx="7"/>
            </g>
            <g fill="#fff" font-size="9.5" text-anchor="middle" font-weight="bold">
                <text x="63" y="51">Same</text><text x="63" y="64">Configuration</text>
                <text x="174" y="51">Automated</text><text x="174" y="64">Deployments</text>
                <text x="285" y="51">Consistent</text><text x="285" y="64">Environments</text>
                <text x="396" y="51">Scale With</text><text x="396" y="64">Confidence</text>
            </g>
            <text x="230" y="104" fill="#86efac" font-size="9" text-anchor="middle">AMI Repeatability eliminates configuration drift across environments</text>
        </svg>`
    },



    // --- Concept 5: Amazon EC2 Pricing ---
    {
        id: "m2-c5-1",
        module: "Module 2: Compute in the Cloud",
        section: "Concept 5: Amazon EC2 Pricing",
        front: "What are the 6 Amazon EC2 pricing options?",
        back: "1. On-Demand Instances: Pay per hour/second with no commitments.\n2. Savings Plans: Save up to 72% with a 1- or 3-year $/hr spend commitment.\n3. Reserved Instances (RIs): Save up to 75% with a 1- or 3-year commitment for steady-state workloads.\n4. Spot Instances: Save up to 90% on spare EC2 capacity (can be interrupted with a 2-minute warning).\n5. Dedicated Hosts: Entire physical server reserved exclusively for your use.\n6. Dedicated Instances: Instances running on hardware dedicated solely to your account.",
        visual: `<svg viewBox="0 0 460 135" class="w-full max-w-md rounded-xl bg-slate-900/90 border border-slate-700 p-2">
            <rect width="460" height="135" rx="8" fill="#0f172a"/>
            <g fill="#1e293b" stroke="#38bdf8" stroke-width="1.3">
                <rect x="14" y="14" width="136" height="48" rx="7"/>
                <rect x="162" y="14" width="136" height="48" rx="7" stroke="#2dd4bf"/>
                <rect x="310" y="14" width="136" height="48" rx="7" stroke="#4ade80"/>
                <rect x="14" y="72" width="136" height="48" rx="7" stroke="#ff9900"/>
                <rect x="162" y="72" width="136" height="48" rx="7" stroke="#818cf8"/>
                <rect x="310" y="72" width="136" height="48" rx="7" stroke="#f472b6"/>
            </g>
            <g fill="#fff" font-size="10" text-anchor="middle" font-weight="bold">
                <text x="82" y="34">On-Demand</text>
                <text x="230" y="34">Reserved Instances</text>
                <text x="378" y="34">Spot Instances</text>
                <text x="82" y="92">Savings Plans</text>
                <text x="230" y="92">Dedicated Hosts</text>
                <text x="378" y="92">Dedicated Instances</text>
            </g>
            <g fill="#94a3b8" font-size="8.5" text-anchor="middle">
                <text x="82" y="49">Pay-as-you-go (0% commit)</text>
                <text x="230" y="49">Up to 75% off (1 or 3 yr)</text>
                <text x="378" y="49">Up to 90% off (Spare)</text>
                <text x="82" y="107">Up to 72% off ($/hr commit)</text>
                <text x="230" y="107">Full physical server</text>
                <text x="378" y="107">Single-tenant hardware</text>
            </g>
        </svg>`
    },
    {
        id: "m2-c5-2",
        module: "Module 2: Compute in the Cloud",
        section: "Concept 5: Amazon EC2 Pricing",
        front: "On-Demand Instances: How are you billed and when are they best used?",
        back: "• Billing: Pay only for the duration your instance runs (billed per hour or per second depending on instance type and OS) with no upfront payments or long-term commitments.\n• Best Use Cases: Getting started on AWS, testing and developing workloads, short-term spiky/unpredictable workloads, and establishing an average usage baseline."
    },
    {
        id: "m2-c5-3",
        module: "Module 2: Compute in the Cloud",
        section: "Concept 5: Amazon EC2 Pricing",
        front: "Savings Plans: How do they work, what services do they cover, and how much can you save?",
        back: "• Savings & Term: Save up to 72% off On-Demand rates by committing to a consistent amount of compute usage (measured in $/hour) over a 1-year or 3-year term.\n• Flexibility: Applies automatically across EC2 (regardless of instance family, size, OS, tenancy, or AWS Region) as well as AWS Fargate, AWS Lambda, and Amazon SageMaker AI.\n• Payment Options: All upfront, Partial upfront, or No upfront.",
        visual: `<div class="w-full max-w-md flex justify-center pt-1">
            <a href="https://docs.aws.amazon.com/savingsplans/latest/userguide/what-is-savings-plans.html" target="_blank" rel="noopener noreferrer" onclick="event.stopPropagation()" class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-amber-500/15 border border-amber-400/40 text-amber-300 hover:bg-amber-500/25 text-xs font-medium transition">
                AWS Docs: What are Savings Plans? ↗
            </a>
        </div>`
    },
    {
        id: "m2-c5-4",
        module: "Module 2: Compute in the Cloud",
        section: "Concept 5: Amazon EC2 Pricing",
        front: "Reserved Instances (RIs): When should you use them and what are the 3 payment options?",
        back: "• Best Use Cases: Steady-state workloads or applications with predictable usage.\n• Savings & Term: Up to 75% discount compared to On-Demand when committing to a 1-year or 3-year term.\n• 3 Payment Options:\n  1. All upfront (pay in full at commitment)\n  2. Partial upfront (pay a portion upfront, remainder over the term)\n  3. No upfront (pay nothing at the start)"
    },
    {
        id: "m2-c5-5",
        module: "Module 2: Compute in the Cloud",
        section: "Concept 5: Amazon EC2 Pricing",
        front: "How does 'Reserved Instance (RI) Flexibility' work?",
        back: "When you purchase a Regional RI, AWS automatically applies the discount across:\n• Instance Sizes: Applies to other instance sizes within the same instance family based on instance size footprint.\n• Multiple Availability Zones: Applies across multiple AZs within the Region for enhanced resource distribution and fault tolerance.",
        visual: `<div class="w-full max-w-md flex justify-center pt-1">
            <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/apply_ri.html" target="_blank" rel="noopener noreferrer" onclick="event.stopPropagation()" class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-teal-500/15 border border-teal-400/40 text-teal-300 hover:bg-teal-500/25 text-xs font-medium transition">
                AWS Docs: How Reserved Instance Discounts Apply ↗
            </a>
        </div>`
    },
    {
        id: "m2-c5-6",
        module: "Module 2: Compute in the Cloud",
        section: "Concept 5: Amazon EC2 Pricing",
        front: "Spot Instances: How much can you save and what is the main trade-off?",
        back: "• Savings: Up to 90% off On-Demand prices by using spare AWS EC2 capacity.\n• Trade-off (Interruption): AWS can reclaim the instance at any time when capacity is needed—giving you a 2-minute warning to save your progress and resume later.\n• Best Use Cases: Fault-tolerant, flexible, or stateless workloads that can handle interruptions (e.g., batch jobs, data analysis, background processing)."
    },
    {
        id: "m2-c5-7",
        module: "Module 2: Compute in the Cloud",
        section: "Concept 5: Amazon EC2 Pricing",
        front: "What is the key difference between Dedicated Hosts and Dedicated Instances?",
        back: "• Dedicated Hosts: Reserves an ENTIRE physical server for your exclusive use. Gives full visibility and control over instance placement and resource allocation—ideal for strict compliance or per-socket/per-core software licensing (e.g., Windows Server, SQL Server).\n• Dedicated Instances: Runs your instances on hardware isolated from other AWS accounts, but you do NOT choose which physical server they run on (no host-level placement control).",
        visual: `<svg viewBox="0 0 460 140" class="w-full max-w-md rounded-xl bg-slate-900/90 border border-slate-700 p-2">
            <rect width="460" height="140" rx="8" fill="#0f172a"/>
            <!-- Dedicated Host -->
            <rect x="28" y="14" width="180" height="92" rx="8" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/>
            <text x="118" y="32" fill="#7dd3fc" font-size="10.5" text-anchor="middle" font-weight="bold">Dedicated Host</text>
            <g fill="#0284c7" stroke="#bae6fd" stroke-width="1">
                <rect x="44" y="40" width="148" height="15" rx="3"/>
                <rect x="44" y="60" width="148" height="15" rx="3"/>
                <rect x="44" y="80" width="148" height="15" rx="3"/>
            </g>
            <text x="118" y="122" fill="#bae6fd" font-size="9" text-anchor="middle">Entire Server + Placement Control</text>
            <!-- Dedicated Instance -->
            <rect x="252" y="14" width="180" height="92" rx="8" fill="#1e293b" stroke="#64748b" stroke-width="1.5"/>
            <text x="342" y="32" fill="#e2e8f0" font-size="10.5" text-anchor="middle" font-weight="bold">Dedicated Instance</text>
            <rect x="268" y="40" width="148" height="15" rx="3" fill="#334155" stroke="#64748b"/>
            <rect x="268" y="60" width="148" height="15" rx="3" fill="#0284c7" stroke="#38bdf8" stroke-width="1.5"/>
            <rect x="268" y="80" width="148" height="15" rx="3" fill="#334155" stroke="#64748b"/>
            <text x="342" y="122" fill="#94a3b8" font-size="9" text-anchor="middle">Isolated Hardware (AWS Picks Host)</text>
        </svg>`
    },
    {
        id: "m2-c5-8",
        module: "Module 2: Compute in the Cloud",
        section: "Concept 5: Amazon EC2 Pricing",
        front: "Amazon EC2 Capacity Reservations: How do they work and when should you use them?",
        back: "• Purpose: Reserves guaranteed compute capacity in a specific Availability Zone for current or future business-critical workloads with strict capacity requirements.\n• Billing: Charged at the On-Demand rate whether the reserved capacity is used or not (you pay for the reservation, and only pay once for instances running inside it).",
        visual: `<div class="w-full max-w-md flex justify-center pt-1">
            <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-capacity-reservations.html" target="_blank" rel="noopener noreferrer" onclick="event.stopPropagation()" class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-indigo-500/15 border border-indigo-400/40 text-indigo-300 hover:bg-indigo-500/25 text-xs font-medium transition">
                AWS Docs: EC2 Capacity Reservations ↗
            </a>
        </div>`
    },
    {
        id: "m2-c5-9",
        module: "Module 2: Compute in the Cloud",
        section: "Concept 5: Amazon EC2 Pricing",
        front: "Quick Scenario Match: Which EC2 pricing option fits each workload?",
        back: "• Testing/short-term unknown usage → On-Demand\n• Consistent $/hr spend across EC2, Fargate & Lambda → Savings Plans\n• Steady 24/7 app in a specific Region for 1–3 yrs → Reserved Instances\n• Interruptible batch processing / big data → Spot Instances\n• Bring-your-own per-socket/core server license → Dedicated Hosts\n• Guaranteed AZ capacity for critical launch → Capacity Reservations"
    },


    // --- Concept 6: Scaling Amazon EC2 ---
    {
        id: "m2-c6-1",
        module: "Module 2: Compute in the Cloud",
        section: "Concept 6: Scaling Amazon EC2",
        front: "What is the difference between Scalability and Elasticity in AWS?",
        back: "• Scalability: A system's potential to grow over time to handle increased load by adding resources (focuses on long-term capacity planning).\n• Elasticity: The dynamic, on-demand adjustment of resources—automatically scaling out during periods of high demand and scaling in when demand decreases for optimal cost efficiency.",
        visual: `<svg viewBox="0 0 460 130" class="w-full max-w-md rounded-xl bg-slate-900/90 border border-slate-700 p-2">
            <rect width="460" height="130" rx="8" fill="#0f172a"/>
            <text x="230" y="18" fill="#5eead4" font-size="10" text-anchor="middle" font-weight="bold">Elasticity: Capacity Automatically Matches Fluctuating Demand</text>
            <line x1="35" y1="98" x2="430" y2="98" stroke="#475569" stroke-width="1.5"/>
            <line x1="35" y1="26" x2="35" y2="98" stroke="#475569" stroke-width="1.5"/>
            <path d="M35 98 Q75 45 105 70 T175 40 T245 75 T315 35 T385 80 T430 55 L430 98 Z" fill="#0ea5e9" fill-opacity="0.25" stroke="#38bdf8" stroke-width="2"/>
            <g fill="#ff9900" stroke="#fff" stroke-width="1.2">
                <circle cx="88" cy="58" r="4.5"/>
                <circle cx="155" cy="52" r="4.5"/>
                <circle cx="215" cy="68" r="4.5"/>
                <circle cx="305" cy="40" r="4.5"/>
                <circle cx="375" cy="76" r="4.5"/>
            </g>
            <text x="55" y="114" fill="#94a3b8" font-size="9" text-anchor="middle">12 AM</text>
            <text x="230" y="114" fill="#fcd34d" font-size="9" text-anchor="middle">Scale Out (Peak) &amp; Scale In (Quiet)</text>
            <text x="410" y="114" fill="#94a3b8" font-size="9" text-anchor="middle">12 PM</text>
        </svg>`
    },
    {
        id: "m2-c6-2",
        module: "Module 2: Compute in the Cloud",
        section: "Concept 6: Scaling Amazon EC2",
        front: "What is the difference between Scaling Up (Vertical) and Scaling Out (Horizontal)?",
        back: "• Scaling Up (Vertical Scaling): Adding more power (CPU, RAM) to an existing machine so the individual instance can do more work.\n• Scaling Out (Horizontal Scaling): Adding more EC2 instances to the pool so work can be processed in parallel—allowing independent scaling of front-end and back-end tiers.",
        visual: `<svg viewBox="0 0 460 135" class="w-full max-w-md rounded-xl bg-slate-900/90 border border-slate-700 p-2">
            <rect width="460" height="135" rx="8" fill="#0f172a"/>
            <!-- Scaling Up -->
            <rect x="20" y="14" width="195" height="106" rx="8" fill="#1e293b" stroke="#38bdf8" stroke-width="1.5"/>
            <text x="117" y="31" fill="#7dd3fc" font-size="10.5" text-anchor="middle" font-weight="bold">Scaling Up (Vertical)</text>
            <rect x="42" y="76" width="32" height="32" rx="5" fill="#ea580c" stroke="#fed7aa" stroke-width="1.2"/>
            <rect x="115" y="42" width="66" height="66" rx="7" fill="#0284c7" stroke="#bae6fd" stroke-width="1.5"/>
            <path d="M78 88 L110 64 M103 63 L110 64 L108 71" stroke="#2dd4bf" stroke-width="2" fill="none"/>
            <text x="148" y="79" fill="#fff" font-size="9.5" text-anchor="middle" font-weight="bold">Bigger VM</text>
            <!-- Scaling Out -->
            <rect x="245" y="14" width="195" height="106" rx="8" fill="#1e293b" stroke="#ff9900" stroke-width="1.5"/>
            <text x="342" y="31" fill="#fcd34d" font-size="10.5" text-anchor="middle" font-weight="bold">Scaling Out (Horizontal)</text>
            <g fill="#ea580c" stroke="#fed7aa" stroke-width="1.2">
                <rect x="265" y="44" width="32" height="28" rx="5"/>
                <rect x="307" y="44" width="32" height="28" rx="5"/>
                <rect x="265" y="80" width="32" height="28" rx="5"/>
                <rect x="307" y="80" width="32" height="28" rx="5"/>
            </g>
            <g fill="#334155" stroke="#94a3b8" stroke-dasharray="3 2" stroke-width="1.2">
                <rect x="362" y="44" width="32" height="28" rx="5"/>
                <rect x="362" y="80" width="32" height="28" rx="5"/>
            </g>
            <path d="M343 76 H358 M353 72 L358 76 L353 80" stroke="#4ade80" stroke-width="1.8" fill="none"/>
            <text x="415" y="79" fill="#86efac" font-size="8.5" text-anchor="middle" font-weight="bold">+More</text>
        </svg>`
    },
    {
        id: "m2-c6-3",
        module: "Module 2: Compute in the Cloud",
        section: "Concept 6: Scaling Amazon EC2",
        front: "Why should you deploy redundant EC2 instances across multiple Availability Zones (AZs)?",
        back: "Deploying redundant front-end and back-end instances across multiple AZs eliminates single points of failure—if an instance or an entire AZ has an issue, healthy instances in another AZ immediately handle the traffic with zero downtime."
    },
    {
        id: "m2-c6-4",
        module: "Module 2: Compute in the Cloud",
        section: "Concept 6: Scaling Amazon EC2",
        front: "What is Amazon EC2 Auto Scaling, and which AWS service triggers it with performance metrics?",
        back: "• Amazon EC2 Auto Scaling: Automatically launches new EC2 instances when demand rises and terminates idle instances when demand drops—so you maintain the exact desired capacity and pay only for instances you use.\n• Amazon CloudWatch: Collects and monitors instance performance, latency, and application metrics to trigger scaling actions automatically."
    },
    {
        id: "m2-c6-5",
        module: "Module 2: Compute in the Cloud",
        section: "Concept 6: Scaling Amazon EC2",
        front: "What are the two scaling approaches offered by Amazon EC2 Auto Scaling?",
        back: "1. Dynamic Scaling: Adjusts compute capacity in real time in response to immediate fluctuations in demand.\n2. Predictive Scaling: Preemptively schedules the right number of EC2 instances ahead of time based on anticipated or cyclical demand patterns."
    },
    {
        id: "m2-c6-6",
        module: "Module 2: Compute in the Cloud",
        section: "Concept 6: Scaling Amazon EC2",
        front: "What are the three key capacity settings of an EC2 Auto Scaling Group?",
        back: "1. Minimum Capacity: The lowest number of EC2 instances allowed (launches immediately when the group is created; ensures availability never drops below this floor).\n2. Desired Capacity: The ideal number of instances needed to handle current workload (defaults to Minimum if not specified).\n3. Maximum Capacity: The upper limit on instances that can be launched (prevents over-scaling and controls costs).",
        visual: `<svg viewBox="0 0 460 140" class="w-full max-w-md rounded-xl bg-slate-900/90 border border-slate-700 p-2">
            <rect width="460" height="140" rx="8" fill="#0f172a"/>
            <!-- Maximum Box -->
            <rect x="16" y="12" width="428" height="116" rx="8" fill="#1e293b" stroke="#38bdf8" stroke-dasharray="5 3" stroke-width="1.5"/>
            <text x="368" y="28" fill="#7dd3fc" font-size="9.5" font-weight="bold">Maximum (e.g., 12)</text>
            <!-- Desired Box -->
            <rect x="26" y="22" width="275" height="98" rx="7" fill="#0f172a" stroke="#2dd4bf" stroke-dasharray="4 2" stroke-width="1.5"/>
            <text x="218" y="37" fill="#5eead4" font-size="9.5" font-weight="bold">Desired (e.g., 6)</text>
            <!-- Minimum Box -->
            <rect x="36" y="34" width="155" height="78" rx="6" fill="#1e1b4b" stroke="#ff9900" stroke-width="1.5"/>
            <text x="113" y="48" fill="#fcd34d" font-size="9.5" text-anchor="middle" font-weight="bold">Minimum (e.g., 4)</text>
            <!-- Active Min Instances -->
            <g fill="#ea580c" stroke="#fed7aa" stroke-width="1">
                <rect x="52" y="56" width="50" height="20" rx="4"/><rect x="122" y="56" width="50" height="20" rx="4"/>
                <rect x="52" y="84" width="50" height="20" rx="4"/><rect x="122" y="84" width="50" height="20" rx="4"/>
            </g>
            <!-- Active Desired Instances -->
            <g fill="#0d9488" stroke="#99f6e4" stroke-width="1">
                <rect x="215" y="56" width="55" height="20" rx="4"/>
                <rect x="215" y="84" width="55" height="20" rx="4"/>
            </g>
            <!-- Max Headroom Instances -->
            <g fill="#334155" stroke="#64748b" stroke-dasharray="3 2" stroke-width="1">
                <rect x="322" y="56" width="48" height="20" rx="4"/><rect x="382" y="56" width="48" height="20" rx="4"/>
                <rect x="322" y="84" width="48" height="20" rx="4"/><rect x="382" y="84" width="48" height="20" rx="4"/>
            </g>
            <text x="376" y="114" fill="#94a3b8" font-size="8.5" text-anchor="middle">Scale-out headroom</text>
        </svg>`
    },




    // --- Concept 7: Directing Traffic with Elastic Load Balancing ---
    {
        id: "m2-c7-1",
        module: "Module 2: Compute in the Cloud",
        section: "Concept 7: Directing Traffic with Elastic Load Balancing",
        front: "What is Elastic Load Balancing (ELB), and why is it 'elastic'?",
        back: "• Elastic Load Balancing (ELB): A Regional, managed AWS service that automatically distributes incoming internal or external application traffic across multiple targets (such as EC2 instances) so no single instance is overwhelmed or sitting idle.\n• Why 'Elastic': Automatically scales up or down in response to traffic volume without adding to your hourly costs—and AWS handles patching, upgrades, failover, and maintenance.",
        visual: `<svg viewBox="0 0 460 130" class="w-full max-w-md rounded-xl bg-slate-900/90 border border-slate-700 p-2">
            <rect width="460" height="130" rx="8" fill="#0f172a"/>
            <rect x="18" y="42" width="95" height="46" rx="8" fill="#1e293b" stroke="#60a5fa" stroke-width="1.5"/>
            <text x="65" y="63" fill="#fff" font-size="10.5" text-anchor="middle" font-weight="bold">Incoming</text>
            <text x="65" y="77" fill="#93c5fd" font-size="9" text-anchor="middle">Traffic</text>
            <path d="M115 65 H155 M149 60 L155 65 L149 70" stroke="#38bdf8" stroke-width="2" fill="none"/>
            <rect x="160" y="34" width="110" height="62" rx="9" fill="#3b0764" stroke="#c084fc" stroke-width="1.8"/>
            <text x="215" y="61" fill="#fff" font-size="11" text-anchor="middle" font-weight="bold">ELB</text>
            <text x="215" y="76" fill="#e9d5ff" font-size="8.5" text-anchor="middle">Single Entry URL</text>
            <path d="M272 52 L322 28 M272 65 H322 M272 78 L322 102" stroke="#2dd4bf" stroke-width="1.8" fill="none"/>
            <g fill="#134e4a" stroke="#2dd4bf" stroke-width="1.3">
                <rect x="326" y="14" width="116" height="26" rx="6"/>
                <rect x="326" y="52" width="116" height="26" rx="6"/>
                <rect x="326" y="90" width="116" height="26" rx="6"/>
            </g>
            <g fill="#ccfbf1" font-size="9.5" text-anchor="middle" font-weight="600">
                <text x="384" y="31">EC2 Instance 1</text>
                <text x="384" y="69">EC2 Instance 2</text>
                <text x="384" y="107">EC2 Instance 3</text>
            </g>
        </svg>`
    },
    {
        id: "m2-c7-2",
        module: "Module 2: Compute in the Cloud",
        section: "Concept 7: Directing Traffic with Elastic Load Balancing",
        front: "How does ELB decouple multi-tier applications (e.g., frontend and backend tiers)?",
        back: "Without ELB, every frontend instance must track every backend instance's address whenever instances scale up or down. With ELB:\n• ELB sits between tiers as a single Regional URL.\n• Frontend instances send all requests to the ELB URL.\n• When new backend instances launch, they register with ELB automatically—allowing each tier to scale independently without notifying the other tier."
    },
    {
        id: "m2-c7-3",
        module: "Module 2: Compute in the Cloud",
        section: "Concept 7: Directing Traffic with Elastic Load Balancing",
        front: "What are the three main benefits of Elastic Load Balancing (ELB)?",
        back: "1. Efficient Traffic Distribution: Evenly spreads incoming requests across healthy instances so no single server gets overloaded.\n2. Automatic Scaling: Dynamically scales load balancing capacity up or down as traffic fluctuates.\n3. Simplified Management: AWS manages patching, upgrades, maintenance, and failover out of the box after a one-time configuration.",
        visual: `<svg viewBox="0 0 460 115" class="w-full max-w-md rounded-xl bg-slate-900/90 border border-slate-700 p-2">
            <rect width="460" height="115" rx="8" fill="#0f172a"/>
            <g fill="#1e293b" stroke="#2dd4bf" stroke-width="1.5">
                <rect x="16" y="18" width="132" height="78" rx="8"/>
                <rect x="164" y="18" width="132" height="78" rx="8" stroke="#ff9900"/>
                <rect x="312" y="18" width="132" height="78" rx="8" stroke="#818cf8"/>
            </g>
            <g fill="#fff" font-size="10" text-anchor="middle" font-weight="bold">
                <text x="82" y="45">1. Efficient Traffic</text><text x="82" y="58">Distribution</text>
                <text x="230" y="45">2. Automatic</text><text x="230" y="58">Scaling</text>
                <text x="378" y="45">3. Simplified</text><text x="378" y="58">Management</text>
            </g>
            <g fill="#94a3b8" font-size="8.5" text-anchor="middle">
                <text x="82" y="78">No overloaded servers</text>
                <text x="230" y="78">Matches traffic spikes</text>
                <text x="378" y="78">AWS handles patching</text>
            </g>
        </svg>`
    },
    {
        id: "m2-c7-4",
        module: "Module 2: Compute in the Cloud",
        section: "Concept 7: Directing Traffic with Elastic Load Balancing",
        front: "What are the 4 ELB routing methods and how does each route traffic?",
        back: "1. Round Robin: Distributes traffic evenly across all available servers in a cyclic order (1 → 2 → 3 → 1...).\n2. Least Connections: Routes traffic to the server with the fewest active connections to maintain a balanced load.\n3. IP Hash: Uses the client's IP address to consistently route traffic from that user to the same server.\n4. Least Response Time: Directs traffic to the server with the fastest response time (lowest latency).",
        visual: `<svg viewBox="0 0 460 135" class="w-full max-w-md rounded-xl bg-slate-900/90 border border-slate-700 p-2">
            <rect width="460" height="135" rx="8" fill="#0f172a"/>
            <g fill="#1e293b" stroke="#38bdf8" stroke-width="1.3">
                <rect x="14" y="14" width="208" height="48" rx="7"/>
                <rect x="238" y="14" width="208" height="48" rx="7" stroke="#2dd4bf"/>
                <rect x="14" y="72" width="208" height="48" rx="7" stroke="#818cf8"/>
                <rect x="238" y="72" width="208" height="48" rx="7" stroke="#ff9900"/>
            </g>
            <g fill="#fff" font-size="10.5" text-anchor="middle" font-weight="bold">
                <text x="118" y="34">1. Round Robin</text>
                <text x="342" y="34">2. Least Connections</text>
                <text x="118" y="92">3. IP Hash</text>
                <text x="342" y="92">4. Least Response Time</text>
            </g>
            <g fill="#94a3b8" font-size="8.5" text-anchor="middle">
                <text x="118" y="49">Cyclic turn-by-turn across servers</text>
                <text x="342" y="49">Server with fewest active requests</text>
                <text x="118" y="107">Sticky routing via client IP address</text>
                <text x="342" y="107">Fastest server (e.g., 35ms vs 185ms)</text>
            </g>
        </svg>`
    },
    {
        id: "m2-c7-5",
        module: "Module 2: Compute in the Cloud",
        section: "Concept 7: Directing Traffic with Elastic Load Balancing",
        front: "How do Elastic Load Balancing (ELB) and Amazon EC2 Auto Scaling work together?",
        back: "• Distinct Services Working in Tandem: ELB acts as the single point of contact for incoming traffic, while the Auto Scaling group adjusts the number of EC2 instances behind it.\n• Automatic Registration & Health Checks: As Auto Scaling launches new instances during traffic surges, ELB automatically distributes traffic to them—and stops sending traffic to overloaded or unhealthy instances.",
        visual: `<svg viewBox="0 0 460 140" class="w-full max-w-md rounded-xl bg-slate-900/90 border border-slate-700 p-2">
            <rect width="460" height="140" rx="8" fill="#0f172a"/>
            <!-- Users & ELB -->
            <rect x="14" y="46" width="66" height="48" rx="7" fill="#1e293b" stroke="#60a5fa" stroke-width="1.3"/>
            <text x="47" y="68" fill="#fff" font-size="9.5" text-anchor="middle" font-weight="bold">Patients</text>
            <text x="47" y="81" fill="#93c5fd" font-size="8" text-anchor="middle">Peak Traffic</text>
            <path d="M82 70 H108" stroke="#38bdf8" stroke-width="2"/>
            <rect x="110" y="42" width="76" height="56" rx="8" fill="#3b0764" stroke="#c084fc" stroke-width="1.6"/>
            <text x="148" y="68" fill="#fff" font-size="10.5" text-anchor="middle" font-weight="bold">ELB</text>
            <text x="148" y="81" fill="#e9d5ff" font-size="8" text-anchor="middle">Routes Load</text>
            <!-- ASG Box -->
            <rect x="208" y="12" width="238" height="116" rx="8" fill="#1e293b" stroke="#ff9900" stroke-dasharray="4 3" stroke-width="1.5"/>
            <text x="327" y="28" fill="#fcd34d" font-size="9.5" text-anchor="middle" font-weight="bold">Auto Scaling Group</text>
            <path d="M188 70 H218 M218 48 V94 M218 48 H232 M218 70 H232 M218 94 H232" stroke="#22c55e" stroke-width="1.6" fill="none"/>
            <path d="M218 94 V112 H232" stroke="#ef4444" stroke-width="1.6" stroke-dasharray="3 2" fill="none"/>
            <g fill="#14532d" stroke="#4ade80" stroke-width="1.2">
                <rect x="235" y="37" width="196" height="17" rx="4"/>
                <rect x="235" y="59" width="196" height="17" rx="4"/>
                <rect x="235" y="81" width="196" height="17" rx="4"/>
            </g>
            <rect x="235" y="103" width="196" height="17" rx="4" fill="#450a0a" stroke="#f87171" stroke-width="1.2"/>
            <g fill="#dcfce7" font-size="8.5" text-anchor="middle" font-weight="600">
                <text x="333" y="49">EC2 Instance 1 — Healthy ✓</text>
                <text x="333" y="71">EC2 Instance 2 — Healthy ✓</text>
                <text x="333" y="93">EC2 Instance 3 — Scaled Out ✓</text>
                <text x="333" y="115" fill="#fecaca">EC2 Instance 4 — Unhealthy ✕ (Traffic Blocked)</text>
            </g>
        </svg>`
    },
    {
        id: "m2-c7-6",
        module: "Module 2: Compute in the Cloud",
        section: "Concept 7: Directing Traffic with Elastic Load Balancing",
        front: "Healthcare Portal Use Case: How do ELB and Auto Scaling handle daily patient traffic?",
        back: "1. Low-Demand (Early Morning): Auto Scaling keeps minimal web servers running to match low appointment/record traffic; ELB distributes requests across them.\n2. High-Demand (Peak Hours): Auto Scaling automatically launches additional EC2 instances to handle the surge.\n3. Load Balancing & Resilience: ELB routes new requests to less busy servers and avoids unhealthy instances so patients never experience timeouts."
    },



    // --- Concept 8: Messaging and Queuing (Expanded 14-Card Deck) ---
    {
        id: "m2-c8-1",
        module: "Module 2: Compute in the Cloud",
        section: "Concept 8: Messaging and Queuing",
        front: "Coffee Shop Analogy: What problem happens when a cashier hands orders directly to a barista?",
        back: "• Tight Synchronization Required: The process only works if both the cashier and barista are available at the exact same moment.\n• Bottlenecks & Dropped Orders: If the barista is busy or on break, the cashier is blocked from serving the next customer, causing slowdowns and dropped orders.",
        visual: `<svg viewBox="0 0 460 115" class="w-full max-w-md rounded-xl bg-slate-900/90 border border-slate-700 p-2">
            <rect width="460" height="115" rx="8" fill="#0f172a"/>
            <rect x="24" y="26" width="130" height="62" rx="8" fill="#1e293b" stroke="#38bdf8" stroke-width="1.5"/>
            <text x="89" y="53" fill="#fff" font-size="11" text-anchor="middle" font-weight="bold">Cashier</text>
            <text x="89" y="68" fill="#93c5fd" font-size="8.5" text-anchor="middle">Stuck Waiting</text>
            <path d="M158 57 H296" stroke="#ef4444" stroke-width="2" stroke-dasharray="5 3"/>
            <circle cx="227" cy="57" r="13" fill="#450a0a" stroke="#ef4444" stroke-width="1.5"/>
            <text x="227" y="61" fill="#fca5a5" font-size="11" text-anchor="middle" font-weight="bold">✕</text>
            <rect x="302" y="26" width="134" height="62" rx="8" fill="#1e293b" stroke="#ef4444" stroke-width="1.5"/>
            <text x="369" y="53" fill="#fff" font-size="11" text-anchor="middle" font-weight="bold">Barista</text>
            <text x="369" y="68" fill="#fca5a5" font-size="8.5" text-anchor="middle">Busy / On Break</text>
            <text x="230" y="104" fill="#f87171" font-size="8.5" text-anchor="middle">Direct handoff = tightly coupled bottleneck</text>
        </svg>`
    },
    {
        id: "m2-c8-2",
        module: "Module 2: Compute in the Cloud",
        section: "Concept 8: Messaging and Queuing",
        front: "Coffee Shop Analogy: How does an 'order board' solve the cashier-to-barista bottleneck?",
        back: "• Introducing a Buffer (Queue): Instead of handing orders directly to the barista, the cashier posts orders onto an order board.\n• Independent Pace: The cashier immediately serves the next customer without waiting, and the barista pulls orders from the board as soon as they are ready—preventing dropped orders.",
        visual: `<svg viewBox="0 0 460 115" class="w-full max-w-md rounded-xl bg-slate-900/90 border border-slate-700 p-2">
            <rect width="460" height="115" rx="8" fill="#0f172a"/>
            <rect x="18" y="26" width="110" height="62" rx="8" fill="#1e293b" stroke="#38bdf8" stroke-width="1.5"/>
            <text x="73" y="53" fill="#fff" font-size="10.5" text-anchor="middle" font-weight="bold">Cashier</text>
            <text x="73" y="68" fill="#93c5fd" font-size="8.5" text-anchor="middle">Posts Orders</text>
            <path d="M130 57 H168 M162 52 L168 57 L162 62" stroke="#38bdf8" stroke-width="2" fill="none"/>
            <rect x="172" y="22" width="116" height="70" rx="8" fill="#312e81" stroke="#818cf8" stroke-width="1.6"/>
            <text x="230" y="48" fill="#fff" font-size="10.5" text-anchor="middle" font-weight="bold">Order Board</text>
            <text x="230" y="63" fill="#c7d2fe" font-size="8.5" text-anchor="middle">(Message Queue)</text>
            <text x="230" y="77" fill="#a5b4fc" font-size="8" text-anchor="middle">Holds Orders Safely</text>
            <path d="M290 57 H328 M322 52 L328 57 L322 62" stroke="#4ade80" stroke-width="2" fill="none"/>
            <rect x="332" y="26" width="110" height="62" rx="8" fill="#1e293b" stroke="#4ade80" stroke-width="1.5"/>
            <text x="387" y="53" fill="#fff" font-size="10.5" text-anchor="middle" font-weight="bold">Barista</text>
            <text x="387" y="68" fill="#86efac" font-size="8.5" text-anchor="middle">Pulls When Ready</text>
            <text x="230" y="106" fill="#86efac" font-size="8.5" text-anchor="middle">Decoupled buffer eliminates slowdowns and lost orders</text>
        </svg>`
    },
    {
        id: "m2-c8-3",
        module: "Module 2: Compute in the Cloud",
        section: "Concept 8: Messaging and Queuing",
        front: "What is a 'Tightly Coupled' architecture, and what is its hallmark risk?",
        back: "• Definition: An architecture where software components communicate directly with one another with no buffer in between.\n• Hallmark Risk (Cascading Failures): If Application B fails or stops accepting requests, Application A immediately experiences errors—potentially bringing down the entire system."
    },
    {
        id: "m2-c8-4",
        module: "Module 2: Compute in the Cloud",
        section: "Concept 8: Messaging and Queuing",
        front: "What is a 'Loosely Coupled' architecture, and why is it an AWS best practice?",
        back: "• Definition: An architecture where components are separated by a buffer (such as a message queue) instead of communicating directly.\n• Fault Isolation: If Application B fails, Application A continues sending messages into the queue without disruption. Once Application B recovers, it processes the queued messages—preventing cascading failures."
    },
    {
        id: "m2-c8-5",
        module: "Module 2: Compute in the Cloud",
        section: "Concept 8: Messaging and Queuing",
        front: "Monolithic Applications vs. Microservices Architecture: How do they differ?",
        back: "• Monolithic Applications: Traditional single-service design where database logic, web servers, UI, and business logic (Orders, Inventory, Payments, Shipping) are tightly coupled—one component failure can crash the entire app.\n• Microservices Architecture: Breaks the app into multiple separate, loosely coupled services—if one service fails, the others keep functioning normally.",
        visual: `<svg viewBox="0 0 460 135" class="w-full max-w-md rounded-xl bg-slate-900/90 border border-slate-700 p-2">
            <rect width="460" height="135" rx="8" fill="#0f172a"/>
            <!-- Monolithic -->
            <rect x="14" y="14" width="206" height="106" rx="8" fill="#1e293b" stroke="#f87171" stroke-width="1.5"/>
            <text x="117" y="31" fill="#fca5a5" font-size="10" text-anchor="middle" font-weight="bold">Monolithic Service</text>
            <g fill="#450a0a" stroke="#f87171" stroke-width="1.1">
                <rect x="28" y="40" width="84" height="24" rx="4"/><rect x="122" y="40" width="84" height="24" rx="4"/>
                <rect x="28" y="70" width="84" height="24" rx="4"/><rect x="122" y="70" width="84" height="24" rx="4"/>
            </g>
            <g fill="#fee2e2" font-size="9" text-anchor="middle">
                <text x="70" y="55">Orders</text><text x="164" y="55">Inventory</text>
                <text x="70" y="85">Payments</text><text x="164" y="85">Shipping</text>
            </g>
            <text x="117" y="110" fill="#f87171" font-size="8.5" text-anchor="middle">Single unit — failure impacts all</text>
            <!-- Microservices -->
            <rect x="240" y="14" width="206" height="106" rx="8" fill="#1e293b" stroke="#4ade80" stroke-width="1.5"/>
            <text x="343" y="31" fill="#86efac" font-size="10" text-anchor="middle" font-weight="bold">Microservices</text>
            <g fill="#14532d" stroke="#4ade80" stroke-width="1.1">
                <rect x="254" y="40" width="76" height="24" rx="4"/><rect x="356" y="40" width="76" height="24" rx="4"/>
                <rect x="254" y="70" width="76" height="24" rx="4"/><rect x="356" y="70" width="76" height="24" rx="4"/>
            </g>
            <line x1="330" y1="52" x2="356" y2="52" stroke="#22c55e" stroke-width="1.5"/>
            <line x1="330" y1="82" x2="356" y2="82" stroke="#22c55e" stroke-width="1.5"/>
            <line x1="292" y1="64" x2="292" y2="70" stroke="#22c55e" stroke-width="1.5"/>
            <line x1="394" y1="64" x2="394" y2="70" stroke="#22c55e" stroke-width="1.5"/>
            <g fill="#dcfce7" font-size="9" text-anchor="middle">
                <text x="292" y="55">Orders</text><text x="394" y="55">Inventory</text>
                <text x="292" y="85">Payments</text><text x="394" y="85">Shipping</text>
            </g>
            <text x="343" y="110" fill="#86efac" font-size="8.5" text-anchor="middle">Independent services — resilient</text>
        </svg>`
    },
    {
        id: "m2-c8-6",
        module: "Module 2: Compute in the Cloud",
        section: "Concept 8: Messaging and Queuing",
        front: "What is Amazon Simple Queue Service (Amazon SQS) and what is a 'payload'?",
        back: "• Amazon SQS: A fully managed message queuing service that lets you send, store, and receive messages between software components at any volume—without losing messages or requiring consumers to be online simultaneously.\n• Payload: The actual data contained inside a message (for example, a customer's name, coffee order, and order timestamp)."
    },
    {
        id: "m2-c8-7",
        module: "Module 2: Compute in the Cloud",
        section: "Concept 8: Messaging and Queuing",
        front: "What is the 4-step lifecycle of a message in Amazon SQS?",
        back: "1. Send: A producer application places a message into an SQS queue.\n2. Store: SQS reliably buffers the message in the automatically scaling queue until a consumer is ready.\n3. Retrieve & Process: A consumer service pulls the message from the queue and processes it.\n4. Remove: Once processed, the consumer deletes the message from the queue so it isn't processed twice."
    },
    {
        id: "m2-c8-8",
        module: "Module 2: Compute in the Cloud",
        section: "Concept 8: Messaging and Queuing",
        front: "Amazon SQS Use Case: How does an SQS queue solve a customer support ticket bottleneck?",
        back: "• The Challenge: Support agents assign tickets directly to technical specialists; if a specialist is busy or unavailable, agents are stuck waiting and customer wait times spike.\n• The SQS Solution: Support agents place incoming tickets into an SQS queue backlog and immediately assist new customers. Technical specialists pull and resolve tickets from the queue at their own pace.",
        visual: `<svg viewBox="0 0 460 125" class="w-full max-w-md rounded-xl bg-slate-900/90 border border-slate-700 p-2">
            <rect width="460" height="125" rx="8" fill="#0f172a"/>
            <rect x="16" y="34" width="115" height="56" rx="7" fill="#1e293b" stroke="#38bdf8" stroke-width="1.5"/>
            <text x="73" y="59" fill="#fff" font-size="10" text-anchor="middle" font-weight="bold">Support Agent</text>
            <text x="73" y="73" fill="#93c5fd" font-size="8.5" text-anchor="middle">Adds Ticket to Queue</text>
            <path d="M133 62 H165 M159 57 L165 62 L159 67" stroke="#38bdf8" stroke-width="2" fill="none"/>
            <rect x="168" y="28" width="124" height="68" rx="8" fill="#3b0764" stroke="#e879f9" stroke-width="1.6"/>
            <text x="230" y="48" fill="#f5d0fe" font-size="10" text-anchor="middle" font-weight="bold">SQS Ticket Queue</text>
            <g fill="#701a75" stroke="#f0abfc" stroke-width="1">
                <rect x="180" y="56" width="28" height="28" rx="4"/>
                <rect x="216" y="56" width="28" height="28" rx="4"/>
                <rect x="252" y="56" width="28" height="28" rx="4"/>
            </g>
            <g fill="#fae8ff" font-size="7.5" text-anchor="middle">
                <text x="194" y="73">Tkt 1</text><text x="230" y="73">Tkt 2</text><text x="266" y="73">Tkt 3</text>
            </g>
            <path d="M294 62 H326 M320 57 L326 62 L320 67" stroke="#4ade80" stroke-width="2" fill="none"/>
            <rect x="329" y="34" width="115" height="56" rx="7" fill="#1e293b" stroke="#4ade80" stroke-width="1.5"/>
            <text x="386" y="59" fill="#fff" font-size="10" text-anchor="middle" font-weight="bold">Tech Specialist</text>
            <text x="386" y="73" fill="#86efac" font-size="8.5" text-anchor="middle">Pulls &amp; Resolves</text>
            <text x="230" y="114" fill="#94a3b8" font-size="8.5" text-anchor="middle">No delays or dropped tickets even during high support volume</text>
        </svg>`
    },
    {
        id: "m2-c8-9",
        module: "Module 2: Compute in the Cloud",
        section: "Concept 8: Messaging and Queuing",
        front: "What is Amazon Simple Notification Service (Amazon SNS), and how does it differ from SQS?",
        back: "• Publish-Subscribe (Pub/Sub): Publishers send messages to an SNS topic, which immediately pushes (fans out) messages to all subscribed endpoints.\n• Subscribers: Web servers, AWS Lambda functions, SQS queues, email addresses, SMS text messages, and mobile push notifications.\n• Key Difference vs. SQS: SQS holds messages in a queue until polled; SNS delivers notifications immediately (like a barista calling out an order)."
    },
    {
        id: "m2-c8-10",
        module: "Module 2: Compute in the Cloud",
        section: "Concept 8: Messaging and Queuing",
        front: "Amazon SNS Use Case: What are the 3 steps to replace mass emails with tailored customer alerts?",
        back: "1. Segment the Communication: Create separate SNS topics for each area of interest (New Products, Special Offers, Upcoming Events).\n2. Let Customers Choose Topics: Customers subscribe only to the specific topics they care about.\n3. Send Tailored Notifications: SNS promptly delivers personalized updates only to subscribers of each topic—improving relevance and customer engagement.",
        visual: `<svg viewBox="0 0 460 125" class="w-full max-w-md rounded-xl bg-slate-900/90 border border-slate-700 p-2">
            <rect width="460" height="125" rx="8" fill="#0f172a"/>
            <rect x="14" y="40" width="96" height="44" rx="7" fill="#1e293b" stroke="#ff9900" stroke-width="1.5"/>
            <text x="62" y="60" fill="#fff" font-size="10" text-anchor="middle" font-weight="bold">Publisher</text>
            <text x="62" y="73" fill="#fcd34d" font-size="8.5" text-anchor="middle">Sends Update</text>
            <path d="M112 54 L152 30 M112 62 H152 M112 70 L152 94" stroke="#ff9900" stroke-width="1.6" fill="none"/>
            <g fill="#312e81" stroke="#818cf8" stroke-width="1.3">
                <rect x="155" y="14" width="130" height="26" rx="6"/>
                <rect x="155" y="49" width="130" height="26" rx="6"/>
                <rect x="155" y="84" width="130" height="26" rx="6"/>
            </g>
            <g fill="#e0e7ff" font-size="9" text-anchor="middle" font-weight="600">
                <text x="220" y="31">1. New Products Topic</text>
                <text x="220" y="66">2. Special Offers Topic</text>
                <text x="220" y="101">3. Events Topic</text>
            </g>
            <path d="M287 27 H324 M287 62 H324 M287 97 H324" stroke="#2dd4bf" stroke-width="1.6"/>
            <g fill="#134e4a" stroke="#2dd4bf" stroke-width="1.2">
                <rect x="327" y="14" width="118" height="26" rx="6"/>
                <rect x="327" y="49" width="118" height="26" rx="6"/>
                <rect x="327" y="84" width="118" height="26" rx="6"/>
            </g>
            <g fill="#ccfbf1" font-size="8.5" text-anchor="middle">
                <text x="386" y="31">Opt-in Subscribers</text>
                <text x="386" y="66">Opt-in Subscribers</text>
                <text x="386" y="101">Opt-in Subscribers</text>
            </g>
        </svg>`
    },
    {
        id: "m2-c8-11",
        module: "Module 2: Compute in the Cloud",
        section: "Concept 8: Messaging and Queuing",
        front: "What is Amazon EventBridge and what core capabilities does it provide?",
        back: "• Purpose: A serverless event bus service that connects application components using real-time events to build scalable, event-driven architectures.\n• Event Sources: Custom applications, AWS services, and third-party SaaS software.\n• Core Capabilities: Receives, filters, transforms, and routes events—and buffers events if a target service temporarily fails until it becomes available again."
    },
    {
        id: "m2-c8-12",
        module: "Module 2: Compute in the Cloud",
        section: "Concept 8: Messaging and Queuing",
        front: "Amazon EventBridge Use Case: What 4 steps happen when a customer places a food delivery order?",
        back: "EventBridge routes the order event across four independent microservices:\n1. Payment Processing: Verifies and processes the customer's payment.\n2. Restaurant Notification: Alerts the restaurant to start preparing the meal.\n3. Inventory Management: Checks whether ingredients are available.\n4. Delivery Dispatch: Notifies a delivery driver to pick up and deliver the meal.",
        visual: `<svg viewBox="0 0 460 120" class="w-full max-w-md rounded-xl bg-slate-900/90 border border-slate-700 p-2">
            <rect width="460" height="120" rx="8" fill="#0f172a"/>
            <text x="230" y="18" fill="#f472b6" font-size="10" text-anchor="middle" font-weight="bold">EventBridge Food Delivery Order Workflow</text>
            <g fill="#1e293b" stroke="#ec4899" stroke-width="1.3">
                <rect x="14" y="30" width="98" height="66" rx="7"/>
                <rect x="125" y="30" width="98" height="66" rx="7" stroke="#22c55e"/>
                <rect x="236" y="30" width="98" height="66" rx="7" stroke="#38bdf8"/>
                <rect x="347" y="30" width="99" height="66" rx="7" stroke="#2dd4bf"/>
            </g>
            <path d="M112 63 H125 M223 63 H236 M334 63 H347" stroke="#94a3b8" stroke-width="1.6"/>
            <g fill="#fff" font-size="9.5" text-anchor="middle" font-weight="bold">
                <text x="63" y="53">1. Payment</text><text x="63" y="66">Processing</text>
                <text x="174" y="53">2. Restaurant</text><text x="174" y="66">Notification</text>
                <text x="285" y="53">3. Inventory</text><text x="285" y="66">Management</text>
                <text x="396" y="53">4. Delivery</text><text x="396" y="66">Dispatch</text>
            </g>
            <g fill="#94a3b8" font-size="8" text-anchor="middle">
                <text x="63" y="83">Verify charge</text>
                <text x="174" y="83">Start cooking</text>
                <text x="285" y="83">Check stock</text>
                <text x="396" y="83">Assign driver</text>
            </g>
        </svg>`
    },
    {
        id: "m2-c8-13",
        module: "Module 2: Compute in the Cloud",
        section: "Concept 8: Messaging and Queuing",
        front: "How does EventBridge handle peak traffic or a service outage in the food delivery example?",
        back: "• Peak Traffic Handling: Scales automatically to route high volumes of order events while allowing each service (payment, restaurant, inventory, delivery) to work independently.\n• Outage Resilience: If one downstream service fails, EventBridge stores the event and delivers it as soon as that service recovers."
    },
    {
        id: "m2-c8-14",
        module: "Module 2: Compute in the Cloud",
        section: "Concept 8: Messaging and Queuing",
        front: "Quick Comparison: Amazon SQS vs. Amazon SNS vs. Amazon EventBridge",
        back: "• Amazon SQS (Message Queue): Buffers messages in a queue until a consumer retrieves, processes, and deletes them.\n• Amazon SNS (Pub/Sub Fan-Out): Immediately pushes messages from a topic to multiple subscribers (Lambda, SQS, HTTP, SMS, email, mobile push).\n• Amazon EventBridge (Serverless Event Bus): Receives, filters, transforms, and routes events between custom apps, AWS services, and third-party SaaS."
    },


    // --- Module 2 Summary & Resources ---
    {
        id: "m2-sum-1",
        module: "Module 2: Compute in the Cloud",
        section: "Module Summary & Resources",
        front: "Module 2 Recap: How do EC2, Auto Scaling, ELB, SQS, and SNS work together in a cloud architecture?",
        back: "• Amazon EC2: Runs scalable virtual servers tailored by instance family, AMI, and pricing model.\n• Elastic Load Balancing (ELB): Distributes incoming traffic evenly across healthy instances.\n• Amazon EC2 Auto Scaling: Dynamically adds or removes EC2 instances based on demand.\n• Amazon SQS & SNS: Decouple application tiers using durable message queues (SQS) and instant pub/sub notifications (SNS).",
        visual: `<svg viewBox="0 0 460 135" class="w-full max-w-md rounded-xl bg-slate-900/90 border border-slate-700 p-2">
            <rect width="460" height="135" rx="8" fill="#0f172a"/>
            <text x="230" y="17" fill="#fcd34d" font-size="10" text-anchor="middle" font-weight="bold">Module 2 Compute Architecture Blueprint</text>
            <rect x="14" y="46" width="76" height="44" rx="7" fill="#3b0764" stroke="#c084fc" stroke-width="1.4"/>
            <text x="52" y="66" fill="#fff" font-size="10" text-anchor="middle" font-weight="bold">ELB</text>
            <text x="52" y="79" fill="#e9d5ff" font-size="8" text-anchor="middle">Routes Traffic</text>
            <path d="M92 68 H116" stroke="#38bdf8" stroke-width="1.8"/>
            <rect x="118" y="30" width="128" height="76" rx="8" fill="#1e293b" stroke="#ff9900" stroke-dasharray="4 2" stroke-width="1.5"/>
            <text x="182" y="45" fill="#fcd34d" font-size="8.5" text-anchor="middle" font-weight="bold">EC2 Auto Scaling</text>
            <rect x="130" y="53" width="46" height="42" rx="5" fill="#ea580c" stroke="#fed7aa" stroke-width="1"/>
            <rect x="188" y="53" width="46" height="42" rx="5" fill="#ea580c" stroke="#fed7aa" stroke-width="1"/>
            <text x="153" y="77" fill="#fff" font-size="9" text-anchor="middle" font-weight="bold">EC2</text>
            <text x="211" y="77" fill="#fff" font-size="9" text-anchor="middle" font-weight="bold">EC2</text>
            <path d="M248 54 L282 40 M248 82 L282 96" stroke="#2dd4bf" stroke-width="1.6" fill="none"/>
            <rect x="285" y="26" width="160" height="34" rx="6" fill="#312e81" stroke="#818cf8" stroke-width="1.3"/>
            <text x="365" y="41" fill="#fff" font-size="9.5" text-anchor="middle" font-weight="bold">Amazon SQS</text>
            <text x="365" y="53" fill="#c7d2fe" font-size="8" text-anchor="middle">Decoupled Message Queuing</text>
            <rect x="285" y="74" width="160" height="34" rx="6" fill="#134e4a" stroke="#2dd4bf" stroke-width="1.3"/>
            <text x="365" y="89" fill="#fff" font-size="9.5" text-anchor="middle" font-weight="bold">Amazon SNS</text>
            <text x="365" y="101" fill="#ccfbf1" font-size="8" text-anchor="middle">Pub/Sub Push, SMS &amp; Email</text>
        </svg>`
    },
    {
        id: "m2-sum-2",
        module: "Module 2: Compute in the Cloud",
        section: "Module Summary & Resources",
        front: "Official AWS Resources: General Compute Overviews, Blog & Hands-On Tutorials",
        back: "• Compute on AWS: Overview of AWS cloud computing services.\n• AWS Compute Blog: Updates, tutorials, and best practices for EC2, Lambda, and ECS.\n• AWS Compute Services Whitepaper: In-depth introduction to AWS compute services.\n• Hands-On Tutorials: Practical step-by-step labs for beginners.",
        visual: `<div class="w-full max-w-md grid grid-cols-2 gap-2 pt-1">
            <a href="https://aws.amazon.com/products/compute" target="_blank" rel="noopener noreferrer" onclick="event.stopPropagation()" class="px-2.5 py-1.5 rounded-lg bg-slate-800/90 border border-amber-400/40 text-amber-300 hover:bg-amber-500/20 text-xs font-medium text-center transition">Compute on AWS ↗</a>
            <a href="https://aws.amazon.com/blogs/compute/" target="_blank" rel="noopener noreferrer" onclick="event.stopPropagation()" class="px-2.5 py-1.5 rounded-lg bg-slate-800/90 border border-amber-400/40 text-amber-300 hover:bg-amber-500/20 text-xs font-medium text-center transition">AWS Compute Blog ↗</a>
            <a href="https://docs.aws.amazon.com/whitepapers/latest/aws-overview/compute-services.html" target="_blank" rel="noopener noreferrer" onclick="event.stopPropagation()" class="px-2.5 py-1.5 rounded-lg bg-slate-800/90 border border-sky-400/40 text-sky-300 hover:bg-sky-500/20 text-xs font-medium text-center transition">Compute Whitepaper ↗</a>
            <a href="https://aws.amazon.com/getting-started/hands-on/?awsf.getting-started-category=category%23compute&awsf.getting-started-content-type=content-type%23hands-on" target="_blank" rel="noopener noreferrer" onclick="event.stopPropagation()" class="px-2.5 py-1.5 rounded-lg bg-slate-800/90 border border-emerald-400/40 text-emerald-300 hover:bg-emerald-500/20 text-xs font-medium text-center transition">Hands-On Tutorials ↗</a>
        </div>`
    },
    {
        id: "m2-sum-3",
        module: "Module 2: Compute in the Cloud",
        section: "Module Summary & Resources",
        front: "Official AWS Resources: Amazon EC2, Instance Types, Pricing & Auto Scaling",
        back: "• Amazon EC2: Virtual servers in the cloud with flexible compute capacity.\n• Amazon EC2 Instance Types: Detailed specs and use cases across compute, memory, and storage families.\n• Amazon EC2 Pricing: Guide to On-Demand, Savings Plans, Reserved, Spot, and Dedicated options.\n• Amazon EC2 Auto Scaling: Automatic instance fleet scaling for availability and cost efficiency.",
        visual: `<div class="w-full max-w-md grid grid-cols-2 gap-2 pt-1">
            <a href="https://aws.amazon.com/ec2/" target="_blank" rel="noopener noreferrer" onclick="event.stopPropagation()" class="px-2.5 py-1.5 rounded-lg bg-slate-800/90 border border-amber-400/40 text-amber-300 hover:bg-amber-500/20 text-xs font-medium text-center transition">Amazon EC2 ↗</a>
            <a href="https://aws.amazon.com/ec2/instance-types/" target="_blank" rel="noopener noreferrer" onclick="event.stopPropagation()" class="px-2.5 py-1.5 rounded-lg bg-slate-800/90 border border-sky-400/40 text-sky-300 hover:bg-sky-500/20 text-xs font-medium text-center transition">EC2 Instance Types ↗</a>
            <a href="https://aws.amazon.com/ec2/pricing/" target="_blank" rel="noopener noreferrer" onclick="event.stopPropagation()" class="px-2.5 py-1.5 rounded-lg bg-slate-800/90 border border-teal-400/40 text-teal-300 hover:bg-teal-500/20 text-xs font-medium text-center transition">EC2 Pricing Guide ↗</a>
            <a href="https://aws.amazon.com/ec2/autoscaling/" target="_blank" rel="noopener noreferrer" onclick="event.stopPropagation()" class="px-2.5 py-1.5 rounded-lg bg-slate-800/90 border border-indigo-400/40 text-indigo-300 hover:bg-indigo-500/20 text-xs font-medium text-center transition">EC2 Auto Scaling ↗</a>
        </div>`
    },
    {
        id: "m2-sum-4",
        module: "Module 2: Compute in the Cloud",
        section: "Module Summary & Resources",
        front: "Official AWS Resources: Elastic Load Balancing (ELB), Amazon SNS & Amazon SQS",
        back: "• Elastic Load Balancing (ELB): Distributes incoming traffic across multiple EC2 instances for high availability and fault tolerance.\n• Amazon Simple Notification Service (SNS): Pub/sub messaging for SMS, email, mobile push, and application alerts.\n• Amazon Simple Queue Service (SQS): Decouples components through durable message queuing.",
        visual: `<div class="w-full max-w-md flex flex-wrap justify-center gap-2 pt-1">
            <a href="https://aws.amazon.com/elasticloadbalancing/" target="_blank" rel="noopener noreferrer" onclick="event.stopPropagation()" class="px-3 py-1.5 rounded-lg bg-slate-800/90 border border-purple-400/40 text-purple-300 hover:bg-purple-500/20 text-xs font-medium transition">Elastic Load Balancing ↗</a>
            <a href="https://aws.amazon.com/sns/" target="_blank" rel="noopener noreferrer" onclick="event.stopPropagation()" class="px-3 py-1.5 rounded-lg bg-slate-800/90 border border-pink-400/40 text-pink-300 hover:bg-pink-500/20 text-xs font-medium transition">Amazon SNS ↗</a>
            <a href="https://aws.amazon.com/sqs/" target="_blank" rel="noopener noreferrer" onclick="event.stopPropagation()" class="px-3 py-1.5 rounded-lg bg-slate-800/90 border border-fuchsia-400/40 text-fuchsia-300 hover:bg-fuchsia-500/20 text-xs font-medium transition">Amazon SQS ↗</a>
        </div>`
    }










];