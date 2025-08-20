export interface TableSchema {
  name: string
  columns: Column[]
  relationships?: Relationship[]
  indexes?: Index[]
  policies?: RLSPolicy[]
}

export interface Column {
  name: string
  type: string
  nullable?: boolean
  unique?: boolean
  default?: string | number | boolean
  references?: {
    table: string
    column: string
    onDelete?: 'CASCADE' | 'SET NULL' | 'RESTRICT'
  }
}

export interface Relationship {
  type: 'one-to-one' | 'one-to-many' | 'many-to-many'
  table: string
  through?: string
}

export interface Index {
  name: string
  columns: string[]
  unique?: boolean
}

export interface RLSPolicy {
  name: string
  operation: 'SELECT' | 'INSERT' | 'UPDATE' | 'DELETE' | 'ALL'
  check?: string
  using?: string
  role?: string
}

export class SchemaGenerator {
  generateSQL(schema: TableSchema): string {
    let sql = `-- Table: ${schema.name}\n`
    sql += `CREATE TABLE IF NOT EXISTS ${schema.name} (\n`
    
    const columnDefs = schema.columns.map(col => {
      let def = `  ${col.name} ${col.type}`
      if (!col.nullable) def += ' NOT NULL'
      if (col.unique) def += ' UNIQUE'
      if (col.default !== undefined) {
        def += ` DEFAULT ${typeof col.default === 'string' ? `'${col.default}'` : col.default}`
      }
      if (col.references) {
        def += ` REFERENCES ${col.references.table}(${col.references.column})`
        if (col.references.onDelete) {
          def += ` ON DELETE ${col.references.onDelete}`
        }
      }
      return def
    })
    
    sql += columnDefs.join(',\n')
    sql += '\n);\n\n'
    
    if (schema.indexes) {
      schema.indexes.forEach(index => {
        sql += `CREATE ${index.unique ? 'UNIQUE ' : ''}INDEX ${index.name} ON ${schema.name} (${index.columns.join(', ')});\n`
      })
      sql += '\n'
    }
    
    if (schema.policies) {
      sql += `-- RLS Policies\n`
      sql += `ALTER TABLE ${schema.name} ENABLE ROW LEVEL SECURITY;\n\n`
      
      schema.policies.forEach(policy => {
        sql += `CREATE POLICY ${policy.name} ON ${schema.name}\n`
        sql += `  FOR ${policy.operation}\n`
        if (policy.role) sql += `  TO ${policy.role}\n`
        if (policy.using) sql += `  USING (${policy.using})\n`
        if (policy.check) sql += `  WITH CHECK (${policy.check})\n`
        sql += ';\n\n'
      })
    }
    
    return sql
  }

  generateFromDescription(description: string): TableSchema[] {
    const tables: TableSchema[] = []
    
    const commonPatterns = {
      users: {
        name: 'users',
        columns: [
          { name: 'id', type: 'UUID PRIMARY KEY DEFAULT gen_random_uuid()' },
          { name: 'email', type: 'VARCHAR(255)', unique: true, nullable: false },
          { name: 'full_name', type: 'VARCHAR(255)' },
          { name: 'avatar_url', type: 'TEXT' },
          { name: 'created_at', type: 'TIMESTAMP WITH TIME ZONE DEFAULT NOW()' },
          { name: 'updated_at', type: 'TIMESTAMP WITH TIME ZONE DEFAULT NOW()' }
        ],
        policies: [
          {
            name: 'users_select_own',
            operation: 'SELECT',
            using: 'auth.uid() = id'
          },
          {
            name: 'users_update_own',
            operation: 'UPDATE',
            using: 'auth.uid() = id'
          }
        ]
      },
      projects: {
        name: 'projects',
        columns: [
          { name: 'id', type: 'UUID PRIMARY KEY DEFAULT gen_random_uuid()' },
          { name: 'name', type: 'VARCHAR(255)', nullable: false },
          { name: 'description', type: 'TEXT' },
          { name: 'user_id', type: 'UUID', nullable: false, references: { table: 'users', column: 'id', onDelete: 'CASCADE' } },
          { name: 'status', type: 'VARCHAR(50) DEFAULT \'active\'' },
          { name: 'created_at', type: 'TIMESTAMP WITH TIME ZONE DEFAULT NOW()' },
          { name: 'updated_at', type: 'TIMESTAMP WITH TIME ZONE DEFAULT NOW()' }
        ],
        indexes: [
          { name: 'idx_projects_user_id', columns: ['user_id'] }
        ],
        policies: [
          {
            name: 'projects_owner_all',
            operation: 'ALL',
            using: 'auth.uid() = user_id'
          }
        ]
      }
    }
    
    const lowerDesc = description.toLowerCase()
    
    if (lowerDesc.includes('user') || lowerDesc.includes('auth')) {
      tables.push(commonPatterns.users)
    }
    
    if (lowerDesc.includes('project') || lowerDesc.includes('app')) {
      tables.push(commonPatterns.projects)
    }
    
    return tables
  }
}