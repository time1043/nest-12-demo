import { createZodDto } from 'nestjs-zod'
import { z } from 'zod'
import { createTodoSchema } from './create-todo.dto.js'

export const updateTodoSchema = createTodoSchema
  .partial()
  .extend({ isCompleted: z.boolean().optional() })

export class UpdateTodoDto extends createZodDto(updateTodoSchema) {}
