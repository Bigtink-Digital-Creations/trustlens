export type Product = {
  slug: string;
  name: string;
  group: string;
  headline: string;
  intro: string;
  audience: string;
  capabilities: string[];
  responsibility: string;
};

export type ProductGroup = {
  label: string;
  products: Product[];
};

export const productGroups: ProductGroup[] = [
  {
    label: "Platform",
    products: [
      {
        slug: "trustlens-core",
        name: "TrustLens Core",
        group: "Platform",
        headline: "A shared foundation for connected healthcare.",
        intro:
          "TrustLens Core is the proposed infrastructure layer that brings identity, permissions, data exchange and governed workflows together across TrustLens products.",
        audience: "Healthcare institutions and product teams",
        capabilities: [
          "Organisation, user and access management",
          "Healthcare data ingestion and standardisation",
          "Patient-record linkage and reconciliation",
          "Audit trails, dashboards and integration management",
        ],
        responsibility:
          "Core is planned as shared healthcare infrastructure. Each institution’s deployment, data boundaries and permitted uses must be defined before implementation.",
      },
      {
        slug: "healthcare-integrations",
        name: "Healthcare Integrations",
        group: "Platform",
        headline: "Connect with the healthcare systems already in use.",
        intro:
          "TrustLens integrations are designed to connect existing hospital, laboratory, imaging and pharmacy systems instead of asking providers to replace their current software.",
        audience: "Hospitals, laboratories, diagnostic centres and technology partners",
        capabilities: [
          "Standards-based exchange using HL7 FHIR and HL7 v2",
          "Imaging connectivity using DICOM and DICOMweb",
          "REST APIs, webhooks and secure document transfer",
          "Institution-specific integration planning and testing",
        ],
        responsibility:
          "These are proposed integration capabilities, not a claim that a specific institution or system is currently connected. Every integration requires technical access, security review and partner approval.",
      },
      {
        slug: "ai-model-gateway",
        name: "AI Model Gateway",
        group: "Platform",
        headline: "Put governed model choices behind one gateway.",
        intro:
          "The Model Gateway is a planned layer for routing approved tasks to suitable AI models while keeping data handling, model versions and output checks under TrustLens governance.",
        audience: "TrustLens product teams and approved institutional deployments",
        capabilities: [
          "Task-based routing across evaluated model providers",
          "Data-sensitivity and geographic-processing controls",
          "Version, performance and cost monitoring",
          "Output-schema checks, safety rules and fallback handling",
        ],
        responsibility:
          "No model provider is currently configured here. Provider and model choices—including hosted APIs and open-weight options—will be evaluated against privacy, security, contractual and performance requirements before use.",
      },
      {
        slug: "data-infrastructure",
        name: "Data Infrastructure",
        group: "Platform",
        headline: "Build healthcare data foundations with governance at the centre.",
        intro:
          "TrustLens data infrastructure is designed to organise healthcare information with clear provenance, institution-level boundaries and deployment choices suited to different operating environments.",
        audience: "Healthcare institutions and approved research partners",
        capabilities: [
          "Tenant-isolated institutional data boundaries",
          "Separate handling for identity and sensitive clinical data",
          "Data provenance, quality and audit controls",
          "Regional-cloud, private and hybrid deployment planning",
        ],
        responsibility:
          "Storage location, retention, access and deployment architecture must be agreed for each use case and jurisdiction before any real health information is processed.",
      },
    ],
  },
  {
    label: "Clinical",
    products: [
      {
        slug: "trustlens-clinical",
        name: "TrustLens Clinical",
        group: "Clinical",
        headline: "Make the patient record easier to navigate.",
        intro:
          "TrustLens Clinical is the first proposed institutional product: a records workflow that helps care teams organise authorised documents, find gaps and review source-linked information.",
        audience: "Hospital teams and authorised healthcare professionals",
        capabilities: [
          "Medical-document digitisation and field extraction",
          "Chronological patient histories and documentation timelines",
          "Potential missing, inconsistent or duplicate-record checks",
          "Draft summaries with original source references for review",
        ],
        responsibility:
          "The initial scope is professional review support—not autonomous diagnosis, treatment or medication decisions. Outputs must be checked by qualified staff against the source records.",
      },
      {
        slug: "trustlens-imaging",
        name: "TrustLens Imaging",
        group: "Clinical",
        headline: "Develop imaging support around a specific clinical use.",
        intro:
          "TrustLens Imaging is a proposed direction for carefully scoped AI-assisted imaging workflows, developed with qualified imaging professionals and research partners.",
        audience: "Radiologists, diagnostic centres and clinical research partners",
        capabilities: [
          "Potential support for selected X-ray, CT, MRI or ultrasound workflows",
          "Image-quality assessment and defined finding support",
          "Structured-report assistance and prior-study comparison",
          "Worklist prioritisation for professional review",
        ],
        responsibility:
          "No imaging capability is represented as clinically validated. Each modality and intended use needs its own evidence, regulatory assessment and qualified professional oversight.",
      },
      {
        slug: "trustlens-diagnostics",
        name: "TrustLens Diagnostics",
        group: "Clinical",
        headline: "Bring laboratory information into a clearer view.",
        intro:
          "TrustLens Diagnostics is designed to structure supported laboratory reports and help clinical teams review results alongside their source documents and history.",
        audience: "Laboratories, diagnostic centres and healthcare professionals",
        capabilities: [
          "Laboratory-report ingestion and structured result extraction",
          "Reference-range and measurement-unit consistency checks",
          "Identification of incomplete report information",
          "Historical result views and workflow monitoring",
        ],
        responsibility:
          "A missing field or unusual result does not establish a diagnosis or its cause. Clinical interpretation remains the responsibility of qualified professionals.",
      },
      {
        slug: "pharmacy-medication-safety",
        name: "Pharmacy & Medication Safety",
        group: "Clinical",
        headline: "Support safer medication records with pharmacists in control.",
        intro:
          "This proposed institutional workflow focuses on accurate medication records, pharmacist oversight and clear documentation across healthcare settings.",
        audience: "Pharmacists, hospitals and regulated healthcare providers",
        capabilities: [
          "Medication-record organisation and reconciliation support",
          "Professional review workflows and documentation",
          "Clear provenance and audit trails for record changes",
          "Integration planning for approved pharmacy systems",
        ],
        responsibility:
          "The product must be designed with qualified pharmacists and regulators. It will not make autonomous medication or dosage recommendations.",
      },
    ],
  },
  {
    label: "People",
    products: [
      {
        slug: "trustlens-verify",
        name: "TrustLens Verify",
        group: "People",
        headline: "Make product and health information easier to check.",
        intro:
          "TrustLens Verify is a proposed consumer service for understanding product labels and connecting people to relevant, authoritative health-product information.",
        audience: "People seeking clearer food and health-product information",
        capabilities: [
          "Packaged-food label and ingredient capture",
          "Plain-language explanations of declared ingredients and allergens",
          "Relevant label warnings and nutrition information",
          "Links to authoritative product information where available",
        ],
        responsibility:
          "A purchase does not prove a product was consumed or caused a health condition. Medication-related features require separate clinical and regulatory governance; Verify is not a diagnostic tool.",
      },
      {
        slug: "trustlens-personal",
        name: "TrustLens Personal",
        group: "People",
        headline: "Give people more control over their health information.",
        intro:
          "TrustLens Personal is a planned patient-facing application for organising personal health records and connecting people to authorised care information.",
        audience: "Individuals and their authorised healthcare providers",
        capabilities: [
          "Personal health-record and medical-document organisation",
          "Laboratory-report history and appointment reminders",
          "Health-information explanations and user-managed notes",
          "Consent-based connections and selected record sharing",
        ],
        responsibility:
          "Personal is intended to support health education and information management, not autonomous diagnosis or treatment. Any explanations and sharing workflows need appropriate safeguards.",
      },
      {
        slug: "consumer-health-intelligence",
        name: "Consumer Health Intelligence",
        group: "People",
        headline: "Help people make sense of health information.",
        intro:
          "This service direction brings together understandable health education, product information and user-controlled health records without treating AI output as medical advice.",
        audience: "Consumers, families and community health partners",
        capabilities: [
          "Clear explanations of supported health and product information",
          "Source links to trusted public or product information",
          "User-controlled records of information they choose to save",
          "Carefully governed safety notices and follow-up pathways",
        ],
        responsibility:
          "Consumer information must be evidence-aware and clearly bounded. Purchase or product history alone cannot be used to diagnose a person or infer the cause of symptoms.",
      },
      {
        slug: "institutional-partnerships",
        name: "Institutional Partnerships",
        group: "People",
        headline: "Build with the institutions that deliver care.",
        intro:
          "TrustLens partnerships are intended to validate real operational needs, shape integration plans and establish responsible design or research pilots with healthcare organisations.",
        audience: "Hospitals, universities, laboratories and health technology partners",
        capabilities: [
          "Workflow discovery and clinical co-design",
          "Technical-access and integration feasibility assessment",
          "Approved synthetic or de-identified test environments",
          "Pilot planning, training and documented evaluation",
        ],
        responsibility:
          "A conversation or design exercise is not a deployed partnership. Any pilot involving health information requires formal agreements, permissions and applicable ethics and regulatory review.",
      },
    ],
  },
  {
    label: "Intelligence",
    products: [
      {
        slug: "trustlens-government",
        name: "TrustLens Government",
        group: "Intelligence",
        headline: "Support public planning with governed health information.",
        intro:
          "TrustLens Government is a proposed public-sector offering for authorised institutional reporting, service monitoring and healthcare planning.",
        audience: "Government health agencies and authorised public institutions",
        capabilities: [
          "Aggregated health-system and facility reporting",
          "Service-delivery gap and capacity monitoring",
          "Planning dashboards for approved health programmes",
          "Governed data-sharing and access workflows",
        ],
        responsibility:
          "Public-sector information must be authorised, appropriately minimised and governed. Identifiable patient data is not assumed to be available for population reporting.",
      },
      {
        slug: "population-intelligence",
        name: "Population Intelligence",
        group: "Intelligence",
        headline: "Understand healthcare services across populations.",
        intro:
          "Population Intelligence is a planned analytics layer for using appropriately aggregated or de-identified data to understand health-service use and planning needs.",
        audience: "Health networks, public-health teams and authorised researchers",
        capabilities: [
          "Aggregated institutional and facility statistics",
          "Diagnostic-service utilisation and trend views",
          "Service-gap analysis and resource-planning support",
          "Disease-surveillance support using authorised data",
        ],
        responsibility:
          "Population-level insights require suitable data governance, de-identification and review of re-identification risks. They do not replace individual clinical care.",
      },
      {
        slug: "trustlens-research",
        name: "TrustLens Research",
        group: "Intelligence",
        headline: "Evaluate healthcare AI with rigour and transparency.",
        intro:
          "TrustLens Research is a proposed environment for approved clinical-AI research, model evaluation and collaboration with qualified institutions.",
        audience: "Universities, clinical researchers and approved study partners",
        capabilities: [
          "Approved research-dataset management",
          "Model and workflow evaluation",
          "Clinical-study analytics and model comparison",
          "Bias, subgroup-performance and reliability assessment",
        ],
        responsibility:
          "Research requires appropriate approvals, data provenance and study governance. Evaluation results must be reported accurately and do not by themselves establish regulatory clearance.",
      },
      {
        slug: "clinical-validation",
        name: "Clinical Validation",
        group: "Intelligence",
        headline: "Establish evidence before expanding clinical use.",
        intro:
          "Clinical validation is a planned service and governance capability for assessing whether a narrowly defined healthcare product performs safely and reliably for its intended use.",
        audience: "Product teams, research partners and healthcare institutions",
        capabilities: [
          "Intended-use, target-population and risk definition",
          "Technical and analytical performance assessment",
          "Clinically governed study and external validation planning",
          "Ongoing monitoring and model-change review",
        ],
        responsibility:
          "TrustLens does not claim that its proposed products have completed clinical validation. Evidence requirements depend on the product, intended purpose and applicable regulator.",
      },
    ],
  },
];

export const products = productGroups.flatMap((group) => group.products);

export function getProduct(slug: string) {
  return products.find((product) => product.slug === slug);
}
