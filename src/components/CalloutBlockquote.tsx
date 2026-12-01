import React, { Children, isValidElement, cloneElement } from "react";
import {
  Info,
  Lightbulb,
  AlertCircle,
  AlertTriangle,
  ShieldAlert,
  HelpCircle,
} from "lucide-react";

type CalloutType = "NOTE" | "TIP" | "IMPORTANT" | "WARNING" | "CAUTION" | "QUESTION";

interface CalloutConfig {
  label: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
  containerClass: string;
  titleClass: string;
}

const CALLOUT_CONFIG: Record<CalloutType, CalloutConfig> = {
  NOTE: {
    label: "Note",
    icon: Info,
    containerClass: "border-sky-400/25 border-l-sky-400 bg-sky-500/[0.07]",
    titleClass: "text-sky-400",
  },
  TIP: {
    label: "Tip",
    icon: Lightbulb,
    containerClass: "border-emerald-400/25 border-l-emerald-400 bg-emerald-500/[0.07]",
    titleClass: "text-emerald-400",
  },
  IMPORTANT: {
    label: "Important",
    icon: AlertCircle,
    containerClass: "border-violet-400/25 border-l-violet-400 bg-violet-500/[0.07]",
    titleClass: "text-violet-400",
  },
  WARNING: {
    label: "Warning",
    icon: AlertTriangle,
    containerClass: "border-amber-400/25 border-l-amber-400 bg-amber-500/[0.07]",
    titleClass: "text-amber-400",
  },
  CAUTION: {
    label: "Caution",
    icon: ShieldAlert,
    containerClass: "border-rose-500/25 border-l-rose-500 bg-rose-500/[0.07]",
    titleClass: "text-rose-400",
  },
  QUESTION: {
    label: "Question",
    icon: HelpCircle,
    containerClass: "border-cyan-400/25 border-l-cyan-400 bg-cyan-500/[0.07]",
    titleClass: "text-cyan-400",
  },
};

const CALLOUT_REGEX = /^\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION|QUESTION)\](?:\s*\n|\s+)?/i;

function extractCallout(children: React.ReactNode): {
  type: CalloutType;
  body: React.ReactNode[];
} | null {
  const childArray = Children.toArray(children);

  // Find the first non-whitespace child element (usually a <p> tag)
  const firstIndex = childArray.findIndex(
    (child) => !(typeof child === "string" && child.trim() === "")
  );

  if (firstIndex === -1) return null;

  const firstChild = childArray[firstIndex];
  const restChildren = childArray.slice(firstIndex + 1);

  // Handle direct text node
  if (typeof firstChild === "string") {
    const match = firstChild.match(CALLOUT_REGEX);
    if (!match) return null;

    const type = match[1].toUpperCase() as CalloutType;
    const remainder = firstChild.slice(match[0].length);
    const body = remainder.trim() ? [remainder, ...restChildren] : restChildren;
    return { type, body };
  }

  // Handle standard MDX/Markdown structure: <p>[!NOTE]\n...</p>
  if (isValidElement<{ children?: React.ReactNode }>(firstChild)) {
    const pChildren = Children.toArray(firstChild.props.children);
    const firstTextIdx = pChildren.findIndex(
      (c) => !(typeof c === "string" && c.trim() === "")
    );

    if (firstTextIdx === -1) return null;

    const firstNode = pChildren[firstTextIdx];
    if (typeof firstNode !== "string") return null;

    const match = firstNode.match(CALLOUT_REGEX);
    if (!match) return null;

    const type = match[1].toUpperCase() as CalloutType;
    const remainder = firstNode.slice(match[0].length);
    const remainingPChildren = pChildren.slice(firstTextIdx + 1);

    const newPChildren =
      remainder.length > 0 ? [remainder, ...remainingPChildren] : remainingPChildren;

    // Remove leading <br /> if Markdown inserted a hard line break right after [!NOTE]
    const cleanedPChildren =
      newPChildren.length > 0 &&
      isValidElement(newPChildren[0]) &&
      newPChildren[0].type === "br"
        ? newPChildren.slice(1)
        : newPChildren;

    const hasRemainingContent = cleanedPChildren.some(
      (c) => !(typeof c === "string" && c.trim() === "")
    );

    if (hasRemainingContent) {
      const updatedFirstChild = cloneElement(firstChild, undefined, ...cleanedPChildren);
      return { type, body: [updatedFirstChild, ...restChildren] };
    }

    return { type, body: restChildren };
  }

  return null;
}

export function CalloutBlockquote({
  children,
  ...rest
}: React.BlockquoteHTMLAttributes<HTMLQuoteElement>) {
  const parsed = extractCallout(children);

  if (!parsed) {
    return <blockquote {...rest}>{children}</blockquote>;
  }

  const config = CALLOUT_CONFIG[parsed.type];
  const Icon = config.icon;

  return (
    <div
      role="note"
      aria-label={config.label}
      className={`my-8 rounded-lg border border-l-4 px-5 py-4 not-italic ${config.containerClass}`}
    >
      <div
        className={`mb-2.5 flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[2px] ${config.titleClass}`}
      >
        <Icon size={15} className="shrink-0" />
        <span>{config.label}</span>
      </div>
      <div className="callout-body text-white/80 [&>h3]:mt-1 [&>h3]:mb-3 [&>h3]:text-base [&>h3]:normal-case [&>h3]:tracking-normal [&>p]:mb-3 [&>p]:text-base [&>p]:leading-relaxed [&>p]:text-white/80 [&>p:last-child]:mb-0 [&>ul]:mb-3 [&>ul:last-child]:mb-0 [&>ol]:mb-3 [&>ol:last-child]:mb-0 [&_li]:text-base [&_li]:text-white/80 [&_pre]:my-3 [&_pre:last-child]:mb-0">
        {parsed.body}
      </div>
    </div>
  );
}
