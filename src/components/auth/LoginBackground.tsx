export function LoginBackground({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative min-h-screen bg-bridge-dark overflow-hidden flex items-center justify-center">
      {/* Warm orange glow - top left */}
      <div
        className="absolute top-[-10%] left-[-5%] w-[600px] h-[600px] rounded-full opacity-30"
        style={{
          background:
            "radial-gradient(ellipse, rgba(232, 86, 10, 0.4) 0%, rgba(232, 86, 10, 0.1) 40%, transparent 70%)",
        }}
      />
      {/* Warm orange glow - bottom right */}
      <div
        className="absolute bottom-[-15%] right-[-5%] w-[500px] h-[500px] rounded-full opacity-25"
        style={{
          background:
            "radial-gradient(ellipse, rgba(232, 86, 10, 0.35) 0%, rgba(180, 60, 10, 0.1) 40%, transparent 70%)",
        }}
      />
      {/* Subtle noise overlay */}
      <div className="absolute inset-0 opacity-[0.03] bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMDAiIGhlaWdodD0iMzAwIj48ZmlsdGVyIGlkPSJhIiB4PSIwIiB5PSIwIj48ZmVUdXJidWxlbmNlIGJhc2VGcmVxdWVuY3k9Ii43NSIgc3RpdGNoVGlsZXM9InN0aXRjaCIgdHlwZT0iZnJhY3RhbE5vaXNlIi8+PC9maWx0ZXI+PHJlY3Qgd2lkdGg9IjMwMCIgaGVpZ2h0PSIzMDAiIGZpbHRlcj0idXJsKCNhKSIgb3BhY2l0eT0iMSIvPjwvc3ZnPg==')]" />
      <div className="relative z-10 w-full">{children}</div>
    </div>
  );
}
