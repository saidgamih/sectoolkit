"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { CopyButton } from "@/components/ui/copy-button";

export function Base64Client() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [mode, setMode] = useState<"encode" | "decode">("encode");
  const [error, setError] = useState("");

  const handleConvert = () => {
    setError("");
    try {
      if (mode === "encode") {
        setOutput(btoa(unescape(encodeURIComponent(input))));
      } else {
        setOutput(decodeURIComponent(escape(atob(input))));
      }
    } catch {
      setError(mode === "decode" ? "Invalid Base64 input" : "Failed to encode");
      setOutput("");
    }
  };

  const handleInputChange = (value: string) => {
    setInput(value);
    setError("");
    if (!value) {
      setOutput("");
      return;
    }
    try {
      if (mode === "encode") {
        setOutput(btoa(unescape(encodeURIComponent(value))));
      } else {
        setOutput(decodeURIComponent(escape(atob(value))));
      }
      setError("");
    } catch {
      setOutput("");
      if (value.length > 3) {
        setError(mode === "decode" ? "Invalid Base64 input" : "Failed to encode");
      }
    }
  };

  const handleModeSwitch = (newMode: "encode" | "decode") => {
    setMode(newMode);
    setInput("");
    setOutput("");
    setError("");
  };

  return (
    <div className="space-y-6">
      <div className="flex gap-2">
        <Button
          variant={mode === "encode" ? "default" : "outline"}
          onClick={() => handleModeSwitch("encode")}
        >
          Encode
        </Button>
        <Button
          variant={mode === "decode" ? "default" : "outline"}
          onClick={() => handleModeSwitch("decode")}
        >
          Decode
        </Button>
      </div>

      <Card>
        <CardContent className="p-6 space-y-4">
          <div>
            <Label htmlFor="base64-input">
              {mode === "encode" ? "Plain Text" : "Base64 String"}
            </Label>
            <Textarea
              id="base64-input"
              placeholder={mode === "encode" ? "Enter text to encode..." : "Enter Base64 to decode..."}
              value={input}
              onChange={(e) => handleInputChange(e.target.value)}
              className="mt-2 min-h-[100px] font-mono"
            />
          </div>

          {error && (
            <p className="text-sm text-red-500">{error}</p>
          )}

          {output && (
            <div>
              <div className="flex items-center justify-between mb-1">
                <Label>{mode === "encode" ? "Base64 Output" : "Decoded Text"}</Label>
                <CopyButton text={output} />
              </div>
              <Textarea
                value={output}
                readOnly
                className="min-h-[100px] font-mono bg-secondary"
              />
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
