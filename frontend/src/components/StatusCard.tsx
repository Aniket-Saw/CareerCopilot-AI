import { Activity, Database, Server } from "lucide-react";
import type { ServiceState } from "../types";

type Props = {
  title: string;
  description: string;
  state: ServiceState;
  kind: "api" | "database";
};

export function StatusCard({ title, description, state, kind }: Props) {
  const Icon = kind === "api" ? Server : Database;
  const label =
    state === "checking" ? "Checking" : state === "online" ? "Online" : "Offline";

  return (
    <section className="status-card">
      <div className="card-top">
        <div className="icon-tile"><Icon size={19} /></div>
        <span className={`status-pill ${state}`}>
          <Activity size={12} /> {label}
        </span>
      </div>
      <h3>{title}</h3>
      <p>{description}</p>
    </section>
  );
}
