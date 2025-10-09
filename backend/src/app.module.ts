import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { RecipesModule } from './recipes/recipes.module';

@Module({
  imports: [
    MongooseModule.forRoot('mongodb://localhost/eatwhat'),
    RecipesModule, // TODO: 从环境变量中获取连接字符串
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
