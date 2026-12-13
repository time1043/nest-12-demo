import { z } from 'zod'
import { createTodoSchema } from './create-todo.dto.js'

export const updateTodoSchema = createTodoSchema
  .partial()
  .extend({ isCompleted: z.boolean().optional() })

export type UpdateTodoDto = z.infer<typeof updateTodoSchema>
