export default function AuthPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 p-6">
      <div className="glass w-full max-w-md rounded-2xl p-8">
        <h1 className="text-2xl font-semibold">Sign in to HirePulse AI</h1>
        <p className="mt-2 text-sm text-slate-600">Use JWT auth and optional Google OAuth in production.</p>
        <form className="mt-6 space-y-4">
          <input className="w-full rounded-2xl border border-slate-200 px-4 py-3" placeholder="Email" />
          <input className="w-full rounded-2xl border border-slate-200 px-4 py-3" type="password" placeholder="Password" />
          <button className="w-full rounded-2xl bg-brand-gradient px-4 py-3 font-medium text-white">Sign in</button>
        </form>
      </div>
    </main>
  );
}
