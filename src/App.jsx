import React from "react";
import { Bot, Code2 } from "lucide-react";
import Chat from "./components/Chat";
import ToolsPanel from "./components/ToolsPanel";

export default function App() {
  return (
    <div className="min-h-screen gradient-bg">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        <header className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 rounded-lg bg-primary/10 border border-primary/20">
              <Bot className="h-8 w-8 text-primary" />
            </div>
            <div>
              <h1 className="text-4xl font-bold tracking-tight bg-gradient-to-r from-primary to-blue-400 bg-clip-text text-transparent">
                Mini AI Streaming
              </h1>
              <p className="text-muted-foreground text-lg">Real-time AI assistant with tool visualization</p>
            </div>
          </div>
        </header>
        
        <main className="grid lg:grid-cols-3 gap-6">
          <section className="lg:col-span-2">
            <Chat />
          </section>
          <aside className="lg:col-span-1">
            <ToolsPanel />
          </aside>
        </main>
        
        <footer className="mt-8 text-center text-sm text-muted-foreground border-t border-border pt-6">
          <div className="flex items-center justify-center gap-2">
            <Code2 className="h-4 w-4" />
            Built for Genoshi assignment
          </div>
        </footer>
      </div>
    </div>
  );
}
