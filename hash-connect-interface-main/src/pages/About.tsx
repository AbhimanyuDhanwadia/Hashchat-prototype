import { Code2, Database, Palette, Server } from "lucide-react";

const About = () => {
  return (
    <div className="min-h-[calc(100vh-8rem)] py-12">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="animate-slide-up">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 text-center">
            About <span className="text-gradient">HashChat</span>
          </h1>
          
          <p className="text-lg text-muted-foreground text-center mb-12">
            A front-end web prototype for a modern chat system
          </p>
        </div>

        {/* Project Overview */}
        <section className="mb-12 animate-scale-in">
          <div className="bg-card rounded-lg shadow-md p-8 border border-border">
            <h2 className="text-2xl font-semibold mb-4 text-foreground">Project Overview</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              HashChat is a front-end web prototype for a chat system built using React and modern web technologies. 
              This project represents the design and interface logic of a messaging application, showcasing professional 
              UI/UX principles and interaction patterns commonly found in production-grade chat platforms.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Developed as part of a software engineering internship, HashChat demonstrates the ability to create 
              responsive, interactive, and visually appealing user interfaces that simulate real-time communication 
              without requiring backend infrastructure in this prototype phase.
            </p>
          </div>
        </section>

        {/* Technology Stack */}
        <section className="mb-12 animate-scale-in" style={{ animationDelay: "0.1s" }}>
          <h2 className="text-2xl font-semibold mb-6 text-foreground">Technology Stack</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-card rounded-lg shadow-md p-6 border border-border">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Code2 className="w-5 h-5 text-primary" />
                </div>
                <h3 className="text-lg font-semibold text-foreground">Frontend</h3>
              </div>
              <ul className="space-y-2 text-muted-foreground">
                <li>• React 18 with TypeScript</li>
                <li>• Tailwind CSS for styling</li>
                <li>• React Router for navigation</li>
                <li>• Lucide React for icons</li>
              </ul>
            </div>

            <div className="bg-card rounded-lg shadow-md p-6 border border-border">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Palette className="w-5 h-5 text-primary" />
                </div>
                <h3 className="text-lg font-semibold text-foreground">Design</h3>
              </div>
              <ul className="space-y-2 text-muted-foreground">
                <li>• Shadcn UI components</li>
                <li>• Custom animations</li>
                <li>• Responsive design</li>
                <li>• Professional color palette</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Planned Backend Integration */}
        <section className="mb-12 animate-scale-in" style={{ animationDelay: "0.2s" }}>
          <div className="bg-gradient-to-br from-primary/5 to-accent/5 rounded-lg shadow-md p-8 border border-primary/20">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                <Server className="w-6 h-6 text-primary" />
              </div>
              <h2 className="text-2xl font-semibold text-foreground">Planned Backend Integration</h2>
            </div>
            <p className="text-muted-foreground leading-relaxed mb-4">
              The next phase of HashChat will involve integrating a robust backend infrastructure using 
              <span className="font-semibold text-foreground"> Java Spring Boot</span>. This will enable:
            </p>
            <ul className="space-y-2 text-muted-foreground ml-6">
              <li>• Real-time message delivery using WebSocket connections</li>
              <li>• Persistent message storage with a relational database</li>
              <li>• User authentication and authorization</li>
              <li>• RESTful APIs for data management</li>
              <li>• Scalable microservices architecture</li>
            </ul>
            <div className="mt-6 p-4 bg-card/50 rounded-lg border border-border">
              <div className="flex items-center gap-3">
                <Database className="w-5 h-5 text-primary" />
                <p className="text-sm text-muted-foreground">
                  <span className="font-semibold text-foreground">Database:</span> PostgreSQL or MySQL for data persistence
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Developer Information */}
        <section className="animate-scale-in" style={{ animationDelay: "0.3s" }}>
          <div className="bg-card rounded-lg shadow-md p-8 border border-border text-center">
            <h2 className="text-2xl font-semibold mb-4 text-foreground">Developer Information</h2>
            <div className="inline-block bg-gradient-to-br from-primary/10 to-accent/10 rounded-full p-1 mb-4">
              <div className="bg-card rounded-full w-20 h-20 flex items-center justify-center">
                <span className="text-3xl font-bold text-primary">AD</span>
              </div>
            </div>
            <h3 className="text-xl font-semibold mb-2 text-foreground">Abhimanyu Dhanwadia</h3>
            <p className="text-muted-foreground mb-4">Software Engineering Intern</p>
            <p className="text-sm text-muted-foreground max-w-md mx-auto">
              This project demonstrates proficiency in modern frontend development, UI/UX design principles, 
              and the ability to architect full-stack applications with planned backend integration.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
};

export default About;
