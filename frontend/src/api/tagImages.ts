import { apiGet } from './client'
import type { TagImage } from '../types/domain'

export function fetchTagImages() {
  return apiGet<TagImage[]>('/tag-images')
}
