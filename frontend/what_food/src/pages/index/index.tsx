import { View, Text } from '@tarojs/components'
import { useLoad } from '@tarojs/taro'
import { useState, useEffect } from 'react'
import Taro from '@tarojs/taro' // 引入 Taro 对象

import './index.scss'

// 定义菜谱数据接口
interface Recipe {
  id: string;
  name: string;
  description: string;
}

export default function Index() {
  // 使用 useState 钩子管理菜谱数据
  const [recipes, setRecipes] = useState<Recipe[]>([]);

  useLoad(() => {
    console.log('Page loaded.')
  })

  useEffect(() => {
    // 实际请求代码
    const fetchRecipes = async () => {
      try {
        const response = await Taro.request<Recipe[]>({
          url: 'http://localhost:3000/recipes', // 后端菜谱接口地址
          method: 'GET',
          header: {
            'content-type': 'application/json'
          }
        });
        if (response.statusCode === 200) {
          setRecipes(response.data); // 更新菜谱数据
          console.log('Fetched recipes:', response.data);
        } else {
          console.error('Failed to fetch recipes, status code:', response.statusCode);
        }
      } catch (error) {
        console.error('Error fetching recipes:', error);
      }
    };

    fetchRecipes(); // 调用获取菜谱的函数
  }, []); // 空数组表示只在组件挂载时执行一次

  return (
    <View className='index'>
      <Text>Hello world!</Text>
      <View className='recipe-list'>
        {recipes.length > 0 ? (
          recipes.map(recipe => (
            <View key={recipe.id} className='recipe-item'>
              <Text className='recipe-name'>{recipe.name}</Text>
              <Text className='recipe-description'>{recipe.description}</Text>
            </View>
          ))
        ) : (
          <Text>暂无菜谱数据</Text>
        )}
      </View>
    </View>
  )
}
