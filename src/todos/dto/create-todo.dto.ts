import { createZodDto } from 'nestjs-zod'
import { z } from 'zod'

export const createTodoSchema = z.object({
  title: z.string().min(2),
  content: z.string().min(1).max(100),
})

export class CreateTodoDto extends createZodDto(createTodoSchema) {}
