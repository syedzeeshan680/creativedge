import { createContext, useContext } from 'react'

export const RouterContext = createContext({ path: '/', navigate: () => {} })

/** { path, navigate(to) } for the current page. */
export const useRouter = () => useContext(RouterContext)
