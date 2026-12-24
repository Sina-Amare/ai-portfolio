import { Suspense } from "react";
import type { Metadata } from "next";
import { cookies } from "next/headers";
import { Container } from "@/components/ui/container";
import { Dashboard } from "@/components/analytics/dashboard";
import { LoginForm } from "@/components/analytics/login-form";
import { SignOut } from "@/components/analytics/sign-out";
import { ADMIN_COOKIE, adminConfigured, verifySessionToken } from "@/lib/analytics/auth";
import { convParams, getConversations, getInsights } from "@/lib/analytics/insights";
import { analyticsEnabled } from "@/lib/analytics/store";
import { toLocale } from "@/lib/locale";
import { pageCopy } from "@/lib/page-copy";

// Never cache or prerender: it's per-request, authenticated, and always live.
export const dynamic = "force-dynamic";

type Props = {
  params: Promise<{ lang: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return {
    title: pageCopy[toLocale((await params).lang)].admin.meta,
    robots: { index: false, follow: false },
  };
}

const ALLOWED_RANGES = [7, 30, 90];

/** The slow part (every number comes from Redis), streamed in after the page itself. */
async function Data({
  query,
  locale,
}: {
  query: Awaited<Props["searchParams"]>;
  locale: ReturnType<typeof toLocale>;
}) {
  // Only accept known ranges — the value sizes a Redis pipeline, so an arbitrary
  // ?range=100000 would turn one page load into a huge command burst.
  const requested = Number(query.range);
  const range = ALLOWED_RANGES.includes(requested) ? requested : 30;
  // Conversations shown (each costs a visit-record read), chip and search: clamped too.
  const { conv, filter, search, chat } = convParams(query);
  const [data, chats] = analyticsEnabled()
    ? await Promise.all([getInsights(range), getConversations(range, conv)])
    : [null, null];
  if (data && chats) {
    return (
      <Dashboard
        data={data}
        chats={chats}
        openChat={chat}
        convFilter={filter}
        convSearch={search}
        locale={locale}
      />
    );
  }
  const p = pageCopy[locale].admin;
  return (
    <div className="glass rounded-[var(--radius-card)] p-6">
      <h2 className="text-base font-semibold">{p.disconnected}</h2>
      <p className="text-muted mt-2 text-sm leading-relaxed">{p.disconnectedBody}</p>
    </div>
  );
}

function Loading() {
  return (
    <div aria-busy className="grid gap-4 motion-safe:animate-pulse sm:grid-cols-4">
      {["h-24", "h-24", "h-24", "h-24", "h-72 sm:col-span-4"].map((size, i) => (
        <div key={i} className={`glass rounded-[var(--radius-card)] ${size}`} />
      ))}
    </div>
  );
}

export default async function AdminPage({ params, searchParams }: Props) {
  const locale = toLocale((await params).lang);
  const p = pageCopy[locale].admin;
  const authed = verifySessionToken((await cookies()).get(ADMIN_COOKIE)?.value);
  const query = await searchParams;

  return (
    <section className="pt-28 pb-24 sm:pt-32">
      <Container>
        {!authed ? (
          <>
            <LoginForm />
            {!adminConfigured() && (
              <p className="text-muted mx-auto mt-4 max-w-sm text-center text-xs">{p.setup}</p>
            )}
          </>
        ) : (
          <>
            <div className="mb-8 flex items-end justify-between gap-4">
              <div>
                <div className="eyebrow">{p.eyebrow}</div>
                <h1 className="text-gradient mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
                  {p.title}
                </h1>
              </div>
              <SignOut />
            </div>

            <Suspense fallback={<Loading />}>
              <Data query={query} locale={locale} />
            </Suspense>
          </>
        )}
      </Container>
    </section>
  );
}
