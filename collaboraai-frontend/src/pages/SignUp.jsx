import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft } from "lucide-react";
import { motion } from "framer-motion";
import logo from "@/assets/logo.png";

const SignUp = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: ""
  });
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      alert("Les mots de passe ne correspondent pas.");
      return;
    }
    setIsLoading(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      navigate("/dashboard");
    } catch (error) {
      console.error("Sign up failed:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4 py-12 relative">
      {/* Card wrapper */}
      <div className="relative w-full max-w-lg lg:max-w-xl">
        {/* Back Arrow positioned near the form/card */}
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

        {/* Sign Up Card */}
        <Card className="glass-card relative">
          <CardHeader className="space-y-1 text-center">
            <div className="flex justify-center mb-4">
              <img src={logo} alt="CollaborAI Logo" className="h-10 w-auto" />
            </div>
            <CardTitle className="text-2xl">Inscription</CardTitle>
            <CardDescription>
              Créez un compte pour accéder à vos projets
            </CardDescription>
          </CardHeader>

          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="fullName">Nom complet</Label>
                <Input
                  id="fullName"
                  type="text"
                  placeholder="Jean Dupont"
                  value={formData.fullName}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">ADRESSE EMAIL</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="jean.dupont@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">MOT DE PASSE</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="confirmPassword">CONFIRMER MOT DE PASSE</Label>
                <Input
                  id="confirmPassword"
                  type="password"
                  placeholder="••••••••"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  required
                />
              </div>

              <Button
                type="submit"
                variant="default"
                className="w-full !bg-pink-600 hover:!bg-pink-700"
              >
                {isLoading ? "Inscription..." : "S'inscrire"}
              </Button>
            </form>

            {/* Separator */}
            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t border-gray-600" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-card px-3 py-4 text-muted-foreground">OU</span>
              </div>
            </div>

            {/* Google / GitHub buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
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
                    d="M165.9 397.4c0 2-2.3..."
                  ></path>
                </svg>
                Se connecter avec GitHub
              </Button>
            </div>

            {/* Link to Sign In */}
            <div className="mt-9 py-4 text-center text-sm">
              Déjà un compte ?{" "}
              <Link to="/signin" className="text-pink-400 hover:underline">
                Connectez-vous
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default SignUp;
