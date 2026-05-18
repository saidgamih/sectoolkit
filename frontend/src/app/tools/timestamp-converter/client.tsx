"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { CopyButton } from "@/components/ui/copy-button";

export function TimestampClient() {
  const [now, setNow] = useState(Math.floor(Date.now() / 1000));
  const [timestampInput, setTimestampInput] = useState("");
  const [dateFromTimestamp, setDateFromTimestamp] = useState("");
  const [dateInput, setDateInput] = useState("");
  const [timestampFromDate, setTimestampFromDate] = useState("");

  useEffect(() => {
    const interval = setInterval(() => {
      setNow(Math.floor(Date.now() / 1000));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleTimestampChange = (value: string) => {
    setTimestampInput(value);
    if (!value) {
      setDateFromTimestamp("");
      return;
    }
    const num = Number(value);
    if (isNaN(num)) {
      setDateFromTimestamp("Invalid timestamp");
      return;
    }
    // Auto-detect ms vs seconds
    const ts = value.length > 10 ? num : num * 1000;
    const date = new Date(ts);
    if (isNaN(date.getTime())) {
      setDateFromTimestamp("Invalid timestamp");
      return;
    }
    setDateFromTimestamp(
      `${date.toUTCString()}\n${date.toISOString()}\n${date.toLocaleString()}`
    );
  };

  const handleDateChange = (value: string) => {
    setDateInput(value);
    if (!value) {
      setTimestampFromDate("");
      return;
    }
    const date = new Date(value);
    if (isNaN(date.getTime())) {
      setTimestampFromDate("Invalid date");
      return;
    }
    const seconds = Math.floor(date.getTime() / 1000);
    setTimestampFromDate(`${seconds} (seconds)\n${date.getTime()} (milliseconds)`);
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <Label className="text-muted-foreground">Current Unix Timestamp</Label>
              <div className="text-2xl font-mono font-bold mt-1">{now}</div>
            </div>
            <CopyButton text={String(now)} />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Timestamp → Date</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="ts-input">Unix Timestamp</Label>
            <Input
              id="ts-input"
              type="text"
              placeholder="e.g. 1700000000"
              value={timestampInput}
              onChange={(e) => handleTimestampChange(e.target.value)}
              className="mt-2 font-mono"
            />
          </div>
          {dateFromTimestamp && (
            <div>
              <div className="flex items-center justify-between mb-1">
                <Label>Result</Label>
                <CopyButton text={dateFromTimestamp} />
              </div>
              <pre className="text-sm font-mono bg-secondary p-3 rounded-md whitespace-pre-wrap">
                {dateFromTimestamp}
              </pre>
            </div>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Date → Timestamp</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="date-input">Date & Time</Label>
            <Input
              id="date-input"
              type="datetime-local"
              value={dateInput}
              onChange={(e) => handleDateChange(e.target.value)}
              className="mt-2 font-mono"
            />
          </div>
          {timestampFromDate && (
            <div>
              <div className="flex items-center justify-between mb-1">
                <Label>Result</Label>
                <CopyButton text={timestampFromDate.split("\n")[0].split(" ")[0]} />
              </div>
              <pre className="text-sm font-mono bg-secondary p-3 rounded-md whitespace-pre-wrap">
                {timestampFromDate}
              </pre>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
