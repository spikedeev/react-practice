const AccessMessage = ({ age }) => {
    const isAllowed = age >= 18;
  
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-950">
        <h1
          className={`
            text-5xl md:text-7xl font-bold tracking-tight text-center
            ${isAllowed 
              ? 'text-emerald-500 drop-shadow-[0_0_25px_rgba(16,185,129,0.6)]' 
              : 'text-red-600 drop-shadow-[0_0_25px_rgba(220,38,38,0.5)]'
            }
            transition-all duration-300
          `}
        >
          {isAllowed ? 'Добро пожаловать!' : 'Доступ запрещён!'}
        </h1>
      </div>
    );
  };
  
  export default AccessMessage;