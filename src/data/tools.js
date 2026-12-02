import {
  SiClaude, SiMeta, SiMistralai, SiOllama, SiHuggingface, SiModelcontextprotocol, SiN8N,
  SiPython, SiPandas, SiNumpy, SiScikitlearn, SiTensorflow,
  SiFastapi, SiPydantic, SiPytest, SiDocker, SiStreamlit, SiGit, SiGithub, SiReact,
} from "react-icons/si";

// Each tool has either an Icon (official logo) or a mark (initials fallback)
export const toolGroups = [
  {
    name: "LLMs & AI tools",
    tools: [
      { name: "Claude", Icon: SiClaude },
      { name: "OpenAI API", mark: "OA" },
      { name: "Llama", Icon: SiMeta },
      { name: "Mistral", Icon: SiMistralai },
      { name: "Gemma", mark: "Ge" },
      { name: "Ollama", Icon: SiOllama },
      { name: "Hugging Face", Icon: SiHuggingface },
      { name: "MCP", Icon: SiModelcontextprotocol },
      { name: "n8n", Icon: SiN8N },
      { name: "ChromaDB", mark: "Ch" },
      { name: "FAISS", mark: "FA" },
    ],
  },
  {
    name: "Data & machine learning",
    tools: [
      { name: "Python", Icon: SiPython },
      { name: "Pandas", Icon: SiPandas },
      { name: "NumPy", Icon: SiNumpy },
      { name: "SQL", mark: "SQL" },
      { name: "scikit-learn", Icon: SiScikitlearn },
      { name: "XGBoost", mark: "XG" },
      { name: "TensorFlow", Icon: SiTensorflow },
      { name: "Power BI", mark: "BI" },
      { name: "Excel", mark: "Ex" },
    ],
  },
  {
    name: "Build & deploy",
    tools: [
      { name: "FastAPI", Icon: SiFastapi },
      { name: "Pydantic", Icon: SiPydantic },
      { name: "pytest", Icon: SiPytest },
      { name: "Docker", Icon: SiDocker },
      { name: "Streamlit", Icon: SiStreamlit },
      { name: "AWS", mark: "AWS" },
      { name: "Git", Icon: SiGit },
      { name: "GitHub", Icon: SiGithub },
      { name: "React", Icon: SiReact },
    ],
  },
];