export default function AnnouncementBar() {
  const textContent = (
    <>
      Pakistan No. 1 Tech Store | Offer: First Check Your Products Then Dispatch Your Order (Trust Policy) | Free Shipping on{" "}
      <span className="font-bold text-yellow-300" data-testid="free-shipping-amount">
        RS5999
      </span>
      {" "}Shopping
    </>
  );

  return (
    <div
      className="w-full bg-gradient-to-r from-cyan-600 to-cyan-500 text-white py-2 px-4 overflow-hidden"
      data-testid="announcement-bar"
    >
      <div className="marquee-container">
        <div className="marquee-content">
          <span className="marquee-text inline-block">{textContent}</span>
          <span className="marquee-text inline-block">{textContent}</span>
        </div>
      </div>
    </div>
  );
}
