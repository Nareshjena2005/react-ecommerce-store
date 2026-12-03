import { createRoot } from "react-dom/client";
import "./index.css";
import {Provider} from 'react-redux'
import {Store} from './app/store.jsx'
import { ToastContainer } from 'react-toastify';
import AppRoutes from "./routes/AppRoutes.jsx";
import {
  useQuery,
  useMutation,
  useQueryClient,
  QueryClient,
  QueryClientProvider,
} from '@tanstack/react-query'
 
const queryClient = new QueryClient()

createRoot(document.getElementById("root")).render(
  <QueryClientProvider client={queryClient}>
  <Provider store={Store}>
 <AppRoutes/>
   <ToastContainer />
  </Provider>
  </QueryClientProvider>
);
