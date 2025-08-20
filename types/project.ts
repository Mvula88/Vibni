export interface Project {
  id: string
  name: string
  description?: string
  user_id: string
  status: 'draft' | 'building' | 'deployed' | 'archived'
  framework: 'nextjs' | 'react' | 'vue' | 'svelte'
  deployment_url?: string
  github_repo?: string
  created_at: string
  updated_at: string
  last_generated_at?: string
  settings: ProjectSettings
  files?: ProjectFile[]
  deployments?: Deployment[]
}

export interface ProjectSettings {
  theme: 'light' | 'dark' | 'auto'
  typescript: boolean
  eslint: boolean
  prettier: boolean
  tailwind: boolean
  authentication: boolean
  database: boolean
  api_integrations: string[]
}

export interface ProjectFile {
  id: string
  project_id: string
  path: string
  content: string
  type: 'file' | 'directory'
  language?: string
  created_at: string
  updated_at: string
}

export interface Deployment {
  id: string
  project_id: string
  provider: 'vercel' | 'netlify' | 'vibni-cloud'
  url: string
  status: 'pending' | 'building' | 'ready' | 'error'
  created_at: string
  build_time?: number
  error_message?: string
}

export interface Generation {
  id: string
  project_id: string
  user_id: string
  prompt: string
  type: 'full-app' | 'component' | 'api' | 'database' | 'ui'
  result: any
  metadata: {
    model: string
    tokens_used: number
    generation_time: number
  }
  created_at: string
}