
import React, { useState } from 'react';
import { Rocket, Box, Play, Trash2, Cpu, Settings2, Sparkles, RotateCcw, Terminal, Code, Layout, Copy, Check } from 'lucide-react';
import { generateAppSkeleton, processAppLogic } from '../services/gemini';

const AppMaker: React.FC = () => {
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(false);
  const [executing, setExecuting] = useState(false);
  const [app, setApp] = useState<any>(null);
  const [formValues, setFormValues] = useState<Record<string, string>>({});
  const [appOutput, setAppOutput] = useState('');
  const [viewMode, setViewMode] = useState<'preview' | 'code'>('preview');
  const [copied, setCopied] = useState(false);

  const handleBuild = async () => {
    if (!description) return;
    setLoading(true);
    setAppOutput('');
    try {
      const skeleton = await generateAppSkeleton(description);
      setApp(skeleton);
      const initialValues: Record<string, string> = {};
      skeleton.fields.forEach((f: any) => initialValues[f.label] = '');
      setFormValues(initialValues);
    } catch (err) {
      console.error(err);
      alert("App assembly failed. Try describing the utility differently.");
    } finally {
      setLoading(false);
    }
  };

  const handleRunApp = async () => {
    if (!app || executing) return;
    setExecuting(true);
    setAppOutput('Initializing execution engine...\nConnecting to campus cloud...\nProcessing logic parameters...\n\n');
    try {
      const result = await processAppLogic(app.appName, app.logicDescription, formValues);
      setAppOutput(prev => prev + (result || "Process finished with no output."));
    } catch (err) {
      console.error(err);
      setAppOutput(prev => prev + "Error: Execution failed. Check connectivity.");
    } finally {
      setExecuting(false);
    }
  };

  const handleCopyCode = () => {
    if (!app?.codeSnippet) return;
    navigator.clipboard.writeText(app.codeSnippet);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-6xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Architect Panel */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2 text-slate-800">
              <Cpu className="text-indigo-600" size={20} />
              Utility Architect
            </h3>
            <p className="text-sm text-slate-500 mb-6">Describe a tool you wish existed on campus. CampusGen will build the interface and write the code for you.</p>
            
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full h-40 p-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all resize-none mb-4 text-sm font-medium"
              placeholder="E.g., A room capacity calculator for event safety..."
            />
            
            <button
              onClick={handleBuild}
              disabled={loading || !description}
              className="w-full bg-slate-900 text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-slate-800 disabled:opacity-50 transition-all shadow-md"
            >
              {loading ? <RotateCcw className="animate-spin" size={18} /> : <Sparkles size={18} />}
              {loading ? 'Generating Code...' : 'Assemble Utility'}
            </button>
          </div>

          <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-6 text-white overflow-hidden relative shadow-lg">
            <div className="relative z-10">
              <h4 className="font-bold mb-2 flex items-center gap-2">
                <Code size={16} className="text-indigo-400" />
                Developer Export
              </h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                CampusGen now generates full React source code for every utility. Copy the code to integrate it into your own club websites or apps.
              </p>
            </div>
            <Box className="absolute -bottom-6 -right-6 text-white/5 w-32 h-32" />
          </div>
        </div>

        {/* Output Panel */}
        <div className="lg:col-span-8">
          {app ? (
            <div className="bg-white rounded-2xl border border-slate-200 shadow-xl overflow-hidden animate-in zoom-in-95 duration-300">
              <div className="bg-slate-900 p-2 text-white flex items-center justify-between">
                <div className="flex bg-slate-800 rounded-lg p-1 ml-2">
                  <button 
                    onClick={() => setViewMode('preview')}
                    className={`flex items-center gap-2 px-3 py-1.5 rounded-md text-xs font-bold transition-all ${viewMode === 'preview' ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-400 hover:text-white'}`}
                  >
                    <Layout size={14} /> Preview
                  </button>
                  <button 
                    onClick={() => setViewMode('code')}
                    className={`flex items-center gap-2 px-3 py-1.5 rounded-md text-xs font-bold transition-all ${viewMode === 'code' ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-400 hover:text-white'}`}
                  >
                    <Code size={14} /> Source Code
                  </button>
                </div>
                
                <div className="flex gap-2 mr-2">
                   {viewMode === 'code' && (
                     <button 
                        onClick={handleCopyCode}
                        className="flex items-center gap-2 px-3 py-1.5 rounded-lg transition-colors text-slate-400 hover:text-white hover:bg-white/10 text-xs font-bold"
                     >
                       {copied ? <Check size={14} className="text-green-500" /> : <Copy size={14} />}
                       {copied ? 'Copied' : 'Copy'}
                     </button>
                   )}
                   <button onClick={() => { setApp(null); setAppOutput(''); }} className="p-2 hover:bg-white/10 rounded-lg transition-colors text-slate-400 hover:text-white">
                     <Trash2 size={16} />
                   </button>
                </div>
              </div>

              {viewMode === 'preview' ? (
                <div className="p-8">
                  <div className="mb-6">
                    <h4 className="font-bold text-lg text-slate-800">{app.appName}</h4>
                    <p className="text-xs text-slate-500">AI Generated Interactive Preview</p>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                    {app.fields.map((field: any, idx: number) => (
                      <div key={idx} className={app.fields.length % 2 !== 0 && idx === app.fields.length - 1 ? "md:col-span-2" : ""}>
                        <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">{field.label}</label>
                        <input
                          type={field.type === 'number' ? 'number' : field.type === 'date' ? 'date' : 'text'}
                          placeholder={field.placeholder}
                          value={formValues[field.label] || ''}
                          onChange={(e) => setFormValues({...formValues, [field.label]: e.target.value})}
                          className="w-full p-3 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none transition-all placeholder:text-slate-300 text-slate-700"
                        />
                      </div>
                    ))}
                  </div>

                  <button
                    onClick={handleRunApp}
                    disabled={executing}
                    className={`w-full ${executing ? 'bg-slate-100 text-slate-400' : 'bg-indigo-600 text-white hover:bg-indigo-700'} py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-all shadow-lg shadow-indigo-100`}
                  >
                    {executing ? <RotateCcw className="animate-spin" size={18} /> : <Play size={18} />}
                    {executing ? 'Running Logic...' : 'Run Simulation'}
                  </button>

                  {appOutput && (
                    <div className="mt-8 bg-slate-900 rounded-xl overflow-hidden border border-slate-800 shadow-inner">
                      <div className="bg-slate-800 px-4 py-2 flex items-center justify-between border-b border-slate-700">
                        <div className="flex items-center gap-2">
                          <Terminal size={14} className="text-green-500" />
                          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Output Console</span>
                        </div>
                      </div>
                      <div className="p-6 font-mono text-sm leading-relaxed text-slate-300 whitespace-pre-wrap max-h-64 overflow-y-auto custom-scrollbar">
                        {appOutput}
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <div className="p-0 bg-slate-900 h-[500px] relative">
                   <div className="absolute inset-0 overflow-auto custom-scrollbar p-6">
                      <pre className="font-mono text-xs text-indigo-300 leading-relaxed">
                        <code>{app.codeSnippet}</code>
                      </pre>
                   </div>
                </div>
              )}
            </div>
          ) : (
            <div className="h-full min-h-[500px] bg-slate-50 rounded-2xl border-2 border-dashed border-slate-200 flex flex-col items-center justify-center text-slate-400 p-12 text-center group">
              <div className="w-20 h-20 bg-white rounded-2xl flex items-center justify-center shadow-sm mb-6 group-hover:scale-110 transition-transform">
                <Box size={32} className="text-slate-300" />
              </div>
              <p className="font-bold text-lg text-slate-700 mb-2">Build a Utility App</p>
              <p className="text-sm max-w-sm text-slate-500">Describe your campus tool on the left. We'll generate a fully functional React component and an interactive preview for you.</p>
            </div>
          )}
        </div>
      </div>
      <style>{`
        .custom-scrollbar::-webkit-scrollbar { width: 6px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #334155; border-radius: 10px; }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: #475569; }
      `}</style>
    </div>
  );
};

export default AppMaker;
