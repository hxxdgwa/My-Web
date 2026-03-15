import { defineConfig } from 'vite'

import vue from '@vitejs/plugin-vue'

 

export default defineConfig({

  plugins: [vue()],

  // 核心配置：base 值为 /你的GitHub仓库名/，必须以/开头和结尾

  base: '/My-Web/' 

})
