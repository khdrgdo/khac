import { createFileRoute } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import {
  Check,
  Copy,
  Cpu,
  Download,
  HardDrive,
  Hash,
  ShieldCheck,
  Smartphone,
} from "lucide-react";

const APK_URL =
  "https://nzerffnvrvtmlnuqvhkw.supabase.co/storage/v1/object/public/releases/nexus-flutter-2.1.28-arm64.apk";

const SHA256 = "88b9b7ed18006129193946e7d1e73109254b61b000757beb97957040869110af";

const INSTALL_STEPS = [
  "حمّل الملف من الزر أعلاه مباشرة، ولا ترسله عبر SHAREit أو واتساب لأن اسم الملف قد يتغير.",
  "إذا طلب الهاتف السماح بالتثبيت من هذا المصدر فوافق.",
  "افتح الملف المحمّل واضغط تثبيت.",
  'إذا ظهر خطأ "problem parsing the package" فتأكد أن اسم الملف ينتهي بـ .apk وأن حجمه 17.8 MB.',
];

export const Route = createFileRoute("/download")({
  head: () => ({
    meta: [
      { title: "تحميل تطبيق Nexus للأندرويد" },
      {
        name: "description",
        content:
          "تحميل تطبيق NEXUS للأندرويد الإصدار 2.1.28 — نسخة 64-bit، حجم 17.8 MB، ويتطلب Android 7.0 أو أحدث.",
      },
      { property: "og:title", content: "تحميل تطبيق Nexus للأندرويد" },
      {
        property: "og:description",
        content:
          "تحميل تطبيق NEXUS للأندرويد الإصدار 2.1.28 — نسخة 64-bit، حجم 17.8 MB، ويتطلب Android 7.0 أو أحدث.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: DownloadPage,
});

function DownloadPage() {
  const [copied, setCopied] = useState(false);

  async function copyHash() {
    try {
      await navigator.clipboard.writeText(SHA256);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-2xl flex-col justify-center px-4 py-10 sm:px-6 sm:py-16">
      <div className="glass animate-rise rounded-3xl border border-border/60 p-5 sm:p-8">
        <p className="text-xs font-medium tracking-[0.18em] text-primary/80">
          منصة NEXUS الأكاديمية
        </p>

        <h1 className="mt-3 text-2xl font-bold leading-snug text-foreground sm:text-3xl">
          تحميل تطبيق Nexus للأندرويد
        </h1>

        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          نسخة كاملة تعمل بلا متجر. ثبّتها مباشرة على هاتفك وادخل بنفس حسابك.
        </p>

        <dl className="mt-6 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          <Spec
            icon={<Smartphone className="h-4 w-4" aria-hidden />}
            label="الإصدار"
            value="2.1.28"
            hint="build 57"
          />
          <Spec
            icon={<HardDrive className="h-4 w-4" aria-hidden />}
            label="حجم الملف"
            value="17.8 MB"
            hint="18,645,800 bytes"
          />
          <Spec
            icon={<ShieldCheck className="h-4 w-4" aria-hidden />}
            label="النظام المطلوب"
            value="Android 7.0"
            hint="أو أحدث"
          />
          <Spec
            icon={<Cpu className="h-4 w-4" aria-hidden />}
            label="المعالج"
            value="64-bit"
            hint="arm64 فقط"
          />
        </dl>

        <a
          href={APK_URL}
          className="mt-6 flex w-full items-center justify-center gap-2.5 rounded-2xl bg-primary px-6 py-4 text-base font-semibold text-primary-foreground shadow-[0_14px_34px_-16px_var(--color-primary)] transition-transform duration-200 hover:-translate-y-0.5 active:translate-y-0"
        >
          <Download className="h-5 w-5" aria-hidden />
          تحميل التطبيق
        </a>

        <div className="mt-5 rounded-2xl border border-border/60 bg-secondary/40 p-3.5">
          <div className="flex items-center justify-between gap-3">
            <span className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
              <Hash className="h-3.5 w-3.5" aria-hidden />
              بصمة الملف SHA-256
            </span>
            <button
              type="button"
              onClick={copyHash}
              className="inline-flex items-center gap-1.5 rounded-lg border border-border/70 px-2.5 py-1 text-xs font-medium text-foreground transition-colors hover:bg-accent/15"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-primary" aria-hidden />
                  تم النسخ
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden />
                  نسخ
                </>
              )}
            </button>
          </div>
          <p
            dir="ltr"
            className="mt-2.5 select-all break-all rounded-xl bg-background/70 px-3 py-2.5 text-left font-mono text-[11px] leading-relaxed tracking-tight text-foreground/90 sm:text-xs"
          >
            {SHA256}
          </p>
        </div>

        <section className="mt-7">
          <h2 className="text-sm font-semibold text-foreground">خطوات التثبيت</h2>
          <ol className="mt-3 space-y-2.5">
            {INSTALL_STEPS.map((step, i) => (
              <li key={i} className="flex gap-3 rounded-xl border border-border/50 p-3">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-primary/12 text-xs font-bold text-primary">
                  {i + 1}
                </span>
                <span className="text-sm leading-relaxed text-foreground/85">{step}</span>
              </li>
            ))}
          </ol>
        </section>

        <p className="mt-6 border-t border-border/60 pt-4 text-sm text-muted-foreground">
          للمساعدة تواصل مع مشرفي الدفعة.
        </p>
      </div>
    </main>
  );
}

function Spec({
  icon,
  label,
  value,
  hint,
}: {
  icon: ReactNode;
  label: string;
  value: string;
  hint: string;
}) {
  return (
    <div className="rounded-2xl border border-border/50 bg-secondary/35 p-3">
      <dt className="flex items-center gap-1.5 text-[11px] font-medium text-muted-foreground">
        <span className="text-primary/80">{icon}</span>
        {label}
      </dt>
      <dd className="mt-1.5 text-sm font-semibold text-foreground">{value}</dd>
      <dd className="text-[11px] text-muted-foreground">{hint}</dd>
    </div>
  );
}
