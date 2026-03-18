// src/app/admin/layout.tsx
// Admin pages use their own layout — no site nav or footer
export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
