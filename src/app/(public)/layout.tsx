import Footer from '@/widgets/layout/ui/Footer';
import Navigation from '@/widgets/layout/ui/Navigation';

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <header>
        <Navigation />
      </header>
      
      <main className="flex-grow">
        {children}
      </main>

      <Footer />
    </>
  );
}
