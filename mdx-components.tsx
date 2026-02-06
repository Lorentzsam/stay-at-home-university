import type { MDXComponents } from 'mdx/types'
import { useMDXComponents } from './components/mdx-components'

export function useComponents(components: MDXComponents): MDXComponents {
  return useMDXComponents(components)
}

export { useMDXComponents }
