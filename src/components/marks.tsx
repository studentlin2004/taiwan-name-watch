import { KIND_LABEL, STATUS_LABEL, type Kind, type Status } from "@/data/cases";

const statusClass: Record<Status, string> = {
  verified: "border-stamp text-stamp",
  review: "border-ink text-ink",
  history: "border-line text-muted",
};

export function StatusMark({ status }: { status: Status }) {
  return (
    <span className={`inline-flex items-center border px-2 py-1 font-mono text-xs ${statusClass[status]}`}>
      {STATUS_LABEL[status]}
    </span>
  );
}

export function KindMark({ kind }: { kind: Kind }) {
  return <span className="font-mono text-xs tracking-wide text-muted">{KIND_LABEL[kind]}</span>;
}
