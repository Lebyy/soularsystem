import { SignUp } from '@clerk/nextjs';

export default function Page() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-100 via-pink-100 to-blue-100 p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-2">
            Join Our Community! 🎉
          </h1>
          <p className="text-gray-600 text-lg">
            Start your mental wellness journey today
          </p>
        </div>
        
        <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl p-8 border border-purple-200">
          <SignUp 
            appearance={{
              elements: {
                formButtonPrimary: 
                  "bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-semibold rounded-xl transition-all duration-300 transform hover:scale-105",
                card: "shadow-none bg-transparent",
                headerTitle: "text-2xl font-bold text-gray-800",
                headerSubtitle: "text-gray-600",
                socialButtonsBlockButton: 
                  "border-2 border-purple-200 hover:border-purple-300 rounded-xl transition-all duration-300 hover:bg-purple-50",
                formFieldInput: 
                  "rounded-xl border-2 border-purple-200 focus:border-purple-400 transition-all duration-300",
                footerActionLink: "text-purple-600 hover:text-purple-700 font-semibold"
              }
            }}
          />
        </div>
      </div>
    </div>
  );
}