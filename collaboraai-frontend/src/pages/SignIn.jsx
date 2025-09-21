import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft } from "lucide-react";
import { motion } from "framer-motion";
import logo from "@/assets/logo.png";

const SignIn = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      navigate("/dashboard");
    } catch (error) {
      console.error("Sign in failed:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4 py-12 relative">
      {/* Card wrapper for arrow positioning */}
      <div className="relative w-full max-w-lg lg:max-w-xl">
        {/* Back Arrow near the form/card */}
        <motion.div
          initial={{ x: -20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          whileHover={{ scale: 1.2, rotate: [-10, 0, 10, 0], transition: { duration: 0.5 } }}
          className="absolute -top-8 -left-8 sm:-top-10 sm:-left-10 z-50"
        >
          <Link
            to="/"
            className="flex items-center text-[#FF006E] hover:text-pink-700 transition-transform duration-300 transform hover:-translate-x-1 hover:scale-110"
          >
            <ArrowLeft className="h-10 w-10" />
          </Link>
        </motion.div>

        {/* Sign In Card */}
        <Card className="glass-card relative">
          <CardHeader className="space-y-1 text-center">
            <div className="flex justify-center mb-4">
              <img src={logo} alt="CollaborAI Logo" className="h-10 w-auto" />
            </div>
            <CardTitle className="text-2xl">Bienvenue sur CollaboraAI</CardTitle>
            <CardDescription>
              Connectez-vous pour accéder à vos projets
            </CardDescription>
          </CardHeader>

          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">ADRESSE EMAIL</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="test.dupont@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="password">MOT DE PASSE</Label>
                  <Link
                    to="/forgot-password"
                    className="text-sm text-pink-400 hover:underline"
                  >
                    Mot de passe oublié ?
                  </Link>
                </div>
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>

              <Button
                type="submit"
                variant="default"
                className="w-full !bg-pink-600 hover:!bg-pink-700"
              >
                {isLoading ? "Connexion..." : "Se connecter"}
              </Button>
            </form>

            {/* Separator "OU" */}
            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t border-gray-600" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-card px-2 py-4 text-muted-foreground">OU</span>
              </div>
            </div>

            {/* Google + GitHub buttons */}
            <div className="flex gap-4">
              <Button variant="outline" className="w-full">
                <img
                  src="http://freelogopng.com/images/all_img/1657952440google-logo-png-transparent.png"
                  alt="Google"
                  className="mr-2 h-4 w-4"
                />
                Se connecter avec Google
              </Button>
              <Button variant="outline" className="w-full">
                <svg
                  className="mr-2 h-4 w-4"
                  aria-hidden="true"
                  focusable="false"
                  data-prefix="fab"
                  data-icon="github"
                  role="img"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 496 512"
                >
                  <path
                    fill="currentColor"
                    d="M165.9 397.4c0 2-2.3 3.6-5.2 3.6-3.3.3-5.6-1.3-5.6-3.6 0-2 2.3-3.6 5.2-3.6 3.3-.3 5.6 1.3 5.6 3.6zm-31.1-4.5c-.7 2 1.3 4.3 4.3 4.9 2.6 1 5.6 0 6.2-2s-1.3-4.3-4.3-5.2c-2.6-.7-5.5.3-6.2 2.3zm44.2-1.7c-2.9.7-4.9 2.6-4.6 4.9.3 2 2.9 3.3 5.9 2.6 2.9-.7 4.9-2.6 4.6-4.6-.3-1.9-3-3.2-5.9-2.9zM244.8 8C106.1 8 0 113.3 0 252c0 110.9 69.8 205.8 169.5 239.2 12.8 2.3 17.3-5.6 17.3-12.1 0-6.2-.3-40.4-.3-61.4 0 0-70 15-84.7-29.8 0 0-11.4-29.1-27.8-36.6 0 0-22.9-15.7 1.6-15.4 0 0 24.9 2 38.6 25.8 21.9 38.6 58.6 27.5 72.9 20.9 2.3-16 8.8-27.1 16-33.7-55.9-6.2-112.3-14.3-112.3-110.5 0-27.5 7.6-41.3 23.6-58.9-2.6-6.5-11.1-28.1 2.6-57.5 0 0 21.9-7 72.1 25.5 21.3-5.9 44.2-8.9 67.1-8.9s45.8 3 67.1 8.9c50.2-32.4 72.1-25.5 72.1-25.5 13.7 29.4 5.2 50.9 2.6 57.5 16 17.6 23.6 31.4 23.6 58.9 0 96.5-56.4 104.2-112.6 110.5 9.1 7.9 17 22.9 17 46.4 0 33.7-.3 75.4-.3 83.6 0 6.5 4.6 14.4 17.3 12.1C428.2 457.8 496 362.9 496 252 496 113.3 389.9 8 244.8 8z"
                  ></path>
                </svg>
                Se connecter avec GitHub
              </Button>
            </div>

            <div className="mt-6 py-4 text-center text-sm">
              Pas encore de compte{" "}
              <Link to="/signup" className="text-pink-400 hover:underline">
                Inscrivez-vous
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default SignIn;
