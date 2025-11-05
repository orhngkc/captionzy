import Link from 'next/link';

const Header = () => {
  return (
    <header className="bg-gray-900 text-white shadow-md">
      <div className="container mx-auto flex justify-between items-center p-4">
        <div className="text-2xl font-bold">
          <Link href="/">VideoSubtitle</Link>
        </div>
        <nav className="space-x-4">
          <Link href="/" className="hover:text-gray-400">Home</Link>
          <Link href="/pricing" className="hover:text-gray-400">Pricing</Link>
          <Link href="/onboarding" className="hover:text-gray-400">Onboarding</Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;
