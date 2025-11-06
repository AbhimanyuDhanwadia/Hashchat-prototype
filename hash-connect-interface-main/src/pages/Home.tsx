import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, MessageCircle, Zap, Shield } from "lucide-react";

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-[calc(100vh-8rem)] flex flex-col">
      {/* Hero Section */}
      <section className="relative flex-1 flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 opacity-30"
          style={{
            background: "var(--gradient-hero)",
            filter: "blur(100px)",
          }}
        />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center animate-slide-up">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6">
              Welcome to{" "}
              <span className="text-gradient">HashChat</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-muted-foreground mb-4">
              Connect Instantly, Seamlessly.
            </p>
            
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              A front-end prototype for a real-time chat platform built with React and modern web technologies.
            </p>
            
            <Button 
              size="lg" 
              onClick={() => navigate("/chat")}
              className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg hover:shadow-glow transition-all duration-300 text-lg px-8 py-6"
            >
              Try the Chat Demo
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="bg-card p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow animate-scale-in">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <MessageCircle className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Real-Time Interface</h3>
              <p className="text-muted-foreground">
                Experience a responsive chat interface that simulates real-time messaging.
              </p>
            </div>

            <div className="bg-card p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow animate-scale-in" style={{ animationDelay: "0.1s" }}>
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <Zap className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Modern Design</h3>
              <p className="text-muted-foreground">
                Built with React and styled with modern UI components for a professional look.
              </p>
            </div>

            <div className="bg-card p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow animate-scale-in" style={{ animationDelay: "0.2s" }}>
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <Shield className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Scalable Architecture</h3>
              <p className="text-muted-foreground">
                Designed with future backend integration in mind using Java Spring Boot.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
