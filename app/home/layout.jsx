import UserNav from '@/components/UserNav';

export default function HomeLayout({ children }) {
  return (
    <div className="min-h-screen bg-gray-50">
      <UserNav />
      <main>{children}</main>
    </div>
  );
}
