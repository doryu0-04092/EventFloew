import { useQuery } from '@tanstack/vue-query'
import { fetchTagImages } from '../api/tagImages'

export function useTagImagesQuery() {
  return useQuery({ queryKey: ['tag-images'], queryFn: fetchTagImages })
}
