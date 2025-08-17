// Mock data for the portfolio
export const projectsData = [
  {
    id: 1,
    name: "Intelligent Document Analyzer",
    description: "Advanced NLP system for extracting and analyzing information from complex documents using transformer-based models and custom fine-tuning.",
    tags: ["NLP", "Transformers", "Document AI", "Python"],
    image: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=500&h=300&fit=crop",
    github: "https://github.com/yasirabas/doc-analyzer",
    demo: "https://doc-analyzer-demo.com"
  },
  {
    id: 2,
    name: "Conversational AI Platform",
    description: "Multi-domain chatbot framework with context awareness, intent recognition, and natural dialogue flow management.",
    tags: ["Chatbot", "NLU", "Context Management", "FastAPI"],
    image: "https://images.unsplash.com/photo-1531482615713-2afd69097998?w=500&h=300&fit=crop",
    github: "https://github.com/yasirabas/conversational-ai",
    demo: "https://chat-platform-demo.com"
  },
  {
    id: 3,
    name: "Code Generation Assistant",
    description: "AI-powered coding assistant that generates, explains, and optimizes code across multiple programming languages using large language models.",
    tags: ["Code Generation", "LLM", "Programming", "AI Assistant"],
    image: "https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=500&h=300&fit=crop",
    github: "https://github.com/yasirabas/code-assistant",
    demo: "https://code-gen-demo.com"
  },
  {
    id: 4,
    name: "Multilingual Sentiment Analyzer",
    description: "Real-time sentiment analysis system supporting 15+ languages with custom BERT fine-tuning and ensemble methods.",
    tags: ["Sentiment Analysis", "BERT", "Multilingual", "Real-time"],
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=500&h=300&fit=crop",
    github: "https://github.com/yasirabas/sentiment-analyzer",
    demo: "https://sentiment-demo.com"
  },
  {
    id: 5,
    name: "Research Paper Summarizer",
    description: "Automated summarization tool for academic papers using extractive and abstractive techniques with domain-specific fine-tuning.",
    tags: ["Text Summarization", "Academic", "Extractive", "Abstractive"],
    image: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=500&h=300&fit=crop",
    github: "https://github.com/yasirabas/paper-summarizer",
    demo: "https://paper-summary-demo.com"
  },
  {
    id: 6,
    name: "Voice-to-Text Pipeline",
    description: "End-to-end speech recognition and processing pipeline with custom noise reduction and domain-specific vocabulary adaptation.",
    tags: ["Speech Recognition", "Audio Processing", "Pipeline", "ASR"],
    image: "https://images.unsplash.com/photo-1478737270239-2f02b77fc618?w=500&h=300&fit=crop",
    github: "https://github.com/yasirabas/voice-pipeline",
    demo: "https://voice-demo.com"
  }
];

export const skillsData = {
  "Machine Learning": {
    items: ["TensorFlow", "PyTorch", "Scikit-learn", "Hugging Face", "OpenAI API"],
    level: 95
  },
  "Natural Language Processing": {
    items: ["BERT", "GPT", "T5", "NLTK", "spaCy", "Transformers", "Text Classification"],
    level: 98
  },
  "Programming Languages": {
    items: ["Python", "JavaScript", "R", "SQL", "Bash"],
    level: 92
  },
  "Deep Learning": {
    items: ["Neural Networks", "CNN", "RNN", "LSTM", "Attention Mechanisms"],
    level: 94
  },
  "Cloud & DevOps": {
    items: ["AWS", "Docker", "Kubernetes", "MLflow", "Git"],
    level: 85
  },
  "Data Engineering": {
    items: ["Apache Spark", "Pandas", "NumPy", "ETL Pipelines", "Data Modeling"],
    level: 88
  }
};

export const contentData = [
  {
    id: 1,
    title: "The Future of Large Language Models",
    type: "Article",
    date: "2024-12-15",
    description: "Exploring the evolution of LLMs and their impact on natural language understanding.",
    link: "#",
    tags: ["LLM", "AI", "Future Tech"]
  },
  {
    id: 2,
    title: "Building Efficient RAG Systems",
    type: "Tutorial",
    date: "2024-11-20",
    description: "A comprehensive guide to implementing Retrieval-Augmented Generation systems.",
    link: "#",
    tags: ["RAG", "Vector DB", "Tutorial"]
  },
  {
    id: 3,
    title: "Fine-tuning BERT for Domain-Specific Tasks",
    type: "Research",
    date: "2024-10-10",
    description: "Research paper on optimizing BERT performance for specialized domains.",
    link: "#",
    tags: ["BERT", "Fine-tuning", "Research"]
  },
  {
    id: 4,
    title: "NLP in Production: Best Practices",
    type: "Talk",
    date: "2024-09-05",
    description: "Conference talk on deploying NLP models at scale in production environments.",
    link: "#",
    tags: ["Production", "MLOps", "Conference"]
  }
];