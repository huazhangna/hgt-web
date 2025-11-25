<template>
    <div class="editor-container">
      <md-editor 
        v-model="text"
        :preview="true"
        :toolbars="toolbars"
        @onUploadImg="onUploadImg"
        preview-theme="vuepress"
        @onSave="onSave"
      />
    </div>
  </template>
  
  <script setup>
  import { ref } from 'vue'
  import { MdEditor } from 'md-editor-v3'
  import 'md-editor-v3/lib/style.css'
  
  // 完全免费使用
  const text = defineModel()
  
  const toolbars = [
    'bold',
    'underline', 
    'italic',
    'strikeThrough',
    'sub',
    'sup',
    'quote',
    'unorderedList',
    'orderedList',
    'codeRow',
    'code',
    'link',
    'image',
    'table',
    'revoke',
    'next',
    'save',
    'pageFullscreen',
    'fullscreen',
    'preview',
    'htmlPreview',
    'catalog'
  ]
  
  const onUploadImg = async (files, callback) => {
    // 免费的图片上传功能
    const res = await Promise.all(
      files.map((file) => {
        return new Promise((rev) => {
          const form = new FormData()
          form.append('file', file)
          
          // 上传到你的免费图床或服务器
          fetch('/api/upload', {
            method: 'POST',
            body: form
          }).then((res) => res.json()).then((res) => rev(res))
        })
      })
    )
    
    callback(res.map((item) => item.data.url))
  }
  
  const onSave = (value, html) => {
    console.log('免费保存功能:', { value, html })
  }
  </script>