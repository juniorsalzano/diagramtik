import Header from '@/components/Header';
import CodeEditor from '@/components/CodeEditor';

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-background via-accent to-muted">
      <Header />
      <main className="flex-1 flex">
        {/* Editor Panel - 570px width */}
        <div className="w-[570px] bg-background">
          <CodeEditor className="h-auto" />
        </div>
        
        {/* Preview Panel - Remaining space */}
        <div className="flex-1 bg-background/50">

        </div>
      </main>
    </div>
  );
}
