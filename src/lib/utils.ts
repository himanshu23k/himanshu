type ClassValue = string | number | null | undefined | ClassDictionary | ClassArray;

type ClassDictionary = { [id: string]: unknown };

type ClassArray = ClassValue[];

function toVal(mix: ClassValue): string {
  if (typeof mix === "string" || typeof mix === "number") return String(mix);

  if (Array.isArray(mix)) {
    return mix
      .map((m) => toVal(m))
      .filter(Boolean)
      .join(" ");
  }

  if (mix && typeof mix === "object") {
    return Object.keys(mix)
      .filter((key) => (mix as ClassDictionary)[key])
      .join(" ");
  }

  return "";
}

export function cn(...inputs: ClassValue[]): string {
  const classes = inputs.map((input) => toVal(input)).filter(Boolean).join(" ");

  if (!classes) return "";

  const seen = new Map<string, string>();

  for (const className of classes.split(/\s+/)) {
    const [base, ...modifiers] = className.split(":").reverse();
    const key = modifiers.reverse().join(":");
    seen.set(key, base);
  }

  return Array.from(seen.entries())
    .map(([key, base]) => (key ? `${key}:${base}` : base))
    .join(" ");
}


