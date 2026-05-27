export default function ExploreLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="overflow-hidden w-full h-screen">
      {/* We use overflow-hidden and fixed height to prevent the Lenis global scroller from activating */}
      {children}
    </div>
  );
}
