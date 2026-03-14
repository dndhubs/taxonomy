/**
 * @file packages/dndhub/types/src/fluxr/protocol.ts
 * @package @dndhub/types
 * @layer Layer 1 — Foundation Types
 *
 * FluxrProtocolTaxonomy — v1.0 (ADR-11 adopted)
 *
 * CRITICAL FIX (C1, ADR-11): WebRTC is now its own first-class protocol.
 * In v3.0 it was incorrectly listed as a webapi driver, causing routing
 * ambiguity in ProtocolAdapterFactory. `webrtc` is now exclusively routed
 * to @fluxr/webrtc-adaptr.
 *
 * `webapi` covers ONLY browser-native storage APIs:
 *   localstorage | sessionstorage | indexeddb | cookies | cacheapi
 *
 * @see ADR-11 in Fluxr System Blueprint v1.0
 */

// ── Browser-native (no network, quota-managed) ──────────────────────────────

/**
 * Browser-native storage APIs (zero network I/O).
 *
 * @example
 * const protocol: WebapiProtocol = 'webapi';
 */
export type WebapiProtocol = 'webapi';

// ── Browser Runtime / Offline Execution ─────────────────────────────────────

/**
 * Service Worker-backed execution channel (offline-first orchestration).
 * Useful for background sync, offline queues, and cache interception.
 *
 * @example
 * const protocol: ServiceWorkerProtocol = 'sw';
 */
export type ServiceWorkerProtocol = 'sw';

// ── P2P Transport (ADR-11: own protocol, NOT a webapi driver) ───────────────

/**
 * WebRTC data channels + media tracks.
 * Routes to @fluxr/webrtc-adaptr ONLY. (ADR-11)
 *
 * @example
 * const protocol: WebRtcProtocol = 'webrtc';
 */
export type WebRtcProtocol = 'webrtc';

// ── HTTP Family ─────────────────────────────────────────────────────────────

/**
 * HTTPS REST / PostgREST / S3 / provider APIs (TLS required).
 *
 * @example
 * const protocol: HttpsProtocol = 'https';
 */
export type HttpsProtocol = 'https';

/**
 * HTTP (non-TLS). Dev/internal only. CI should block 'http' in env=prod.
 *
 * @example
 * const protocol: HttpProtocol = 'http';
 */
export type HttpProtocol = 'http';

/**
 * HTTP/2 transport (binary framing, multiplexing).
 *
 * @example
 * const protocol: Http2Protocol = 'http2';
 */
export type Http2Protocol = 'http2';

/**
 * HTTP/3 transport (QUIC-based).
 *
 * @example
 * const protocol: Http3Protocol = 'http3';
 */
export type Http3Protocol = 'http3';

/**
 * Server-Sent Events (EventSource) — one-way streaming over HTTP.
 *
 * @example
 * const protocol: SseProtocol = 'sse';
 */
export type SseProtocol = 'sse';

// ── Realtime ────────────────────────────────────────────────────────────────

/**
 * WebSocket non-TLS (dev/internal) / WS — Supabase Realtime, socket.io, custom WS gateways.
 *
 * @example
 * const protocol: WebSocketNonTLSProtocol = 'ws';
 */
export type WebSocketNonTLSProtocol = 'ws';

/**
 * WebSocket TLS (production) / WSS — Supabase Realtime, socket.io, custom WS gateways.
 *
 * @example
 * const protocol: WebSocketTLSProtocol = 'wss';
 */
export type WebSocketTLSProtocol = 'wss';

// ── Raw Sockets ─────────────────────────────────────────────────────────────

/**
 * TCP — database wire protocols, custom binary transports.
 * Server-only (Node/runtime socket access required).
 *
 * @example
 * const protocol: TcpProtocol = 'tcp';
 */
export type TcpProtocol = 'tcp';

/**
 * UDP — datagram transport (DNS-style, telemetry, custom RTP-ish payloads).
 * Server-only (Node/runtime socket access required).
 *
 * @example
 * const protocol: UdpProtocol = 'udp';
 */
export type UdpProtocol = 'udp';

/**
 * QUIC — modern UDP-based transport.
 * In browsers this typically maps to WebTransport; on servers it maps to QUIC libs.
 *
 * @example
 * const protocol: QuicProtocol = 'quic';
 */
export type QuicProtocol = 'quic';

// ── RPC ─────────────────────────────────────────────────────────────────────

/**
 * gRPC — HTTP/2 bi-directional streaming RPC.
 *
 * @example
 * const protocol: GrpcProtocol = 'grpc';
 */
export type GrpcProtocol = 'grpc';

// ── Messaging / IoT ─────────────────────────────────────────────────────────

/**
 * MQTT 3.1 / 5.0 pub/sub (QoS 0/1/2).
 *
 * @example
 * const protocol: MqttProtocol = 'mqtt';
 */
export type MqttProtocol = 'mqtt';

/**
 * AMQP 0-9-1 (RabbitMQ) / AMQP 1.0 messaging.
 *
 * @example
 * const protocol: AmqpProtocol = 'amqp';
 */
export type AmqpProtocol = 'amqp';

/**
 * CoAP — constrained IoT devices (RFC 7252).
 *
 * @example
 * const protocol: CoapProtocol = 'coap';
 */
export type CoapProtocol = 'coap';

/**
 * LwM2M — lightweight M2M device management (typically over CoAP).
 *
 * @example
 * const protocol: Lwm2mProtocol = 'lwm2m';
 */
export type Lwm2mProtocol = 'lwm2m';

/**
 * Modbus — industrial automation protocol (RTU/TCP variants).
 *
 * @example
 * const protocol: ModbusProtocol = 'modbus';
 */
export type ModbusProtocol = 'modbus';

/**
 * OPC UA — industrial interoperability protocol (client/server + pubsub variants).
 *
 * @example
 * const protocol: OpcuaProtocol = 'opcua';
 */
export type OpcuaProtocol = 'opcua';

// ── Storage / File ──────────────────────────────────────────────────────────

/**
 * In-process memory adapter (Map/LRU-like). Zero network.
 *
 * @example
 * const protocol: MemoryProtocol = 'memory';
 */
export type MemoryProtocol = 'memory';

/**
 * Filesystem I/O (Node.js fs). Server-only.
 *
 * @example
 * const protocol: FileProtocol = 'file';
 */
export type FileProtocol = 'file';

/**
 * SSH / SFTP transport. Server-only.
 *
 * @example
 * const protocol: SshProtocol = 'ssh';
 */
export type SshProtocol = 'ssh';

/**
 * FTP / FTPS (legacy support). Server-only.
 *
 * @example
 * const protocol: FtpProtocol = 'ftp';
 */
export type FtpProtocol = 'ftp';

// ── Media / Streaming ───────────────────────────────────────────────────────

/**
 * RTMP — legacy live ingest / streaming (server-side tooling).
 *
 * @example
 * const protocol: RtmpProtocol = 'rtmp';
 */
export type RtmpProtocol = 'rtmp';

/**
 * HLS — HTTP Live Streaming (playlist + segment delivery).
 *
 * @example
 * const protocol: HlsProtocol = 'hls';
 */
export type HlsProtocol = 'hls';

/**
 * MPEG-DASH — adaptive bitrate streaming (manifest + segment delivery).
 *
 * @example
 * const protocol: DashProtocol = 'dash';
 */
export type DashProtocol = 'dash';

// ── Distributed Content / P2P Overlay ───────────────────────────────────────

/**
 * IPFS — content-addressed distribution (typically powered by libp2p).
 *
 * @example
 * const protocol: IpfsProtocol = 'ipfs';
 */
export type IpfsProtocol = 'ipfs';

/**
 * libp2p — modular P2P networking stack.
 *
 * @example
 * const protocol: Libp2pProtocol = 'libp2p';
 */
export type Libp2pProtocol = 'libp2p';

// ── Distributed Ledger ──────────────────────────────────────────────────────

/**
 * Blockchain protocols — JSON-RPC / EVM / Solana-style RPC, indexers, etc.
 *
 * @example
 * const protocol: BlockchainProtocol = 'blockchain';
 */
export type BlockchainProtocol = 'blockchain';

// ── Email / Mail Transport ───────────────────────────────────────────────────

/**
 * SMTP — outbound mail transport (client → server relay).
 *
 * @example
 * const protocol: SmtpProtocol = 'smtp';
 */
export type SmtpProtocol = 'smtp';

/**
 * IMAP — inbound mail retrieval + mailbox sync (folders, flags, search).
 *
 * @example
 * const protocol: ImapProtocol = 'imap';
 */
export type ImapProtocol = 'imap';

/**
 * POP3 — legacy inbound mail retrieval (download-and-delete style).
 *
 * @example
 * const protocol: Pop3Protocol = 'pop3';
 */
export type Pop3Protocol = 'pop3';

/**
 * Core union — includes all individual protocol taxonomy types.
 */
export type FluxrProtocolTaxonomy =
  | WebapiProtocol
  | ServiceWorkerProtocol
  | WebRtcProtocol
  | HttpsProtocol
  | HttpProtocol
  | Http2Protocol
  | Http3Protocol
  | SseProtocol
  | WebSocketNonTLSProtocol
  | WebSocketTLSProtocol
  | TcpProtocol
  | UdpProtocol
  | QuicProtocol
  | GrpcProtocol
  | MqttProtocol
  | AmqpProtocol
  | CoapProtocol
  | Lwm2mProtocol
  | ModbusProtocol
  | OpcuaProtocol
  | MemoryProtocol
  | FileProtocol
  | SshProtocol
  | FtpProtocol
  | RtmpProtocol
  | HlsProtocol
  | DashProtocol
  | IpfsProtocol
  | Libp2pProtocol
  | SmtpProtocol
  | ImapProtocol
  | Pop3Protocol
  | BlockchainProtocol;

// ── Group Unions (families) ─────────────────────────────────────────────────

/**
 * HTTP-family protocols.
 *
 * @example
 * const p: HttpProtocolTaxonomy = 'https';
 */
export type HttpProtocolTaxonomy = HttpProtocol | HttpsProtocol | Http2Protocol | Http3Protocol;

/**
 * Realtime protocols (push/streaming connections).
 *
 * @example
 * const p: RealtimeProtocolTaxonomy = 'ws';
 */
export type RealtimeProtocolTaxonomy = WebSocketNonTLSProtocol | WebSocketTLSProtocol | SseProtocol;

/**
 * Media streaming protocols.
 *
 * @example
 * const p: MediaStreamingProtocolTaxonomy = 'hls';
 */
export type MediaStreamingProtocolTaxonomy = RtmpProtocol | HlsProtocol | DashProtocol;

/**
 * IoT protocols (device messaging/management + industrial).
 *
 * @example
 * const p: IoTProtocolTaxonomy = 'lwm2m';
 */
export type IoTProtocolTaxonomy =
  | MqttProtocol
  | CoapProtocol
  | Lwm2mProtocol
  | ModbusProtocol
  | OpcuaProtocol;

/**
 * P2P overlay protocols.
 *
 * @example
 * const p: P2pOverlayProtocolTaxonomy = 'libp2p';
 */
export type P2pOverlayProtocolTaxonomy = WebRtcProtocol | IpfsProtocol | Libp2pProtocol;

/**
 * Storage-oriented protocols (local adapters).
 *
 * @example
 * const p: StorageProtocolTaxonomy = 'memory';
 */
export type StorageProtocolTaxonomy = WebapiProtocol | MemoryProtocol | FileProtocol;

/**
 * Protocols that are browser-only by nature.
 *
 * @example
 * const p: BrowserOnlyProtocolTaxonomy = 'webapi';
 */
export type BrowserOnlyProtocolTaxonomy = WebapiProtocol | ServiceWorkerProtocol;


/**
 * Email protocol family.
 *
 * @example
 * const p: EmailProtocolTaxonomy = 'imap';
 */
export type EmailProtocolTaxonomy = SmtpProtocol | ImapProtocol | Pop3Protocol;

// ── Driver Taxonomies (per-protocol submodes) ───────────────────────────────

/**
 * HTTP-family drivers (kept for compatibility where a "driver" slot exists).
 *
 * @example
 * const d: HttpDriverTaxonomy = 'http2';
 */
export type HttpDriverTaxonomy = 'http' | 'https' | 'http2' | 'http3';

/**
 * WebRTC-protocol-specific drivers (ADR-11).
 */
export type WebRtcDriverTaxonomy =
  | 'webrtc' // data channels (SCTP over DTLS)
  | 'webrtc-media'; // media tracks (audio/video)

// ── Environment Safety Taxonomies ───────────────────────────────────────────

/**
 * Protocols that are safe for browser environments.
 * (No TCP/UDP raw sockets, SSH/FTP, or filesystem access from browser.)
 */
export type BrowserSafeProtocolTaxonomy =
  | WebapiProtocol
  | ServiceWorkerProtocol
  | WebRtcProtocol
  | HttpProtocol
  | HttpsProtocol
  | Http2Protocol
  | Http3Protocol
  | SseProtocol
  | WebSocketNonTLSProtocol
  | WebSocketTLSProtocol
  | QuicProtocol
  | MemoryProtocol
  | HlsProtocol
  | DashProtocol
  | IpfsProtocol
  | Libp2pProtocol
  | BlockchainProtocol;

/**
 * Protocols that require a server/Node.js runtime (privileged I/O or sockets).
 */
export type ServerOnlyProtocolTaxonomy =
  | TcpProtocol
  | UdpProtocol
  | GrpcProtocol
  | MqttProtocol
  | AmqpProtocol
  | CoapProtocol
  | Lwm2mProtocol
  | ModbusProtocol
  | OpcuaProtocol
  | FileProtocol
  | SshProtocol
  | FtpProtocol
  | RtmpProtocol;