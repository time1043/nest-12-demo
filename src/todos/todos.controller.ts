import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
} from '@nestjs/common'
import { type CreateTodoDto, createTodoSchema } from './dto/create-todo.dto.js'
import { type UpdateTodoDto, updateTodoSchema } from './dto/update-todo.dto.js'
import { TodosService } from './todos.service.js'

@Controller('todos')
export class TodosController {
  constructor(private readonly todosService: TodosService) {}

  @Post()
  create(@Body({ schema: createTodoSchema }) createTodoDto: CreateTodoDto) {
    return this.todosService.create(createTodoDto)
  }

  @Get()
  findAll() {
    return this.todosService.findAll()
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.todosService.findOne(+id)
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body({ schema: updateTodoSchema }) updateTodoDto: UpdateTodoDto,
  ) {
    return this.todosService.update(+id, updateTodoDto)
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.todosService.remove(+id)
  }
}
