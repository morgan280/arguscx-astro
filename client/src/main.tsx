import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

function App() {
  return (
    <div className="min-h-screen bg-background p-8 text-foreground">
      <p className="text-lg">
        Vite entry is wired. Replace this stub in{" "}
        <code className="rounded bg-muted px-1">client/src/main.tsx</code> with
        your app root when the full React tree is restored.
      </p>
    </div>
  );
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
