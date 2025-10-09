import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type RecipeDocument = HydratedDocument<Recipe>;

@Schema()
export class Recipe {
  @Prop({ required: true })
  name: string;

  @Prop()
  description: string;

  @Prop([String])
  ingredients: string[];

  @Prop({ type: Number })
  calories: number;

  @Prop({ type: Number })
  protein: number;

  @Prop({ type: Number })
  fat: number;

  @Prop([String])
  tags: string[];

  @Prop()
  imageUrl: string;
}

export const RecipeSchema = SchemaFactory.createForClass(Recipe);