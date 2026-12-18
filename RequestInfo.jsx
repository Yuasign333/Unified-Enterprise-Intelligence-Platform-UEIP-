import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { REQUEST_TOPICS } from "@/lib/requests";

export default function RequestInfo({ unitName, onSubmit }) {
  const [open, setOpen] = useState(false);
  const [topic, setTopic] = useState(REQUEST_TOPICS[0]);
  const [question, setQuestion] = useState("");
  const [purpose, setPurpose] = useState("");
  const ready = question.trim().length > 0 && purpose.trim().length > 0;

  const submit = (event) => {
    event.preventDefault();
    if (!ready) return;
    onSubmit({ topic, question: question.trim(), purpose: purpose.trim() });
    setQuestion("");
    setPurpose("");
    setTopic(REQUEST_TOPICS[0]);
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <button
          type="button"
          className="shrink-0 rounded-full border border-[#c9a227]/70 bg-white/70 px-2 py-0.5 text-[9px] font-semibold tracking-tight text-[#0f2a4a] backdrop-blur-md transition-all duration-200 ease-out hover:-translate-y-px hover:border-[#c9a227] hover:bg-white hover:shadow-[0_6px_16px_-10px_rgba(15,42,74,0.6)] active:scale-95"
        >
          Request info
        </button>
      </DialogTrigger>
      <DialogContent className="max-w-sm">
        <DialogHeader>
          <DialogTitle className="text-sm font-semibold">Request info from the Manager Agent</DialogTitle>
          <p className="text-[11px] text-muted-foreground">{unitName} · illustrative only</p>
        </DialogHeader>

        <form onSubmit={submit} className="mt-1 space-y-2.5">
          <div className="space-y-1">
            <Label htmlFor="request-topic" className="text-[11px] font-medium">
              Topic
            </Label>
            <Select value={topic} onValueChange={setTopic}>
              <SelectTrigger id="request-topic" className="h-8 text-[12px]">
                <SelectValue placeholder="Choose a topic" />
              </SelectTrigger>
              <SelectContent>
                {REQUEST_TOPICS.map((item) => (
                  <SelectItem key={item} value={item} className="text-[12px]">
                    {item}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-1">
            <Label htmlFor="request-question" className="text-[11px] font-medium">
              Question
            </Label>
            <Input
              id="request-question"
              value={question}
              onChange={(event) => setQuestion(event.target.value)}
              placeholder="What do you need to know?"
              maxLength={140}
              className="h-8 text-[12px]"
            />
          </div>

          <div className="space-y-1">
            <Label htmlFor="request-purpose" className="text-[11px] font-medium">
              Purpose
            </Label>
            <Input
              id="request-purpose"
              value={purpose}
              onChange={(event) => setPurpose(event.target.value)}
              placeholder="How the answer will be used"
              maxLength={140}
              className="h-8 text-[12px]"
            />
          </div>

          <Button type="submit" size="sm" disabled={!ready} className="w-full">
            Submit
          </Button>

          <p className="text-[10px] leading-snug text-muted-foreground">
            Requests are answered only from approved information. The Manager Agent recommends; people decide.
          </p>
        </form>
      </DialogContent>
    </Dialog>
  );
}
