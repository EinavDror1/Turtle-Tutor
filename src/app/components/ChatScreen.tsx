import { useState } from 'react';
import { Send, Mic, Image as ImageIcon, Sparkles, Lightbulb, BookOpen } from 'lucide-react';
import turtleMascot from "../../imports/הקמע_שלנו.png";

export function ChatScreen() {
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: 'user',
      content: 'איך פותרים??',
      image: null
    },
    {
      id: 2,
      type: 'ai',
      content: `בואו נפתור את השאלה הזו יחד! 🐢

**שלב 1: הבנת השאלה**
אנחנו צריכים למצוא את x כאשר:
2x + 5 = 13

**שלב 2: בידוד המשתנה**
נחסר 5 משני האגפים:
2x + 5 - 5 = 13 - 5
2x = 8

**שלב 3: פתרון**
נחלק את שני האגפים ב-2:
x = 8 ÷ 2
**x = 4**

**בדיקה:**
2(4) + 5 = 8 + 5 = 13 ✓

הבנת? זכור - תמיד נבדוק את התשובה בסוף!`,
      image: null
    }
  ]);
  const [input, setInput] = useState('');

  const handleSend = () => {
    if (!input.trim()) return;

    setMessages([...messages, {
      id: messages.length + 1,
      type: 'user',
      content: input,
      image: null
    }]);
    setInput('');
  };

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
          <button className="w-full text-right px-4 py-3 rounded-xl bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-200 shadow-sm hover:shadow">
            💬 צ'אט חדש
          </button>

          <div className="pt-4">
            <p className="text-xs text-muted-foreground px-4 mb-2">היסטוריה</p>
            <div className="space-y-1">
              <button className="w-full text-right px-4 py-2.5 rounded-lg hover:bg-sidebar-accent transition-colors text-sm">
                פתרון משוואות מעלה שנייה
              </button>
              <button className="w-full text-right px-4 py-2.5 rounded-lg hover:bg-sidebar-accent transition-colors text-sm">
                שברים ומשוואות
              </button>
              <button className="w-full text-right px-4 py-2.5 rounded-lg hover:bg-sidebar-accent transition-colors text-sm">
                גיאומטריה - משולשים
              </button>
            </div>
          </div>
        </nav>

        <div className="p-4 border-t border-sidebar-border">
          <div className="bg-gradient-to-br from-primary/10 to-accent/10 rounded-xl p-4 border border-primary/20">
            <div className="flex items-start gap-3">
              <img src={turtleMascot} alt="Turtle" className="w-10 h-10 object-contain" />
              <div className="flex-1">
                <p className="text-sm mb-1">💡 טיפ היום</p>
                <p className="text-xs text-muted-foreground">
                  זוכר - אין מהירות בלמידה, יש עומק!
                </p>
              </div>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Chat Area */}
      <main className="flex-1 flex flex-col">
        {/* Header */}
        <header className="border-b border-border bg-card px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-primary/70 flex items-center justify-center">
                <span className="text-xl">🐢</span>
              </div>
              <div>
                <h2 className="font-semibold">מורה פרטי למתמטיקה</h2>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                  פעיל עכשיו
                </div>
              </div>
            </div>
            <button className="px-4 py-2 rounded-lg hover:bg-muted transition-colors">
              📊 פרופיל
            </button>
          </div>
        </header>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-8 space-y-6">
          {messages.map((message, index) => (
            <div
              key={message.id}
              className={`flex gap-4 ${message.type === 'user' ? 'flex-row-reverse' : 'flex-row'}`}
              style={{
                animation: 'slideIn 0.4s ease-out',
                animationDelay: `${index * 0.1}s`,
                animationFillMode: 'backwards'
              }}
            >
              {message.type === 'ai' && (
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-primary/70 flex items-center justify-center flex-shrink-0 shadow-lg">
                  <img src={turtleMascot} alt="AI" className="w-8 h-8 object-contain" />
                </div>
              )}

              <div className={`max-w-2xl ${message.type === 'user' ? 'items-end' : 'items-start'} flex flex-col gap-2`}>
                <div
                  className={`rounded-2xl px-5 py-4 ${
                    message.type === 'user'
                      ? 'bg-primary text-primary-foreground shadow-lg shadow-primary/20'
                      : 'bg-card text-card-foreground shadow-md border border-border'
                  }`}
                >
                  <p className="whitespace-pre-wrap text-right leading-relaxed">{message.content}</p>
                </div>

                {message.type === 'ai' && index === messages.length - 1 && (
                  <div className="flex gap-2 mt-2">
                    <button className="px-4 py-2 rounded-lg bg-secondary hover:bg-secondary/80 transition-all text-sm flex items-center gap-2 shadow-sm hover:shadow">
                      <Sparkles className="w-4 h-4" />
                      הסבר אחרת
                    </button>
                    <button className="px-4 py-2 rounded-lg bg-secondary hover:bg-secondary/80 transition-all text-sm flex items-center gap-2 shadow-sm hover:shadow">
                      <Lightbulb className="w-4 h-4" />
                      תן רמז
                    </button>
                    <button className="px-4 py-2 rounded-lg bg-secondary hover:bg-secondary/80 transition-all text-sm flex items-center gap-2 shadow-sm hover:shadow">
                      <BookOpen className="w-4 h-4" />
                      פשט יותר
                    </button>
                  </div>
                )}
              </div>

              {message.type === 'user' && (
                <div className="w-10 h-10 rounded-full bg-accent flex items-center justify-center flex-shrink-0 shadow-lg">
                  <span className="text-lg">👤</span>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Input Area */}
        <div className="border-t border-border bg-card p-6">
          <div className="max-w-4xl mx-auto">
            <div className="bg-input-background rounded-2xl border-2 border-border focus-within:border-primary transition-all duration-200 shadow-sm hover:shadow-md">
              <div className="flex items-end gap-3 p-4">
                <button className="p-2.5 hover:bg-muted rounded-lg transition-colors">
                  <ImageIcon className="w-5 h-5 text-muted-foreground" />
                </button>
                <button className="p-2.5 hover:bg-muted rounded-lg transition-colors">
                  <Mic className="w-5 h-5 text-muted-foreground" />
                </button>
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="שאל שאלה או העלה תמונה..."
                  className="flex-1 bg-transparent outline-none text-right placeholder:text-muted-foreground"
                />
                <button
                  onClick={handleSend}
                  className="p-2.5 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-all shadow-sm hover:shadow"
                >
                  <Send className="w-5 h-5" />
                </button>
              </div>
            </div>
            <p className="text-xs text-muted-foreground text-center mt-3">
              Turtle Tutor משתמש ב-AI כדי לספק הסברים מותאמים אישית
            </p>
          </div>
        </div>
      </main>

      <style>{`
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
}
