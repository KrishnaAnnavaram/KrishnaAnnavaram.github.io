export interface Highlight {
  /** The claim. Kept short enough to scan. */
  text: string
  /** Optional measured result. Omitted wherever a number can't be substantiated. */
  metric?: string
}

export interface Role {
  id: string
  company: string
  title: string
  employment: 'Full-time' | 'Part-time' | 'Contract' | 'Academic'
  start: string
  end: string | null
  location: string
  /** Two sentences max, what the role was actually for. */
  summary: string
  highlights: Highlight[]
  stack: string[]
  /**
   * True where the public record confirms the role but no detailed account of
   * the work exists in the source documents yet. Rendered without invented
   * metrics; see CONTENT_TODO.md.
   */
  needsDetail?: boolean
}

/**
 * Source of truth: the résumé at `public/resume/resume.pdf`, cross-checked
 * against the LinkedIn record for companies, titles and dates.
 *
 * Every metric below appears in that document. Nothing is estimated here, and
 * a figure the résumé gives as a range is kept as a range rather than rounded
 * to a single more impressive number.
 */
export const experience: Role[] = [
  {
    id: 'jpmc',
    company: 'JPMC Corporation',
    title: 'Generative AI Engineer',
    employment: 'Full-time',
    start: '2026-06',
    end: null,
    location: 'United States',
    summary:
      'Led the build and AWS deployment of a GenAI fraud-detection platform, and am building AI-assisted legacy-modernisation, market-risk and security-remediation harnesses. Business rules stay deterministic outside the model, and every AI-assisted decision is recorded so it can be replayed.',
    highlights: [
      {
        text: 'Built and deployed a GenAI fraud-detection platform on AWS, leading the team end to end, without missing genuine DDoS or card-testing attacks',
        metric: '~87% fewer false-positive fraud alerts',
      },
      {
        text: 'Validated detection rules, LLM outputs and integrations on live production traffic in pre-production before every release, for a stable production launch',
      },
      {
        text: 'Architected a 3-stage funnel that filters Elasticsearch alarms through a 4-gate ML validation layer before LLM review',
        metric: '~38% higher detection precision',
      },
      {
        text: 'Deployed Claude agents on Amazon Bedrock AgentCore that group related alerts into incidents and write evidence-cited briefs through read-only MCP tools',
        metric: '~40% less analyst triage time',
      },
      {
        text: 'Kept business rules deterministic outside the LLM, enforced Bedrock Guardrails and stored replayable decision records',
        metric: '100% of AI-assisted decisions traceable',
      },
      {
        text: 'Guided a 3-engineer team through Jira sprints and Jenkins/Spinnaker CI/CD to AWS ECS with a 90% test-coverage gate',
        metric: '~36% shorter release cycles',
      },
      {
        text: 'Building STATUTE, an 8-stage PL/SQL reverse-engineering harness that converts legacy Oracle code into traceable business requirements and BRDs',
        metric: '41 requirements over a 353-node knowledge graph, validated by 414 automated checks',
      },
      {
        text: 'Building Smart Quant, a 3-agent market-risk reasoning platform that runs deterministic preflight checks before any retrieval or model call',
        metric: '267K+ observations; incomplete requests cut from 5 handoffs and 4 model calls to 2 handoffs and 1 call',
      },
      {
        text: 'Building BootShift, a 20-stage Spring Boot modernisation harness using OpenRewrite and compiler-guided repair, with a 20-analyzer legacy-complexity assessor',
        metric: '31 enforced safety controls and 190 automated tests',
      },
      {
        text: 'Extending a 7-agent CWE vulnerability detection and auto-remediation harness with root-cause and blast-radius analysis, deriving fixes from analogous security cases when no vetted patch exists',
      },
    ],
    stack: ['Python', 'Java', 'AWS', 'Amazon Bedrock AgentCore', 'Bedrock Guardrails', 'Claude', 'MCP', 'Elasticsearch', 'AWS ECS', 'Jenkins', 'Spinnaker', 'OpenRewrite', 'Neo4j'],
  },
  {
    id: 'ideate-technologies',
    company: 'Ideate Technologies LLC',
    title: 'Generative AI Engineer',
    employment: 'Full-time',
    start: '2026-03',
    end: '2026-06',
    location: 'United States',
    summary:
      'Delivered a Graph-RAG clinical decision support system and a voice-based patient intake platform for US hospital clients, along with the MLOps that kept both running.',
    highlights: [
      {
        text: 'Led delivery of a Graph-RAG clinical decision support system unifying Neo4j knowledge graphs, FAISS vector search and Azure OpenAI into a real-time diagnostic reasoning pipeline',
        metric: '91% retrieval accuracy, 45% fewer unsafe clinical recommendations',
      },
      {
        text: 'Directed a voice-based patient intake platform on Azure Speech-to-Text with LangGraph multi-agent orchestration and Cosmos DB',
        metric: '85% of clinical data capture automated, 60% shorter intake cycle time',
      },
      {
        text: 'Architected stateful A2A/MCP agent workflows with live FHIR-based EHR integration, fine-tuning Long-T5 and BART on clinical corpora with PEFT/LoRA',
        metric: '50% less physician review time, with handoff summaries at 92% completeness',
      },
      {
        text: 'Established zero-downtime GenAI MLOps on AKS, Azure ML, MLflow, Terraform and GitHub Actions',
        metric: '70% less deployment effort, 40% faster release cycles, 99.9% uptime',
      },
    ],
    stack: ['Python', 'Neo4j', 'FAISS', 'Azure OpenAI', 'LangGraph', 'A2A', 'MCP', 'FHIR', 'PEFT/LoRA', 'AKS', 'MLflow', 'Terraform'],
  },
  {
    id: 'unt-gta',
    company: 'University of North Texas',
    title: 'Graduate Teaching Assistant: Generative AI',
    employment: 'Academic',
    start: '2024-08',
    end: '2025-05',
    location: 'Denton, TX',
    summary:
      'Built and ran an AI research assistant for graduate-program students and faculty, replacing manual literature search.',
    highlights: [
      {
        text: 'Built and deployed an AI research assistant on FAISS, PostgreSQL and Redis across thousands of student and faculty graduate-program queries, replacing manual literature search',
        metric: '88–92% retrieval relevance',
      },
      {
        text: 'Developed a full-stack RAG pipeline on Azure with LangGraph, sentence-transformer embeddings and hybrid dense-sparse retrieval across 10,000+ academic documents',
        metric: 'Sub-second responses under concurrent multi-user load',
      },
      {
        text: 'Designed a context-aware LLM layer with dynamic prompt engineering and real-time context injection, cutting manual faculty intervention through student self-service',
        metric: '40–45% faster repeated-query resolution',
      },
      {
        text: 'Improved vector retrieval performance by tuning FAISS index parameters and adding a Redis caching layer that held low latency during peak academic demand',
        metric: '35% better vector retrieval performance',
      },
    ],
    stack: ['Python', 'FAISS', 'PostgreSQL', 'Redis', 'LangGraph', 'Sentence Transformers', 'Azure', 'RAG'],
  },
  {
    id: 'sun-pharma',
    company: 'Sun Pharma (via CreativeSense Pvt Ltd)',
    title: 'AI Engineer',
    employment: 'Full-time',
    start: '2022-11',
    end: '2023-12',
    location: 'India',
    summary:
      'Built the production clinical NLP pipeline that turns high-volume unstructured pharmaceutical documents into structured drug, dosage, indication and adverse-event records.',
    highlights: [
      {
        text: 'Deployed a production BioBERT NER pipeline on GCP that processes thousands of daily pharma documents, extracting drug names, dosages, adverse events and indications into structured BigQuery records',
        metric: '60% of manual data entry eliminated',
      },
      {
        text: 'Rebuilt the preprocessing stack with Hugging Face Transformers, medical tokenisation, negation detection and domain normalisation',
        metric: '38% better clinical NLP model accuracy',
      },
      {
        text: 'Scaled BioBERT and ClinicalBERT training and batch inference on Vertex AI with versioned, reproducible pipelines',
        metric: '45% more efficient model delivery',
      },
      {
        text: 'Re-architected streaming ETL with GCP Dataflow into BigQuery for near-real-time access to structured records',
        metric: '50% lower analytics reporting latency',
      },
    ],
    stack: ['Python', 'BioBERT', 'ClinicalBERT', 'Hugging Face Transformers', 'Vertex AI', 'Dataflow', 'BigQuery', 'Google Cloud'],
  },
  {
    id: 'cognizant',
    company: 'Cognizant Technology Solutions',
    title: 'Programmer Analyst: Machine Learning',
    employment: 'Full-time',
    start: '2021-08',
    end: '2022-11',
    location: 'India',
    summary:
      'Built and ran the batch ML pipelines behind incentive compensation for a US medical-device sales organisation, and owned the release path they ran on.',
    highlights: [
      {
        text: 'Deployed three automated batch pipelines on AWS processing daily incentive compensation files with Python, S3, Lambda and SageMaker Batch Transform',
        metric: '40% shorter commission calculation cycle, with county-level payouts guaranteed inside every 24-hour window',
      },
      {
        text: 'Engineered an NLTK document-parsing pipeline that extracted compensation rules, territory hierarchies and manager reassignments from daily flat-file feeds',
        metric: '55% of manual business-rules processing eliminated',
      },
      {
        text: 'Deployed XGBoost classification models on SageMaker over multi-year sales performance data to predict commission attainment tiers, retiring spreadsheet-based calculation entirely',
        metric: '35% better incentive-payout forecasting accuracy',
      },
      {
        text: 'Owned CI/CD across a cross-functional ML team and mentored junior engineers, standardising CodePipeline, Git branching and CloudWatch alerting',
        metric: 'Zero-downtime deployments across all three pipelines, running 24/7',
      },
    ],
    stack: ['Python', 'SQL', 'AWS SageMaker', 'AWS Lambda', 'S3', 'XGBoost', 'NLTK', 'CodePipeline', 'CloudWatch'],
  },
  {
    id: 'lemoius',
    company: 'Lemoius Pvt. Ltd.',
    title: 'Machine Learning Engineer',
    employment: 'Full-time',
    start: '2020-05',
    end: '2021-08',
    location: 'India',
    summary:
      'First engineering role: built the content-based recommendation and NLP pipelines behind a job marketplace serving 20,000+ candidate profiles.',
    highlights: [
      {
        text: 'Built a real-time content-based job recommendation engine using TF-IDF vectorisation and cosine-similarity ranking over candidate profiles and job descriptions, replacing manual recruiter shortlisting',
        metric: '35% better candidate-to-role match relevance across 20,000+ profiles',
      },
      {
        text: 'Engineered an end-to-end NLTK preprocessing pipeline (tokenisation, stopword removal, lemmatisation, n-gram extraction), turning raw candidate data into model-ready feature vectors at scale',
        metric: '30% faster candidate profile processing',
      },
      {
        text: 'Productionised real-time top-N candidate ranking, delivering ranked lists for every new posting with no manual intervention',
        metric: '25% more efficient recruiter shortlisting',
      },
      {
        text: 'Standardised reproducible experiments with scikit-learn pipelines and Git version control',
        metric: '40% shorter model iteration cycles: evaluate, validate and ship inside one sprint',
      },
    ],
    stack: ['Python', 'TF-IDF', 'Cosine Similarity', 'NLTK', 'scikit-learn', 'Git'],
  },
]

export const currentRole = experience[0]

/** "May 2020" style, or "Present" for an open-ended role. */
export function formatRoleDate(value: string | null): string {
  if (!value) return 'Present'
  const [year, month] = value.split('-').map(Number)
  const date = new Date(Date.UTC(year, month - 1, 1))
  return date.toLocaleDateString('en-US', { month: 'short', year: 'numeric', timeZone: 'UTC' })
}

/** Inclusive month span, rendered as "1 yr 5 mos". */
export function roleDuration(start: string, end: string | null): string {
  const [sy, sm] = start.split('-').map(Number)
  const endValue = end ?? `${new Date().getFullYear()}-${String(new Date().getMonth() + 1).padStart(2, '0')}`
  const [ey, em] = endValue.split('-').map(Number)
  const months = (ey - sy) * 12 + (em - sm) + 1
  const years = Math.floor(months / 12)
  const rest = months % 12
  const parts: string[] = []
  if (years) parts.push(`${years} yr${years > 1 ? 's' : ''}`)
  if (rest) parts.push(`${rest} mo${rest > 1 ? 's' : ''}`)
  return parts.join(' ') || '1 mo'
}
