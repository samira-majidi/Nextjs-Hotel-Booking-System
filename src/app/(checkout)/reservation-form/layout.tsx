import CheckoutHeader from "@/widgets/checkout-header/CheckoutHeader";

export default function CheckoutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="bg-slate-900/5 backdrop-blur-2xl font-sans flex flex-col min-h-screen overflow-hidden">
      {/* هدر استاتیک و تمیز اینجا رندر میشه */}
      <CheckoutHeader />
      
      {/* محتوای صفحه (ReservationClientWrapper) میاد جای children */}
      {children}
    </div>
  );
}
