import { QueryClient,QueryClientProvider } from "@tanstack/react-query";


import Blog from "./Blog";

// here we fist create the client instant of so that this can ehlp us to fetch the ingormation 
//catching and other staffs 
const queryclient= new QueryClient();




// here we create the content for the fist where the blog will be accessible for every part of the app 
export default function App() {
  return (<QueryClientProvider client={queryclient}>
    <Blog/>
  </QueryClientProvider>)
}