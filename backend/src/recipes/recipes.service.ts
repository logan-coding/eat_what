import { Injectable } from '@nestjs/common';
import { Model } from 'mongoose';
import { InjectModel } from '@nestjs/mongoose';
import { Recipe, RecipeDocument } from './schemas/recipe.schema';
import { UpdateRecipeDto } from './dto/update-recipe.dto';

@Injectable()
export class RecipesService {
  constructor(@InjectModel(Recipe.name) private recipeModel: Model<RecipeDocument>) {}

  async initializeTestData() {
    const testRecipes = [
      { name: '番茄炒蛋', tags: ['家常菜', '快手菜'], calories: 300 },
      { name: '红烧肉', tags: ['家常菜', '下饭菜'], calories: 500 },
      { name: '清蒸鱼', tags: ['海鲜', '健康'], calories: 250 },
    ];
    await this.recipeModel.deleteMany({}); // 清空现有数据
    await this.recipeModel.insertMany(testRecipes); // 插入测试数据
    return '测试数据初始化完成';
  }

  async create(recipe: Recipe): Promise<Recipe> {
    const createdRecipe = new this.recipeModel(recipe);
    return createdRecipe.save();
  }

  async findAll(query: any): Promise<Recipe[]> {
    const { page = 1, limit = 10, name, tags } = query;
    const findQuery: any = {};
    if (name) {
      findQuery.name = { $regex: name, $options: 'i' };
    }
    if (tags) {
      findQuery.tags = { $in: tags.split(',') };
    }
    return this.recipeModel.find(findQuery)
      .limit(Number(limit))
      .skip((Number(page) - 1) * Number(limit))
      .exec();
  }

  async findOne(id: string): Promise<Recipe | null> {
    return this.recipeModel.findById(id).exec();
  }

  async findRandom(): Promise<Recipe | null> {
    const count = await this.recipeModel.countDocuments().exec();
    const rand = Math.floor(Math.random() * count);
    return this.recipeModel.findOne().skip(rand).exec();
  }

  async filter(minCalories: number, maxCalories: number, tags: string[]): Promise<Recipe[]> {
    const findQuery: any = {};
    if (minCalories || maxCalories) {
      findQuery.calories = {};
      if (minCalories) findQuery.calories.$gte = minCalories;
      if (maxCalories) findQuery.calories.$lte = maxCalories;
    }
    if (tags && tags.length > 0) {
      findQuery.tags = { $in: tags };
    }
    return this.recipeModel.find(findQuery).exec();
  }

  async update(id: string, recipe: UpdateRecipeDto): Promise<Recipe | null> {
    return this.recipeModel.findByIdAndUpdate(id, recipe, { new: true }).exec();
  }

  async remove(id: string): Promise<Recipe | null> {
    return this.recipeModel.findByIdAndDelete(id).exec();
  }
}
