// app/components/AuthCard.tsx

interface AuthCardProps {
  title: string;
  subtitle: string;
  children: React.ReactNode;
}

export default function AuthCard({ title, subtitle, children }: AuthCardProps) {
  return (
    <div className="glass-card gradient-border rounded-2xl p-8 animate-fade-in-up">
      <div className="mb-8 text-center">
        <h1 className="text-2xl font-bold tracking-tight text-white">
          {title}
        </h1>
        <p className="mt-2 text-sm text-zinc-400">{subtitle}</p>
      </div>
      {children}
    </div>
  );
}
