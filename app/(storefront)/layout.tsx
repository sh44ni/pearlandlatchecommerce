import Navbar from '@/components/storefront/Navbar';
import Footer from '@/components/storefront/Footer';
import WhatsAppWidget from '@/components/storefront/WhatsAppWidget';

export default function StorefrontLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <>
            <div className="bg-[#1f2850] text-white text-center py-2 text-sm font-medium tracking-wide">
                Free Delivery all over Pakistan - Shop Premium Handbags
            </div>
            <Navbar />
            <main className="min-h-screen">
                {children}
            </main>
            <Footer />
            <WhatsAppWidget />
        </>
    );
}
