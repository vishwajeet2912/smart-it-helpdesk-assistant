"use client";
import { ChatbotInterface } from "@/components/chatbot-interface";
import { useUser } from "@/firebase";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  ArrowRight,
  Bot,
  ShieldCheck,
  Ticket,
  Zap,
  Clock,
  Users,
  TrendingUp,
  MessageSquare,
  CheckCircle,
  Star,
  Award,
  Lightbulb,
  HeadphonesIcon,
  BarChart3,
} from "lucide-react";
import Image from "next/image";
import { Logo } from "@/components/logo";

export default function Home() {
  const { user, isUserLoading } = useUser();

  if (isUserLoading) {
    return (
      <main className="flex min-h-[calc(100vh-4rem)] flex-col items-center justify-center p-4">
        <p>Loading...</p>
      </main>
    );
  }

  if (!user) {
    return (
      <div className="flex flex-col min-h-screen">
        <main className="flex-1">
          {/* Hero Section */}
          <section className="w-full py-16 md:py-24 lg:py-32 xl:py-40 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/3 to-accent/3"></div>
            <div className="container mx-auto px-4 md:px-6 relative z-10 max-w-7xl">
              <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
                <div className="flex flex-col justify-center space-y-8">
                  <div className="space-y-6">
                    <Badge
                      variant="secondary"
                      className="w-fit px-4 py-1.5 text-xs font-medium"
                    >
                      <Zap className="h-3 w-3 mr-2" />
                      AI-Powered Support
                    </Badge>
                    <h1 className="text-4xl font-bold tracking-tight sm:text-5xl xl:text-6xl leading-tight">
                      Resolve IT issues in
                      <span className="text-primary block mt-2">
                        {" "}
                        minutes, not days.
                      </span>
                    </h1>
                    <p className="max-w-[550px] text-muted-foreground text-lg leading-relaxed">
                      Intelligent AI assistant that provides instant answers,
                      automated troubleshooting, and seamless ticket management.
                    </p>
                  </div>
                  <div className="flex flex-col gap-4 sm:flex-row">
                    <Button
                      asChild
                      size="lg"
                      className="px-8 py-3 text-base font-medium"
                    >
                      <Link href="/login">
                        Get Started Free
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
                    <Button
                      asChild
                      variant="outline"
                      size="lg"
                      className="px-8 py-3 text-base"
                    >
                      <Link href="/register">Create Account</Link>
                    </Button>
                  </div>
                  <div className="flex items-center gap-8 pt-2 text-sm text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span>No credit card required</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span>2-minute setup</span>
                    </div>
                  </div>
                </div>
                <div className="relative lg:order-last">
                  <div className="absolute -inset-4 bg-gradient-to-r from-primary/10 to-accent/10 rounded-2xl blur-2xl opacity-50"></div>
                  <Image
                    src="https://images.unsplash.com/photo-1551434678-e076c223a692?w=600&h=400&fit=crop"
                    width="600"
                    height="400"
                    alt="Modern IT Support Dashboard"
                    className="relative rounded-2xl object-cover w-full shadow-2xl border border-border/50"
                  />
                </div>
              </div>
            </div>
          </section>

          {/* Stats Section */}
          <section className="w-full py-16 bg-primary text-primary-foreground">
            <div className="container mx-auto px-4 md:px-6 max-w-7xl">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                <div className="text-center space-y-2">
                  <div className="text-3xl font-bold">99.9%</div>
                  <div className="text-sm opacity-90">Uptime</div>
                </div>
                <div className="text-center space-y-2">
                  <div className="text-3xl font-bold">&lt;2min</div>
                  <div className="text-sm opacity-90">Response</div>
                </div>
                <div className="text-center space-y-2">
                  <div className="text-3xl font-bold">500+</div>
                  <div className="text-sm opacity-90">Companies</div>
                </div>
                <div className="text-center space-y-2">
                  <div className="text-3xl font-bold">4.9/5</div>
                  <div className="text-sm opacity-90">Rating</div>
                </div>
              </div>
            </div>
          </section>

          {/* Features Section */}
          <section className="w-full py-20 md:py-28">
            <div className="container mx-auto px-4 md:px-6 max-w-7xl">
              <div className="text-center mb-16 space-y-4">
                <Badge variant="outline" className="px-3 py-1">
                  <Star className="h-3 w-3 mr-2" />
                  Features
                </Badge>
                <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                  Why Choose Smart IT?
                </h2>
                <p className="max-w-2xl mx-auto text-muted-foreground text-lg">
                  Everything you need to transform your IT support experience
                </p>
              </div>
              <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                <Card className="border-0 bg-card/50 backdrop-blur hover:bg-card/80 transition-all duration-300 group">
                  <CardContent className="p-8">
                    <div className="mb-6">
                      <div className="p-3 bg-primary/10 rounded-xl w-fit group-hover:bg-primary/20 transition-colors">
                        <Bot className="h-6 w-6 text-primary" />
                      </div>
                    </div>
                    <h3 className="text-xl font-semibold mb-3">AI Assistant</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      Instant answers and guided troubleshooting available 24/7
                      with advanced AI.
                    </p>
                  </CardContent>
                </Card>

                <Card className="border-0 bg-card/50 backdrop-blur hover:bg-card/80 transition-all duration-300 group">
                  <CardContent className="p-8">
                    <div className="mb-6">
                      <div className="p-3 bg-primary/10 rounded-xl w-fit group-hover:bg-primary/20 transition-colors">
                        <Ticket className="h-6 w-6 text-primary" />
                      </div>
                    </div>
                    <h3 className="text-xl font-semibold mb-3">
                      Smart Ticketing
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      Automated ticket creation, routing, and tracking with
                      real-time updates.
                    </p>
                  </CardContent>
                </Card>

                <Card className="border-0 bg-card/50 backdrop-blur hover:bg-card/80 transition-all duration-300 group">
                  <CardContent className="p-8">
                    <div className="mb-6">
                      <div className="p-3 bg-primary/10 rounded-xl w-fit group-hover:bg-primary/20 transition-colors">
                        <Lightbulb className="h-6 w-6 text-primary" />
                      </div>
                    </div>
                    <h3 className="text-xl font-semibold mb-3">
                      Proactive Solutions
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      AI analyzes patterns to prevent issues before they impact
                      your team.
                    </p>
                  </CardContent>
                </Card>

                <Card className="border-0 bg-card/50 backdrop-blur hover:bg-card/80 transition-all duration-300 group">
                  <CardContent className="p-8">
                    <div className="mb-6">
                      <div className="p-3 bg-primary/10 rounded-xl w-fit group-hover:bg-primary/20 transition-colors">
                        <Clock className="h-6 w-6 text-primary" />
                      </div>
                    </div>
                    <h3 className="text-xl font-semibold mb-3">24/7 Support</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      Round-the-clock availability ensuring minimal downtime for
                      your business.
                    </p>
                  </CardContent>
                </Card>

                <Card className="border-0 bg-card/50 backdrop-blur hover:bg-card/80 transition-all duration-300 group">
                  <CardContent className="p-8">
                    <div className="mb-6">
                      <div className="p-3 bg-primary/10 rounded-xl w-fit group-hover:bg-primary/20 transition-colors">
                        <BarChart3 className="h-6 w-6 text-primary" />
                      </div>
                    </div>
                    <h3 className="text-xl font-semibold mb-3">Analytics</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      Comprehensive insights and performance metrics to optimize
                      operations.
                    </p>
                  </CardContent>
                </Card>

                <Card className="border-0 bg-card/50 backdrop-blur hover:bg-card/80 transition-all duration-300 group">
                  <CardContent className="p-8">
                    <div className="mb-6">
                      <div className="p-3 bg-primary/10 rounded-xl w-fit group-hover:bg-primary/20 transition-colors">
                        <ShieldCheck className="h-6 w-6 text-primary" />
                      </div>
                    </div>
                    <h3 className="text-xl font-semibold mb-3">Security</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      Enterprise-grade security with compliance and data
                      protection.
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </section>

          {/* Benefits Section */}
          <section className="w-full py-20 md:py-28 bg-muted/30">
            <div className="container mx-auto px-4 md:px-6 max-w-7xl">
              <div className="grid gap-16 lg:grid-cols-2 items-center">
                <div className="space-y-8">
                  <div className="space-y-6">
                    <Badge variant="outline" className="px-3 py-1">
                      <TrendingUp className="h-3 w-3 mr-2" />
                      Benefits
                    </Badge>
                    <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                      Boost Your Team's Productivity
                    </h2>
                    <p className="text-muted-foreground text-lg leading-relaxed">
                      Reduce resolution times by 85% and improve user
                      satisfaction with intelligent automation.
                    </p>
                  </div>
                  <div className="space-y-6">
                    <div className="flex gap-4">
                      <div className="p-1.5 bg-green-100 dark:bg-green-900/20 rounded-full flex-shrink-0 mt-1">
                        <CheckCircle className="h-4 w-4 text-green-600 dark:text-green-400" />
                      </div>
                      <div className="space-y-1">
                        <h3 className="font-semibold">Faster Resolution</h3>
                        <p className="text-muted-foreground">
                          AI-powered diagnostics solve 80% of common issues
                          instantly
                        </p>
                      </div>
                    </div>
                    <div className="flex gap-4">
                      <div className="p-1.5 bg-green-100 dark:bg-green-900/20 rounded-full flex-shrink-0 mt-1">
                        <CheckCircle className="h-4 w-4 text-green-600 dark:text-green-400" />
                      </div>
                      <div className="space-y-1">
                        <h3 className="font-semibold">Reduced Costs</h3>
                        <p className="text-muted-foreground">
                          Lower operational costs with automated first-line
                          support
                        </p>
                      </div>
                    </div>
                    <div className="flex gap-4">
                      <div className="p-1.5 bg-green-100 dark:bg-green-900/20 rounded-full flex-shrink-0 mt-1">
                        <CheckCircle className="h-4 w-4 text-green-600 dark:text-green-400" />
                      </div>
                      <div className="space-y-1">
                        <h3 className="font-semibold">Better Experience</h3>
                        <p className="text-muted-foreground">
                          Intuitive interface with personalized support
                          experiences
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="relative lg:order-last">
                  <div className="absolute -inset-4 bg-gradient-to-r from-primary/5 to-accent/5 rounded-3xl blur-2xl opacity-50"></div>
                  <Image
                    src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=400&fit=crop"
                    width="600"
                    height="400"
                    alt="Team collaboration and productivity"
                    className="relative rounded-2xl object-cover w-full shadow-xl border border-border/50"
                  />
                </div>
              </div>
            </div>
          </section>

          {/* Testimonials Section */}
          <section className="w-full py-20 md:py-28">
            <div className="container mx-auto px-4 md:px-6 max-w-7xl">
              <div className="text-center mb-16 space-y-4">
                <Badge variant="outline" className="px-3 py-1">
                  <Users className="h-3 w-3 mr-2" />
                  Testimonials
                </Badge>
                <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                  Loved by IT Teams
                </h2>
                <p className="max-w-2xl mx-auto text-muted-foreground text-lg">
                  See how teams worldwide transform their IT support
                </p>
              </div>
              <div className="grid gap-8 md:grid-cols-3">
                <Card className="border-0 bg-card/50 backdrop-blur p-8 hover:bg-card/80 transition-all duration-300">
                  <div className="space-y-6">
                    <div className="flex gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className="h-4 w-4 fill-amber-400 text-amber-400"
                        />
                      ))}
                    </div>
                    <blockquote className="text-lg leading-relaxed">
                      "Smart IT transformed our operations. Resolution time
                      dropped by 70%."
                    </blockquote>
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                        <span className="text-sm font-semibold text-primary">
                          SC
                        </span>
                      </div>
                      <div>
                        <div className="font-semibold">Sarah Chen</div>
                        <div className="text-sm text-muted-foreground">
                          IT Director
                        </div>
                      </div>
                    </div>
                  </div>
                </Card>

                <Card className="border-0 bg-card/50 backdrop-blur p-8 hover:bg-card/80 transition-all duration-300">
                  <div className="space-y-6">
                    <div className="flex gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className="h-4 w-4 fill-amber-400 text-amber-400"
                        />
                      ))}
                    </div>
                    <blockquote className="text-lg leading-relaxed">
                      "The AI chatbot handles routine requests perfectly. Game
                      changer."
                    </blockquote>
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                        <span className="text-sm font-semibold text-primary">
                          MR
                        </span>
                      </div>
                      <div>
                        <div className="font-semibold">Mike Rodriguez</div>
                        <div className="text-sm text-muted-foreground">
                          Support Manager
                        </div>
                      </div>
                    </div>
                  </div>
                </Card>

                <Card className="border-0 bg-card/50 backdrop-blur p-8 hover:bg-card/80 transition-all duration-300">
                  <div className="space-y-6">
                    <div className="flex gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className="h-4 w-4 fill-amber-400 text-amber-400"
                        />
                      ))}
                    </div>
                    <blockquote className="text-lg leading-relaxed">
                      "User satisfaction improved dramatically. Intuitive and
                      powerful."
                    </blockquote>
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                        <span className="text-sm font-semibold text-primary">
                          EJ
                        </span>
                      </div>
                      <div>
                        <div className="font-semibold">Emily Johnson</div>
                        <div className="text-sm text-muted-foreground">CTO</div>
                      </div>
                    </div>
                  </div>
                </Card>
              </div>
            </div>
          </section>

          {/* CTA Section */}
          <section className="w-full py-20 md:py-28 bg-gradient-to-br from-primary/5 to-accent/5">
            <div className="container mx-auto px-4 md:px-6 max-w-7xl">
              <div className="text-center space-y-8">
                <div className="space-y-4">
                  <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
                    Ready to Transform Your IT Support?
                  </h2>
                  <p className="max-w-2xl mx-auto text-muted-foreground text-lg">
                    Join hundreds of companies delivering exceptional support
                    experiences
                  </p>
                </div>
                <div className="flex flex-col gap-4 sm:flex-row justify-center">
                  <Button asChild size="lg" className="px-8 py-3 text-base">
                    <Link href="/register">
                      Start Free Trial
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                  <Button
                    asChild
                    variant="outline"
                    size="lg"
                    className="px-8 py-3 text-base"
                  >
                    <Link href="/login">Sign In</Link>
                  </Button>
                </div>
                <p className="text-sm text-muted-foreground">
                  No credit card required • 14-day free trial
                </p>
              </div>
            </div>
          </section>
        </main>

        <footer className="border-t bg-background">
          <div className="container mx-auto py-12 md:py-16 px-4 md:px-6 max-w-7xl">
            <div className="grid gap-12 md:grid-cols-4">
              <div className="space-y-4 md:col-span-1">
                <Logo />
                <p className="text-sm text-muted-foreground max-w-xs leading-relaxed">
                  Intelligent IT support that transforms how teams resolve
                  issues and boost productivity.
                </p>
              </div>
              <div className="space-y-4">
                <h3 className="font-semibold text-sm uppercase tracking-wide">
                  Product
                </h3>
                <nav className="space-y-3">
                  <Link
                    href="#"
                    className="block text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    Features
                  </Link>
                  <Link
                    href="#"
                    className="block text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    Pricing
                  </Link>
                  <Link
                    href="#"
                    className="block text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    Integrations
                  </Link>
                </nav>
              </div>
              <div className="space-y-4">
                <h3 className="font-semibold text-sm uppercase tracking-wide">
                  Company
                </h3>
                <nav className="space-y-3">
                  <Link
                    href="#"
                    className="block text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    About
                  </Link>
                  <Link
                    href="#"
                    className="block text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    Blog
                  </Link>
                  <Link
                    href="#"
                    className="block text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    Contact
                  </Link>
                </nav>
              </div>
              <div className="space-y-4">
                <h3 className="font-semibold text-sm uppercase tracking-wide">
                  Legal
                </h3>
                <nav className="space-y-3">
                  <Link
                    href="#"
                    className="block text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    Privacy
                  </Link>
                  <Link
                    href="#"
                    className="block text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    Terms
                  </Link>
                  <Link
                    href="#"
                    className="block text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    Security
                  </Link>
                </nav>
              </div>
            </div>
            <div className="border-t mt-12 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
              <p className="text-xs text-muted-foreground">
                &copy; 2024 Smart IT. All rights reserved.
              </p>
              <div className="flex items-center gap-6">
                <Link
                  href="#"
                  className="text-xs text-muted-foreground hover:text-foreground transition-colors"
                >
                  Status
                </Link>
                <Link
                  href="#"
                  className="text-xs text-muted-foreground hover:text-foreground transition-colors"
                >
                  Changelog
                </Link>
              </div>
            </div>
          </div>
        </footer>
      </div>
    );
  }

  return (
    <main className="flex min-h-[calc(100vh-4rem)] flex-col items-center justify-center p-4">
      <ChatbotInterface />
    </main>
  );
}
