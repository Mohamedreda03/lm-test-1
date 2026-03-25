
import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { User, Phone, Calendar, GraduationCap, BookOpen, Trophy, Clock, MapPin } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { getCurrentUser, logout, getUserExamResults, getSubjectsByUserSection } from "@/lib/localStorage";

const Profile = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState<any>(null);
  const [userStats, setUserStats] = useState({
    totalSubjects: 0,
    completedExams: 0,
    averageScore: 0,
    studyHours: 0
  });
  const [examHistory, setExamHistory] = useState<any[]>([]);
  const [userSubjects, setUserSubjects] = useState<any[]>([]);

  useEffect(() => {
    const currentUser = getCurrentUser();
    if (!currentUser) {
      navigate('/auth');
      return;
    }
    
    setUser(currentUser);
    
    // Get user exam results
    const results = getUserExamResults(currentUser.id);
    setExamHistory(results);
    
    // Get subjects for user's section
    const subjects = getSubjectsByUserSection(currentUser.section);
    setUserSubjects(subjects);
    
    // Calculate stats
    const completedExams = results.length;
    const averageScore = results.length > 0 
      ? Math.round(results.reduce((sum, result) => sum + result.score, 0) / results.length)
      : 0;
    
    setUserStats({
      totalSubjects: subjects.length,
      completedExams,
      averageScore,
      studyHours: completedExams * 2 // Approximate study hours
    });
  }, [navigate]);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const getSectionName = (section: string) => {
    switch (section) {
      case "science_sciences": return "علمي علوم";
      case "science_math": return "علمي رياضة";
      case "science_sciences_math": return "علمي علوم ورياضة";
      case "arts": return "أدبي";
      case "all_sections": return "جميع الشعب";
      default: return section;
    }
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">جاري التحميل...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 py-8 animate-fade-in">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900">الملف الشخصي</h1>
          <div className="flex gap-4">
            <Button variant="outline" onClick={handleLogout} className="hover-scale">
              تسجيل الخروج
            </Button>
            <Link to="/">
              <Button variant="outline" className="hover-scale">العودة للرئيسية</Button>
            </Link>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Profile Info */}
          <div className="lg:col-span-1">
            <Card className="shadow-lg animate-scale-in">
              <CardHeader className="text-center">
                <Avatar className="w-24 h-24 mx-auto mb-4">
                  <AvatarFallback className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 text-white">
                    {user.name.split(' ').map((n: string) => n[0]).join('')}
                  </AvatarFallback>
                </Avatar>
                <CardTitle className="text-2xl">{user.name}</CardTitle>
                <Badge className="bg-blue-100 text-blue-800">
                  {getSectionName(user.section)}
                </Badge>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center space-x-3">
                  <Phone className="w-5 h-5 text-gray-400 ml-2" />
                  <span className="text-sm">{user.phone}</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Calendar className="w-5 h-5 text-gray-400 ml-2" />
                  <span className="text-sm">تاريخ الميلاد: {user.birthdate}</span>
                </div>
                <div className="flex items-center space-x-3">
                  <MapPin className="w-5 h-5 text-gray-400 ml-2" />
                  <span className="text-sm">{user.governorate}, {user.center}</span>
                </div>
                <div className="flex items-center space-x-3">
                  <MapPin className="w-5 h-5 text-gray-400 ml-2" />
                  <span className="text-sm">القسم: {user.district}</span>
                </div>
                <div className="flex items-center space-x-3">
                  <GraduationCap className="w-5 h-5 text-gray-400 ml-2" />
                  <span className="text-sm">انضم في {user.joinDate}</span>
                </div>
              </CardContent>
            </Card>

            {/* Stats Cards */}
            <div className="grid grid-cols-2 gap-4 mt-6">
              <Card className="text-center p-4 hover-scale animate-scale-in">
                <BookOpen className="w-8 h-8 mx-auto mb-2 text-blue-600" />
                <div className="text-2xl font-bold">{userStats.totalSubjects}</div>
                <div className="text-sm text-gray-600">المواد</div>
              </Card>
              <Card className="text-center p-4 hover-scale animate-scale-in">
                <Trophy className="w-8 h-8 mx-auto mb-2 text-green-600" />
                <div className="text-2xl font-bold">{userStats.completedExams}</div>
                <div className="text-sm text-gray-600">الامتحانات</div>
              </Card>
              <Card className="text-center p-4 hover-scale animate-scale-in">
                <div className="text-2xl font-bold text-purple-600">{userStats.averageScore}%</div>
                <div className="text-sm text-gray-600">المتوسط</div>
              </Card>
              <Card className="text-center p-4 hover-scale animate-scale-in">
                <Clock className="w-8 h-8 mx-auto mb-2 text-orange-600" />
                <div className="text-2xl font-bold">{userStats.studyHours}</div>
                <div className="text-sm text-gray-600">ساعة دراسة</div>
              </Card>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-2">
            <Tabs defaultValue="subjects" className="w-full">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="subjects">المواد المتاحة</TabsTrigger>
                <TabsTrigger value="exams">سجل الامتحانات</TabsTrigger>
                <TabsTrigger value="notifications">الإشعارات</TabsTrigger>
              </TabsList>

              <TabsContent value="subjects" className="mt-6">
                <Card className="animate-fade-in">
                  <CardHeader>
                    <CardTitle>المواد المتاحة لك</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-2 gap-4">
                      {userSubjects.length > 0 ? (
                        userSubjects.map((subject) => (
                          <Card key={subject.id} className="p-4 hover-scale cursor-pointer border-l-4 border-blue-600">
                            <h3 className="font-semibold text-lg mb-2">{subject.name}</h3>
                            <p className="text-sm text-gray-600 mb-3">{subject.description}</p>
                            <div className="flex justify-between items-center">
                              <div className="flex gap-2">
                                {subject.sections.map((section: string) => (
                                  <Badge key={section} variant="secondary" className="text-xs">
                                    {getSectionName(section)}
                                  </Badge>
                                ))}
                              </div>
                              <Link to="/code-entry">
                                <Button size="sm" className="bg-gradient-to-r from-blue-600 to-purple-600">
                                  دراسة المادة
                                </Button>
                              </Link>
                            </div>
                          </Card>
                        ))
                      ) : (
                        <div className="col-span-2 text-center py-8">
                          <BookOpen className="w-16 h-16 mx-auto mb-4 text-gray-400" />
                          <h3 className="text-lg font-medium text-gray-900 mb-2">لا توجد مواد متاحة</h3>
                          <p className="text-gray-600">لا توجد مواد مضافة لشعبتك بعد. تواصل مع الإدارة لإضافة المواد.</p>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="exams" className="mt-6">
                <Card className="animate-fade-in">
                  <CardHeader>
                    <CardTitle>سجل الامتحانات</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {examHistory.length > 0 ? (
                        examHistory.map((exam) => (
                          <div key={exam.id} className="flex justify-between items-center p-4 border rounded-lg hover-scale">
                            <div>
                              <h3 className="font-semibold">امتحان رقم {exam.examId}</h3>
                              <p className="text-sm text-gray-600">{exam.date} - {exam.duration}</p>
                            </div>
                            <Badge className={exam.score >= 80 ? "bg-green-100 text-green-800" : "bg-yellow-100 text-yellow-800"}>
                              {exam.score}%
                            </Badge>
                          </div>
                        ))
                      ) : (
                        <div className="text-center py-8">
                          <Trophy className="w-16 h-16 mx-auto mb-4 text-gray-400" />
                          <h3 className="text-lg font-medium text-gray-900 mb-2">لم تقم بإجراء أي امتحانات بعد</h3>
                          <p className="text-gray-600">ابدأ بحل الامتحانات المتاحة في المواد التي تدرسها</p>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="notifications" className="mt-6">
                <Card className="animate-fade-in">
                  <CardHeader>
                    <CardTitle>الإشعارات</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-center py-8">
                      <div className="w-16 h-16 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
                        <span className="text-2xl">🔔</span>
                      </div>
                      <h3 className="text-lg font-medium text-gray-900 mb-2">لا توجد إشعارات جديدة</h3>
                      <p className="text-gray-600">ستظهر هنا الإشعارات الجديدة حول الامتحانات والمواد الدراسية</p>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
