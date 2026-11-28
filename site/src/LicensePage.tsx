import { Card, Container, TagItem } from "@nfmmu/udon-react";
import { PRESETS } from "./license";
import licenseTexts from "./licenseTexts.json";
import { Markdown } from "./Markdown";

const REPO = "https://github.com/NFMMU/jdcl";
const TEXTS = licenseTexts as Record<string, string>;

export function LicenseIndex() {
  return (
    <main id="main" tabIndex={-1}>
      <Container size="wide" className="page">
        <header className="hero">
          <p className="kicker">LICENSES</p>
          <h1>ライセンス本文</h1>
          <p className="lead">
            各パターンの原文です。作品に同梱する本文を選んでください。
          </p>
        </header>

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
      </Container>
    </main>
  );
}

export function LicenseDetail({ id }: { id: string }) {
  const text = TEXTS[id];
  const preset = PRESETS.find((item) => item.id === id);

  if (!text) {
    return (
      <main id="main" tabIndex={-1}>
        <Container size="wide" className="page">
          <p className="kicker">LICENSE</p>
          <h1>ライセンスが見つかりません</h1>
          <p>
            <a href="#/licenses">一覧へ戻る</a>
          </p>
        </Container>
      </main>
    );
  }

  const body = text.replace(/^# .*\n+/, "");

  return (
    <main id="main" tabIndex={-1}>
      <Container size="wide" className="page">
        <p className="kicker">LICENSE</p>
        <h1>{id}</h1>
        {preset ? (
          <p className="lead">
            {preset.name} — {preset.note}
          </p>
        ) : null}

        <div className="license-nav">
          <a href="#/licenses">一覧へ</a>
          <a
            href={`${REPO}/blob/main/licenses/${id}.md`}
            target="_blank"
            rel="noreferrer"
          >
            GitHub で見る
          </a>
        </div>

        <div className="license-badge-row">
          <img
            src={`/badges/${id.toLowerCase()}.png`}
            alt={id}
            width={160}
            height={36}
          />
          <a href={`/badges/${id.toLowerCase()}.svg`} download>
            SVG
          </a>
          <a href={`/badges/${id.toLowerCase()}.png`} download>
            PNG
          </a>
        </div>

        <Markdown text={body} />
      </Container>
    </main>
  );
}
