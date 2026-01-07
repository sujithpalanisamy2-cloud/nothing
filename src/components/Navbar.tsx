import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useCart } from "@/hooks/use-cart";
import { useAuth } from "@/hooks/use-auth";
import { 
  ShoppingCart, 
  User, 
  Menu, 
  X, 
  BarChart3,
  Package,
  Home
} from "lucide-react";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  // dynamic cart count from context
  const { items: cartItems } = useCart();
  const cartCount = cartItems.reduce((s, i) => s + i.quantity, 0);
  const { user, logout } = useAuth();

  const isActive = (path: string) => location.pathname === path;

  const navLinks = [
    { path: "/", label: "Home", icon: Home },
    { path: "/products", label: "Products", icon: Package },
    { path: "/dashboard", label: "Dashboard", icon: BarChart3 },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <span className="font-bold text-xl bg-gradient-primary bg-clip-text text-transparent">
              Link Kart
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => {
              const Icon = link.icon;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-colors ${
                    isActive(link.path)
                      ? "bg-accent text-accent-foreground"
                      : "text-muted-foreground hover:text-foreground hover:bg-accent/50"
                  }`}
                >
                  <Icon size={16} />
                  <span>{link.label}</span>
                </Link>
              );
            })}
          </div>

          {/* Actions */}
          <div className="hidden md:flex items-center space-x-4">
            <Link to="/cart" className="relative">
              <Button variant="ghost" size="sm" className="relative">
                <ShoppingCart size={20} />
                {cartCount > 0 && (
                  <Badge
                    className="absolute -top-1 -right-1 h-5 min-w-[18px] rounded-full flex items-center justify-center p-0 text-[11px] bg-primary text-primary-foreground"
                  >
                    {cartCount}
                  </Badge>
                )}
              </Button>
            </Link>
            
            {/* show login/signup when not authenticated, otherwise show profile and logout */}
            {user ? (
              <>
                <Link to="/profile">
                  <Button variant="outline" size="sm">
                    <User size={16} className="mr-2" />
                    {user.name.split(" ")[0]}
                  </Button>
                </Link>
                <Button size="sm" variant="ghost" onClick={() => logout()}>
                  Logout
                </Button>
              </>
            ) : (
              <>
                <Link to="/login">
                  <Button variant="outline" size="sm">
                    <User size={16} className="mr-2" />
                    Login
                  </Button>
                </Link>
                <Link to="/signup">
                  <Button size="sm" className="bg-gradient-primary text-white shadow-primary">
                    Get Started
                  </Button>
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-border">
            <div className="flex flex-col space-y-2">
              {navLinks.map((link) => {
                const Icon = link.icon;
                return (
                  <Link
                    key={link.path}
                    to={link.path}
                    className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-colors ${
                      isActive(link.path)
                        ? "bg-accent text-accent-foreground"
                        : "text-muted-foreground hover:text-foreground hover:bg-accent/50"
                    }`}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <Icon size={16} />
                    <span>{link.label}</span>
                  </Link>
                );
              })}
              
              <div className="flex items-center space-x-2 pt-4">
                <Link to="/cart" className="relative flex-1">
                  <Button variant="ghost" size="sm" className="w-full relative">
                    <ShoppingCart size={20} className="mr-2" />
                    Cart
                    {cartCount > 0 && (
                      <Badge
                        className="absolute -top-1 -right-1 h-5 min-w-[18px] rounded-full flex items-center justify-center p-0 text-[11px] bg-primary text-primary-foreground"
                      >
                        {cartCount}
                      </Badge>
                    )}
                  </Button>
                </Link>
                
                {user ? (
                  <>
                    <Link to="/profile" className="flex-1">
                      <Button variant="outline" size="sm" className="w-full">{user.name.split(" ")[0]}</Button>
                    </Link>
                    <Button variant="ghost" size="sm" className="flex-1" onClick={() => logout()}>Logout</Button>
                  </>
                ) : (
                  <>
                    <Link to="/login" className="flex-1">
                      <Button variant="outline" size="sm" className="w-full">Login</Button>
                    </Link>
                    <Link to="/signup" className="flex-1">
                      <Button size="sm" className="w-full bg-gradient-primary text-white">Sign Up</Button>
                    </Link>
                  </>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;