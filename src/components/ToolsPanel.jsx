import React, { useEffect, useState } from "react";
import {
  Wrench,
  AlertCircle,
  Calculator,
  CloudRain,
  Image,
  Database,
  FileText,
  Loader2,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";

const API_BASE = "https://intern-test-frontend-mbcr.onrender.com";

const toolIcons = {
  weather: CloudRain,
  calculator: Calculator,
  "image generator": Image,
  "database query": Database,
  "file operations": FileText,
};

function getToolIcon(toolName) {
  const normalizedName = toolName.toLowerCase();
  for (const [key, Icon] of Object.entries(toolIcons)) {
    if (normalizedName.includes(key)) {
      return Icon;
    }
  }
  return Wrench;
}

export default function ToolsPanel() {
  const [tools, setTools] = useState([]);
  const [err, setErr] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    fetch(`${API_BASE}/tools`)
      .then((r) => r.json())
      .then((data) => {
        if (mounted) {
          setTools(data.tools || data);
          setLoading(false);
        }
      })
      .catch((e) => {
        if (mounted) {
          setErr(e.message);
          setLoading(false);
        }
      });
    return () => {
      mounted = false;
    };
  }, []);

  return (
    <Card className="h-[700px] shadow-lg border-border/50">
      <CardHeader className="pb-4">
        <CardTitle className="flex items-center gap-2 text-xl">
          <Wrench className="h-5 w-5 text-primary" />
          Available Tools
          <Badge variant="secondary" className="ml-auto">
            {tools.length}
          </Badge>
        </CardTitle>
      </CardHeader>

      <CardContent className="space-y-3">
        {loading ? (
          <div className="flex items-center justify-center py-8">
            <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
            <span className="ml-2 text-muted-foreground">Loading tools...</span>
          </div>
        ) : err ? (
          <div className="flex items-center gap-2 p-4 bg-destructive/10 border border-destructive/20 rounded-lg">
            <AlertCircle className="h-5 w-5 text-destructive" />
            <div>
              <p className="font-medium text-destructive">
                Error loading tools
              </p>
              <p className="text-sm text-destructive/80">{err}</p>
            </div>
          </div>
        ) : tools.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground">
            <Wrench className="h-12 w-12 mx-auto mb-4 opacity-50" />
            <p>No tools available</p>
          </div>
        ) : (
          tools.map((tool) => {
            const IconComponent = getToolIcon(tool.name || "");
            return (
              <div
                key={tool.id}
                className="p-4 border rounded-lg bg-card/50 backdrop-blur-sm hover:bg-card/80 transition-colors"
              >
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-md bg-primary/10 border border-primary/20 shrink-0">
                    <IconComponent className="h-4 w-4 text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-medium text-sm mb-1 truncate">
                      {tool.name}
                    </h4>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {tool.description || "No description available"}
                    </p>
                  </div>
                </div>
              </div>
            );
          })
        )}

        <div className="mt-6 p-3 bg-muted/50 rounded-lg border-l-4 border-primary">
          <p className="text-xs text-muted-foreground">
            <strong className="text-foreground">Tip:</strong> Tools will appear
            here when the AI assistant calls them during conversation.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
