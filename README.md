# Japan Digital Creators License（JDCL）

JDCL は、音源・UST・原音設定・3Dモデル・モーション・画像・音声・動画・フォント・スクリプトなどのデジタル創作物に付けるライセンスです。
10のフラグの組み合わせで、商用可否・改変可否・再配布・クレジット・AI学習・R-18 などを指定します。

- **正本**: 日本語
- **版**: 1.0 (ドラフト)
- **状態**: 公開前
- **準拠法**: 日本法

## フラグ

| フラグ | 名称                    | 意味                                                         |
| ------ | ----------------------- | ------------------------------------------------------------ |
| `0`    | Zero                    | 政治的利用・宗教批判・宗教的利用を除く全許諾（他と併用不可） |
| `BY`   | Attribution             | クレジット必須                                               |
| `NC`   | NonCommercial           | 非商用のみ                                                   |
| `SA`   | ShareAlike              | 派生物は同一ライセンス                                       |
| `ND`   | NoDerivatives           | 改変不可                                                     |
| `DJ`   | No Doujin               | 同人頒布不可                                                 |
| `PM`   | Public order and morals | R-18（性的表現・残酷表現）を許諾                             |
| `RD`   | Redistribution          | 原本・改変版の再配布可                                       |
| `CRD`  | Changed Redistribution  | 改変版のみ再配布可                                           |
| `AI`   | AI Learning             | 事前学習・追加学習を許諾（付けなければ許諾しない）           |

条件フラグ（`BY` `NC` `SA` `ND` `DJ`）は、付けなければ制限はありません。許可フラグ（`PM` `RD` `CRD` `AI`）は、付けなければ許諾されません。

## プリセット

| ID                                               | 名称                         | フラグ        |
| ------------------------------------------------ | ---------------------------- | ------------- |
| [JDCL-0](licenses/JDCL-0.md)                     | Zero                         | `0`           |
| [JDCL-BY](licenses/JDCL-BY.md)                   | Attribution                  | `BY`          |
| [JDCL-BY-RD](licenses/JDCL-BY-RD.md)             | Attribution + Redistribution | `BY RD`       |
| [JDCL-BY-SA-RD](licenses/JDCL-BY-SA-RD.md)       | Attribution-ShareAlike       | `BY SA RD`    |
| [JDCL-BY-ND-RD](licenses/JDCL-BY-ND-RD.md)       | Attribution-NoDerivatives    | `BY ND RD`    |
| [JDCL-BY-NC-RD](licenses/JDCL-BY-NC-RD.md)       | NonCommercial                | `BY NC RD`    |
| [JDCL-BY-NC-SA-RD](licenses/JDCL-BY-NC-SA-RD.md) | NonCommercial-ShareAlike     | `BY NC SA RD` |
| [JDCL-BY-CRD](licenses/JDCL-BY-CRD.md)           | NoReupload                   | `BY CRD`      |
| [JDCL-BY-PM-RD](licenses/JDCL-BY-PM-RD.md)       | R18Allowed                   | `BY PM RD`    |
| [JDCL-BY-RD-AI](licenses/JDCL-BY-RD-AI.md)       | AIAllowed                    | `BY RD AI`    |
| [JDCL-BY-PM-RD-AI](licenses/JDCL-BY-PM-RD-AI.md) | R18 + AI                     | `BY PM RD AI` |

一覧は [licenses/index.md](licenses/index.md) にあります。

## 使い方

1. 作品に合うパターンを `licenses/` から選びます。
2. ライセンス本文を作品に同梱します（`LICENSE` 又は `LICENSE.md`）。
3. `BY` を含む場合は、次の形式でクレジットを表示します。

```text
Copyright (c) 2026 作者名 licensed by JDCL-BY-RD
```

## リポジトリ構成

```text
jdcl/
  README.md
  COPYING.md          ライセンス本文の利用条件
  docs/
    spec.md           仕様
    flags.md          フラグ一覧
    faq.md            よくある質問
  licenses/           パターンごとの本文（Markdown）
  tools/
    generate.py       本文の生成器
```

## 生成

プリセットを再生成する場合は、次のコマンドを実行します。

```bash
python3 tools/generate.py
```

任意の組み合わせを生成する場合は、次のコマンドを実行します。

```bash
python3 tools/generate.py BY NC RD
```

`licenses/JDCL-BY-NC-RD.md` が生成されます。

## 注意

- 本文は法的助言ではありません。必要な場合は専門家の確認を受けてください。
- 「Japan」は設計の由来を示すもので、利用者を日本人に限定するものではありません。
- 政治的利用・宗教批判・宗教的利用は、全パターンで一律に禁止します。

## ライセンス本文の利用条件

[COPYING.md](COPYING.md) を参照してください。
