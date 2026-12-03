// All projects in one place.
// The home page, Projects page and case studies all read from this file.

export const projects = [
  {
    slug: "evaluation-lab",
    title: "Enterprise AI Model Evaluation Lab",
    kind: "Model evaluation",
    tag: "LLM apps",
    summary:
      "Local LLM vs a classical classifier on ~10,000 e-commerce enquiries, with cost modelling and a deployment recommendation.",
    description:
      "Benchmarked a local LLM (Llama 3.2 3B via Ollama) against a TF-IDF + logistic regression classifier on ~10,000 e-commerce enquiries across 5 categories, then modelled running costs to recommend a phased LLM rollout.",
    result:
      "Classifier: 99.5% macro-F1 at 0.7 ms vs the LLM's 95.1% at 57 ms — but on real-world phrasing the classifier fell to 54.6% while the LLM held 89.7%.",
    // home: true marks the numbers shown on the home page card
    metrics: [
      { value: "99.5%", label: "classifier macro-F1", home: true },
      { value: "89.7%", label: "LLM on real phrasing" },
      { value: "£40/mo", label: "modelled GPU cost", home: true },
    ],
    stack: ["Python", "Ollama", "Llama 3.2 3B", "scikit-learn"],
    github: "https://github.com/Priyanuj1709/enterprise-ai-model-benchmark",
    hasCaseStudy: true,
  },
  {
    slug: "order-tracking-assistant",
    title: "AI Order-Tracking Assistant",
    kind: "Tool calling · Guardrails",
    tag: "Agents",
    summary:
      "Local LLM support chatbot that never invents order data — correct behaviour rose from 4/6 to 7/7 with code-enforced checks.",
    description:
      "A customer-support chatbot that answers order status and delivery questions using tool calling on a local Llama 3.2 3B — built around one rule: never invent order information. Layered safeguards include a tool registry, Pydantic validation and a code-level grounding check with a template fallback.",
    result:
      "Correct behaviour rose from 4/6 with prompting alone to 7/7 once code-enforced checks were added. Covered by 35 tests (28 unit, 7 end-to-end).",
    metrics: [
      { value: "7/7", label: "grounded replies", home: true },
      { value: "35", label: "tests", home: true },
    ],
    stack: ["Python", "Ollama", "Llama 3.2 3B", "Pydantic", "pytest"],
    github: "https://github.com/Priyanuj1709/ai-order-tracking-assistant",
    hasCaseStudy: true,
  },
  {
    slug: "bottleneck-simulator",
    title: "Manufacturing Bottleneck Simulator",
    kind: "MSc dissertation",
    tag: "Research",
    summary:
      "Factorio-inspired factory simulator that flags bottleneck machines and uses a genetic algorithm to search for better layouts.",
    description:
      "My MSc AI dissertation: a Python simulator that runs a production line from a JSON layout, measures every machine, flags bottlenecks with a suggested fix, and evolves layouts with a genetic algorithm.",
    result:
      "On the built-in 'bottlenecked' layout it flagged the first two machines as overloaded, with items waiting about 73 and 90 ticks on average. Every run exports a CSV summary, charts and a PDF dashboard.",
    metrics: [
      { value: "4", label: "health measures per machine", home: true },
      { value: "3", label: "GA crossover strategies", home: true },
    ],
    stack: ["Python", "Genetic algorithms", "BFS/DFS", "Matplotlib"],
    github: "https://github.com/Priyanuj1709/manufacturing-bottleneck-simulator",
    hasCaseStudy: true,
  },
];

// Smaller, older projects shown under "Earlier work"
const gh = "https://github.com/Priyanuj1709/";

export const earlierWork = [
  { title: "Sign Language Detection", desc: "Hand-sign recognition with Python and OpenCV.", url: gh + "SignLanguageDetection" },
  { title: "Notes App", desc: "Notes web app with React and Firebase.", url: gh + "NotesApp" },
  { title: "URL Shortener", desc: "React app built during my CodeClause internship.", url: gh + "CodeClause_URL-Shortener" },
  { title: "Library Management System", desc: "Java application with a SQL database.", url: gh + "LibraryManagementSystem" },
];