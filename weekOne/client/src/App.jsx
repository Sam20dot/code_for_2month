import {QueryClient, QueryClientProvider} from "@tanstack/react-query"
import { Blog } from "./Blog";

// here we create the new client 
const queryClient= new QueryClient();


// then here we use the app component which make the user of tanstack act open the blog 
export default function App() {
  return (<QueryClientProvider client={queryClient}>
    <Blog/>
  </QueryClientProvider>)
}