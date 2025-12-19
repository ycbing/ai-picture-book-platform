// 绘本相关类型
export interface PictureBook {
  id: string
  title: string
  cover?: string
  description?: string
  pages: BookPage[]
  style: BookStyle
  status: 'draft' | 'generating' | 'completed'
  createdAt: Date
  updatedAt: Date
}

export interface BookPage {
  id: string
  pageNumber: number
  text: string
  imageUrl?: string
  imagePrompt?: string
}

export interface BookStyle {
  artStyle: 'watercolor' | 'cartoon' | 'realistic' | 'sketch' | 'pixel'
  colorTone: 'warm' | 'cool' | 'pastel' | 'vibrant'
  character?: CharacterStyle
}

export interface CharacterStyle {
  name: string
  description: string
  referenceImage?: string
}

// 用户相关类型
export interface User {
  id: string
  name: string
  avatar?: string
  email: string
}

// UI 相关类型
export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger'
export type ButtonSize = 'sm' | 'md' | 'lg'
export type TagColor = 'pink' | 'mint' | 'lavender' | 'lemon' | 'sky' | 'peach'