// App.jsx

import {BrowserRouter, Routes, Route} from "react-router-dom"
import Index from "./pages/Index"
import NotFound from "./pages/NotFound"

export default function App() {

return (
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<Index />} />
      {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  </BrowserRouter>
)
  

}

/*
Add this to your global CSS (index.css) for cleaner tags:

.tag {
  @apply px-3 py-1 text-xs rounded-full bg-white/10 border border-white/10 backdrop-blur;
}
*/
