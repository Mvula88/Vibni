import { create } from 'zustand'
import { Project, ProjectFile } from '@/types/project'

interface ProjectStore {
  projects: Project[]
  currentProject: Project | null
  currentFiles: ProjectFile[]
  isLoading: boolean
  error: string | null
  
  setProjects: (projects: Project[]) => void
  setCurrentProject: (project: Project | null) => void
  setCurrentFiles: (files: ProjectFile[]) => void
  addProject: (project: Project) => void
  updateProject: (id: string, updates: Partial<Project>) => void
  deleteProject: (id: string) => void
  setLoading: (loading: boolean) => void
  setError: (error: string | null) => void
  
  updateFile: (fileId: string, content: string) => void
  addFile: (file: ProjectFile) => void
  deleteFile: (fileId: string) => void
}

export const useProjectStore = create<ProjectStore>((set) => ({
  projects: [],
  currentProject: null,
  currentFiles: [],
  isLoading: false,
  error: null,
  
  setProjects: (projects) => set({ projects }),
  setCurrentProject: (project) => set({ currentProject: project }),
  setCurrentFiles: (files) => set({ currentFiles: files }),
  
  addProject: (project) => set((state) => ({
    projects: [...state.projects, project]
  })),
  
  updateProject: (id, updates) => set((state) => ({
    projects: state.projects.map(p => 
      p.id === id ? { ...p, ...updates } : p
    ),
    currentProject: state.currentProject?.id === id 
      ? { ...state.currentProject, ...updates }
      : state.currentProject
  })),
  
  deleteProject: (id) => set((state) => ({
    projects: state.projects.filter(p => p.id !== id),
    currentProject: state.currentProject?.id === id ? null : state.currentProject
  })),
  
  setLoading: (loading) => set({ isLoading: loading }),
  setError: (error) => set({ error }),
  
  updateFile: (fileId, content) => set((state) => ({
    currentFiles: state.currentFiles.map(f =>
      f.id === fileId ? { ...f, content, updated_at: new Date().toISOString() } : f
    )
  })),
  
  addFile: (file) => set((state) => ({
    currentFiles: [...state.currentFiles, file]
  })),
  
  deleteFile: (fileId) => set((state) => ({
    currentFiles: state.currentFiles.filter(f => f.id !== fileId)
  }))
}))