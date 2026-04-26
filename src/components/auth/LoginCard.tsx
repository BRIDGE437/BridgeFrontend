export function LoginCard({ children }: { children: React.ReactNode }) {
  return (
    <div className="w-full max-w-[440px] mx-auto">
      <div className="bg-bridge-dark-soft/90 backdrop-blur-xl border border-white/10 rounded-3xl shadow-2xl p-8 md:p-10">
        {children}
      </div>
    </div>
  );
}
