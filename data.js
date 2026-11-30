// =========================================================================
// FLASHCARDS DATA STORE
// Add new modules below by appending objects with { id, module, front, back }
// =========================================================================
const FLASHCARDS_DATA = [
    // --- Module 1: Cloud Computing Basics ---
    {
        id: "m1-1",
        module: "Module 1: Cloud Computing Basics",
        front: "What is the four-part definition of cloud computing?",
        back: "On-demand delivery of IT resources over the internet with pay-as-you-go pricing."
    },
    {
        id: "m1-2",
        module: "Module 1: Cloud Computing Basics",
        front: "In cloud computing, what does 'on-demand delivery' mean?",
        back: "Customers can access computing resources (such as storage or compute power) within seconds and as needed, scaling usage up or down based on current requirements without lengthy provisioning processes."
    },
    {
        id: "m1-3",
        module: "Module 1: Cloud Computing Basics",
        front: "What are examples of 'IT resources' available in cloud computing?",
        back: "Servers, storage solutions, databases, networking components, and artificial intelligence and machine learning (AI/ML) tools used to build, deploy, and manage applications and services."
    },
    {
        id: "m1-4",
        module: "Module 1: Cloud Computing Basics",
        front: "What is the significance of delivering cloud resources 'over the internet'?",
        back: "The internet acts as a conduit allowing users to access and use IT resources remotely through web-based services from anywhere in the world, rather than maintaining local hardware or software."
    },
    {
        id: "m1-5",
        module: "Module 1: Cloud Computing Basics",
        front: "How does 'pay-as-you-go pricing' work in cloud computing?",
        back: "It is a usage-based model where users pay only for the resources they actually consume instead of committing to fixed, long-term contracts—providing cost efficiency and financial flexibility."
    },
    {
        id: "m1-6",
        module: "Module 1: Cloud Computing Basics",
        front: "What are the three main cloud deployment types?",
        back: "1. Cloud-based deployment\n2. On-premises deployment\n3. Hybrid deployment"
    },
    {
        id: "m1-7",
        module: "Module 1: Cloud Computing Basics",
        front: "Cloud-based Deployment: How does it work & what are the options?",
        back: "All parts of an application run in the cloud. You can:\n• Migrate existing resources to the cloud\n• Design & build new apps directly in the cloud\n• Use a combination of both (e.g., migrating data to the cloud and building virtual servers, databases, and networking around it)."
    },
    {
        id: "m1-8",
        module: "Module 1: Cloud Computing Basics",
        front: "On-premises Deployment: When is it used & what are its trade-offs?",
        back: "Deploying resources locally using virtualization and resource management tools (similar to legacy IT infrastructure).\n• Trade-off: Lacks most cloud computing benefits.\n• Why use it: Provides dedicated resources and low latency."
    },
    {
        id: "m1-9",
        module: "Module 1: Cloud Computing Basics",
        front: "Hybrid Deployment: When is it ideal & what else counts as hybrid?",
        back: "Cloud-based resources and on-premises infrastructure work together.\n• Best for: Keeping regulated or legacy apps on-premises while using the cloud for advanced data processing and analytics.\n• Note: Multi-cloud deployments are also considered hybrid deployments."
    }
];