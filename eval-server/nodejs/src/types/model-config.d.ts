/**
 * Type definitions for model configuration in the evaluation server.
 *
 * This defines the canonical nested format for configuring LLM models
 * across different tiers (main, mini, nano).
 */

/**
 * Configuration for a single model tier
 */
export interface ModelTierConfig {
  /** LLM provider: "openai", "groq", "openrouter", or "litellm" */
  provider: string;

  /** Model name (e.g., "gpt-4", "gpt-4-mini", "llama-3.1-8b-instant") */
  model: string;

  /** API key for authentication with the provider */
  api_key: string;
}

/**
 * Complete model configuration with all three tiers
 */
export interface ModelConfig {
  /** Primary model for complex tasks */
  main_model: ModelTierConfig;

  /** Secondary model for simpler tasks */
  mini_model: ModelTierConfig;

  /** Tertiary model for basic/fast tasks */
  nano_model: ModelTierConfig;
}

/**
 * Evaluation request with optional model configuration
 */
export interface EvaluationRequest {
  id: string;
  name: string;
  tool: string;
  input: Record<string, any>;
  model?: ModelConfig;
  timeout?: number;
  metadata?: Record<string, any>;
}