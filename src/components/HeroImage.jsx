export default function HeroImage() {
  return (
    <div className="flex-1 flex items-center justify-center md:justify-end relative px-4">
      {/* Outer subtle glowing ring */}
      <div className="
        w-[380px] h-[380px] 
        rounded-full 
        bg-[#1a1a1a]
        relative
        shadow-[0_0_120px_rgba(255,102,0,0.15)]
        flex items-center justify-center
        overflow-hidden
      ">

        {/* Soft inner backdrop ring */}
        <div className="
          absolute inset-0
          rounded-full
          bg-gradient-to-b from-[#222] to-[#111]
          opacity-70
        " />

        {/* Actual profile image */}
        <img
          src="/emp_pic.png"
          alt="Rakesh Roy"
          className="
            relative z-10
            object-cover
            w-[430px] h-[430px]
            translate-x-6 -translate-y-8
            drop-shadow-[0_10px_25px_rgba(0,0,0,0.5)]
          "
        />
      </div>
    </div>
  );
}
