import gorillaImg from '../assets/gorilla.jpg';

const ResultScreen = ({ onRestart }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 via-pink-500 to-orange-400 flex items-center justify-center p-4">
      <div className="max-w-4xl w-full bg-white/95 backdrop-blur-sm rounded-2xl sm:rounded-3xl shadow-2xl p-4 sm:p-8 md:p-12 text-center">

        {/* Big Gorilla Image */}
        <div className="relative mb-6 sm:mb-8">
          <div className="absolute inset-0 bg-gradient-to-r from-purple-400 to-pink-400 rounded-xl sm:rounded-2xl blur-xl opacity-50 transform scale-105" />
          <img
            src={gorillaImg}
            alt="Gorilla"
            className="relative w-full h-auto max-h-[50vh] sm:max-h-[60vh] md:max-h-[70vh] object-contain mx-auto rounded-xl sm:rounded-2xl shadow-2xl border-2 sm:border-4 border-white"
          />
        </div>

        {/* Action Button */}
        <button
          onClick={onRestart}
          className="w-full sm:w-auto bg-gradient-to-r from-purple-600 to-pink-500 text-white font-bold text-base sm:text-lg py-3 sm:py-4 px-6 sm:px-8 rounded-full shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 hover:from-purple-700 hover:to-pink-600"
        >
          Take Quiz Again 🔄
        </button>
      </div>
    </div>
  );
};

export default ResultScreen;
