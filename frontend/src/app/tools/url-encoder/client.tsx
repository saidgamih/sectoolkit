"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { CopyButton } from "@/components/ui/copy-button";

type Mode = "encode" | "decode";
type EncodeType = "component" | "uri";

export function URLEncoderClient() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [mode, setMode] = useState<Mode>("encode");
  const [encodeType, setEncodeType] = useState<EncodeType>("component");
  const [error, setError] = useState("");

  const convert = (value: string, m: Mode, t: EncodeType) => {
    if (!value) {
      setOutput("");
      setError("");
      return;
    }
    try {
      if (m === "encode") {
        setOutput(t === "component" ? encodeURIComponent(value) : encodeURI(value));
      } else {
        setOutput(t === "component" ? decodeURIComponent(value) : decodeURI(value));
      }
      setError("");
    } catch {
      setError(m === "decode" ? "Invalid encoded URL" : "Failed to encode");
      setOutput("");
    }
  };

  const handleInputChange = (value: string) => {
    setInput(value);
    convert(value, mode, encodeType);
  };

  const handleModeSwitch = (m: Mode) => {
    setMode(m);
    setInput("");
    setOutput("");
    setError("");
  };

  const handleTypeSwitch = (t: EncodeType) => {
    setEncodeType(t);
    convert(input, mode, t);
  };

  return (
    <div className="space-y-6">
      <div className="flex gap-2">
        <Button variant={mode === "encode" ? "default" : "outline"} onClick={() => handleModeSwitch("encode")}>
          Encode
        </Button>
        <Button variant={mode === "decode" ? "default" : "outline"} onClick={() => handleModeSwitch("decode")}>
          Decode
        </Button>
      </div>

      <Card>
        <CardContent className="p-6 space-y-4">
          {mode === "encode" && (
            <div>
              <Label>Encoding Type</Label>
              <div className="flex gap-2 mt-2">
                <button
                  onClick={() => handleTypeSwitch("component")}
                  className={`px-3 py-1.5 text-sm rounded-md border transition-colors ${
                    encodeType === "component"
                      ? "bg-primary text-primary-foreground border-primary"
                      : "border-border hover:bg-accent"
                  }`}
                >
                  encodeURIComponent
                </button>
                <button
                  onClick={() => handleTypeSwitch("uri")}
                  className={`px-3 py-1.5 text-sm rounded-md border transition-colors ${
                    encodeType === "uri"
                      ? "bg-primary text-primary-foreground border-primary"
                      : "border-border hover:bg-accent"
                  }`}
                >
                  encodeURI
                </button>
              </div>
            </div>
          )}

          <div>
            <Label htmlFor="url-input">{mode === "encode" ? "Text to Encode" : "URL to Decode"}</Label>
            <Textarea
              id="url-input"
              placeholder={mode === "encode" ? "Enter text or URL..." : "Enter encoded URL..."}
              value={input}
              onChange={(e) => handleInputChange(e.target.value)}
              className="mt-2 min-h-[80px] font-mono"
            />
          </div>

          {error && <p className="text-sm text-red-500">{error}</p>}

          {output && (
            <div>
              <div className="flex items-center justify-between mb-1">
                <Label>{mode === "encode" ? "Encoded Output" : "Decoded Output"}</Label>
                <CopyButton text={output} />
              </div>
              <Textarea value={output} readOnly className="min-h-[80px] font-mono bg-secondary" />
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
