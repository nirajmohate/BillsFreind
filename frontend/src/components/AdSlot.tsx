// AdSense container. Renders a real <ins> unit only when VITE_ADSENSE_CLIENT is a valid
// publisher id (ca-pub-…) AND the slot id is a numeric AdSense ad-unit id. Otherwise renders
// nothing, so no empty "Advertisement" boxes are shown to visitors or reviewers.

const RAW = (import.meta.env.VITE_ADSENSE_CLIENT as string | undefined) ?? "";
const CLIENT = RAW.match(/ca-pub-\d+/)?.[0];

export function AdSlot({
  id,
  className = "",
}: {
  id: string;
  format?: "leaderboard" | "rectangle";
  className?: string;
}) {
  if (!CLIENT || !/^\d+$/.test(id)) return null;
  return (
    <div className={`no-print ${className}`} data-testid={`ad-slot-${id}`}>
      <ins
        className="adsbygoogle block w-full"
        style={{ display: "block" }}
        data-ad-client={CLIENT}
        data-ad-slot={id}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </div>
  );
}
