// https://python.useinstructor.com/cli
// https://github.com/567-labs/instructor/tree/main/instructor/cli
const providers: Fig.Arg = {
  name: "provider",
  description: "Model provider",
  suggestions: ["openai", "anthropic", "mistral"],
};

const idArg: Fig.Arg = {
  name: "id",
};

const fileArg: Fig.Arg = {
  name: "file",
  template: "filepaths",
};

const completionSpec: Fig.Spec = {
  name: "instructor",
  description: "CLI for the instructor structured-extraction library",
  subcommands: [
    {
      name: "jobs",
      description: "Monitor and create fine tuning jobs",
      subcommands: [
        {
          name: "list",
          description: "Monitor the status of the most recent fine-tuning jobs",
          options: [
            {
              name: "--limit",
              description: "Limit the number of jobs to monitor",
              args: { name: "limit", default: "5" },
            },
            {
              name: "--poll",
              description: "Polling interval in seconds",
              args: { name: "seconds", default: "5" },
            },
            {
              name: "--screen",
              description: "Enable screen output",
              exclusiveOn: ["--no-screen"],
            },
            {
              name: "--no-screen",
              description: "Disable screen output",
              exclusiveOn: ["--screen"],
            },
          ],
        },
        {
          name: "create-from-id",
          description: "Create a fine-tuning job from an existing ID",
          args: { ...idArg, description: "ID of the existing fine-tuning job" },
          options: [
            {
              name: "--model",
              description: "Model to use for fine-tuning",
              args: { name: "model" },
            },
            {
              name: "--n-epochs",
              description: "Number of epochs for fine-tuning",
              args: { name: "epochs" },
            },
            {
              name: "--batch-size",
              description: "Batch size for fine-tuning",
              args: { name: "size" },
            },
            {
              name: "--learning-rate-multiplier",
              description: "Learning rate multiplier for fine-tuning",
              args: { name: "multiplier" },
            },
            {
              name: "--validation-file-id",
              description: "ID of the uploaded validation file",
              args: { name: "file id" },
            },
          ],
        },
        {
          name: "create-from-file",
          description: "Create a fine-tuning job from a file",
          args: {
            ...fileArg,
            description: "Path to the file for fine-tuning",
          },
          options: [
            {
              name: "--model",
              description: "Model to use for fine-tuning",
              args: { name: "model" },
            },
            {
              name: "--poll",
              description: "Polling interval in seconds",
              args: { name: "seconds", default: "2" },
            },
            {
              name: "--n-epochs",
              description: "Number of epochs for fine-tuning",
              args: { name: "epochs" },
            },
            {
              name: "--batch-size",
              description: "Batch size for fine-tuning",
              args: { name: "size" },
            },
            {
              name: "--learning-rate-multiplier",
              description: "Learning rate multiplier for fine-tuning",
              args: { name: "multiplier" },
            },
            {
              name: "--validation-file",
              description: "Path to the validation file",
              args: { name: "file", template: "filepaths" },
            },
            {
              name: "--model-suffix",
              description: "Suffix to identify the fine-tuned model",
              args: { name: "suffix" },
            },
          ],
        },
        {
          name: "cancel",
          description: "Cancel a fine-tuning job",
          args: {
            ...idArg,
            description: "ID of the fine-tuning job to cancel",
          },
        },
      ],
    },
    {
      name: "files",
      description: "Manage files on OpenAI's servers",
      subcommands: [
        {
          name: "upload",
          description:
            "Upload a file to OpenAI's servers and monitor the upload status until it is processed",
          args: {
            name: "filepath",
            description: "Path to the file to upload",
            template: "filepaths",
          },
          options: [
            {
              name: "--purpose",
              description: "Purpose of the file",
              args: { name: "purpose", default: "fine-tune" },
            },
            {
              name: "--poll",
              description: "Polling interval in seconds",
              args: { name: "seconds", default: "5" },
            },
          ],
        },
        {
          name: "download",
          description: "Download a file from OpenAI's servers",
          args: [
            {
              ...idArg,
              name: "file_id",
              description: "ID of the file to download",
            },
            {
              name: "output",
              description: "Output path for the downloaded file",
              template: "filepaths",
            },
          ],
        },
        {
          name: "delete",
          description: "Delete a file from OpenAI's servers",
          args: {
            ...idArg,
            name: "file_id",
            description: "ID of the file to delete",
          },
        },
        {
          name: "status",
          description: "Monitor the status of a file on OpenAI's servers",
          args: {
            ...idArg,
            name: "file_id",
            description: "ID of the file to check the status of",
          },
        },
        {
          name: "list",
          description: "List the files on OpenAI's servers",
        },
      ],
    },
    {
      name: "usage",
      description: "Check OpenAI API usage data",
      subcommands: [
        {
          name: "list",
          description: "Display OpenAI API usage data for the past N days",
          options: [
            {
              name: "--n",
              description: "Number of days",
              args: { name: "days", default: "0" },
            },
          ],
        },
      ],
    },
    {
      name: "batch",
      description: "Manage batch jobs",
      subcommands: [
        {
          name: "list",
          description: "Monitor the status of the most recent batch jobs",
          options: [
            {
              name: "--limit",
              description: "Total number of batch jobs to show",
              args: { name: "limit", default: "10" },
            },
            {
              name: "--poll",
              description:
                "Time in seconds to wait for the batch job to complete",
              args: { name: "seconds", default: "10" },
            },
            {
              name: "--screen",
              description: "Enable screen output",
              exclusiveOn: ["--no-screen"],
            },
            {
              name: "--no-screen",
              description: "Disable screen output",
              exclusiveOn: ["--screen"],
            },
            {
              name: "--live",
              description:
                "Enable live polling to continuously update the table",
              exclusiveOn: ["--no-live"],
            },
            {
              name: "--no-live",
              description: "Disable live polling",
              exclusiveOn: ["--live"],
            },
            {
              name: "--provider",
              description: "Provider to use",
              args: providers,
            },
            {
              name: "--full-id",
              description: "Show full batch IDs without truncation",
            },
          ],
        },
        {
          name: "create-from-file",
          description: "Create a batch job from a file",
          options: [
            {
              name: "--file-path",
              description: "File containing the batch job requests",
              isRequired: true,
              args: { name: "file", template: "filepaths" },
            },
            {
              name: "--model",
              description: "Model in provider/model-name format",
              args: { name: "model" },
            },
            {
              name: "--description",
              description: "Description/metadata for the batch job",
              args: { name: "description" },
            },
            {
              name: "--completion-window",
              description: "Completion window for the batch job (OpenAI only)",
              args: { name: "window", default: "24h" },
            },
          ],
        },
        {
          name: "create",
          description: "Create a batch job using the unified BatchProcessor",
          options: [
            {
              name: "--messages-file",
              description: "JSONL file with message conversations",
              isRequired: true,
              args: { name: "file", template: "filepaths" },
            },
            {
              name: "--model",
              description: "Model in provider/model-name format",
              args: { name: "model" },
            },
            {
              name: "--response-model",
              description:
                "Python class path for the response model (e.g. 'examples.User')",
              isRequired: true,
              args: { name: "class path" },
            },
            {
              name: "--output-file",
              description: "Output file for batch requests",
              args: {
                name: "file",
                template: "filepaths",
                default: "batch_requests.jsonl",
              },
            },
            {
              name: "--max-tokens",
              description: "Maximum tokens per request",
              args: { name: "tokens", default: "1000" },
            },
            {
              name: "--temperature",
              description: "Temperature for generation",
              args: { name: "temperature", default: "0.1" },
            },
          ],
        },
        {
          name: "cancel",
          description: "Cancel a batch job",
          options: [
            {
              name: "--batch-id",
              description: "Batch job ID to cancel",
              isRequired: true,
              args: { name: "batch id" },
            },
            {
              name: "--provider",
              description: "Provider to use",
              args: providers,
            },
          ],
        },
        {
          name: "delete",
          description: "Delete a completed batch job",
          options: [
            {
              name: "--batch-id",
              description: "Batch job ID to delete",
              isRequired: true,
              args: { name: "batch id" },
            },
            {
              name: "--provider",
              description: "Provider to use",
              args: providers,
            },
          ],
        },
        {
          name: "download-file",
          description: "Download the file associated with a batch job",
          options: [
            {
              name: "--batch-id",
              description: "Batch job ID to download",
              isRequired: true,
              args: { name: "batch id" },
            },
            {
              name: "--download-file-path",
              description: "Path to download the file to",
              isRequired: true,
              args: { name: "path", template: "filepaths" },
            },
            {
              name: "--provider",
              description: "Provider to use",
              args: providers,
            },
          ],
        },
        {
          name: "results",
          description: "Retrieve and save batch job results",
          options: [
            {
              name: "--batch-id",
              description: "Batch job ID to get results from",
              isRequired: true,
              args: { name: "batch id" },
            },
            {
              name: "--output-file",
              description: "File to save the results to",
              isRequired: true,
              args: { name: "file", template: "filepaths" },
            },
            {
              name: "--model",
              description: "Model in provider/model-name format",
              args: { name: "model" },
            },
          ],
        },
      ],
    },
    {
      name: "hub",
      description: "[Deprecated] The instructor hub is no longer available",
    },
    {
      name: "docs",
      description: "Open the instructor documentation website",
      args: {
        name: "query",
        description: "Search the documentation",
        isOptional: true,
      },
    },
  ],
  options: [
    {
      name: "--install-completion",
      description: "Install completion for the current shell",
    },
    {
      name: "--show-completion",
      description:
        "Show completion for the current shell, to copy or customize the installation",
    },
    {
      name: ["--help", "-h"],
      description: "Show usage information",
    },
  ],
};

export default completionSpec;
