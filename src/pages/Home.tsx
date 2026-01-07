import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  TrendingUp, 
  Users, 
  DollarSign, 
  BarChart3,
  Star,
  ArrowRight,
  ShoppingBag,
  Target,
  Zap
} from "lucide-react";

const Home = () => {
  const features = [
    {
      icon: DollarSign,
      title: "High Commissions",
      description: "Earn up to 30% commission on every sale with our premium affiliate program."
    },
    {
      icon: TrendingUp,
      title: "Real-time Analytics",
      description: "Track your performance with detailed analytics and reporting tools."
    },
    {
      icon: Users,
      title: "CJ Affiliate Integration",
      description: "Seamlessly connect with Commission Junction for expanded opportunities."
    },
    {
      icon: ShoppingBag,
      title: "Shopify Products",
      description: "Access thousands of high-quality products from Shopify merchants."
    },
    {
      icon: Target,
      title: "Smart Targeting",
      description: "AI-powered recommendations to match products with your audience."
    },
    {
      icon: Zap,
      title: "Instant Payouts",
      description: "Get paid faster with our automated payout system."
    }
  ];

  const stats = [
    { value: "50K+", label: "Active Affiliates" },
    { value: "$2M+", label: "Commissions Paid" },
    { value: "99.9%", label: "Uptime" },
    { value: "24/7", label: "Support" }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 px-4 bg-gradient-hero overflow-hidden">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="container mx-auto text-center relative z-10">
          <Badge className="mb-6 bg-white/20 text-white border-white/30" variant="outline">
            🚀 New: CJ Affiliate Integration Now Live
          </Badge>
          
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
            Turn Your
            <span className="block bg-gradient-to-r from-white to-white/80 bg-clip-text text-transparent">
              Links Into Income
            </span>
          </h1>
          
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto leading-relaxed">
            Join Link Kart's affiliate network and start earning commissions from top brands. 
            Connect with CJ Affiliate and Shopify merchants in one powerful platform.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link to="/signup">
              <Button size="lg" className="bg-white text-primary hover:bg-white/90 font-semibold px-8 py-3 shadow-glow">
                Start Earning Today
                <ArrowRight className="ml-2" size={20} />
              </Button>
            </Link>
            
            <Link to="/products">
              <Button 
                variant="outline" 
                size="lg" 
                className="border-white/30 text-white hover:bg-white/10 font-semibold px-8 py-3"
              >
                Browse Products
              </Button>
            </Link>
          </div>
          
          <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl font-bold text-white mb-1">{stat.value}</div>
                <div className="text-white/70 text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Why Choose Link Kart?</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Everything you need to succeed as an affiliate marketer, all in one platform.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card key={index} className="p-6 bg-gradient-card border-0 shadow-card hover:shadow-primary transition-all duration-300 group">
                  <CardContent className="p-0">
                    <div className="w-12 h-12 bg-gradient-primary rounded-lg flex items-center justify-center mb-4 group-hover:shadow-glow transition-shadow">
                      <Icon className="text-white" size={24} />
                    </div>
                    <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                    <p className="text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-accent">
        <div className="container mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Start Your Affiliate Journey?</h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Join thousands of successful affiliates already earning with Link Kart. 
            No setup fees, no monthly charges - just pure commission potential.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/signup">
              <Button size="lg" className="bg-gradient-primary text-white font-semibold px-8 py-3 shadow-primary">
                Create Free Account
                <ArrowRight className="ml-2" size={20} />
              </Button>
            </Link>
            
            <Link to="/dashboard">
              <Button variant="outline" size="lg" className="font-semibold px-8 py-3">
                <BarChart3 className="mr-2" size={20} />
                View Demo Dashboard
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">What Our Affiliates Say</h2>
            <p className="text-xl text-muted-foreground">Real success stories from real people</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "Sarah Johnson",
                role: "Content Creator",
                rating: 5,
                text: "Link Kart transformed my blog monetization. I'm now earning 5x more than my previous affiliate network!"
              },
              {
                name: "Mike Chen",
                role: "YouTuber",
                rating: 5,
                text: "The CJ Affiliate integration is seamless. Managing all my campaigns in one place saves me hours each week."
              },
              {
                name: "Emma Davis",
                role: "Social Media Influencer",
                rating: 5,
                text: "Best affiliate platform I've used. The analytics are incredible and payouts are always on time."
              }
            ].map((testimonial, index) => (
              <Card key={index} className="p-6 shadow-card">
                <CardContent className="p-0">
                  <div className="flex mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                    ))}
                  </div>
                  <p className="text-muted-foreground mb-4">"{testimonial.text}"</p>
                  <div>
                    <div className="font-semibold">{testimonial.name}</div>
                    <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;