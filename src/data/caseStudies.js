

export const caseStudies = {
  "evaluation-lab": {
    kind: "Case study · Model evaluation",
    summary:
      "Should an e-commerce business route its customer enquiries with a local LLM or a classical classifier? I benchmarked both on accuracy, speed, robustness and running cost, then made a deployment recommendation.",
    stack: "Python · Ollama · Llama 3.2 3B · scikit-learn · TF-IDF · Logistic regression",
    stats: [
      { value: "99.5%", label: "Classifier macro-F1 at 0.7 ms per query" },
      { value: "95.1%", label: "LLM macro-F1 at 57 ms per query" },
      { value: "54.6%", label: "Classifier on a 60-message natural-language challenge set" },
      { value: "89.7%", label: "LLM on the same challenge set" },
    ],
    sections: [
      {
        heading: "The problem",
        paras: [
          "Customer enquiries need routing into the right category, fast. A classical classifier is cheap and quick; a local LLM may understand messier language. The business question was which one to deploy, and at what cost.",
        ],
        points: [],
      },
      {
        heading: "Approach",
        paras: ["I set up a fair head-to-head on ~10,000 e-commerce enquiries across 5 categories."],
        points: [
          "Leakage-safe stratified split and a hash-locked test set, so results can't be tuned to the test data",
          "TF-IDF + logistic regression baseline vs Llama 3.2 3B running locally through Ollama",
          "A separate 60-message challenge set written in natural, real-world phrasing",
          "Model inspection to explain where and why each approach failed",
        ],
      },
      {
        heading: "What I found",
        paras: [
          "On the standard test set the classifier looked near-perfect and far faster. On realistic phrasing it dropped to 54.6% while the LLM held at 89.7%.",
          "Inspecting the classifier traced the drop to shortcut learning from synthetic training data: it had learned patterns in the dataset, not the meaning of the messages.",
        ],
        points: [],
      },
      {
        heading: "Cost & recommendation",
        paras: [
          "At 50,000 enquiries a day, running the LLM costs about £40 a month in GPU infrastructure, versus misrouting costs in the tens of thousands.",
        ],
        points: [
          "Recommended a phased LLM rollout",
          "Re-test the classifier once real labelled data is available",
        ],
      },
    ],
    takeaway:
      "A near-perfect test score can hide a model that fails on real customers. Test on realistic data, and weigh accuracy against the cost of getting it wrong.",
  },

  "order-tracking-assistant": {
    kind: "Case study · Tool calling & guardrails",
    summary:
      "A customer-support chatbot that answers order status and delivery questions using a local LLM, built around one rule: never invent order information.",
    stack: "Python · Ollama · Llama 3.2 3B · Pydantic · pytest",
    stats: [
      { value: "4/6 → 7/7", label: "Correct behaviours, from prompting alone to code-enforced checks" },
      { value: "7/7", label: "Grounded replies after adding the grounding check" },
      { value: "35", label: "Tests: 28 unit and 7 end-to-end scenarios" },
      { value: "Local", label: "Runs Llama 3.2 3B through Ollama, tested on a laptop GPU" },
    ],
    sections: [
      {
        heading: "The problem",
        paras: [
          "A support bot that makes up an order status or delivery date is worse than no bot at all. The assistant had to answer from real data or not at all.",
        ],
        points: [],
      },
      {
        heading: "How it works",
        paras: [],
        points: [
          "The model decides whether to answer directly or call the get_order_status tool",
          "A safeguard checks the order number came from the customer, blocking invented arguments",
          "Pydantic validates the argument before the mock database is queried",
          "The model writes a reply from the tool results",
          "A rule-based grounding check compares numbers, dates and statuses with the data, and falls back to a template reply if anything doesn't match",
        ],
      },
      {
        heading: "Handles real conversations",
        paras: [],
        points: [
          "Asks for the order number when a customer doesn't give one",
          "Handles orders that don't exist, greetings, and two orders at once",
          "Remembers an order number given in a follow-up message",
        ],
      },
      {
        heading: "Limits & next steps",
        paras: [
          "It's a working prototype on mock data; only one function would need replacing to connect a real system. The grounding check is English-only and rule-based.",
        ],
        points: [
          "Connect to a real order API",
          "Track how often the fallback fires as a quality metric",
          "Test with more varied phrasing and compare a larger model",
        ],
      },
    ],
    takeaway:
      "Prompt instructions alone weren't reliable. The behaviour I could trust came from checks enforced in code.",
  },
};