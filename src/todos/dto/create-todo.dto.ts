import { createZodDto } from 'nestjs-zod'
import { z } from 'zod'

// unknown properties
// - `z.looseObject()`: keep, like `ValidationPipe()` without `whitelist`
// - `z.object()`: filter but not reject, like `whitelist: true`
// - `z.strictObject()`: reject, like `forbidNonWhitelisted: true`
export const createTodoSchema = z.strictObject({
  title: z.string().min(2),
  content: z.string().min(1).max(100),
})

export class CreateTodoDto extends createZodDto(createTodoSchema) {}
