import { cn } from '@/lib/utils';

const RULES = [
  { test: (p: string) => p.length >= 8, label: 'Ít nhất 8 ký tự' },
  { test: (p: string) => /[A-Z]/.test(p), label: 'Một chữ in hoa' },
  { test: (p: string) => /[a-z]/.test(p), label: 'Một chữ thường' },
  { test: (p: string) => /\d/.test(p), label: 'Một chữ số' },
  { test: (p: string) => /[^A-Za-z0-9]/.test(p), label: 'Một ký tự đặc biệt' },
];

const LEVELS = [
  { max: 2, label: 'Yếu', bar: 'bg-red-500', text: 'text-red-600' },
  {
    max: 3,
    label: 'Trung bình',
    bar: 'bg-yellow-500',
    text: 'text-yellow-600',
  },
  { max: 4, label: 'Khá', bar: 'bg-blue-500', text: 'text-blue-600' },
  { max: 5, label: 'Mạnh', bar: 'bg-green-500', text: 'text-green-600' },
];

export function PasswordStrength({ password }: { password: string }) {
  if (!password) return null;

  const missing = RULES.filter((rule) => !rule.test(password));
  const score = RULES.length - missing.length;
  const level = LEVELS.find((l) => score <= l.max) ?? LEVELS[LEVELS.length - 1];

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between text-sm">
        <span>Độ mạnh mật khẩu:</span>
        <span className={cn('font-medium', level.text)}>{level.label}</span>
      </div>
      <div className="h-2 w-full rounded-full bg-muted">
        <div
          className={cn(
            'h-2 rounded-full transition-all duration-300',
            level.bar
          )}
          style={{ width: `${(score / RULES.length) * 100}%` }}
        />
      </div>
      {missing.length > 0 && (
        <ul className="space-y-1 text-xs text-muted-foreground">
          {missing.map((rule) => (
            <li key={rule.label}>• {rule.label}</li>
          ))}
        </ul>
      )}
    </div>
  );
}
