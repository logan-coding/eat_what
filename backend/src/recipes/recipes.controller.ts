import { Controller, Get, Post, Put, Delete, Body, Param, Query } from '@nestjs/common';
import { RecipesService } from './recipes.service';
import { Recipe } from './schemas/recipe.schema';

@Controller('recipes')
export class RecipesController {
  constructor(private readonly recipesService: RecipesService) {}

  @Post()
  async create(@Body() recipe: Recipe) {
    return this.recipesService.create(recipe);
  }

  @Get()
  async findAll(@Query() query: any) {
    return this.recipesService.findAll(query);
  }

  @Get('random')
  async findRandom() {
    return this.recipesService.findRandom();
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return this.recipesService.findOne(id);
  }

  @Get('filter')
  async filter(
    @Query('minCalories') minCalories: number,
    @Query('maxCalories') maxCalories: number,
    @Query('tags') tags: string[],
  ) {
    return this.recipesService.filter(minCalories, maxCalories, tags);
  }

  @Put(':id')
  async update(@Param('id') id: string, @Body() recipe: Recipe) {
    return this.recipesService.update(id, recipe);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.recipesService.remove(id);
  }
}
