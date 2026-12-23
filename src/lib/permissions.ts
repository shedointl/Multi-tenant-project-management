type Role = "OWNER" | "ADMIN" | "MEMBER";
const rules = {
  "project:create": ["OWNER", "ADMIN", "MEMBER"],
  "project:delete": ["OWNER", "ADMIN"],
  "member:invite": ["OWNER", "ADMIN"],
} as const;

export const can = (role: Role, action: keyof typeof rules) =>
  (rules[action] as readonly Role[]).includes(role);