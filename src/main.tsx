import { createRoot } from "react-dom/client";

import { AppWebProvider } from "./app-web-provider";
import App from "./app/App.tsx";
import "./index.css";
import { GlobalRequestLoader } from "./shared/ui/global-request-loader";

createRoot(document.getElementById("root")!).render(
  <AppWebProvider>
    <App />
    <GlobalRequestLoader />
  </AppWebProvider>,
);
