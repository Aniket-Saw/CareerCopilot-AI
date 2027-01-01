export type HealthResponse = {
  status: "ok" | "degraded";
  service: string;
  database: "connected" | "disconnected";
};

export type ServiceState = "checking" | "online" | "offline";
