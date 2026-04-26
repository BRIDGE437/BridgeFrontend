# BridgeFront1

Bridge platformunun web frontend'i. Next.js 14 (App Router) + TypeScript + Tailwind. Backend olarak [`BridgeApi`](../BridgeApi) (.NET) servisine bağlanır; gerçek zamanlı mesajlaşma, bildirim ve presence için SignalR kullanır.

> Frontend hâlâ aktif geliştirme aşamasındadır.

## Setup

1. Bağımlılıklar:
   ```bash
   npm install
   ```

2. Environment dosyası:
   ```bash
   cp .env.example .env.local
   ```
   `.env.local` içindeki değerleri kendi ortamına göre doldur:
   - `NEXT_PUBLIC_API_URL` — BridgeApi base URL'i (örn. `https://localhost:7065/api`).
   - `NEXT_PUBLIC_GOOGLE_CLIENT_ID` — Google OAuth client ID (login için).

3. Backend'i çalıştır: `BridgeApi` servisi `NEXT_PUBLIC_API_URL`'de erişilebilir olmalı.

4. Dev server:
   ```bash
   npm run dev
   ```
   [http://localhost:3000](http://localhost:3000) adresinden açılır.

## Komutlar

- `npm run dev` — geliştirme sunucusu
- `npm run build` — prod build
- `npm run start` — prod sunucu
- `npm run lint` — ESLint

## Mimari Notlar

- **Auth**: JWT access + refresh token akışı. Token'lar şu an `localStorage`'da tutuluyor (XSS yüzeyi var; ileride httpOnly cookie'ye geçiş düşünülüyor).
- **API**: `src/lib/api/client.ts` — axios instance, 401 üzerine otomatik refresh.
- **Realtime**: `src/lib/signalr/` — chat / notifications / presence hub'ları.
- **State**: TanStack Query + React Context provider'lar (`src/lib/providers/`).
