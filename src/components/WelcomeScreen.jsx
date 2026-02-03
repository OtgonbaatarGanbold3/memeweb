const WelcomeScreen = ({ onStart }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 via-pink-500 to-orange-400 flex items-center justify-center p-4">
      <div className="max-w-2xl bg-white/95 backdrop-blur-sm rounded-3xl shadow-2xl p-8 md:p-12 text-center transform hover:scale-[1.02] transition-transform duration-300">
        
        <h1 className="text-4xl md:text-5xl font-extrabold bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent mb-4">
           Gantsardmal Architect humust zorulsan match maker!
        </h1>
        
        <p className="text-gray-600 text-lg md:text-xl mb-8 leading-relaxed">
          No Bullshit, FR FR!
        </p>
        
        <div className="bg-gradient-to-r from-purple-100 to-pink-100 rounded-2xl p-6 mb-8">
          <h2 className="font-bold text-purple-800 text-lg mb-3">How it works:</h2>
          <ul className="text-gray-700 space-y-2 text-left">
            <li className="flex items-center gap-2">
              <span className="text-purple-500">✨</span> Answer 5 quick questions
            </li>
            <li className="flex items-center gap-2">
              <span className="text-pink-500">🤔</span> Choose the option that fits you best
            </li>
            <li className="flex items-center gap-2">
              <span className="text-orange-500">🎉</span> Find your type!
            </li>
          </ul>
        </div>
        
        <button
          onClick={onStart}
          className="bg-gradient-to-r from-purple-600 to-pink-500 text-white font-bold text-xl py-4 px-12 rounded-full shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 hover:from-purple-700 hover:to-pink-600"
        >
          Start Quiz 🚀
        </button>
        
        <p className="text-gray-400 text-sm mt-6">
          Takes less than 2 minutes • 100% guaranteed, no bullshit
        </p>
      </div>
    </div>
  );
};

export default WelcomeScreen;
