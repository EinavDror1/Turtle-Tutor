import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';
import { TrendingUp, Award, Target, BookOpen, Calendar, Zap } from 'lucide-react';
import turtleMascot from "../../imports/הקמע_שלנו.png";

const progressData = [
  { subject: 'אלגברה', progress: 85 },
  { subject: 'גיאומטריה', progress: 72 },
  { subject: 'חשבון', progress: 90 },
  { subject: 'הסתברות', progress: 65 },
  { subject: 'טריגונומטריה', progress: 78 },
];

const weeklyActivity = [
  { day: 'א', questions: 12 },
  { day: 'ב', questions: 8 },
  { day: 'ג', questions: 15 },
  { day: 'ד', questions: 10 },
  { day: 'ה', questions: 18 },
  { day: 'ו', questions: 6 },
  { day: 'ש', questions: 4 },
];

const skillsRadarData = [
  { skill: 'פתרון בעיות', value: 85 },
  { skill: 'הבנה', value: 90 },
  { skill: 'מהירות', value: 70 },
  { skill: 'דיוק', value: 88 },
  { skill: 'יצירתיות', value: 75 },
];

export function Dashboard() {
  return (
    <div className="flex h-screen bg-background">
      {/* Sidebar */}
      <aside className="w-72 bg-sidebar border-r border-sidebar-border flex flex-col">
        <div className="p-6 border-b border-sidebar-border">
          <div className="flex items-center gap-3">
            <img src={turtleMascot} alt="Turtle Tutor" className="w-12 h-12 object-contain" />
            <div>
              <h1 className="font-semibold text-lg">Turtle Tutor</h1>
              <p className="text-sm text-muted-foreground">לומדים בקצב שלך 🐢</p>
            </div>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-2">
          <button className="w-full text-right px-4 py-3 rounded-xl hover:bg-sidebar-accent transition-all duration-200">
            💬 צ'אט
          </button>
          <button className="w-full text-right px-4 py-3 rounded-xl bg-primary text-primary-foreground shadow-sm">
            📊 פרופיל
          </button>
          <button className="w-full text-right px-4 py-3 rounded-xl hover:bg-sidebar-accent transition-all duration-200">
            🎯 מטרות
          </button>
          <button className="w-full text-right px-4 py-3 rounded-xl hover:bg-sidebar-accent transition-all duration-200">
            📚 משאבים
          </button>
        </nav>

        <div className="p-4 border-t border-sidebar-border">
          <div className="bg-gradient-to-br from-accent/20 to-primary/10 rounded-xl p-4 border border-accent/30">
            <div className="flex items-center gap-2 mb-2">
              <Award className="w-5 h-5 text-accent" />
              <p className="font-medium">Streak שלך</p>
            </div>
            <p className="text-2xl font-bold">12 ימים 🔥</p>
            <p className="text-xs text-muted-foreground mt-1">שיא אישי!</p>
          </div>
        </div>
      </aside>

      {/* Main Dashboard */}
      <main className="flex-1 overflow-y-auto">
        <div className="p-8 max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-2">שלום, דני! 👋</h1>
            <p className="text-muted-foreground">הנה מה קרה בלמידה שלך השבוע</p>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-4 gap-4 mb-8">
            <div className="bg-card rounded-2xl p-6 border border-border shadow-sm hover:shadow-md transition-all">
              <div className="flex items-center justify-between mb-3">
                <div className="p-3 bg-primary/10 rounded-xl">
                  <BookOpen className="w-6 h-6 text-primary" />
                </div>
                <TrendingUp className="w-5 h-5 text-green-500" />
              </div>
              <p className="text-2xl font-bold mb-1">73</p>
              <p className="text-sm text-muted-foreground">שאלות השבוע</p>
            </div>

            <div className="bg-card rounded-2xl p-6 border border-border shadow-sm hover:shadow-md transition-all">
              <div className="flex items-center justify-between mb-3">
                <div className="p-3 bg-accent/10 rounded-xl">
                  <Target className="w-6 h-6 text-accent" />
                </div>
                <TrendingUp className="w-5 h-5 text-green-500" />
              </div>
              <p className="text-2xl font-bold mb-1">89%</p>
              <p className="text-sm text-muted-foreground">דיוק ממוצע</p>
            </div>

            <div className="bg-card rounded-2xl p-6 border border-border shadow-sm hover:shadow-md transition-all">
              <div className="flex items-center justify-between mb-3">
                <div className="p-3 bg-chart-3/10 rounded-xl">
                  <Zap className="w-6 h-6 text-chart-3" />
                </div>
                <TrendingUp className="w-5 h-5 text-green-500" />
              </div>
              <p className="text-2xl font-bold mb-1">8.5 שעות</p>
              <p className="text-sm text-muted-foreground">זמן למידה</p>
            </div>

            <div className="bg-card rounded-2xl p-6 border border-border shadow-sm hover:shadow-md transition-all">
              <div className="flex items-center justify-between mb-3">
                <div className="p-3 bg-chart-4/10 rounded-xl">
                  <Award className="w-6 h-6 text-chart-4" />
                </div>
              </div>
              <p className="text-2xl font-bold mb-1">5</p>
              <p className="text-sm text-muted-foreground">נושאים שלמדת</p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-6 mb-8">
            {/* Progress Chart */}
            <div className="col-span-2 bg-card rounded-2xl p-6 border border-border shadow-sm">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold">פעילות שבועית</h2>
                <Calendar className="w-5 h-5 text-muted-foreground" />
              </div>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={weeklyActivity}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E8DFD0" />
                  <XAxis dataKey="day" stroke="#6B7B71" />
                  <YAxis stroke="#6B7B71" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#FFFFFF',
                      border: '1px solid #E8DFD0',
                      borderRadius: '12px',
                      padding: '12px'
                    }}
                  />
                  <Bar dataKey="questions" fill="#6B9E78" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Skills Radar */}
            <div className="bg-card rounded-2xl p-6 border border-border shadow-sm">
              <h2 className="text-xl font-semibold mb-6">כישורים</h2>
              <ResponsiveContainer width="100%" height={250}>
                <RadarChart data={skillsRadarData}>
                  <PolarGrid stroke="#E8DFD0" />
                  <PolarAngleAxis dataKey="skill" tick={{ fill: '#6B7B71', fontSize: 11 }} />
                  <PolarRadiusAxis stroke="#E8DFD0" />
                  <Radar name="Score" dataKey="value" stroke="#6B9E78" fill="#6B9E78" fillOpacity={0.6} />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Progress by Subject */}
          <div className="grid grid-cols-2 gap-6 mb-8">
            <div className="bg-card rounded-2xl p-6 border border-border shadow-sm">
              <h2 className="text-xl font-semibold mb-6">התקדמות לפי נושא</h2>
              <div className="space-y-4">
                {progressData.map((item, index) => (
                  <div key={index}>
                    <div className="flex justify-between mb-2 text-sm">
                      <span className="font-medium">{item.subject}</span>
                      <span className="text-muted-foreground">{item.progress}%</span>
                    </div>
                    <div className="h-3 bg-muted rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-primary to-chart-3 rounded-full transition-all duration-1000"
                        style={{
                          width: `${item.progress}%`,
                          animation: `progressExpand 1s ease-out ${index * 0.1}s backwards`
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Turtle Mentor Section */}
            <div className="bg-gradient-to-br from-primary/5 via-accent/5 to-primary/10 rounded-2xl p-6 border-2 border-primary/20 shadow-lg">
              <div className="flex items-start gap-4 mb-6">
                <img
                  src={turtleMascot}
                  alt="Turtle Mentor"
                  className="w-20 h-20 object-contain"
                  style={{
                    animation: 'float 3s ease-in-out infinite'
                  }}
                />
                <div>
                  <h2 className="text-xl font-semibold mb-1">המנטור שלך אומר...</h2>
                  <p className="text-sm text-muted-foreground">מבוסס על הביצועים שלך</p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="bg-card/60 backdrop-blur rounded-xl p-4 border border-primary/10">
                  <div className="flex items-start gap-3">
                    <span className="text-2xl">🎯</span>
                    <div>
                      <p className="font-medium mb-1">נקודת חוזק</p>
                      <p className="text-sm text-muted-foreground">
                        אתה מצטיין באלגברה! הדיוק שלך עלה ב-15% השבוע.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="bg-card/60 backdrop-blur rounded-xl p-4 border border-accent/20">
                  <div className="flex items-start gap-3">
                    <span className="text-2xl">💡</span>
                    <div>
                      <p className="font-medium mb-1">איפה לשפר</p>
                      <p className="text-sm text-muted-foreground">
                        הסתברות דורשת קצת תרגול נוסף. בוא נתרגל יחד מחר?
                      </p>
                    </div>
                  </div>
                </div>

                <div className="bg-card/60 backdrop-blur rounded-xl p-4 border border-primary/10">
                  <div className="flex items-start gap-3">
                    <span className="text-2xl">🚀</span>
                    <div>
                      <p className="font-medium mb-1">המלצה מותאמת</p>
                      <p className="text-sm text-muted-foreground">
                        מוכן לאתגר? נסה לפתור משוואות מעלה שלישית - זה הצעד הבא!
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="bg-card rounded-2xl p-6 border border-border shadow-sm">
            <h2 className="text-xl font-semibold mb-6">פעילות אחרונה</h2>
            <div className="space-y-4">
              {[
                { time: 'לפני שעה', subject: 'אלגברה', topic: 'פתרון משוואות ריבועיות', correct: 8, total: 10 },
                { time: 'אתמול 18:30', subject: 'גיאומטריה', topic: 'משולשים ומעגלים', correct: 12, total: 15 },
                { time: 'אתמול 14:20', subject: 'חשבון', topic: 'שברים ואחוזים', correct: 15, total: 15 },
                { time: 'לפני יומיים', subject: 'טריגונומטריה', topic: 'זוויות וסינוס', correct: 6, total: 10 },
              ].map((activity, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-4 bg-muted/30 rounded-xl hover:bg-muted/50 transition-all"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                      <BookOpen className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium">{activity.topic}</p>
                      <p className="text-sm text-muted-foreground">{activity.subject} • {activity.time}</p>
                    </div>
                  </div>
                  <div className="text-left">
                    <p className="font-semibold">{activity.correct}/{activity.total}</p>
                    <p className="text-xs text-muted-foreground">תשובות נכונות</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>

      <style>{`
        @keyframes progressExpand {
          from {
            width: 0%;
          }
        }

        @keyframes float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-10px);
          }
        }
      `}</style>
    </div>
  );
}
