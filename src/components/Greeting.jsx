const Greeting = () => {
  const hour = new Date().getHours();

  // Определяем приветствие и стиль одним разом
  const greeting =
    hour < 12 ? 'Доброе утро!' :
    hour < 18 ? 'Добрый день!' :
    'Добрый вечер!';

  
  const textColor =
    hour < 12 ? 'text-amber-400' :        
    hour < 18 ? 'text-sky-400' :          
    'text-indigo-400';                  

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-950 via-gray-900 to-black">
      <h1
        className={`
          text-5xl sm:text-6xl md:text-7xl lg:text-8xl 
          font-extrabold tracking-tight
          ${textColor}
          drop-shadow-[0_0_35px_rgba(255,255,255,0.12)]
          animate-fade-in
        `}
      >
        {greeting}
      </h1>
    </div>
  );
};

export default Greeting;