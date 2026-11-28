export type Group = "condition" | "permission" | "all";

export type FlagInfo = {
  code: string;
  name: string;
  group: Group;
  summary: string;
  whenOn: string;
  whenOff: string;
};

export const FLAG_ORDER = ["BY", "NC", "SA", "ND", "DJ", "PM", "RD", "CRD", "AI"];

export const FLAGS: FlagInfo[] = [
  {
    code: "BY",
    name: "Attribution",
    group: "condition",
    summary: "クレジット必須",
    whenOn: "クレジットを表示する",
    whenOff: "クレジット不要",
  },
  {
    code: "NC",
    name: "NonCommercial",
    group: "condition",
    summary: "非商用のみ",
    whenOn: "商用利用を許諾しない",
    whenOff: "商用利用も許諾",
  },
  {
    code: "SA",
    name: "ShareAlike",
    group: "condition",
    summary: "派生物は同一ライセンス",
    whenOn: "派生物に同じライセンスを求める",
    whenOff: "派生物のライセンスは自由",
  },
  {
    code: "ND",
    name: "NoDerivatives",
    group: "condition",
    summary: "改変不可",
    whenOn: "本作品の改変を許諾しない",
    whenOff: "改変を許諾",
  },
  {
    code: "DJ",
    name: "No Doujin",
    group: "condition",
    summary: "同人頒布不可",
    whenOn: "同人頒布を許諾しない",
    whenOff: "同人頒布を許諾する",
  },
  {
    code: "PM",
    name: "Public order and morals",
    group: "permission",
    summary: "R-18 を許諾",
    whenOn: "性的表現・残酷表現を許諾",
    whenOff: "許諾しない",
  },
  {
    code: "RD",
    name: "Redistribution",
    group: "permission",
    summary: "再配布可",
    whenOn: "原本・改変版の再配布を許諾",
    whenOff: "再配布を許諾しない",
  },
  {
    code: "CRD",
    name: "Changed Redistribution",
    group: "permission",
    summary: "改変版のみ再配布可",
    whenOn: "改変版のみ再配布を許諾",
    whenOff: "再配布を許諾しない",
  },
  {
    code: "AI",
    name: "AI Learning",
    group: "permission",
    summary: "AI学習を許諾",
    whenOn: "事前学習・追加学習を許諾",
    whenOff: "許諾しない",
  },
  {
    code: "0",
    name: "Zero",
    group: "all",
    summary: "全許諾",
    whenOn: "政治的利用・宗教批判・宗教的利用を除くすべてを許諾",
    whenOff: "—",
  },
];

export type Preset = {
  id: string;
  name: string;
  flags: string[];
  note: string;
};

export const PRESETS: Preset[] = [
  {
    id: "JDCL-0",
    name: "Zero",
    flags: ["0"],
    note: "政治的利用・宗教批判・宗教的利用を除く全許諾。",
  },
  {
    id: "JDCL-BY",
    name: "Attribution",
    flags: ["BY"],
    note: "クレジット必須。改変・商用可。再配布不可。",
  },
  {
    id: "JDCL-BY-RD",
    name: "Attribution + Redistribution",
    flags: ["BY", "RD"],
    note: "クレジット必須。改変・商用・再配布可。",
  },
  {
    id: "JDCL-BY-SA-RD",
    name: "Attribution-ShareAlike",
    flags: ["BY", "SA", "RD"],
    note: "クレジット必須。派生物は同一ライセンス。",
  },
  {
    id: "JDCL-BY-ND-RD",
    name: "Attribution-NoDerivatives",
    flags: ["BY", "ND", "RD"],
    note: "クレジット必須。改変不可。原本の再配布可。",
  },
  {
    id: "JDCL-BY-NC-RD",
    name: "NonCommercial",
    flags: ["BY", "NC", "RD"],
    note: "非商用のみ。クレジット必須。",
  },
  {
    id: "JDCL-BY-NC-SA-RD",
    name: "NonCommercial-ShareAlike",
    flags: ["BY", "NC", "SA", "RD"],
    note: "非商用のみ。クレジット必須。同一条件。",
  },
  {
    id: "JDCL-BY-CRD",
    name: "NoReupload",
    flags: ["BY", "CRD"],
    note: "原本の再アップロード不可。改変版のみ再配布可。",
  },
  {
    id: "JDCL-BY-PM-RD",
    name: "R18Allowed",
    flags: ["BY", "PM", "RD"],
    note: "R-18 を許諾。クレジット必須。",
  },
  {
    id: "JDCL-BY-RD-AI",
    name: "AIAllowed",
    flags: ["BY", "RD", "AI"],
    note: "AI学習を許諾。クレジット必須。",
  },
  {
    id: "JDCL-BY-PM-RD-AI",
    name: "R18 + AI",
    flags: ["BY", "PM", "RD", "AI"],
    note: "R-18 と AI学習を許諾。クレジット必須。",
  },
];

export type Resolved = {
  id: string;
  modify: boolean;
  commercial: boolean;
  redistribute: "both" | "modified" | "none";
  credit: boolean;
  shareAlike: boolean;
  ai: boolean;
  r18: boolean;
  doujin: boolean;
};

export function licenseId(flags: Set<string>): string {
  if (flags.has("0")) return "JDCL-0";
  const parts = FLAG_ORDER.filter((flag) => flags.has(flag));
  return `JDCL-${parts.join("-")}`;
}

export function validate(flags: Set<string>): string | null {
  if (flags.size === 0) return "フラグを1つ以上選んでください。";
  if (flags.has("0") && flags.size > 1) return "0 は他のフラグと併用できません。";
  if (flags.has("ND") && flags.has("SA")) return "ND と SA は併用できません。";
  if (flags.has("ND") && flags.has("CRD")) return "ND と CRD は併用できません。";
  if (flags.has("RD") && flags.has("CRD")) return "RD と CRD は併用できません。";
  if (flags.has("SA") && !flags.has("RD") && !flags.has("CRD")) {
    return "SA には RD 又は CRD が必要です。";
  }
  return null;
}

export function resolve(flags: Set<string>): Resolved {
  const zero = flags.has("0");
  return {
    id: licenseId(flags),
    modify: zero || !flags.has("ND"),
    commercial: zero || !flags.has("NC"),
    redistribute: zero || flags.has("RD") ? "both" : flags.has("CRD") ? "modified" : "none",
    credit: !zero && flags.has("BY"),
    shareAlike: !zero && flags.has("SA"),
    ai: zero || flags.has("AI"),
    r18: zero || flags.has("PM"),
    doujin: zero || !flags.has("DJ"),
  };
}

export function creditText(id: string): string {
  return `Copyright (c) ${new Date().getFullYear()} 作者名 licensed by ${id}`;
}
