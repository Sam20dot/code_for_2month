import { QueryClient,QueryClientProvider } from "@tanstack/react-query";
import Blog from "./blog";
// here we are going to import the blog post file and use it as the contenxt where all the thigs is accessible 
// like useMutation and useQuery staffs 

const queryclient= new QueryClient();


export default function App() {
  return (<QueryClientProvider client={queryclient}>
    <Blog/>
    
  </QueryClientProvider>)
}