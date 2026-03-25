
import { Button } from "@/components/ui/button";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, BookOpen, Users, Trophy, Clock, Moon, Sun, Star, Zap, Target, Award } from "lucide-react";
import { getCurrentUser } from "@/lib/localStorage";
import { useEffect, useState } from "react";

const Index = () => {
  const navigate = useNavigate();
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const user = getCurrentUser();
    setCurrentUser(user);
    
    // Check for saved dark mode preference
    const savedDarkMode = localStorage.getItem('shadovate_dark_mode') === 'true';
    setDarkMode(savedDarkMode);
    if (savedDarkMode) {
      document.documentElement.classList.add('dark');
    }
  }, []);

  const toggleDarkMode = () => {
    const newDarkMode = !darkMode;
    setDarkMode(newDarkMode);
    localStorage.setItem('shadovate_dark_mode', newDarkMode.toString());
    
    if (newDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  return (
    <div className={`min-h-screen transition-all duration-300 ${darkMode ? 'dark' : ''}`}>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-purple-900 transition-all duration-500">
        {/* Navbar */}
        <nav className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-md shadow-lg sticky top-0 z-50 animate-fade-in border-b border-blue-100 dark:border-gray-700">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <div className="flex items-center space-x-4">
                <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center animate-pulse">
                  <BookOpen className="w-6 h-6 text-white" />
                </div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  Shadovate
                </h1>
              </div>
              <div className="flex items-center space-x-4 gap-4">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={toggleDarkMode}
                  className="hover-scale transition-all duration-300"
                >
                  {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                </Button>
                {currentUser ? (
                  <>
                    <span className="text-gray-700 dark:text-gray-300">مرحباً {currentUser.name}</span>
                    <Link to="/profile">
                      <Button variant="outline" className="hover-scale">الملف الشخصي</Button>
                    </Link>
                  </>
                ) : (
                  <Link to="/auth">
                    <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 hover-scale">
                      تسجيل الدخول
                    </Button>
                  </Link>
                )}
              </div>
            </div>
          </div>
        </nav>

        {/* 3D Background Elements */}
        <div className="fixed inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-r from-blue-400/20 to-purple-500/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-gradient-to-r from-purple-400/20 to-pink-500/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-gradient-to-r from-cyan-400/10 to-blue-500/10 rounded-full blur-2xl animate-pulse delay-500"></div>
        </div>

        {/* Hero Section */}
        <div className="relative overflow-hidden py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center animate-fade-in">
              <div className="flex justify-center mb-8">
                <div className="relative">
                  <div className="w-24 h-24 bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl flex items-center justify-center animate-float shadow-2xl">
                    <Star className="w-12 h-12 text-white animate-pulse" />
                  </div>
                  <div className="absolute -top-2 -right-2 w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center animate-bounce">
                    <Zap className="w-4 h-4 text-yellow-800" />
                  </div>
                </div>
              </div>
              
              <h1 className="text-5xl md:text-7xl font-bold text-gray-900 dark:text-white mb-6">
                <span className="animate-scale-in block">مستقبل التعلم</span>
                <span className="block bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent animate-scale-in delay-200">
                  يبدأ هنا
                </span>
              </h1>
              
              <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto animate-fade-in delay-300">
                منصة Shadovate توفر تجربة تعليمية متطورة ومخصصة لطلاب الثانوية العامة 
                مع امتحانات تفاعلية ومحتوى تعليمي عالي الجودة
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in delay-500">
                {!currentUser ? (
                  <>
                    <Link to="/auth">
                      <Button 
                        size="lg" 
                        className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-lg px-8 py-4 hover-scale animate-scale-in shadow-2xl hover:shadow-purple-500/25 transition-all duration-300"
                      >
                        ابدأ التعلم الآن
                        <ArrowLeft className="w-5 h-5 mr-2" />
                      </Button>
                    </Link>
                    <Link to="/auth">
                      <Button 
                        variant="outline" 
                        size="lg"
                        className="text-lg px-8 py-4 border-2 hover-scale animate-scale-in delay-100 backdrop-blur-sm dark:border-gray-600 dark:text-gray-300"
                      >
                        إنشاء حساب مجاني
                      </Button>
                    </Link>
                  </>
                ) : (
                  <Link to="/profile">
                    <Button 
                      size="lg" 
                      className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-lg px-8 py-4 hover-scale animate-scale-in shadow-2xl"
                    >
                      الانتقال للملف الشخصي
                      <ArrowLeft className="w-5 h-5 mr-2" />
                    </Button>
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Features Section */}
        <div className="py-24 bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16 animate-fade-in">
              <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
                لماذا تختار Shadovate؟
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-300">
                نوفر أدوات متطورة لضمان نجاحك الأكاديمي
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { icon: BookOpen, title: "محتوى تعليمي متميز", desc: "مواد دراسية شاملة ومحدثة لجميع المناهج", color: "from-blue-500 to-blue-600" },
                { icon: Users, title: "مجتمع تفاعلي", desc: "تفاعل مع زملائك وأساتذتك في بيئة تعليمية محفزة", color: "from-green-500 to-green-600" },
                { icon: Trophy, title: "امتحانات تفاعلية", desc: "اختبر معلوماتك بامتحانات محاكية للامتحان الحقيقي", color: "from-purple-500 to-purple-600" },
                { icon: Target, title: "نتائج مضمونة", desc: "تحقيق أعلى الدرجات والتفوق الأكاديمي", color: "from-orange-500 to-orange-600" }
              ].map((feature, index) => (
                <div key={index} className="group text-center p-8 rounded-3xl bg-gradient-to-br from-white to-gray-50 dark:from-gray-800 dark:to-gray-900 hover-scale animate-fade-in backdrop-blur-sm border border-gray-100 dark:border-gray-700 shadow-xl hover:shadow-2xl transition-all duration-500" style={{animationDelay: `${index * 0.1}s`}}>
                  <div className={`w-16 h-16 mx-auto mb-6 bg-gradient-to-r ${feature.color} rounded-2xl flex items-center justify-center transform group-hover:rotate-6 transition-transform duration-300 shadow-lg`}>
                    <feature.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-300">{feature.title}</h3>
                  <p className="text-gray-600 dark:text-gray-300">
                    {feature.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="py-20 bg-gradient-to-r from-blue-600 to-purple-600 relative overflow-hidden">
          <div className="absolute inset-0 bg-black/10"></div>
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
              {[
                { number: "10,000+", label: "طالب متفوق", icon: Users },
                { number: "500+", label: "امتحان تفاعلي", icon: Trophy },
                { number: "50+", label: "مادة دراسية", icon: BookOpen },
                { number: "98%", label: "معدل النجاح", icon: Award }
              ].map((stat, index) => (
                <div key={index} className="animate-fade-in hover-scale" style={{animationDelay: `${index * 0.1}s`}}>
                  <div className="mb-4">
                    <stat.icon className="w-8 h-8 mx-auto text-white/80 mb-2" />
                  </div>
                  <div className="text-4xl lg:text-5xl font-bold text-white mb-2 animate-scale-in">
                    {stat.number}
                  </div>
                  <div className="text-blue-100 font-medium">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="py-24 bg-white dark:bg-gray-900">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center animate-fade-in">
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-6">
              جاهز لتغيير طريقة تعلمك؟
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto">
              انضم إلى آلاف الطلاب الذين حققوا نجاحاً باهراً مع Shadovate
            </p>
            {!currentUser && (
              <Link to="/auth">
                <Button 
                  size="lg" 
                  className="text-lg px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 hover-scale shadow-2xl hover:shadow-purple-500/25 transition-all duration-300"
                >
                  ابدأ رحلتك التعليمية
                  <ArrowLeft className="w-5 h-5 mr-2" />
                </Button>
              </Link>
            )}
          </div>
        </div>

        {/* Footer */}
        <footer className="bg-gray-900 dark:bg-black text-white py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h3 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent mb-4">
                Shadovate
              </h3>
              <p className="text-gray-400 mb-6">
                منصة التعلم الذكية للطلاب المتميزين
              </p>
              <div className="flex justify-center space-x-6">
                <Link to="/auth" className="text-gray-400 hover:text-white transition-colors story-link">
                  تسجيل الدخول
                </Link>
                <Link to="/auth" className="text-gray-400 hover:text-white transition-colors story-link">
                  إنشاء حساب
                </Link>
              </div>
              <div className="mt-8 pt-8 border-t border-gray-800 text-center text-gray-400">
                <p>&copy; 2024 Shadovate. جميع الحقوق محفوظة.</p>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default Index;
