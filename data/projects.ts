import type { Project } from "@/types";

export const projects: Project[] = [
  {
    title: "LIFEBridge",
    context: "Gegosoft Technologies",
    role: "Backend Developer",
    technologies: ["TypeScript", "NestJS", "MongoDB", "Mongoose", "REST APIs", "GraphQL", "JWT", "RBAC", "Swagger/OpenAPI"],
    description: "A scalable, multi-tenant healthcare management platform designed to centralize administrative, operational, and clinical processes for hospitals and healthcare organizations.",
    bullets: [
      "Developed healthcare workflows for patient management, employee management, attendance, leave processing, practitioner scheduling, nurse roster management, and hospital operations.",
      "Implemented organization- and location-based data isolation with role-specific access control.",
      "Built reusable controllers, services, DTOs, validation layers, database schemas, and business-rule-driven workflows.",
    ],
  },
  {
    title: "ATM Crackers – E-Commerce Platform",
    context: "Freelance Client Project",
    role: "Freelance Backend Developer",
    technologies: ["Node.js", "TypeScript", "NestJS", "MongoDB Atlas", "Mongoose", "REST APIs", "JWT", "AWS S3", "Swagger/OpenAPI", "PM2"],
    description: "An e-commerce platform for a fireworks retail and wholesale business, supporting online ordering, inventory management, promotional campaigns, administrative operations, and POS billing.",
    bullets: [
      "Independently secured a freelance client engagement and delivered backend REST APIs for e-commerce and administrative operations.",
      "Engineered product, category, inventory, cart, checkout, order management, coupon, and promotional discount workflows with business-rule validation.",
      "Streamlined POS billing through stock deduction and restoration logic, integrated AWS S3 for image storage and database backups, and deployed backend services using PM2.",
    ],
  },
  {
    title: "Blood Operations & Transfusion Management Platform",
    context: "Gegosoft Technologies",
    role: "Backend Developer",
    technologies: ["Node.js", "TypeScript", "NestJS", "MongoDB", "Mongoose", "Redis", "REST APIs", "GraphQL", "JWT", "CASL", "AWS S3"],
    description: "A multi-organization healthcare platform for managing donor registration, blood collection, laboratory screening, blood inventory and storage management, blood requests, reservations, allocations, issuance, returns, and blood camp operations.",
    bullets: [
      "Built end-to-end backend functionality covering donor management, blood collection, laboratory screening, inventory management, requests, allocations, and blood camp workflows.",
      "Enforced JWT authentication, CASL-based permission controls, organization-level data isolation, and Redis-based session management.",
      "Integrated AWS S3 storage, PDF and Excel reporting, QR-based workflows, and external email, SMS, and WhatsApp notification services.",
    ],
  },
  {
    title: "Lung Disease Classification Using ResNet-50 with IAGWO",
    context: "MCA Academic Project",
    technologies: ["Python", "Deep Learning", "CNN", "ResNet-50", "IAGWO", "PyDICOM", "OpenCV", "NumPy", "scikit-learn"],
    description: "A deep learning-based classification model to identify multiple lung diseases using DICOM chest X-ray images and ResNet-50.",
    bullets: [
      "Implemented image preprocessing and ResNet-50-based CNN for multi-class lung disease classification.",
      "Applied Improved Adaptive Grey Wolf Optimization (IAGWO) for hyperparameter tuning and evaluated model performance using standard classification metrics.",
    ],
  },
];
