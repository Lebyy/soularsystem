import { SignUp } from '@clerk/nextjs';

export default function Page() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-2 font-head">
            Join Our Community! 🎉
          </h1>
          <p className="text-muted-foreground text-lg">
            Start your mental wellness journey today
          </p>
        </div>
        
        <div className="retro-card p-8">
          <SignUp 
            appearance={{
              elements: {
                formButtonPrimary: 
                  "bg-primary hover:bg-primary/90 text-primary-foreground font-semibold border-2 border-black retro-shadow transition-all duration-200 hover:translate-y-[-2px] font-head",
                card: "shadow-none bg-transparent",
                headerTitle: "text-2xl font-bold text-foreground font-head",
                headerSubtitle: "text-muted-foreground",
                socialButtonsBlockButton: 
                  "border-2 border-black hover:translate-y-[-2px] transition-all duration-200 retro-shadow-sm bg-secondary text-secondary-foreground font-head",
                formFieldInput: 
                  "border-2 border-black focus:border-primary transition-all duration-200 bg-background text-foreground",
                footerActionLink: "text-primary hover:text-primary/80 font-semibold font-head"
              }
            }}
          />
        </div>
      </div>
    </div>
  );
}