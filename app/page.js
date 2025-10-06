import AuthGuard from './components/AuthGuard';

export default function Home() {
  return (
    <AuthGuard>
      <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br ">
        <div className="max-w-3xl w-full">
          <div className="bg-white rounded-xl shadow-lg p-8 mb-8 flex flex-col items-center">
            <img src="/cpu.jpg" alt="CPU ISIMM Logo" className="w-24 h-24 rounded-full mb-4 border-4 border-blue-200 shadow" />
            <h1 className="text-3xl font-bold text-blue-800 mb-2 text-center">Welcome to CPU ISIMM training's management system</h1>
          </div>
        </div>
      </div>
    </AuthGuard>
  );
}
