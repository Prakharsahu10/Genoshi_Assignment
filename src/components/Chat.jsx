import React, { useEffect, useRef, useState } from "react";
import { Send, Loader2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import MessageList from "./MessageList";

const API_BASE = "https://intern-test-frontend-mbcr.onrender.com";

export default function Chat() {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([]);
  const [isStreaming, setIsStreaming] = useState(false);

  const send = async () => {
    if (!input.trim()) return;
    const userMsg = {
      id: Date.now() + "-u",
      role: "user",
      text: input,
      ts: new Date().toISOString(),
    };
    setMessages((m) => [...m, userMsg]);
    setInput("");

    // start streaming request
    setIsStreaming(true);
    try {
      const res = await fetch(`${API_BASE}/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: userMsg.text }),
      });
      if (!res.body) throw new Error("No streaming body");

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let done = false;
      let partial = "";
      const assistantMsg = {
        id: Date.now() + "-a",
        role: "assistant",
        text: "",
        meta: [],
        ts: new Date().toISOString(),
      };
      setMessages((m) => [...m, assistantMsg]);

      while (!done) {
        const { value, done: streamDone } = await reader.read();
        if (streamDone) {
          done = true;
          break;
        }
        const chunk = decoder.decode(value, { stream: true });
        // assume server sends newline-separated JSON events
        partial += chunk;
        const lines = partial.split("\n");
        partial = lines.pop();
        for (const line of lines) {
          const trimmed = line.trim();
          if (!trimmed) continue;
          try {
            const obj = JSON.parse(trimmed);
            if (obj.type === "text") {
              assistantMsg.text += obj.content;
            } else if (obj.type === "tool_call") {
              // add tool entry with pending status
              const toolEntry = {
                id: obj.tool.id || Date.now() + "-t",
                name: obj.tool.name,
                status: obj.tool.status || "pending",
                invokedAt: obj.timestamp,
              };
              assistantMsg.meta.push(toolEntry);
            } else if (obj.type === "tool_result") {
              // find matching tool entry and update
              const idx = assistantMsg.meta.findIndex(
                (t) => t.id === obj.tool.id
              );
              if (idx >= 0) {
                assistantMsg.meta[idx] = {
                  ...assistantMsg.meta[idx],
                  status: obj.tool.status || "completed",
                  result: obj.tool.result,
                  completedAt: obj.timestamp,
                };
              } else {
                assistantMsg.meta.push({
                  id: obj.tool.id,
                  name: obj.tool.name,
                  status: obj.tool.status || "completed",
                  result: obj.tool.result,
                  completedAt: obj.timestamp,
                });
              }
            } else if (obj.type === "error") {
              assistantMsg.text += "\n[Error] " + obj.content;
            } else if (obj.type === "done") {
              // done - could mark message complete
            }
            setMessages((m) =>
              m.map((ms) =>
                ms.id === assistantMsg.id ? { ...assistantMsg } : ms
              )
            );
          } catch (e) {
            console.error("parse", e, line);
          }
        }
      }
    } catch (e) {
      setMessages((m) => [
        ...m,
        {
          id: Date.now() + "-err",
          role: "system",
          text: "Error: " + e.message,
        },
      ]);
    } finally {
      setIsStreaming(false);
    }
  };

  return (
    <Card className="h-[700px] flex flex-col shadow-lg border-border/50">
      <CardHeader className="pb-4">
        <CardTitle className="flex items-center gap-2 text-xl">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
          Chat with AI Assistant
        </CardTitle>
      </CardHeader>

      <CardContent className="flex-1 flex flex-col gap-4 p-6 pt-0">
        <MessageList messages={messages} />

        <div className="flex gap-2 border-t border-border pt-4">
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                send();
              }
            }}
            placeholder="Ask the assistant or request a tool..."
            className="flex-1"
            disabled={isStreaming}
          />
          <Button
            onClick={send}
            disabled={isStreaming || !input.trim()}
            size="icon"
            className="shrink-0"
          >
            {isStreaming ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Send className="h-4 w-4" />
            )}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

