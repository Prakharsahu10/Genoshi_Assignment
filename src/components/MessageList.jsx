import React, { useEffect, useRef } from "react";
import {
  User,
  Bot,
  AlertCircle,
  Clock,
  Cog,
  CheckCircle,
  XCircle,
} from "lucide-react";
import { ScrollArea } from "./ui/scroll-area";
import { Badge } from "./ui/badge";
import { Avatar, AvatarFallback } from "./ui/avatar";
import { cn } from "../lib/utils";

function ToolBadge({ t }) {
  const statusConfig = {
    pending: { variant: "pending", icon: Clock, label: "Pending" },
    running: { variant: "running", icon: Cog, label: "Running" },
    completed: { variant: "completed", icon: CheckCircle, label: "Completed" },
    failed: { variant: "failed", icon: XCircle, label: "Failed" },
  };

  const config = statusConfig[t.status] || statusConfig.pending;
  const IconComponent = config.icon;

  return (
    <div className="mt-3 p-3 border rounded-lg bg-card/50 backdrop-blur-sm">
      <div className="flex items-center gap-2 mb-2">
        <IconComponent className="h-4 w-4" />
        <span className="font-medium text-sm">{t.name}</span>
        <Badge variant={config.variant} className="ml-auto">
          {config.label}
        </Badge>
      </div>
      {t.result ? (
        <pre className="text-xs bg-muted/50 p-2 rounded border text-muted-foreground overflow-x-auto">
          {JSON.stringify(t.result, null, 2)}
        </pre>
      ) : (
        <div className="text-xs text-muted-foreground italic">
          {t.status === "running" ? "Executing..." : "Waiting for result..."}
        </div>
      )}
    </div>
  );
}

function Message({ message }) {
  const isUser = message.role === "user";
  const isSystem = message.role === "system";

  return (
    <div
      className={cn(
        "flex gap-3 message-appear",
        isUser ? "flex-row-reverse" : "flex-row"
      )}
    >
      <Avatar className="w-8 h-8 shrink-0">
        <AvatarFallback
          className={cn(
            isUser
              ? "bg-primary text-primary-foreground"
              : isSystem
              ? "bg-destructive text-destructive-foreground"
              : "bg-muted"
          )}
        >
          {isUser ? (
            <User className="h-4 w-4" />
          ) : isSystem ? (
            <AlertCircle className="h-4 w-4" />
          ) : (
            <Bot className="h-4 w-4" />
          )}
        </AvatarFallback>
      </Avatar>

      <div
        className={cn(
          "flex-1 max-w-[85%]",
          isUser && "flex flex-col items-end"
        )}
      >
        <div
          className={cn(
            "rounded-xl px-4 py-3 shadow-sm",
            isUser
              ? "bg-primary text-primary-foreground"
              : isSystem
              ? "bg-destructive/10 text-destructive border border-destructive/20"
              : "bg-muted/50 border"
          )}
        >
          {message.text && (
            <div className="text-sm leading-relaxed whitespace-pre-wrap">
              {message.text}
            </div>
          )}

          {message.meta &&
            message.meta.map((tool, idx) => (
              <ToolBadge
                key={idx}
                t={{
                  name: tool.name || tool.id,
                  status: tool.status || "pending",
                  result: tool.result,
                }}
              />
            ))}
        </div>

        <div className="text-xs text-muted-foreground mt-1 px-1">
          {message.ts ? new Date(message.ts).toLocaleTimeString() : ""}
        </div>
      </div>
    </div>
  );
}

export default function MessageList({ messages }) {
  const ref = useRef();

  useEffect(() => {
    if (ref.current) {
      ref.current.scrollTop = ref.current.scrollHeight;
    }
  }, [messages]);

  return (
    <ScrollArea className="flex-1 px-1" ref={ref}>
      <div className="space-y-4 p-2">
        {messages.length === 0 ? (
          <div className="text-center text-muted-foreground py-8">
            <Bot className="h-12 w-12 mx-auto mb-4 opacity-50" />
            <p className="text-lg font-medium">Welcome to AI Streaming</p>
            <p className="text-sm">
              Start a conversation by typing a message below
            </p>
          </div>
        ) : (
          messages.map((message) => (
            <Message key={message.id} message={message} />
          ))
        )}
      </div>
    </ScrollArea>
  );
}
