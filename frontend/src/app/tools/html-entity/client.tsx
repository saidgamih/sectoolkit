"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { CopyButton } from "@/components/ui/copy-button";

const ENCODE_MAP: Record<string, string> = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;",
};

function encodeHTML(str: string): string {
  return str.replace(/[&<>"']/g, (char) => ENCODE_MAP[char] || char);
}

function decodeHTML(str: string): string {
  const textarea = document.createElement("textarea");
  textarea.innerHTML = str;
  return textarea.value;
}

type Mode = "encode" | "decode";

export function HTMLEntityClient() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [mode, setMode] = useState<Mode>("encode");

  const convert = (value: string, m: Mode) => {
    if (!value) {
      setOutput("");
      return;
    }
    setOutput(m === "encode" ? encodeHTML(value) : decodeHTML(value));
  };

  const handleInputChange = (value: string) => {
    setInput(value);
    convert(value, mode);
  };

  const handleModeSwitch = (m: Mode) => {
    setMode(m);
    setInput("");
    setOutput("");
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
          <div>
            <Label htmlFor="html-input">
              {mode === "encode" ? "Raw HTML / Text" : "HTML Entities"}
            </Label>
            <Textarea
              id="html-input"
              placeholder={
                mode === "encode"
                  ? 'e.g. <script>alert("xss")</script>'
                  : "e.g. &lt;script&gt;alert(&quot;xss&quot;)&lt;/script&gt;"
              }
              value={input}
              onChange={(e) => handleInputChange(e.target.value)}
              className="mt-2 min-h-[100px] font-mono"
            />
          </div>

          {output && (
            <div>
              <div className="flex items-center justify-between mb-1">
                <Label>{mode === "encode" ? "Encoded Output" : "Decoded Output"}</Label>
                <CopyButton text={output} />
              </div>
              <Textarea value={output} readOnly className="min-h-[100px] font-mono bg-secondary" />
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
