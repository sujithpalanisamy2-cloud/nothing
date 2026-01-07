import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  Tabs, 
  TabsContent, 
  TabsList, 
  TabsTrigger 
} from "@/components/ui/tabs";
import {
  DollarSign,
  TrendingUp,
  Users,
  Eye,
  MousePointer,
  ShoppingCart,
  Calendar,
  Award,
  ExternalLink,
  Copy,
  BarChart3
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Dashboard = () => {
  const { toast } = useToast();
  
  // Mock data - in real app this would come from Supabase
  const stats = {
    totalEarnings: 12847.50,
    monthlyEarnings: 3429.75,
    clicksThisMonth: 18394,
    conversions: 247,
    conversionRate: 1.34,
    pendingCommissions: 892.25
  };

  const recentLinks = [
    {
      id: 1,
      product: "Premium Wireless Headphones",
      clicks: 324,
      conversions: 12,
      earnings: 234.50,
      conversionRate: 3.7,
      link: "https://linkkart.com/aff/headphones-xyz"
    },
    {
      id: 2,
      product: "Organic Skincare Bundle",
      clicks: 156,
      conversions: 8,
      earnings: 178.00,
      conversionRate: 5.1,
      link: "https://linkkart.com/aff/skincare-abc"
    },
    {
      id: 3,
      product: "Smart Fitness Tracker",
      clicks: 289,
      conversions: 6,
      earnings: 119.40,
      conversionRate: 2.1,
      link: "https://linkkart.com/aff/fitness-123"
    }
  ];

  const achievements = [
    { title: "First Sale", description: "Made your first successful referral", achieved: true },
    { title: "100 Clicks", description: "Generated 100+ clicks in a month", achieved: true },
    { title: "Top Performer", description: "Ranked in top 10% this month", achieved: true },
    { title: "$1K Milestone", description: "Earned over $1,000 in commissions", achieved: false }
  ];

  const copyAffiliateLink = (link: string, productName: string) => {
    navigator.clipboard.writeText(link);
    toast({
      title: "Link Copied!",
      description: `Affiliate link for ${productName} copied to clipboard.`,
    });
  };

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="container mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Affiliate Dashboard</h1>
          <p className="text-xl text-muted-foreground">
            Track your performance and earnings
          </p>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="bg-gradient-card shadow-card">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Earnings</CardTitle>
              <DollarSign className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-primary">
                ${stats.totalEarnings.toLocaleString()}
              </div>
              <p className="text-xs text-muted-foreground">
                +12.5% from last month
              </p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-card shadow-card">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">This Month</CardTitle>
              <TrendingUp className="h-4 w-4 text-success" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-success">
                ${stats.monthlyEarnings.toLocaleString()}
              </div>
              <p className="text-xs text-muted-foreground">
                +8.2% from last month
              </p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-card shadow-card">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Clicks</CardTitle>
              <MousePointer className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {stats.clicksThisMonth.toLocaleString()}
              </div>
              <p className="text-xs text-muted-foreground">
                This month
              </p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-card shadow-card">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Conversion Rate</CardTitle>
              <BarChart3 className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {stats.conversionRate}%
              </div>
              <p className="text-xs text-muted-foreground">
                {stats.conversions} conversions
              </p>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="links">My Links</TabsTrigger>
            <TabsTrigger value="payments">Payments</TabsTrigger>
            <TabsTrigger value="achievements">Achievements</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            {/* Performance Chart Placeholder */}
            <Card className="shadow-card">
              <CardHeader>
                <CardTitle>Performance Overview</CardTitle>
                <CardDescription>Your earnings and clicks over the last 30 days</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-[300px] flex items-center justify-center border-2 border-dashed border-muted rounded-lg">
                  <div className="text-center">
                    <BarChart3 className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
                    <p className="text-muted-foreground">
                      Interactive charts will be available once backend is connected
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <div className="grid md:grid-cols-2 gap-6">
              <Card className="shadow-card">
                <CardHeader>
                  <CardTitle>Pending Commissions</CardTitle>
                  <CardDescription>Awaiting payment processing</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-primary mb-2">
                    ${stats.pendingCommissions.toLocaleString()}
                  </div>
                  <Progress value={75} className="mb-4" />
                  <p className="text-sm text-muted-foreground mb-4">
                    Next payout in 5 days
                  </p>
                  <Button className="w-full bg-gradient-primary text-white">
                    View Details
                  </Button>
                </CardContent>
              </Card>

              <Card className="shadow-card">
                <CardHeader>
                  <CardTitle>Top Performing Products</CardTitle>
                  <CardDescription>Your best converting items this month</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {recentLinks.slice(0, 3).map((link, index) => (
                    <div key={link.id} className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
                          <span className="text-sm font-bold text-primary">#{index + 1}</span>
                        </div>
                        <div>
                          <p className="font-medium text-sm">{link.product}</p>
                          <p className="text-xs text-muted-foreground">
                            {link.conversions} conversions
                          </p>
                        </div>
                      </div>
                      <Badge variant="secondary">
                        ${link.earnings}
                      </Badge>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="links" className="space-y-6">
            <Card className="shadow-card">
              <CardHeader>
                <CardTitle>My Affiliate Links</CardTitle>
                <CardDescription>Manage and track your affiliate links performance</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {recentLinks.map((link) => (
                    <div key={link.id} className="p-4 border rounded-lg">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h3 className="font-semibold">{link.product}</h3>
                          <p className="text-sm text-muted-foreground">{link.link}</p>
                        </div>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => copyAffiliateLink(link.link, link.product)}
                        >
                          <Copy size={16} className="mr-2" />
                          Copy
                        </Button>
                      </div>
                      
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <div className="text-center">
                          <div className="text-xl font-bold">{link.clicks}</div>
                          <div className="text-xs text-muted-foreground">Clicks</div>
                        </div>
                        <div className="text-center">
                          <div className="text-xl font-bold">{link.conversions}</div>
                          <div className="text-xs text-muted-foreground">Conversions</div>
                        </div>
                        <div className="text-center">
                          <div className="text-xl font-bold text-success">${link.earnings}</div>
                          <div className="text-xs text-muted-foreground">Earnings</div>
                        </div>
                        <div className="text-center">
                          <div className="text-xl font-bold">{link.conversionRate}%</div>
                          <div className="text-xs text-muted-foreground">Conv. Rate</div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="payments" className="space-y-6">
            <Card className="shadow-card">
              <CardHeader>
                <CardTitle>Payment History</CardTitle>
                <CardDescription>Track your commission payments and payouts</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { date: "2024-01-15", amount: 2456.78, status: "Paid", method: "PayPal" },
                    { date: "2023-12-15", amount: 1876.34, status: "Paid", method: "Bank Transfer" },
                    { date: "2023-11-15", amount: 2123.45, status: "Paid", method: "PayPal" },
                    { date: "2024-02-15", amount: 892.25, status: "Pending", method: "PayPal" }
                  ].map((payment, index) => (
                    <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center space-x-4">
                        <Calendar className="h-5 w-5 text-muted-foreground" />
                        <div>
                          <p className="font-medium">{payment.date}</p>
                          <p className="text-sm text-muted-foreground">{payment.method}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-lg">${payment.amount.toLocaleString()}</p>
                        <Badge 
                          variant={payment.status === "Paid" ? "secondary" : "outline"}
                          className={payment.status === "Paid" ? "bg-success/10 text-success" : ""}
                        >
                          {payment.status}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="achievements" className="space-y-6">
            <Card className="shadow-card">
              <CardHeader>
                <CardTitle>Achievements</CardTitle>
                <CardDescription>Track your affiliate milestones and accomplishments</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-4">
                  {achievements.map((achievement, index) => (
                    <div 
                      key={index} 
                      className={`p-4 border rounded-lg ${
                        achievement.achieved ? 'bg-success/5 border-success/20' : 'bg-muted/5'
                      }`}
                    >
                      <div className="flex items-start space-x-3">
                        <div className={`p-2 rounded-lg ${
                          achievement.achieved ? 'bg-success text-success-foreground' : 'bg-muted text-muted-foreground'
                        }`}>
                          <Award size={20} />
                        </div>
                        <div className="flex-1">
                          <h3 className="font-semibold">{achievement.title}</h3>
                          <p className="text-sm text-muted-foreground">{achievement.description}</p>
                          {achievement.achieved && (
                            <Badge className="mt-2 bg-success text-success-foreground">
                              Completed
                            </Badge>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Dashboard;