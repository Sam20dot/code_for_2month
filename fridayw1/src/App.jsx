// here we ar egoing ot use this as the special for congigration and thegrobla valiables 

import {QueryClient,QueryClientProvider} from "@tanstack/react-query"
import Blog from "./blog"

const quertClent= new QueryClient()

export default function App() {
  return (<QueryClientProvider client={quertClent}>
    <Blog/>
  </QueryClientProvider>)
}

