import { useEffect, useState } from "react";

export default function AnnouncementBar() {
  const [, setKey] = useState(0);

  // Cycle through the announcement every 8 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setKey(prev => (prev + 1) % 3);
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  const messages = [
    { text: "Pakistan No. 1 Tech Store", highlight: null },
    { text: "Offer: First Check Your Products Then Dispatch Your Order (Trust Policy)", highlight: null },
    { text: "Free Shipping on ", highlight: "RS5999", highlightAfter: " Shopping" },
  ];

  const currentMessage = messages[0]; // Always show first message with scrolling effect

  return (
    <div className="w-full bg-gradient-to-r from-cyan-600 to-cyan-500 text-white py-2 px-4 text-center overflow-hidden" data-testid="announcement-bar">
      <div className="announcement-scroll">
        <span className="inline-block pr-8">
          {currentMessage.text === "Free Shipping on " ? (
            <>
              Free Shipping on{" "}
              <span className="font-bold text-yellow-300" data-testid="free-shipping-amount">
                RS5999
              </span>
              {" "}Shopping
            </>
          ) : (
            <>
              {currentMessage.text} {" | "} Offer: First Check Your Products Then Dispatch Your Order (Trust Policy) {" | "} Free Shipping on{" "}
              <span className="font-bold text-yellow-300" data-testid="free-shipping-amount">
                RS5999
              </span>
              {" "}Shopping
            </>
          )}
        </span>
      </div>
    </div>
  );
}
