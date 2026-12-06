#!/usr/bin/env python3
"""Generate Japan Digital Creators License (JDCL) texts and JSON.

Usage:
    python3 tools/generate.py              # generate the preset patterns
    python3 tools/generate.py BY NC RD     # generate one arbitrary combination
"""

from __future__ import annotations

import pathlib
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
ORDER = ["BY", "NC", "SA", "ND", "DJ", "PM", "RD", "CRD", "AI"]

PRESETS = [
    ("JDCL-0", ["0"], "Zero"),
    ("JDCL-BY", ["BY"], "Attribution"),
    ("JDCL-BY-RD", ["BY", "RD"], "Attribution + Redistribution"),
    ("JDCL-BY-SA-RD", ["BY", "SA", "RD"], "Attribution-ShareAlike"),
    ("JDCL-BY-ND-RD", ["BY", "ND", "RD"], "Attribution-NoDerivatives"),
    ("JDCL-BY-NC-RD", ["BY", "NC", "RD"], "NonCommercial"),
    ("JDCL-BY-NC-SA-RD", ["BY", "NC", "SA", "RD"], "NonCommercial-ShareAlike"),
    ("JDCL-BY-CRD", ["BY", "CRD"], "NoReupload"),
    ("JDCL-BY-PM-RD", ["BY", "PM", "RD"], "R18Allowed"),
    ("JDCL-BY-AI-RD", ["BY", "AI", "RD"], "AIAllowed"),
    ("JDCL-BY-PM-AI-RD", ["BY", "PM", "AI", "RD"], "R18 + AI"),
]

DEFINITIONS = """1. 「本作品」とは、本ライセンスが付された著作物をいう。音源、UST、原音設定、3Dモデル、モーション、画像、音声、動画、フォント、スクリプト、プロジェクトファイル等を含む。
2. 「作者」とは、本作品の著作権者をいう。共著の場合は全員をいう。
3. 「利用者」とは、本作品を利用する者をいう。
4. 「利用」とは、複製、改変、再配布、公衆送信、上映、演奏、展示、翻案、その他著作権法上の利用をいう。
5. 「改変」とは、本作品そのものの内容の変更、切除、追加、組み合わせ、翻案、翻訳をいう。設定ファイル（oto.ini 等）の変更、音源の加工、モデルの衣装・体型の変更、モーションの編集を含む。
6. 「利用（制作）」とは、本作品を素材として別の作品を制作することをいう。歌唱、レンダリング、動画への使用、ゲームへの組み込みを含む。
7. 「再配布」とは、本作品のファイル自体を第三者が取得できる状態に置くことをいう。アップロード、頒布、送信を含む。
8. 「公衆送信」とは、本作品を用いて制作した別の作品を公衆が受信できる形で送信することをいう。再配布ではない。
9. 「商用」とは、利用者が直接又は間接に対価を得る利用をいう。同人頒布は含まない。
10. 「同人頒布」とは、個人又は小規模な同人サークルが、継続的な営利を主目的とせずに行う有償頒布をいう。コミックマーケット等の即売会、同人通販、同人ショップへの委託を含む。
11. 「政治的利用」とは、特定の政党・政治家・政策・政治的立場を褒める・貶す利用、その勧誘・宣伝、政治活動への利用をいう。
12. 「宗教批判」とは、特定の宗教を批判・攻撃（貶す）する利用をいう。
13. 「宗教的利用」とは、特定の宗教を勧誘・宣伝・広告（褒める）する利用、布教素材への利用、宗教施設での礼拝・儀式での使用をいう。
14. 「芸術的描写」とは、特定の宗教への賛否を表明しない、宗教を題材にした創作をいう。
15. 「性的表現（R-18）」とは、性的表現を主目的とする利用をいう。
16. 「残酷表現」とは、残虐な表現又は著しい暴力を主目的とする利用をいう。
17. 「AI学習」とは、生成AIその他の機械学習モデルの事前学習及び追加学習（ファインチューニング、LoRA、声質モデル等）への利用をいう。
18. 「パブリックドメイン（PD）」とは、著作権の保護期間が満了した場合又は権利者が権利を放棄した状態をいう。
19. 「フラグ」とは、本ライセンスの条件を表す記号をいう。フラグは、次の10種類とする。
(1) BY: クレジット表示を条件とする。
(2) NC: 非商用に限る。
(3) SA: 派生物を同一ライセンスで提供する。
(4) ND: 改変を許諾しない。
(5) DJ: 同人頒布を許諾しない。
(6) PM: R-18（性的表現・残酷表現）を許諾する。
(7) RD: 原本及び改変版の再配布を許諾する。
(8) CRD: 改変版のみ再配布を許諾する。
(9) AI: 事前学習及び追加学習を許諾する。
(10) 0: 政治的利用・宗教批判・宗教的利用を除くすべてを許諾する。"""

PROHIBITIONS = """利用者は、次の行為をしてはならない。

1. 法令又は公序良俗に違反する利用
2. 第三者の著作権、商標権、肖像権、プライバシー、名誉その他の権利を侵害する利用
3. 作者又は第三者になりすます利用、出所を偽る利用
4. 誹謗中傷、差別的表現、ハラスメントを目的とする利用
5. マルウェアその他有害なコードの埋め込み
6. 本ライセンスで許諾されていない利用
7. 政治的利用（特定の政党・政治家・政策・政治的立場を褒める・貶す利用、その勧誘・宣伝、政治活動への利用）
8. 宗教批判（特定の宗教を批判・攻撃（貶す）する利用）
9. 宗教的利用（特定の宗教を勧誘・宣伝・広告（褒める）する利用、布教素材への利用、宗教施設での礼拝・儀式での使用）

政治的利用・宗教批判・宗教的利用に該当するかは、次の3要件をすべて満たすかどうかによって判断する。

(1) 特定性: 対象が名指しされている、又は文脈から特定できる
(2) 評価性: 評価的な語、断定、比較優劣がある
(3) 主目的性: その評価の表明が利用の中心的な目的である

3要件をすべて満たす場合に該当する。判断に迷うときは、該当するものとして扱う。特定の対象を名指しせず、評価を主目的としない芸術的描写は該当しない。"""

WARRANTY = """本作品は現状のまま提供され、明示又は黙示を問わずいかなる保証も行わない。作者は、本作品の利用によって生じた損害について、法令の許す最大限の範囲で責任を負わない。作者が事業者として提供する場合、消費者契約法その他の強行法規に反する部分は、その限度で適用しない。"""

TERMINATION = """利用者が本ライセンスに違反した時点で、その利用者に対する許諾は終了する。利用者が違反を是正した場合、是正の時点から許諾が自動的に復活する。ただし、作者が書面（電磁的記録を含む）で復活を拒否した場合は復活しないものとする。違反の是正の機会は、違反の通知から30日以内とする。通知がない場合も、是正したときは復活する。終了しても、終了前に適法に作成・取得した複製物の利用条件は変更されないものとする。ただし、再配布をすることはできない。"""

IRREVOCABLE = """作者は、既に付与した許諾を撤回することができない。取得時点のフラグが、その複製物に固定される。

- フラグ 0 で公開中に取得した者は、その後フラグ BY に変更されてもフラグ 0 のまま利用することができる。
- フラグ BY に変更された後に取得した者は、フラグ BY に従う。

フラグ 0 で入手した者が再配布した複製物も、フラグ 0 として流通し得る。作者はこれを止めることができない。逆方向の変更の場合も同様とし、フラグ BY で取得した者はフラグ BY に従う。

権利譲渡又は相続があった場合、ライセンスは承継される。作者の死亡後も許諾は存続する。ただし、本作品がパブリックドメインとなった場合は PD の扱いに従い、本ライセンスの制限は及ばないものとする。

本作品を非公開にしても、既に配布された複製物の利用条件は変更されないものとする。"""

LAW = """本ライセンスは日本法に準拠する。紛争は、作者の住所地を管轄する裁判所又は東京地方裁判所を第一審の専属的合意管轄とする。日本語版を正本とし、参考英訳は補助にすぎない。"""

SEPARABILITY = """本ライセンスのいずれかの条項又はその一部が、法令により無効又は執行不能と判断された場合であっても、残りの条項及び部分は、その効力を妨げられない。無効又は執行不能とされた条項は、可能な限り本ライセンスの趣旨を実現する有効な条項に置き換えられたものとみなす。"""

SPECIAL = """作者が本作品について別途特記条項を定めた場合は、利用者は、本ライセンスに加えて、その特記条項にも従うものとする。"""

TPM_RMI = """利用者は、効果的な技術的保護手段を正当な権限なく回避してはならない。また、本作品のクレジット、ライセンス表示その他の権利管理情報を除去又は改変してはならない。"""


def normalize(flags: list[str]) -> list[str]:
    flags = [f.upper() for f in flags if f]
    if "0" in flags:
        return ["0"]
    return [f for f in ORDER if f in flags]


def validate(flags: list[str]) -> None:
    f = set(flags)
    unknown = f - set(ORDER) - {"0"}
    if unknown:
        raise ValueError(f"unknown flags: {sorted(unknown)}")
    if not flags:
        raise ValueError("at least one flag is required")
    if "0" in f and len(f) > 1:
        raise ValueError("0 cannot be combined with other flags")
    if "ND" in f and "SA" in f:
        raise ValueError("ND and SA cannot be combined")
    if "ND" in f and "CRD" in f:
        raise ValueError("ND and CRD cannot be combined")
    if "RD" in f and "CRD" in f:
        raise ValueError("RD and CRD cannot be combined")
    if "SA" in f and not ({"RD", "CRD"} & f):
        raise ValueError("SA requires RD or CRD")


def license_id(flags: list[str]) -> str:
    return "JDCL-0" if flags == ["0"] else "JDCL-" + "-".join(flags)


def permission_body(flags: list[str]) -> str:
    f = set(flags)
    zero = "0" in f
    if zero:
        modify = "許諾する。"
        commercial = "許諾する。"
        r18 = "許諾する。"
        redistribution = "原本及び改変版の再配布を許諾する。"
        ai = "事前学習及び追加学習への利用を許諾する。"
        doujin = "許諾する。"
    else:
        modify = "許諾しない。" if "ND" in f else "許諾する。"
        commercial = "許諾しない。非商用に限り許諾する。" if "NC" in f else "許諾する。"
        r18 = "許諾する。" if "PM" in f else "許諾しない。"
        if "RD" in f:
            redistribution = (
                "原本の再配布を許諾する。ND により改変版を作成することができない。"
                if "ND" in f
                else "原本及び改変版の再配布を許諾する。"
            )
        elif "CRD" in f:
            redistribution = "改変版のみ再配布を許諾する。原本の再配布は許諾しない。"
        else:
            redistribution = "許諾しない。"
        ai = "事前学習及び追加学習への利用を許諾する。" if "AI" in f else "許諾しない。"
        doujin = "許諾しない。" if "DJ" in f else "許諾する。"
    return f"""(1) 複製及び利用: 許諾する。
(2) 改変: {modify}
(3) 商用利用: {commercial}
(4) R-18（性的表現・残酷表現）: {r18}
(5) 再配布: {redistribution}
(6) AI学習: {ai}
(7) 同人頒布: {doujin}コミックマーケット等の即売会、同人通販、同人ショップへの委託を含む。
(8) 宗教的利用（勧誘・宣伝・広告・布教・礼拝・儀式）: 許諾しない。
(9) 宗教を題材にした芸術・創作・描写: 許諾する。"""


def credit_body(lid: str) -> str:
    return f"""利用者は、本作品を利用するとき、次の形式でクレジットを表示しなければならない。

Copyright (c) {{年}} {{作者名}} licensed by {lid}

- {{年}} は本作品の公開年とする。複数年にわたる場合は範囲によることができる。不明なときは省略することができる。
- 改変した場合は、次の行に「改変あり（改変者名）」を加える。
- 作者が別のクレジット文を指定した場合は、それを優先する。"""


def personality_body(flags: list[str]) -> str:
    f = set(flags)
    if "0" in f:
        return """作者は、公表権・氏名表示権・同一性保持権を行使しない。0 を付けた時点で、作者は公表権を行使しないことに合意したものとみなす。

著作者人格権は一身専属であり、放棄することはできない。本ライセンスは権利を消滅させるものではなく、契約上、行使しないことを約するものである。著作者の死亡後も、承継人はこの合意に拘束される。"""
    attribution = "クレジット表示をもって行使する。" if "BY" in f else "行使しない。"
    integrity = (
        "改変を許諾しないため、保持する。"
        if "ND" in f
        else "許諾した改変の範囲で行使しない。"
    )
    return f"""本ライセンスは、作者と利用者の間の契約である。著作者人格権の扱いは、この契約に基づく作者の合意として定める。

作者は、本ライセンスで許諾した利用に必要な範囲で、著作者人格権を行使しないことに合意する。著作者人格権は一身専属であり、放棄することはできない。本ライセンスは権利を消滅させるものではなく、契約上、行使しないことを約するものである。

- 氏名表示権: {attribution}
- 同一性保持権: {integrity}
- 公表権: 保持する。"""


def build_text(flags: list[str]) -> str:
    lid = license_id(flags)
    f = set(flags)

    clauses: list[tuple[str, str]] = []
    clauses.append(("定義", DEFINITIONS))
    clauses.append(
        (
            "許諾",
            f"""1. 作者は、利用者に対し、本作品について、全世界的な、無償、非排他的、かつ取消不可なライセンスを、本ライセンスの条件に従うことを条件として付与する。
2. 本ライセンスは、著作権法その他の法令により、作者の許諾を得ずに利用することができる行為を制限しない。
3. 本ライセンスは、特許権、商標権その他の権利を許諾するものではない。
4. 前3項に定めるライセンスの範囲は、次のとおりである。

{permission_body(flags)}""",
        )
    )
    if "BY" in f:
        clauses.append(("クレジット", credit_body(lid)))
    if "SA" in f:
        clauses.append(
            (
                "同一条件",
                f"改変した作品を再配布するときは、同じ {lid} で提供しなければならない。互換ライセンスは認めないものとする。",
            )
        )
    clauses.append(("禁止事項", PROHIBITIONS))
    clauses.append(("著作者人格権", personality_body(flags)))
    clauses.append(("技術的保護手段・権利管理情報", TPM_RMI))
    clauses.append(("保証・責任", WARRANTY))
    clauses.append(("終了・復活", TERMINATION))
    clauses.append(("撤回不能・取得時点固定・承継", IRREVOCABLE))
    clauses.append(("準拠法・管轄", LAW))
    clauses.append(("特記条項", SPECIAL))
    clauses.append(("可分性", SEPARABILITY))

    body = []
    for i, (title, text) in enumerate(clauses, start=1):
        body.append(f"## 第{i}条（{title}）\n\n{text}")

    header = f"""# Japan Digital Creators License（{lid}）

版 1.0（ドラフト）


- フラグ: {" ".join(flags)}
- 正本: 日本語

本ライセンスは、作者と利用者の間の契約である。作者は、本作品について、以下の条件で利用を許諾する。利用者は、本ライセンスの条件に従うことを条件として、本作品を利用することができる。"""

    return header + "\n\n" + "\n\n".join(body) + "\n\n---\n\n以上\n"


def write_pattern(flags: list[str]) -> str:
    flags = normalize(flags)
    validate(flags)
    lid = license_id(flags)
    (ROOT / "licenses" / f"{lid}.md").write_text(build_text(flags), encoding="utf-8")
    return lid


def main() -> None:
    if len(sys.argv) > 1:
        lid = write_pattern(sys.argv[1:])
        print(lid)
        return

    rows = ["# ライセンス一覧", "", "| ID | 名称 | フラグ |", "| --- | --- | --- |"]
    for _lid, flags, name in PRESETS:
        generated = write_pattern(flags)
        rows.append(
            f"| [{generated}]({generated}.md) | {name} | `{' '.join(normalize(flags))}` |"
        )
    (ROOT / "licenses" / "index.md").write_text(
        "\n".join(rows) + "\n", encoding="utf-8"
    )
    print(f"generated {len(PRESETS)} patterns")


if __name__ == "__main__":
    main()
