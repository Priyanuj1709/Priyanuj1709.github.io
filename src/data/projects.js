// All your projects in one place.
// The home page, Projects page and case studies all read from this list.
// To add a project later, copy one block and change the details.

export const projects = [
  {
    slug: "evaluation-lab",                 // used in the web address: /projects/evaluation-lab
    title: "Enterprise AI Model Evaluation Lab",
    kind: "Model evaluation",
    tag: "LLM apps",                        // used by the filter buttons later
    summary:
      "Local LLM vs a classical classifier on ~10,000 e-commerce enquiries, with cost modelling and a deployment recommendation.",
    metrics: [
      { value: "99.5%", label: "macro-F1" },
      { value: "£40/mo", label: "modelled GPU cost" },
    ],
    stack: ["Python", "Ollama", "scikit-learn"],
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
    metrics: [
      { value: "7/7", label: "grounded replies" },
      { value: "35", label: "tests" },
    ],
    stack: ["Ollama", "Llama 3.2 3B", "Pydantic"],
    github: "https://github.com/Priyanuj1709/ai-order-tracking-assistant",
    hasCaseStudy: true,
  },
  {
    slug: "bottleneck-simulator",
    title: "Manufacturing Bottleneck Simulator",
    kind: "MSc dissertation",
    tag: "Research",
    summary:
      "Factorio-inspired simulation using genetic algorithms and BFS/DFS graph search to find production bottlenecks.",
    metrics: [],
    stack: ["Python", "Genetic algorithms", "BFS/DFS"],
    github: null,                           // no repo yet (it's on your to-do list)
    hasCaseStudy: false,
  },
];