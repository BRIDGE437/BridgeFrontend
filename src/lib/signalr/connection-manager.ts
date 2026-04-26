import {
  HubConnection,
  HubConnectionBuilder,
  HubConnectionState,
  LogLevel,
} from "@microsoft/signalr";

const API_BASE = process.env.NEXT_PUBLIC_API_URL;
if (!API_BASE) {
  throw new Error(
    "NEXT_PUBLIC_API_URL is not defined. Copy .env.example to .env.local and set it."
  );
}
const HUB_BASE = API_BASE.replace(/\/api$/, "");

type HubName = "chat" | "notifications" | "presence";

const HUB_URLS: Record<HubName, string> = {
  chat: `${HUB_BASE}/hubs/chat`,
  notifications: `${HUB_BASE}/hubs/notifications`,
  presence: `${HUB_BASE}/hubs/presence`,
};

class SignalRConnectionManager {
  private connections: Map<HubName, HubConnection> = new Map();
  private getAccessToken: (() => string | null) | null = null;

  setTokenAccessor(accessor: () => string | null) {
    this.getAccessToken = accessor;
  }

  private buildConnection(hubName: HubName): HubConnection {
    const connection = new HubConnectionBuilder()
      .withUrl(HUB_URLS[hubName], {
        accessTokenFactory: () => this.getAccessToken?.() ?? "",
      })
      .withAutomaticReconnect([0, 2000, 5000, 10000, 30000])
      .configureLogging(LogLevel.Warning)
      .build();

    connection.onreconnecting((error) => {
      console.warn(`[SignalR] ${hubName} reconnecting...`, error?.message);
    });

    connection.onreconnected((connectionId) => {
      console.info(`[SignalR] ${hubName} reconnected: ${connectionId}`);
    });

    connection.onclose((error) => {
      console.warn(`[SignalR] ${hubName} closed`, error?.message);
      this.connections.delete(hubName);
    });

    return connection;
  }

  async startConnection(hubName: HubName): Promise<HubConnection> {
    let connection = this.connections.get(hubName);

    if (connection && connection.state === HubConnectionState.Connected) {
      return connection;
    }

    if (connection) {
      try {
        await connection.stop();
      } catch {
        // ignore stop errors
      }
    }

    connection = this.buildConnection(hubName);
    this.connections.set(hubName, connection);

    try {
      await connection.start();
      console.info(`[SignalR] ${hubName} connected`);
    } catch (error) {
      console.error(`[SignalR] ${hubName} connection failed`, error);
      this.connections.delete(hubName);
      throw error;
    }

    return connection;
  }

  getConnection(hubName: HubName): HubConnection | undefined {
    return this.connections.get(hubName);
  }

  async stopConnection(hubName: HubName): Promise<void> {
    const connection = this.connections.get(hubName);
    if (connection) {
      try {
        await connection.stop();
      } catch {
        // ignore stop errors
      }
      this.connections.delete(hubName);
    }
  }

  async stopAll(): Promise<void> {
    const hubs: HubName[] = ["chat", "notifications", "presence"];
    await Promise.all(hubs.map((hub) => this.stopConnection(hub)));
  }

  async startAll(): Promise<void> {
    const hubs: HubName[] = ["chat", "notifications", "presence"];
    await Promise.allSettled(hubs.map((hub) => this.startConnection(hub)));
  }
}

export const signalRManager = new SignalRConnectionManager();
export type { HubName };
