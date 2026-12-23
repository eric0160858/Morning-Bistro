import {defineConfig} from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
export default defineConfig({
  base:'/Morning-Bistro/',
  plugins:[react(),tailwindcss()],
  server:{host:'127.0.0.1',cors:false,hmr:false,ws:false},
  preview:{host:'127.0.0.1',cors:false}
})
