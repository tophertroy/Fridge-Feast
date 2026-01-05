import zapwonkLogo from "@assets/Untitled_1767627335221.png";

export default function FooterLogo() {
  return (
    <div className="fixed bottom-6 right-6 z-50 pointer-events-none opacity-80 transition-opacity hover:opacity-100">
      <div className="bg-[#cc2b1d] p-2 rounded-full shadow-lg border-2 border-primary/20">
        <img 
          src={zapwonkLogo} 
          alt="ZapWonk Logo" 
          className="w-10 h-10 object-contain brightness-0 invert" 
        />
      </div>
    </div>
  );
}
