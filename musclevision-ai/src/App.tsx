import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Dumbbell, 
  Upload, 
  ChevronRight, 
  Activity, 
  Target, 
  Info, 
  CheckCircle2, 
  AlertCircle,
  Loader2,
  Camera,
  Image as ImageIcon,
  ArrowRight,
  Zap,
  ShieldCheck,
  BarChart3
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { analyzeMuscleMass, MuscleAnalysis } from "@/src/services/gemini";
import { BENCHMARKS } from "@/src/constants";

export default function App() {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<MuscleAnalysis | null>(null);
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [showDashboard, setShowDashboard] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setUploadedImage(reader.result as string);
        setError(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const startAnalysis = async () => {
    if (!uploadedImage) return;
    
    setIsAnalyzing(true);
    setError(null);
    try {
      const result = await analyzeMuscleMass(uploadedImage);
      setAnalysisResult(result);
      setShowDashboard(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "An unexpected error occurred");
    } finally {
      setIsAnalyzing(false);
    }
  };

  const reset = () => {
    setUploadedImage(null);
    setAnalysisResult(null);
    setShowDashboard(false);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-50 font-sans selection:bg-emerald-500/30">
      <AnimatePresence mode="wait">
        {!showDashboard ? (
          <LandingPage 
            onStart={() => fileInputRef.current?.click()} 
            isAnalyzing={isAnalyzing}
            uploadedImage={uploadedImage}
            onAnalyze={startAnalysis}
            error={error}
            fileInputRef={fileInputRef}
            handleImageUpload={handleImageUpload}
          />
        ) : (
          <Dashboard 
            result={analysisResult!} 
            image={uploadedImage!} 
            onReset={reset}
          />
        )}
      </AnimatePresence>

      {/* Hidden File Input */}
      <input 
        type="file" 
        ref={fileInputRef} 
        className="hidden" 
        accept="image/*" 
        onChange={handleImageUpload}
      />
    </div>
  );
}

function LandingPage({ 
  onStart, 
  isAnalyzing, 
  uploadedImage, 
  onAnalyze, 
  error,
  fileInputRef,
  handleImageUpload
}: { 
  onStart: () => void; 
  isAnalyzing: boolean;
  uploadedImage: string | null;
  onAnalyze: () => void;
  error: string | null;
  fileInputRef: React.RefObject<HTMLInputElement>;
  handleImageUpload: (e: React.ChangeEvent<HTMLInputElement>) => void;
}) {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="relative flex flex-col items-center justify-center min-h-screen px-4 overflow-hidden"
    >
      {/* Background Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-full -z-10">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-emerald-500/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-500/10 blur-[120px] rounded-full" />
      </div>

      <nav className="absolute top-0 w-full max-w-7xl mx-auto px-6 py-8 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="bg-emerald-500 p-2 rounded-lg">
            <Dumbbell className="w-6 h-6 text-zinc-950" />
          </div>
          <span className="text-xl font-bold tracking-tighter uppercase">MuscleVision <span className="text-emerald-500">AI</span></span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-zinc-400">
          <a href="#" className="hover:text-zinc-50 transition-colors">Technology</a>
          <a href="#" className="hover:text-zinc-50 transition-colors">Benchmarks</a>
          <a href="#" className="hover:text-zinc-50 transition-colors">Privacy</a>
        </div>
      </nav>

      <div className="max-w-4xl w-full text-center space-y-8 pt-20">
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <Badge variant="outline" className="mb-4 border-emerald-500/50 text-emerald-400 px-4 py-1 rounded-full bg-emerald-500/5">
            Powered by Advanced Vision AI
          </Badge>
          <h1 className="text-6xl md:text-8xl font-black tracking-tighter uppercase leading-[0.9] mb-6">
            Detect Your <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-blue-500">Muscle Mass</span>
          </h1>
          <p className="text-zinc-400 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
            Professional-grade body composition analysis using Convolutional Neural Networks. 
            Upload a photo and get instant feedback on definition, symmetry, and mass.
          </p>
        </motion.div>

        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Dialog>
            <DialogTrigger asChild>
              <Button size="lg" className="h-14 px-8 bg-emerald-500 hover:bg-emerald-600 text-zinc-950 font-bold rounded-xl group">
                Start Analysis
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </DialogTrigger>
            <DialogContent className="bg-zinc-900 border-zinc-800 text-zinc-50 sm:max-w-md">
              <DialogHeader>
                <DialogTitle className="text-2xl font-bold tracking-tight">Upload Physique Photo</DialogTitle>
                <DialogDescription className="text-zinc-400">
                  For best results, use a clear photo with good lighting. Your data is processed securely.
                </DialogDescription>
              </DialogHeader>
              
              <div 
                className={`mt-4 border-2 border-dashed rounded-2xl p-8 transition-all flex flex-col items-center justify-center gap-4 cursor-pointer
                  ${uploadedImage ? 'border-emerald-500/50 bg-emerald-500/5' : 'border-zinc-800 hover:border-zinc-700 hover:bg-zinc-800/50'}`}
                onClick={() => !isAnalyzing && fileInputRef.current?.click()}
              >
                {uploadedImage ? (
                  <div className="relative w-full aspect-square rounded-xl overflow-hidden">
                    <img src={uploadedImage} alt="Preview" className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                      <p className="text-sm font-medium">Change Photo</p>
                    </div>
                  </div>
                ) : (
                  <>
                    <div className="w-16 h-16 rounded-full bg-zinc-800 flex items-center justify-center">
                      <Upload className="w-8 h-8 text-zinc-400" />
                    </div>
                    <div className="text-center">
                      <p className="font-medium">Click to upload or drag and drop</p>
                      <p className="text-xs text-zinc-500 mt-1">PNG, JPG up to 10MB</p>
                    </div>
                  </>
                )}
              </div>

              {error && (
                <div className="mt-4 p-3 rounded-lg bg-red-500/10 border border-red-500/20 flex items-center gap-2 text-red-400 text-sm">
                  <AlertCircle className="w-4 h-4" />
                  {error}
                </div>
              )}

              <div className="mt-6 flex gap-3">
                <Button 
                  className="flex-1 bg-emerald-500 hover:bg-emerald-600 text-zinc-950 font-bold"
                  disabled={!uploadedImage || isAnalyzing}
                  onClick={onAnalyze}
                >
                  {isAnalyzing ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Analyzing...
                    </>
                  ) : (
                    "Run Neural Analysis"
                  )}
                </Button>
              </div>
            </DialogContent>
          </Dialog>
          
          <Button variant="outline" size="lg" className="h-14 px-8 border-zinc-800 hover:bg-zinc-900 text-zinc-300 font-bold rounded-xl">
            View Benchmarks
          </Button>
        </motion.div>

        {/* Features Grid */}
        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-20 text-left"
        >
          <FeatureCard 
            icon={<Zap className="w-6 h-6 text-emerald-400" />}
            title="Instant Analysis"
            description="Get detailed metrics on your physique in seconds using our optimized CNN model."
          />
          <FeatureCard 
            icon={<ShieldCheck className="w-6 h-6 text-blue-400" />}
            title="Privacy First"
            description="Your photos are processed in real-time and never stored on our servers."
          />
          <FeatureCard 
            icon={<BarChart3 className="w-6 h-6 text-purple-400" />}
            title="Pro Benchmarks"
            description="Compare your results against professional fitness standards and ideal profiles."
          />
        </motion.div>
      </div>
    </motion.div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <div className="p-6 rounded-2xl bg-zinc-900/50 border border-zinc-800 hover:border-zinc-700 transition-colors group">
      <div className="mb-4">{icon}</div>
      <h3 className="text-xl font-bold mb-2 group-hover:text-emerald-400 transition-colors">{title}</h3>
      <p className="text-zinc-400 text-sm leading-relaxed">{description}</p>
    </div>
  );
}

function Dashboard({ result, image, onReset }: { result: MuscleAnalysis; image: string; onReset: () => void }) {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="max-w-7xl mx-auto px-6 py-12"
    >
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
        <div>
          <h2 className="text-4xl font-black tracking-tighter uppercase">Analysis <span className="text-emerald-500">Report</span></h2>
          <p className="text-zinc-400">Detailed breakdown of your physical composition</p>
        </div>
        <Button onClick={onReset} variant="outline" className="border-zinc-800 hover:bg-zinc-900">
          New Analysis
        </Button>
      </header>

      <Tabs defaultValue="analysis" className="space-y-8">
        <TabsList className="bg-zinc-900 border border-zinc-800 p-1 h-12">
          <TabsTrigger value="analysis" className="data-[state=active]:bg-emerald-500 data-[state=active]:text-zinc-950 px-8 font-bold">
            Physique Analysis
          </TabsTrigger>
          <TabsTrigger value="benchmarks" className="data-[state=active]:bg-emerald-500 data-[state=active]:text-zinc-950 px-8 font-bold">
            Ideal Benchmarks
          </TabsTrigger>
        </TabsList>

        <TabsContent value="analysis" className="mt-0">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Image Preview */}
            <div className="lg:col-span-5">
              <Card className="bg-zinc-900 border-zinc-800 overflow-hidden sticky top-8">
                <div className="aspect-[3/4] relative">
                  <img src={image} alt="Analyzed Physique" className="w-full h-full object-cover" />
                  <div className="absolute top-4 right-4">
                    <Badge className="bg-emerald-500 text-zinc-950 font-bold">AI ANALYZED</Badge>
                  </div>
                </div>
                <CardFooter className="p-6 bg-zinc-900/50 backdrop-blur-sm">
                  <div className="flex items-center gap-4 w-full">
                    <div className="flex-1">
                      <p className="text-xs text-zinc-500 uppercase font-bold tracking-wider mb-1">Muscle Mass Score</p>
                      <div className="h-3 bg-zinc-800 rounded-full overflow-hidden">
                        <motion.div 
                          initial={{ width: 0 }}
                          animate={{ width: `${result.muscleMassScore}%` }}
                          transition={{ duration: 1, ease: "easeOut" }}
                          className="h-full bg-emerald-500"
                        />
                      </div>
                    </div>
                    <span className="text-3xl font-black text-emerald-400">{result.muscleMassScore}</span>
                  </div>
                </CardFooter>
              </Card>
            </div>

            {/* Metrics */}
            <div className="lg:col-span-7 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <MetricCard 
                  label="Definition" 
                  value={result.definition} 
                  icon={<Zap className="w-5 h-5 text-yellow-400" />} 
                />
                <MetricCard 
                  label="Symmetry" 
                  value={result.symmetry} 
                  icon={<Activity className="w-5 h-5 text-blue-400" />} 
                />
                <MetricCard 
                  label="Est. Body Fat" 
                  value={result.estimatedBodyFat} 
                  icon={<Target className="w-5 h-5 text-red-400" />} 
                />
                <MetricCard 
                  label="Status" 
                  value="Analysis Complete" 
                  icon={<CheckCircle2 className="w-5 h-5 text-emerald-400" />} 
                />
              </div>

              <Card className="bg-zinc-900 border-zinc-800">
                <CardHeader>
                  <CardTitle className="text-xl font-bold flex items-center gap-2">
                    <Info className="w-5 h-5 text-emerald-400" />
                    Expert Feedback
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-zinc-300 leading-relaxed italic">
                    "{result.feedback}"
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-zinc-900 border-zinc-800">
                <CardHeader>
                  <CardTitle className="text-xl font-bold flex items-center gap-2">
                    <Dumbbell className="w-5 h-5 text-emerald-400" />
                    Training Recommendations
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-4">
                    {result.recommendations.map((rec, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />
                        <span className="text-zinc-300">{rec}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="benchmarks" className="mt-0">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {BENCHMARKS.map((benchmark) => (
              <Card key={benchmark.id} className="bg-zinc-900 border-zinc-800 overflow-hidden group hover:border-emerald-500/50 transition-colors">
                <div className="aspect-video relative">
                  <img src={benchmark.image} alt={benchmark.title} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4">
                    <Badge className="bg-emerald-500 text-zinc-950 font-bold">{benchmark.bodyFatRange} BF</Badge>
                  </div>
                </div>
                <CardHeader>
                  <CardTitle className="text-2xl font-black uppercase tracking-tight">{benchmark.title}</CardTitle>
                  <CardDescription className="text-zinc-400">{benchmark.description}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-bold text-zinc-500 uppercase tracking-widest">Muscle Score</span>
                    <span className="text-xl font-black text-emerald-400">{benchmark.muscleMassScore}</span>
                  </div>
                  <Separator className="bg-zinc-800" />
                  <div className="space-y-2">
                    {benchmark.keyFeatures.map((feature, i) => (
                      <div key={i} className="flex items-center gap-2 text-sm text-zinc-300">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                        {feature}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </motion.div>
  );
}

function MetricCard({ label, value, icon }: { label: string; value: string; icon: React.ReactNode }) {
  return (
    <Card className="bg-zinc-900 border-zinc-800 p-4 flex items-center gap-4">
      <div className="w-12 h-12 rounded-xl bg-zinc-800 flex items-center justify-center shrink-0">
        {icon}
      </div>
      <div>
        <p className="text-xs text-zinc-500 uppercase font-bold tracking-wider">{label}</p>
        <p className="text-lg font-bold text-zinc-50">{value}</p>
      </div>
    </Card>
  );
}
