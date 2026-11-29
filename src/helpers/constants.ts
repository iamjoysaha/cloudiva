export const HASH_SALT_ROUNDS = 10;
export const ACCESS_TOKEN_EXPIRY = "1d";
export const REFRESH_TOKEN_EXPIRY = "7d";
export const RESET_TOKEN_EXPIRY = "1h";
export const VERIFY_TOKEN_EXPIRY = "24h";

export const ACCESS_TOKEN_EXPIRY_INT = 24 * 60 * 60 * 1000; // 24 hours
export const REFRESH_TOKEN_EXPIRY_INT = 7 * 24 * 60 * 60 * 1000; // 7 days
export const RESET_TOKEN_EXPIRY_INT = 60 * 60 * 1000; // 1 hour
export const VERIFY_TOKEN_EXPIRY_INT = 24 * 60 * 60 * 1000; // 24 hours

export const MULTER_FILE_SIZE = 3 * 1024 * 1024 * 1024; // 3 GB per file
export const MULTER_MAX_FILE_UPLOAD = 10; // Maximum 10 files per request

export const PRESIGNED_URL_EXPIRY = 9000; // 9 seconds

export const DEFAULT_STORAGE_SIZE = 5 * 1024 * 1024 * 1024; // 5 GB

export const file_types = [
  "application/zip",
  "application/x-rar-compressed",
  "application/x-7z-compressed",
  "application/x-tar",
  "application/x-bzip2",
  "application/x-gzip",
  "application/pdf",
  "application/json",
  "application/xml",
  "text/csv",
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
  "image/svg+xml",
  "video/mp4",
  "video/webm",
  "video/ogg",
  "audio/mpeg",
  "audio/ogg",
  "audio/wav",
  "text/plain",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "application/vnd.ms-excel",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  "application/vnd.ms-powerpoint",
  "application/vnd.openxmlformats-officedocument.presentationml.presentation",
  "text/x-c",
  "text/x-csrc",
  "text/x-c++",
  "text/x-c++src",
  "text/cpp",
  "application/x-c",
  "application/x-c++",
  "text/x-python",
  "application/x-python-code",
  "text/javascript",
  "application/javascript",
  "application/x-javascript",
  "text/x-javascript",
  "application/typescript",
  "text/typescript",
  "application/x-typescript",
  "text/x-java",
  "text/x-csharp",
  "text/x-rust",
  "text/x-go",
  "text/x-ruby",
  "text/x-php",
  "text/x-swift",
  "text/x-kotlin",
  "text/x-scala",
  "text/x-dart",
  "text/x-lua",
  "text/x-perl",
  "text/x-shellscript",
  "text/x-sql",
  "text/html",
  "text/css",
  "application/json",
  "application/xml",
  "text/xml",
  "text/markdown",
];

export const allowedExtensions = new Set([
  ".c", ".h", ".cpp", ".cc", ".cxx",
  ".hpp", ".hh", ".hxx",
  ".py", ".pyw", ".pyi",
  ".js", ".jsx", ".mjs", ".cjs",
  ".ts", ".tsx", ".mts", ".cts",
  ".java", ".cs", ".go", ".rs",
  ".rb", ".php", ".swift", ".kt",
  ".kts", ".scala", ".dart", ".lua",
  ".pl", ".pm", ".hs", ".ex", ".exs",
  ".clj", ".fs", ".fsx", ".ml", ".mli",
  ".html", ".htm", ".css", ".scss",
  ".sass", ".less", ".vue", ".svelte",
  ".sh", ".bash", ".zsh", ".bat",
  ".cmd", ".ps1",
  ".sql",
  ".json", ".xml", ".yaml", ".yml",
  ".toml", ".ini", ".conf", ".env",
  ".md", ".mdx", ".txt", ".ipynb",
  ".r", ".jl", ".m",
]);