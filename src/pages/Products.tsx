import { useEffect, useState } from "react";
import { useCart } from "@/hooks/use-cart";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { 
  Search, 
  Filter, 
  Star, 
  ShoppingCart,
  ExternalLink,
  TrendingUp,
  DollarSign
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Products = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [category, setCategory] = useState("all");
  const { toast } = useToast();

  // products will be loaded from public/data/products.json
  const [products, setProducts] = useState<any[]>([]);

  useEffect(() => {
    let mounted = true;
    fetch("/data/products.json")
      .then((res) => res.json())
      .then((data) => {
        if (mounted) setProducts(data);
      })
      .catch((e) => {
        console.error("Failed to load products.json", e);
      });
    return () => {
      mounted = false;
    };
  }, []);

  const { addItem } = useCart();

  const handleAddToCart = (product: any) => {
    addItem({
      id: String(product.id),
      name: product.name,
      price: Number(product.price),
      image: product.image_url,
    });
    toast({
      title: "Added to Cart",
      description: `${product.name} has been added to your affiliate cart.`,
    });
  };

  const handleGetAffiliateLink = (product: any) => {
    navigator.clipboard.writeText(product.affiliate_link);
    toast({
      title: "Link Copied!",
      description: "Affiliate link copied to clipboard.",
    });
  };

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.category.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = category === "all" || product.category.toLowerCase() === category.toLowerCase();
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="container mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-4">Affiliate Products</h1>
          <p className="text-xl text-muted-foreground">
            Discover high-converting products from our premium merchant partners
          </p>
        </div>

        {/* Filters */}
        <div className="mb-8 p-6 bg-card rounded-lg shadow-card">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" size={20} />
                <Input
                  placeholder="Search products..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            
            <Select value={category} onValueChange={setCategory}>
              <SelectTrigger className="w-full md:w-[200px]">
                <Filter className="mr-2" size={16} />
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                <SelectItem value="electronics">Electronics</SelectItem>
                <SelectItem value="beauty">Beauty</SelectItem>
                <SelectItem value="fitness">Fitness</SelectItem>
                <SelectItem value="home">Home</SelectItem>
                <SelectItem value="fashion">Fashion</SelectItem>
                <SelectItem value="gaming">Gaming</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <Card className="p-4 bg-gradient-card shadow-card">
            <div className="text-center">
              <div className="text-2xl font-bold text-primary mb-1">{filteredProducts.length}</div>
              <div className="text-sm text-muted-foreground">Products Available</div>
            </div>
          </Card>
          <Card className="p-4 bg-gradient-card shadow-card">
            <div className="text-center">
              <div className="text-2xl font-bold text-success mb-1">22%</div>
              <div className="text-sm text-muted-foreground">Avg Commission</div>
            </div>
          </Card>
          <Card className="p-4 bg-gradient-card shadow-card">
            <div className="text-center">
              <div className="text-2xl font-bold text-primary mb-1">4.7</div>
              <div className="text-sm text-muted-foreground">Avg Rating</div>
            </div>
          </Card>
          <Card className="p-4 bg-gradient-card shadow-card">
            <div className="text-center">
              <div className="text-2xl font-bold text-primary mb-1">98%</div>
              <div className="text-sm text-muted-foreground">Conversion Rate</div>
            </div>
          </Card>
        </div>

        {/* Products Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product) => (
            <Card key={product.id} className="overflow-hidden shadow-card hover:shadow-primary transition-all duration-300 group">
              <div className="relative">
                <img
                  src={product.image_url}
                  alt={product.name}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                {product.trending && (
                  <Badge className="absolute top-3 left-3 bg-primary text-primary-foreground">
                    <TrendingUp size={12} className="mr-1" />
                    Trending
                  </Badge>
                )}
                <Badge className="absolute top-3 right-3 bg-success text-success-foreground">
                  <DollarSign size={12} className="mr-1" />
                  {product.commission}
                </Badge>
              </div>
              
              <CardContent className="p-6">
                <div className="mb-2">
                  <Badge variant="secondary" className="text-xs">
                    {product.category}
                  </Badge>
                </div>
                
                <h3 className="font-semibold text-lg mb-2 group-hover:text-primary transition-colors">
                  {product.name}
                </h3>
                
                <div className="flex items-center mb-2">
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <Star 
                        key={i} 
                        size={14} 
                        className={i < Math.floor(product.rating) ? "fill-primary text-primary" : "text-muted-foreground"} 
                      />
                    ))}
                  </div>
                  <span className="ml-2 text-sm text-muted-foreground">
                    {product.rating} ({product.reviews} reviews)
                  </span>
                </div>
                
                <div className="mb-3">
                  <div className="text-2xl font-bold">${product.price}</div>
                  <div className="text-sm text-muted-foreground">by {product.merchant}</div>
                </div>
                
                <div className="flex gap-2">
                  <Button
                    onClick={() => handleAddToCart(product)}
                    className="flex-1 bg-gradient-primary text-white shadow-primary"
                    size="sm"
                  >
                    <ShoppingCart size={16} className="mr-2" />
                    Add to Cart
                  </Button>
                  
                  <Button
                    variant="outline"
                    onClick={() => handleGetAffiliateLink(product)}
                    size="sm"
                  >
                    <ExternalLink size={16} />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-12">
            <div className="text-muted-foreground mb-4">No products found matching your criteria.</div>
            <Button onClick={() => { setSearchTerm(""); setCategory("all"); }}>
              Clear Filters
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Products;