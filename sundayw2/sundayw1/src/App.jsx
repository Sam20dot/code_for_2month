// here we are going to use the grobla declaration here by bainding my main app in the tanstack query 
import {QueryCleint,QueryClientProvider} from "@tanstack/react-query"
import Blog from "./Blog"

const queryClient=new QueryCleint()

export default function App() {
  return (<QueryClientProvider client={queryClient}>
    <Blog/>
  </QueryClientProvider>)
}


