import { IsString, IsNumber, IsOptional, IsArray } from 'class-validator';

export class CreateRecipeDto {
  @IsString()
  readonly name: string;

  @IsString()
  readonly description: string;

  @IsNumber()
  readonly prepTime: number;

  @IsNumber()
  readonly cookTime: number;

  @IsNumber()
  readonly servings: number;

  @IsNumber()
  readonly calories: number;

  @IsArray()
  @IsString({ each: true })
  readonly ingredients: string[];

  @IsArray()
  @IsString({ each: true })
  readonly instructions: string[];

  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  readonly tags?: string[];
}