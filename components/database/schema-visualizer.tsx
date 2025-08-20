"use client"

import { useState } from "react"
import { Database, Table, Key, Link, Plus, Edit, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"

interface Table {
  id: string
  name: string
  columns: Array<{
    name: string
    type: string
    isPrimary?: boolean
    isForeign?: boolean
  }>
  position: { x: number; y: number }
}

export function SchemaVisualizer() {
  const [tables, setTables] = useState<Table[]>([
    {
      id: "1",
      name: "users",
      columns: [
        { name: "id", type: "UUID", isPrimary: true },
        { name: "email", type: "VARCHAR" },
        { name: "full_name", type: "VARCHAR" },
        { name: "created_at", type: "TIMESTAMP" }
      ],
      position: { x: 100, y: 100 }
    },
    {
      id: "2",
      name: "projects",
      columns: [
        { name: "id", type: "UUID", isPrimary: true },
        { name: "name", type: "VARCHAR" },
        { name: "user_id", type: "UUID", isForeign: true },
        { name: "created_at", type: "TIMESTAMP" }
      ],
      position: { x: 400, y: 100 }
    }
  ])

  const [selectedTable, setSelectedTable] = useState<string | null>(null)

  return (
    <div className="h-full bg-gray-950 relative overflow-auto">
      <div className="absolute top-4 left-4 z-10">
        <div className="flex items-center space-x-2">
          <Button variant="gradient" size="sm">
            <Plus className="h-4 w-4 mr-2" />
            Add Table
          </Button>
          <Button variant="outline" size="sm">
            <Database className="h-4 w-4 mr-2" />
            Generate Schema
          </Button>
        </div>
      </div>

      <svg className="absolute inset-0 w-full h-full">
        <defs>
          <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#1f2937" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
        
        <line
          x1="220"
          y1="130"
          x2="400"
          y2="160"
          stroke="#8b5cf6"
          strokeWidth="2"
          strokeDasharray="5,5"
        />
      </svg>

      {tables.map((table) => (
        <div
          key={table.id}
          className={`absolute bg-gray-800 rounded-lg border-2 ${
            selectedTable === table.id ? "border-vibni-purple" : "border-white/10"
          } shadow-xl cursor-move`}
          style={{ left: table.position.x, top: table.position.y }}
          onClick={() => setSelectedTable(table.id)}
        >
          <div className="px-4 py-2 border-b border-white/10 bg-gray-700 rounded-t-lg">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Table className="h-4 w-4 text-vibni-purple" />
                <span className="font-semibold text-white">{table.name}</span>
              </div>
              <div className="flex items-center space-x-1">
                <button className="text-gray-400 hover:text-white">
                  <Edit className="h-3 w-3" />
                </button>
                <button className="text-gray-400 hover:text-red-500">
                  <Trash2 className="h-3 w-3" />
                </button>
              </div>
            </div>
          </div>
          
          <div className="p-2">
            {table.columns.map((column, index) => (
              <div
                key={index}
                className="flex items-center space-x-2 px-2 py-1 hover:bg-gray-700 rounded"
              >
                {column.isPrimary && <Key className="h-3 w-3 text-yellow-500" />}
                {column.isForeign && <Link className="h-3 w-3 text-blue-500" />}
                <span className="text-sm text-gray-300">{column.name}</span>
                <span className="text-xs text-gray-500 ml-auto">{column.type}</span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}