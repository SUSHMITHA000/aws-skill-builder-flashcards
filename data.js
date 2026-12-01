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
    }
];