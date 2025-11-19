// here we are going to import the list post and import tanstack to see if they are here 
import {QueryClient,QueryClientProvider} from "@tanstack/react-query"
import Blog from "./Blog"


// then we first create the cleint which will be used in the compontes that takes the child of the vlog 
const queryclient= new QueryClient()
export default function App() {
  return (<QueryClientProvider client={queryclient}>
    <Blog/>
  </QueryClientProvider>)
}