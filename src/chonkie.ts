// https://docs.chonkie.ai/oss/experimental/chonkie-cli
// https://github.com/chonkie-inc/chonkie/blob/main/src/chonkie/cli/cli_utils.py
const helpOption: Fig.Option = {
  name: "--help",
  description: "Show help for chonkie",
};

// Shared by `chunk` and `pipeline`
const chunkingOptions: Fig.Option[] = [
  {
    name: "--chunker",
    description: "Chunking method to use",
    args: {
      name: "chunker",
      default: "semantic",
      suggestions: [
        { name: "code", description: "Split code based on its structure" },
        { name: "fast", description: "Split on byte-based boundaries" },
        { name: "late", description: "Chunk using late interaction" },
        { name: "neural", description: "Split using a neural model" },
        { name: "recursive", description: "Recursively split into chunks" },
        { name: "semantic", description: "Split on semantic similarity" },
        { name: "sentence", description: "Split on sentence boundaries" },
        { name: "slumber", description: "Split using an LLM" },
        { name: "table", description: "Split tables by row" },
        {
          name: "teraflopai",
          description: "Split using the TeraflopAI Segmentation API",
        },
        { name: "token", description: "Split into fixed-size token chunks" },
      ],
    },
  },
  {
    name: "--chunk-size",
    description: "Maximum number of tokens per chunk",
    args: { name: "tokens" },
  },
  {
    name: "--chunk-overlap",
    description: "Number of tokens to overlap between chunks",
    args: { name: "tokens" },
  },
  {
    name: "--threshold",
    description: "Threshold for semantic similarity (0-1)",
    args: { name: "threshold" },
  },
  {
    name: "--chunker-params",
    description: "Additional parameter for the chunker",
    isRepeatable: true,
    args: { name: "key=value" },
  },
];

const handshakerOption: Fig.Option = {
  name: "--handshaker",
  description: "Where to store the chunks",
  args: {
    name: "handshaker",
    suggestions: [
      "chroma",
      "elastic",
      "lancedb",
      "milvus",
      "mongodb",
      "pgvector",
      "pinecone",
      "qdrant",
      "turbopuffer",
      "weaviate",
    ],
  },
};

const completionSpec: Fig.Spec = {
  name: "chonkie",
  description: "Chunk texts and run chunking pipelines with Chonkie",
  subcommands: [
    {
      name: "chunk",
      description:
        "Chunk text using a specified chunker and optionally store it",
      args: {
        name: "text",
        description: "Text to chunk or path to file",
        template: "filepaths",
      },
      options: [...chunkingOptions, handshakerOption, helpOption],
    },
    {
      name: "pipeline",
      description: "Run a processing pipeline on text or files",
      args: {
        name: "text",
        description: "Text to process or path to file",
        template: "filepaths",
        isOptional: true,
      },
      options: [
        {
          name: "--fetcher",
          description: "Fetcher method to use",
          args: { name: "fetcher", default: "file", suggestions: ["file"] },
        },
        {
          name: "--d",
          description: "Directory to process, if text is not a file",
          args: { name: "directory", template: "folders" },
        },
        {
          name: "--ext",
          description: "File extension to process, if --d is specified",
          isRepeatable: true,
          dependsOn: ["--d"],
          args: { name: "extension", suggestions: [".md", ".txt"] },
        },
        {
          name: "--chef",
          description: "Chef method to use to preprocess the text",
          args: {
            name: "chef",
            suggestions: ["liteparse", "markdown", "mistral", "table", "text"],
          },
        },
        {
          name: "--chef-params",
          description: "Parameter for the chef",
          isRepeatable: true,
          dependsOn: ["--chef"],
          args: { name: "key=value" },
        },
        ...chunkingOptions,
        {
          name: "--refiner",
          description: "Refiner method to use",
          args: { name: "refiner", suggestions: ["embeddings", "overlap"] },
        },
        {
          name: "--refiner-params",
          description: "Parameter for the refiner",
          isRepeatable: true,
          dependsOn: ["--refiner"],
          args: { name: "key=value" },
        },
        handshakerOption,
        {
          name: "--handshaker-params",
          description: "Parameter for the handshaker",
          isRepeatable: true,
          dependsOn: ["--handshaker"],
          args: { name: "key=value" },
        },
        helpOption,
      ],
    },
    {
      name: "serve",
      description: "Start the Chonkie API server",
      options: [
        {
          name: "--host",
          description: "Host to bind the server to",
          args: { name: "host", default: "0.0.0.0" },
        },
        {
          name: "--port",
          description: "Port to bind the server to",
          args: { name: "port", default: "8000" },
        },
        {
          name: "--reload",
          description: "Enable auto-reload for development",
          exclusiveOn: ["--no-reload"],
        },
        {
          name: "--no-reload",
          description: "Disable auto-reload",
          exclusiveOn: ["--reload"],
        },
        {
          name: "--log-level",
          description: "Log level of the server",
          args: {
            name: "level",
            default: "info",
            suggestions: ["debug", "info", "warning", "error"],
          },
        },
        helpOption,
      ],
    },
  ],
  options: [
    {
      name: "--install-completion",
      description: "Install completion for the current shell",
    },
    {
      name: "--show-completion",
      description: "Show completion for the current shell",
    },
    helpOption,
  ],
};

export default completionSpec;
