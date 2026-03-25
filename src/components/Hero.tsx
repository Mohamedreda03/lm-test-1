
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { BookOpen, GraduationCap, Users, Trophy, Star, CheckCircle, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const Hero = () => {
  const features = [
    {
      icon: BookOpen,
      title: "مكتبة شاملة",
      description: "مجموعة واسعة من المواد التعليمية والامتحانات"
    },
    {
      icon: GraduationCap,
      title: "تعليم متقدم",
      description: "أساليب تعليمية حديثة ومتطورة"
    },
    {
      icon: Users,
      title: "مجتمع طلابي",
      description: "انضم إلى آلاف الطلاب المتفوقين"
    },
    {
      icon: Trophy,
      title: "نتائج مضمونة",
      description: "تحقيق أعلى الدرجات والتفوق الأكاديمي"
    }
  ];

  const stats = [
    { number: "10,000+", label: "طالب متفوق" },
    { number: "500+", label: "امتحان تفاعلي" },
    { number: "50+", label: "مادة دراسية" },
    { number: "98%", label: "معدل النجاح" }
  ];

  const benefits = [
    "امتحانات تفاعلية مع نتائج فورية",
    "محتوى تعليمي عالي الجودة",
    "متابعة مستمرة للتقدم الأكاديمي",
    "دعم فني على مدار الساعة",
    "واجهة سهلة الاستخدام",
    "تحديثات مستمرة للمناهج"
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 to-purple-600/10"></div>
        <div className="relative container mx-auto px-4 py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8 animate-fade-in">
              <div className="space-y-4">
                <div className="inline-flex items-center px-4 py-2 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
                  <Star className="w-4 h-4 mr-2" />
                  المنصة التعليمية الأولى
                </div>
                <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                  <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                    منصة الشادوفيت
                  </span>
                  <br />
                  للتعليم الذكي
                </h1>
                <p className="text-xl text-gray-600 leading-relaxed">
                  اكتشف طريقة جديدة للتعلم مع منصتنا التفاعلية. امتحانات ذكية، محتوى متطور، 
                  ونتائج استثنائية تضمن تفوقك الأكاديمي.
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/auth">
                  <Button 
                    size="lg" 
                    className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-4 text-lg font-semibold shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300"
                  >
                    ابدأ رحلتك التعليمية
                    <ArrowRight className="mr-2 h-5 w-5" />
                  </Button>
                </Link>
                <Button 
                  variant="outline" 
                  size="lg"
                  className="border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white px-8 py-4 text-lg font-semibold transition-all duration-300"
                >
                  تصفح المواد
                </Button>
              </div>
            </div>

            <div className="relative animate-float">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-purple-500 rounded-3xl blur-3xl opacity-20"></div>
              <Card className="relative bg-white/80 backdrop-blur-sm border-0 shadow-2xl">
                <CardContent className="p-8">
                  <div className="grid grid-cols-2 gap-6">
                    {features.map((feature, index) => (
                      <div key={index} className="text-center space-y-3 animate-scale-in" style={{animationDelay: `${index * 0.1}s`}}>
                        <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl text-white shadow-lg">
                          <feature.icon className="w-8 h-8" />
                        </div>
                        <div>
                          <h3 className="font-bold text-gray-900">{feature.title}</h3>
                          <p className="text-sm text-gray-600">{feature.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white/50 backdrop-blur-sm">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center space-y-2 animate-fade-in" style={{animationDelay: `${index * 0.1}s`}}>
                <div className="text-4xl lg:text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  {stat.number}
                </div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900">
              لماذا تختار 
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"> الشادوفيت</span>؟
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              نوفر لك أفضل تجربة تعليمية مع مجموعة من المميزات الاستثنائية
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <Card key={index} className="group hover:shadow-xl transition-all duration-300 transform hover:scale-105 border-0 bg-white/80 backdrop-blur-sm animate-fade-in" style={{animationDelay: `${index * 0.1}s`}}>
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4 space-x-reverse">
                    <div className="flex-shrink-0">
                      <CheckCircle className="w-6 h-6 text-green-500 group-hover:scale-110 transition-transform duration-300" />
                    </div>
                    <div className="flex-1">
                      <p className="text-gray-700 font-medium leading-relaxed">{benefit}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600 relative overflow-hidden">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="relative container mx-auto px-4 text-center">
          <div className="max-w-4xl mx-auto space-y-8 animate-fade-in">
            <h2 className="text-4xl lg:text-5xl font-bold text-white leading-tight">
              انضم إلى آلاف الطلاب المتفوقين
            </h2>
            <p className="text-xl text-blue-100 leading-relaxed">
              ابدأ رحلتك التعليمية اليوم واكتشف إمكانياتك الحقيقية مع منصة الشادوفيت
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/auth">
                <Button 
                  size="lg" 
                  className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-4 text-lg font-semibold shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300"
                >
                  إنشاء حساب جديد
                  <ArrowRight className="mr-2 h-5 w-5" />
                </Button>
              </Link>
              <Button 
                variant="outline" 
                size="lg"
                className="border-2 border-white text-white hover:bg-white hover:text-blue-600 px-8 py-4 text-lg font-semibold transition-all duration-300"
              >
                تعرف على المزيد
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Hero;
