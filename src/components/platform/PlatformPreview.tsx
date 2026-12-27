"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ChatCircle, Check, CreditCard, FilmStrip, FolderSimple, UsersThree } from "@phosphor-icons/react";
import { preview, type PreviewStatus } from "@/content/pages/platform";
import { cn } from "@/lib/utils";

const tabs = [
  { id: "content", label: "Content", icon: FilmStrip },
  { id: "projects", label: "Projects", icon: FolderSimple },
  { id: "creators", label: "Creators", icon: UsersThree },
  { id: "messages", label: "Messages", icon: ChatCircle },
  { id: "payments", label: "Payments", icon: CreditCard },
] as const;

type TabId = (typeof tabs)[number]["id"];

const statusClass: Record<PreviewStatus, string> = {
  review: "bg-sun",
  pending: "bg-sun",
  changes: "bg-tangerine",
  progress: "bg-lilac",
  approved: "bg-[#bfeccf]",
  paid: "bg-[#bfeccf]",
};

function Status({ value }: { value: PreviewStatus }) {
  return (
    <span className={cn("inline-block rounded-full px-2.5 py-0.5 text-[0.8125rem] font-semibold whitespace-nowrap text-ink", statusClass[value])}>
      {preview.labels[value]}
    </span>
  );
}

const smallButton = "min-h-10 flex-1 rounded-full px-3 text-[0.875rem] font-semibold transition-colors duration-150";

function ContentPanel() {
  const [statuses, setStatuses] = useState(preview.content.map((item) => item.status));
  const update = (index: number, value: PreviewStatus) => setStatuses(statuses.map((s, i) => (i === index ? value : s)));

  return (
    <ul className="grid gap-4 sm:grid-cols-3">
      {preview.content.map((item, i) => (
        <li key={item.name} className="flex gap-4 rounded-video border border-line p-3 sm:flex-col">
          <div className="relative aspect-[4/5] w-24 shrink-0 overflow-hidden rounded-control sm:w-full">
            <Image src={`/video/${item.file}.webp`} alt="" fill sizes="(min-width: 640px) 260px, 96px" className="object-cover" />
          </div>
          <div className="flex flex-1 flex-col items-start gap-2">
            <p className="font-semibold">{item.name}</p>
            <span aria-live="polite">
              <Status value={statuses[i] ?? item.status} />
            </span>
            <div className="mt-auto flex w-full flex-wrap gap-2 pt-1">
              {statuses[i] === "review" ? (
                <>
                  <button type="button" onClick={() => update(i, "approved")} aria-label={`Approve ${item.name}`} className={cn(smallButton, "bg-accent text-paper hover:bg-accent-dark")}>
                    Approve
                  </button>
                  <button type="button" onClick={() => update(i, "changes")} aria-label={`Edit ${item.name}`} className={cn(smallButton, "border border-muted hover:bg-mist")}>
                    Edit
                  </button>
                </>
              ) : (
                <button type="button" onClick={() => update(i, "review")} aria-label={`Undo ${item.name}`} className={cn(smallButton, "border border-muted hover:bg-mist")}>
                  Undo
                </button>
              )}
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}

function CreatorsPanel() {
  const [chosen, setChosen] = useState<string[]>([]);
  return (
    <ul className="grid gap-4 sm:grid-cols-2">
      {preview.creators.map((creator) => {
        const on = chosen.includes(creator.name);
        return (
          <li key={creator.name} className="rounded-video border border-line p-4">
            <p className="font-semibold">{creator.name}</p>
            <p className="text-small text-muted">{creator.detail}</p>
            <p className="mt-2 text-small">{creator.tags.join(", ")}</p>
            <button
              type="button"
              aria-pressed={on}
              aria-label={`Shortlist ${creator.name}`}
              onClick={() => setChosen(on ? chosen.filter((name) => name !== creator.name) : [...chosen, creator.name])}
              className={cn("mt-3 inline-flex min-h-10 items-center gap-2 rounded-full px-4 text-[0.875rem] font-semibold transition-colors duration-150", on ? "bg-accent text-paper" : "border border-muted hover:bg-mist")}
            >
              {on && <Check size={16} weight="bold" />}
              {on ? "Shortlisted" : "Shortlist"}
            </button>
          </li>
        );
      })}
    </ul>
  );
}

const panels: Record<TabId, () => React.ReactNode> = {
  content: ContentPanel,
  creators: CreatorsPanel,
  projects: () => (
    <ul className="space-y-4">
      {preview.projects.map((project) => (
        <li key={project.name} className="rounded-video border border-line p-5">
          <div className="flex flex-wrap items-baseline justify-between gap-x-4">
            <p className="font-semibold">{project.name}</p>
            <p className="text-small text-muted">
              {project.done} of {project.total} videos
            </p>
          </div>
          <div className="mt-3 h-2.5 overflow-hidden rounded-full bg-lilac">
            <div className="h-full rounded-full bg-accent" style={{ width: `${(project.done / project.total) * 100}%` }} />
          </div>
          <p className="mt-2 text-small text-muted">{project.detail}</p>
        </li>
      ))}
    </ul>
  ),
  messages: () => (
    <ul className="space-y-4">
      {preview.messages.map((message) => (
        <li key={message.text} className={cn("max-w-[34ch] rounded-video px-5 py-3.5", message.mine ? "ml-auto bg-accent text-paper" : "bg-lilac")}>
          <span className="block text-[0.8125rem] font-semibold">{message.from}</span>
          {message.text}
        </li>
      ))}
    </ul>
  ),
  payments: () => (
    <ul>
      {preview.payments.map((payment) => (
        <li key={payment.name} className="flex items-center justify-between gap-4 border-b border-line py-5 first:pt-0">
          <span>
            <span className="block font-semibold">{payment.name}</span>
            <span className="text-small text-muted">{payment.detail}</span>
          </span>
          <Status value={payment.status} />
        </li>
      ))}
    </ul>
  ),
};

/** Interactive picture of the dashboard, using the sections of the real app. */
export function PlatformPreview() {
  const [active, setActive] = useState<TabId>("content");
  const list = useRef<HTMLDivElement>(null);
  const Panel = panels[active];

  function onKeyDown(event: React.KeyboardEvent) {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[event.key];
    if (!step) return;
    event.preventDefault();
    const index = (tabs.findIndex((tab) => tab.id === active) + step + tabs.length) % tabs.length;
    setActive(tabs[index]!.id);
    list.current?.querySelectorAll("button")[index]?.focus();
  }

  return (
    <div className="overflow-hidden rounded-panel bg-paper text-ink md:grid md:grid-cols-[14rem_1fr]">
      <div className="bg-mist p-3 md:p-5">
        <p className="hidden px-3 pb-4 font-semibold md:block">{preview.workspace}</p>
        <div ref={list} role="tablist" aria-label="Dashboard sections" onKeyDown={onKeyDown} className="flex gap-1 overflow-x-auto md:flex-col">
          {tabs.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              role="tab"
              id={`tab-${id}`}
              aria-selected={id === active}
              aria-controls="preview-panel"
              tabIndex={id === active ? 0 : -1}
              onClick={() => setActive(id)}
              className={cn(
                "flex min-h-11 shrink-0 items-center gap-2.5 rounded-control px-3 text-small font-semibold transition-colors duration-150 focus-visible:outline-offset-[-2px] focus-visible:outline-accent",
                id === active ? "bg-accent text-paper focus-visible:outline-paper" : "hover:bg-lilac",
              )}
            >
              <Icon size={20} aria-hidden="true" />
              {label}
            </button>
          ))}
        </div>
      </div>
      <div className="flex flex-col md:min-h-[33rem]">
        <div id="preview-panel" role="tabpanel" aria-labelledby={`tab-${active}`} className="flex-1 p-4 md:p-7 [&_:focus-visible]:outline-accent">
          <Panel />
        </div>
        <p className="border-t border-line px-4 py-3 text-small text-muted md:px-7">{preview.note}</p>
      </div>
    </div>
  );
}
