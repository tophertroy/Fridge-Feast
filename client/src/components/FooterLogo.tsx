import zapwonkLogo from "@assets/Untitled_-_January_05,_2026_at_10.06.17_1767627588274.png";

export default function FooterLogo() {
  return (
    <div className="fixed bottom-0 right-0 z-50 pointer-events-none p-4">
      <div className="bg-[#cc2b1d] p-3 rounded-tl-2xl shadow-2xl border-l-2 border-t-2 border-primary/20">
        <img 
          src={zapwonkLogo} 
          alt="ZapWonk Logo" 
          className="w-12 h-12 object-contain" 
        />
      </div>
    </div>
  );
}
