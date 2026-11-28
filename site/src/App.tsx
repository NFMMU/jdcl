import { useEffect, useMemo, useState } from "react";
import {
  AppHeader,
  Button,
  Card,
  Checkbox,
  Container,
  TagItem,
} from "@nfmmu/udon-react";
import { FLAGS, PRESETS, creditText, resolve, validate } from "./license";
import type { FlagInfo } from "./license";
import { LicenseDetail, LicenseIndex } from "./LicensePage";

const REPO = "https://github.com/NFMMU/jdcl";

const NAV = [
  { label: "概要", href: "#about" },
  { label: "フラグ", href: "#flags" },
  { label: "パターン", href: "#presets" },
  { label: "試す", href: "#simulator" },
  { label: "ライセンス", href: "#/licenses" },
  { label: "バッジ", href: "#badges" },
  { label: "FAQ", href: "#faq" },
];

const PRINCIPLES = [
  {
    title: "フラグで選べる",
    description:
      "10のフラグの組み合わせで、商用可否・改変・再配布・クレジット・AI学習・R-18 を指定します。条件フラグは付けなければ制限なし、許可フラグは付けなければ許諾されません。",
  },
  {
    title: "日本の創作界隈に合わせる",
    description:
      "同人頒布、二次創作、即売会、UTAU・MMD の慣行を前提とします。日本法に準拠し、正本は日本語です。「Japan」は設計の由来を示すもので、利用者を限定しません。",
  },
  {
    title: "どこでも使える",
    description:
      "特定のサービスに依存せず、作品に同梱して使えます。Creative Commons や MIT など既存のライセンスの方が合う場合は、そちらを推奨します。",
  },
];

const STEPS = [
  {
    title: "パターンを選ぶ",
    body: "作品に合うプリセットを選びます。迷う場合は「試す」でフラグを組み合わせてください。",
  },
  {
    title: "本文を同梱する",
    body: "選んだライセンスの本文を、作品に LICENSE 又は LICENSE.md として添えます。",
  },
  {
    title: "クレジットを表示する",
    body: "BY を含む場合は、作品名・作者名・ライセンス ID を合理的な方法で表示します。",
  },
];

const FAQ = [
  {
    q: "Creative Commons と何が違いますか",
    a: "主な違いは4つです。同人頒布を商用から外すこと、AI学習を明示できること、宗教・政治の利用を一律に制限すること、改変版のみの再配布（CRD）を指定できることです。互換性を主張するものではありません。",
  },
  {
    q: "日本人以外も使えますか",
    a: "使えます。「Japan」は設計の由来（日本法・日本の創作界隈の慣行）を示すもので、利用者を日本人に限定するものではありません。",
  },
  {
    q: "同人頒布はできますか",
    a: "できます。即売会、同人通販、同人ショップへの委託を含みます。NC がある場合も、同人頒布は非商用として許諾されます。",
  },
  {
    q: "二次創作に使えますか",
    a: "使えますが、JDCL は原作の許諾を代替しません。原作の利用条件にも従う必要があります。原作の条件と JDCL が矛盾する場合は、厳しい条件が適用されます。",
  },
  {
    q: "AI学習はどう扱われますか",
    a: "AI を付けた場合のみ、事前学習及び追加学習を許諾します。付けない場合は許諾しません。",
  },
  {
    q: "ソフトウェアに使えますか",
    a: "使えますが、OSI 承認を受けたライセンスではありません。ソフトウェアには MIT 等を推奨します。",
  },
  {
    q: "ライセンスを撤回できますか",
    a: "できません。既に付与した許諾は撤回できません。取得時点のフラグが複製物に固定されます。",
  },
  {
    q: "法的に有効ですか",
    a: "本文はドラフトで、法的助言ではありません。公開前に専門家の確認を受けてください。",
  },
];

function FlagCard({ flag }: { flag: FlagInfo }) {
  return (
    <div className="flag-card">
      <div className="flag-head">
        <span className="flag-code">{flag.code}</span>
        <span className="flag-name">{flag.name}</span>
      </div>
      <p className="flag-summary">{flag.summary}</p>
      <dl className="flag-states">
        <div>
          <dt>付けた場合</dt>
          <dd>{flag.whenOn}</dd>
        </div>
        <div>
          <dt>付けない場合</dt>
          <dd>{flag.whenOff}</dd>
        </div>
      </dl>
    </div>
  );
}

function Term({ label, value }: { label: string; value: string }) {
  return (
    <div className="sim-term">
      <dt>{label}</dt>
      <dd>{value}</dd>
    </div>
  );
}

function SiteHeader() {
  return (
    <>
      <div id="top" />
      <a
        className="skip-link"
        href="#main"
        onClick={(event) => {
          event.preventDefault();
          document.getElementById("main")?.focus();
        }}
      >
        本文へスキップ
      </a>
      <AppHeader
        title="JDCL"
        href="#top"
        icon={null}
        items={NAV}
        actions={
          <a
            className="header-link"
            href={REPO}
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>
        }
      />
    </>
  );
}

function SiteFooter() {
  return (
    <footer className="footer">
      <Container size="wide">
        <div className="footer-inner">
          <div>
            <p className="footer-title">
              JDCL — Japan Digital Creators License
            </p>
            <p>日本のデジタル創作物のための、フラグ組み合わせ式ライセンス。</p>
          </div>
          <div className="footer-links">
            <a href={REPO} target="_blank" rel="noreferrer">
              GitHub
            </a>
            <a href="#/licenses">ライセンス</a>
            <a
              href={`${REPO}/blob/main/docs/spec.md`}
              target="_blank"
              rel="noreferrer"
            >
              仕様
            </a>
            <a
              href={`${REPO}/blob/main/docs/flags.md`}
              target="_blank"
              rel="noreferrer"
            >
              フラグ
            </a>
            <a href="#top">先頭へ</a>
          </div>
        </div>
        <p className="footer-copy">
          Copyright &copy; 2026 全国もちもちうどん連盟 All rights reserved.
          <br />
          Licensed by JDCL-BY-ND-RD-AI
        </p>
      </Container>
    </footer>
  );
}

function HomePage() {
  const [flags, setFlags] = useState<Set<string>>(new Set(["BY", "RD"]));
  const [copied, setCopied] = useState(false);

  const error = useMemo(() => validate(flags), [flags]);
  const resolved = useMemo(() => resolve(flags), [flags]);

  function isDisabled(code: string) {
    if (flags.has("0")) return code !== "0";
    if (code === "0") return false;
    if (flags.has("ND")) return code === "SA" || code === "CRD";
    if (flags.has("SA")) return code === "ND";
    if (flags.has("RD")) return code === "CRD";
    if (flags.has("CRD")) return code === "RD" || code === "ND";
    return false;
  }

  function toggle(code: string) {
    setFlags((prev) => {
      const next = new Set(prev);
      if (code === "0") {
        if (next.has("0")) next.delete("0");
        else {
          next.clear();
          next.add("0");
        }
        return next;
      }
      next.delete("0");
      if (next.has(code)) next.delete(code);
      else next.add(code);
      return next;
    });
    setCopied(false);
  }

  async function copyId() {
    try {
      await navigator.clipboard.writeText(resolved.id);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  function scrollTo(id: string) {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <main id="main" tabIndex={-1}>
      <Container size="wide" className="page">
        <header className="hero">
          <p className="kicker">JAPAN DIGITAL CREATORS LICENSE</p>
          <h1>
            創作のための
            <br />
            選べるライセンス
          </h1>
          <p className="lead">
            <span className="lead-line">
              JDCL
              は、音源・UST・3Dモデル・画像・音声・動画などのデジタル創作物に付ける、
            </span>
            <span className="lead-line">
              フラグ組み合わせ式のライセンスです。10のフラグで、商用可否・改変・再配布・
            </span>
            <span className="lead-line">
              クレジット・AI学習・R-18 を指定します。
            </span>
          </p>
          <div className="meta">
            <TagItem size="sm">版 1.0</TagItem>
            <TagItem size="sm">正本 日本語</TagItem>
            <TagItem size="sm">準拠法 日本法</TagItem>
            <TagItem size="sm">任意のライセンス</TagItem>
          </div>
          <div className="hero-actions">
            <Button variant="secondary" onClick={() => scrollTo("presets")}>
              パターンを見る
            </Button>
            <Button onClick={() => scrollTo("simulator")}>
              組み合わせを試す
            </Button>
          </div>
        </header>

        <section id="about" className="section">
          <div className="section-head">
            <p className="kicker">ABOUT</p>
            <h2>JDCL とは</h2>
          </div>
          <div className="grid three">
            {PRINCIPLES.map((item) => (
              <Card
                key={item.title}
                title={item.title}
                description={item.description}
              />
            ))}
          </div>
        </section>

        <section id="flags" className="section">
          <div className="section-head">
            <p className="kicker">FLAGS</p>
            <h2>10のフラグ</h2>
          </div>
          <p className="section-lead">
            <span className="lead-line">
              条件フラグは付けなければ制限なし、許可フラグは付けなければ許諾されません。
            </span>
            <span className="lead-line">0 は他のフラグと併用できません。</span>
          </p>

          <div className="flag-group">
            <h3 className="group-title">条件フラグ</h3>
            <div className="grid flags">
              {FLAGS.filter((flag) => flag.group === "condition").map(
                (flag) => (
                  <FlagCard key={flag.code} flag={flag} />
                ),
              )}
            </div>
          </div>

          <div className="flag-group">
            <h3 className="group-title">許可フラグ</h3>
            <div className="grid flags">
              {FLAGS.filter((flag) => flag.group === "permission").map(
                (flag) => (
                  <FlagCard key={flag.code} flag={flag} />
                ),
              )}
            </div>
          </div>

          <div className="flag-group">
            <h3 className="group-title">全許諾</h3>
            <div className="grid flags">
              {FLAGS.filter((flag) => flag.group === "all").map((flag) => (
                <FlagCard key={flag.code} flag={flag} />
              ))}
            </div>
          </div>
        </section>

        <section id="presets" className="section">
          <div className="section-head">
            <p className="kicker">PRESETS</p>
            <h2>主なパターン</h2>
          </div>
          <p className="section-lead">
            よく使う組み合わせをプリセットとして用意しています。本文はサイト内で読めます。
          </p>
          <div className="grid presets">
            {PRESETS.map((preset) => (
              <Card
                key={preset.id}
                title={preset.id}
                description={preset.note}
                meta={preset.name}
              >
                <div className="flag-row">
                  {preset.flags.map((flag) => (
                    <TagItem key={flag} size="sm">
                      {flag}
                    </TagItem>
                  ))}
                </div>
                <a className="card-link" href={`#/licenses/${preset.id}`}>
                  本文を読む
                </a>
              </Card>
            ))}
          </div>
        </section>

        <section id="simulator" className="section">
          <div className="section-head">
            <p className="kicker">SIMULATOR</p>
            <h2>組み合わせを試す</h2>
          </div>
          <p className="section-lead">
            フラグを選ぶと、許諾の内容とライセンス ID が決まります。
          </p>

          <div className="simulator">
            <div className="sim-controls">
              <div className="flags-select">
                {FLAGS.map((flag) => (
                  <Checkbox
                    key={flag.code}
                    label={`${flag.code} — ${flag.name}`}
                    checked={flags.has(flag.code)}
                    disabled={isDisabled(flag.code)}
                    onChange={() => toggle(flag.code)}
                  />
                ))}
              </div>
              <p className="sim-hint">
                条件フラグは付けなければ制限なし、許可フラグは付けなければ許諾されません。
              </p>
            </div>

            <div className="sim-result" aria-live="polite">
              <p className="sim-label">ライセンス ID</p>
              <p className="sim-id">{error ? "—" : resolved.id}</p>

              {error ? (
                <p className="sim-error">{error}</p>
              ) : (
                <>
                  <dl className="sim-terms">
                    <Term
                      label="改変"
                      value={resolved.modify ? "可" : "不可"}
                    />
                    <Term
                      label="商用"
                      value={resolved.commercial ? "可" : "不可"}
                    />
                    <Term
                      label="再配布"
                      value={
                        resolved.redistribute === "both"
                          ? "原本・改変版"
                          : resolved.redistribute === "modified"
                            ? "改変版のみ"
                            : "不可"
                      }
                    />
                    <Term
                      label="クレジット"
                      value={resolved.credit ? "必須" : "不要"}
                    />
                    <Term
                      label="派生物"
                      value={resolved.shareAlike ? "同一ライセンス" : "自由"}
                    />
                    <Term
                      label="AI学習"
                      value={resolved.ai ? "許諾" : "許諾しない"}
                    />
                    <Term
                      label="R-18"
                      value={resolved.r18 ? "許諾" : "許諾しない"}
                    />
                    <Term
                      label="同人頒布"
                      value={resolved.doujin ? "許諾" : "許諾しない"}
                    />
                  </dl>
                  {resolved.credit ? (
                    <p className="sim-credit">{creditText(resolved.id)}</p>
                  ) : null}
                </>
              )}

              <div className="sim-actions">
                <Button size="sm" onClick={copyId} disabled={Boolean(error)}>
                  {copied ? "コピーしました" : "ID をコピー"}
                </Button>
                <Button
                  size="sm"
                  variant="secondary"
                  disabled={Boolean(error)}
                  onClick={() => {
                    window.location.hash = `#/licenses/${resolved.id}`;
                  }}
                >
                  本文を読む
                </Button>
              </div>

              <p className="sim-note">
                <span className="lead-line">
                  政治的利用・宗教批判・宗教的利用は、どの組み合わせでも禁止です。
                </span>
                <span className="lead-line">同人頒布は許諾されます。</span>
              </p>
            </div>
          </div>
        </section>

        <section id="badges" className="section">
          <div className="section-head">
            <p className="kicker">BADGES</p>
            <h2>画像バッジ</h2>
          </div>
          <p className="section-lead">
            作品や配布ページに貼れる画像バッジです。SVG と PNG
            を用意しています。
          </p>
          <div className="badge-grid">
            <div className="badge-item">
              <img
                src="/badges/jdcl.png"
                alt="JDCL"
                width={160}
                height={36}
                loading="lazy"
              />
              <div className="badge-links">
                <a href="/badges/jdcl.svg" download>
                  SVG
                </a>
                <a href="/badges/jdcl.png" download>
                  PNG
                </a>
              </div>
            </div>
            {PRESETS.map((preset) => (
              <div key={preset.id} className="badge-item">
                <img
                  src={`/badges/${preset.id.toLowerCase()}.png`}
                  alt={preset.id}
                  width={160}
                  height={36}
                  loading="lazy"
                />
                <div className="badge-links">
                  <a href={`/badges/${preset.id.toLowerCase()}.svg`} download>
                    SVG
                  </a>
                  <a href={`/badges/${preset.id.toLowerCase()}.png`} download>
                    PNG
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="howto" className="section">
          <div className="section-head">
            <p className="kicker">HOW TO USE</p>
            <h2>使い方</h2>
          </div>
          <div className="steps">
            {STEPS.map((step, index) => (
              <div key={step.title} className="step">
                <span className="step-no">0{index + 1}</span>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </div>
            ))}
          </div>
          <pre className="code-block">
            <code>Copyright (c) 2026 作者名 licensed by JDCL-BY-RD</code>
          </pre>
        </section>

        <section id="notice" className="section">
          <div className="section-head">
            <p className="kicker">NOTICE</p>
            <h2>注意</h2>
          </div>
          <ul className="notice-list">
            <li>
              政治的利用・宗教批判・宗教的利用は、全パターンで一律に禁止します。
            </li>
            <li>AI学習は、AI を付けた場合のみ許諾します。</li>
            <li>SA の互換ライセンスは認めません（同一フラグのみ）。</li>
            <li>
              本文はドラフトで、法的助言ではありません。公開前に専門家の確認を受けてください。
            </li>
          </ul>
        </section>

        <section id="faq" className="section">
          <div className="section-head">
            <p className="kicker">FAQ</p>
            <h2>よくある質問</h2>
          </div>
          <div className="faq">
            {FAQ.map((item) => (
              <details key={item.q} className="faq-item">
                <summary>{item.q}</summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </section>
      </Container>
    </main>
  );
}

function useHashRoute(): string {
  const [hash, setHash] = useState(() => window.location.hash);

  useEffect(() => {
    const onChange = () => setHash(window.location.hash);
    window.addEventListener("hashchange", onChange);
    return () => window.removeEventListener("hashchange", onChange);
  }, []);

  return hash;
}

export default function App() {
  const hash = useHashRoute();
  const isIndex = hash === "#/licenses";
  const licenseMatch = hash.match(/^#\/licenses\/(.+)$/);
  const licenseId = licenseMatch ? decodeURIComponent(licenseMatch[1]) : null;

  useEffect(() => {
    if (hash.startsWith("#/")) {
      window.scrollTo(0, 0);
    } else if (hash) {
      requestAnimationFrame(() => {
        document.getElementById(hash.slice(1))?.scrollIntoView();
      });
    }
  }, [hash]);

  useEffect(() => {
    if (licenseId) {
      document.title = `${licenseId} — JDCL`;
    } else if (isIndex) {
      document.title = "ライセンス本文 — JDCL";
    } else {
      document.title = "JDCL — Japan Digital Creators License";
    }
  }, [hash, isIndex, licenseId]);

  return (
    <>
      <SiteHeader />
      {isIndex ? (
        <LicenseIndex />
      ) : licenseId ? (
        <LicenseDetail id={licenseId} />
      ) : (
        <HomePage />
      )}
      <SiteFooter />
    </>
  );
}
