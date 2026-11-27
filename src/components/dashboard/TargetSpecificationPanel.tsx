// import React, { useState } from "react";
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";
// import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
// import { Button } from "@/components/ui/button";
// import {
//   Select,
//   SelectContent,
//   SelectItem,
//   SelectTrigger,
//   SelectValue,
// } from "@/components/ui/select";
// import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
// import { Badge } from "@/components/ui/badge";
// import { Progress } from "@/components/ui/progress";
// import {
//   Shield,
//   Globe,
//   Server,
//   Settings,
//   Database,
//   Network,
//   Lock,
//   Zap,
//   Eye,
//   Activity,
//   Brain,
//   Cpu,
//   Sparkles,
// } from "lucide-react";

// interface TargetSpecificationPanelProps {
//   onScanInitiate?: (targetData: {
//     targetType: string;
//     targetValue: string;
//     assessmentProfile: string;
//     configOptions: Record<string, any>;
//   }) => void;
// }

// const TargetSpecificationPanel = ({
//   onScanInitiate = () => {},
// }: TargetSpecificationPanelProps) => {
//   const [targetType, setTargetType] = useState("domain");
//   const [targetValue, setTargetValue] = useState("");
//   const [assessmentProfile, setAssessmentProfile] = useState("rapid");
//   const [configOptions, setConfigOptions] = useState<Record<string, any>>({
//     rapid: {
//       portScan: "top-100",
//       webScan: true,
//       sslScan: true,
//       aiAnalysis: "basic",
//       mlThreatDetection: true,
//       aiRiskScoring: true,
//       wafDetection: false,
//       advancedDnsRecon: false,
//       fullPortScan: false,
//       advancedBannerGrab: false,
//       cloudHardening: false,
//     },
//     comprehensive: {
//       portScan: "top-1000",
//       webScan: true,
//       sslScan: true,
//       vulnScan: true,
//       techFingerprint: true,
//       dnsRecon: true,
//       subdomainEnum: true,
//       webCrawling: true,
//       authTesting: true,
//       aiAnalysis: "advanced",
//       mlThreatDetection: true,
//       aiRiskScoring: true,
//       behavioralAnalysis: true,
//       aiRecommendations: true,
//       wafDetection: true,
//       advancedDnsRecon: true,
//       fullPortScan: false,
//       advancedBannerGrab: true,
//       cloudHardening: true,
//     },
//     fullPenTest: {
//       portScan: "all",
//       webScan: true,
//       sslScan: true,
//       vulnScan: true,
//       techFingerprint: true,
//       owaspScan: true,
//       exploitAnalysis: true,
//       riskAssessment: true,
//       dnsRecon: true,
//       subdomainEnum: true,
//       webCrawling: true,
//       authTesting: true,
//       businessLogicTesting: true,
//       sqlInjectionTesting: true,
//       xssTesting: true,
//       pathTraversalTesting: true,
//       realTimeUpdates: true,
//       databaseStorage: true,
//       apiIntegration: true,
//       aiAnalysis: "enterprise",
//       mlThreatDetection: true,
//       aiRiskScoring: true,
//       behavioralAnalysis: true,
//       aiRecommendations: true,
//       deepLearningAnalysis: true,
//       aiExploitPrediction: true,
//       neuralNetworkScanning: true,
//       wafDetection: true,
//       advancedDnsRecon: true,
//       fullPortScan: true,
//       advancedBannerGrab: true,
//       cloudHardening: true,
//     },
//   });

//   const handleTargetTypeChange = (value: string) => {
//     setTargetType(value);
//     setTargetValue("");
//   };

//   const handleAssessmentProfileChange = (value: string) => {
//     setAssessmentProfile(value);
//   };

//   const handleConfigOptionChange = (
//     profile: string,
//     option: string,
//     value: any,
//   ) => {
//     setConfigOptions({
//       ...configOptions,
//       [profile]: {
//         ...configOptions[profile],
//         [option]: value,
//       },
//     });
//   };

//  const handleScanInitiate = async () => {
//     // 1. फ्रंटएंड के UI को स्कैनिंग स्टेट में डालने के लिए पुराना फंक्शन
//     onScanInitiate({
//       targetType,
//       targetValue,
//       assessmentProfile,
//       configOptions: configOptions[assessmentProfile],
//     });

//     // 2. पायथन बैकएंड को असली रिक्वेस्ट भेजना
//     try {
//       console.log("Sending target to Python backend:", targetValue);
      
//       const response = await fetch("http://127.0.0", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify({
//           target: targetValue
//         }),
//       });

//       if (!response.ok) {
//         throw new Error(`Server error: ${response.status}`);
//       }

//       const data = await response.json();
//       console.log("Real Vulnerability Data Received:", data);
      
//       // आने वाले डेटा को डैशबोर्ड में दिखाने के लिए अलर्ट या स्टेट में सेव कर सकते हैं
//       alert("स्कैन पूरा हुआ! बैकएंड से डेटा मिल गया है। Console चेक करें।");
      
//     } catch (error) {
//       console.error("पायथन सर्वर से कनेक्ट करने में एरर आई:", error);
//     }
//   };

//   const getTargetPlaceholder = () => {
//     switch (targetType) {
//       case "ipv4":
//         return "192.168.1.1";
//       case "ipv6":
//         return "2001:0db8:85a3:0000:0000:8a2e:0370:7334";
//       case "domain":
//         return "example.com";
//       default:
//         return "Enter target";
//     }
//   };

//   return (
//     <Card className="w-full max-w-md scanner-card shadow-2xl border-2 border-emerald-500/20 relative overflow-hidden">
//       <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-cyan-500/5 pointer-events-none" />
//       <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-emerald-500 to-cyan-500" />
//       <CardHeader className="bg-gradient-to-r from-emerald-900/20 to-cyan-900/20 border-b border-slate-700/50 relative">
//         <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/10 to-cyan-500/10 blur-xl" />
//         <CardTitle className="flex items-center text-xl font-bold text-slate-100 relative z-10">
//           <div className="relative">
//             <Shield className="mr-3 h-6 w-6 text-emerald-400 floating" />
//             <div className="absolute inset-0 h-6 w-6 bg-emerald-400/20 rounded-full pulse-ring" />
//           </div>
//           <span className="modern-text text-emerald-600 dark:text-emerald-400">
//             VulnEdge Scanner
//           </span>
//         </CardTitle>
//         <div className="flex items-center gap-2 mt-3 relative z-10">
//           <Badge
//             variant="outline"
//             className="text-xs text-emerald-700 dark:text-emerald-400 border-emerald-500/50 bg-emerald-100/80 dark:bg-emerald-900/20 backdrop-blur-sm"
//           >
//             <Activity className="mr-1 h-3 w-3" />
//             Military-Grade
//           </Badge>
//           <Badge
//             variant="outline"
//             className="text-xs text-cyan-700 dark:text-cyan-400 border-cyan-500/50 bg-cyan-100/80 dark:bg-cyan-900/20 backdrop-blur-sm"
//           >
//             <Database className="mr-1 h-3 w-3" />
//             AI-Powered
//           </Badge>
//           <Badge
//             variant="outline"
//             className="text-xs text-purple-700 dark:text-purple-400 border-purple-500/50 bg-purple-100/80 dark:bg-purple-900/20 backdrop-blur-sm animate-pulse"
//           >
//             <Brain className="mr-1 h-3 w-3" />
//             AI-Enhanced
//           </Badge>
//         </div>
//       </CardHeader>
//       <CardContent className="pt-6 relative">
//         <div className="space-y-6">
//           <div className="space-y-4">
//             <Label className="text-sm font-medium text-emerald-700 dark:text-emerald-300 flex items-center">
//               <Eye className="mr-2 h-4 w-4" />
//               Target Classification
//             </Label>
//             <RadioGroup
//               value={targetType}
//               onValueChange={handleTargetTypeChange}
//               className="grid grid-cols-3 gap-3"
//             >
//               <div className="flex items-center space-x-2 p-3 rounded-lg glass-effect hover:bg-emerald-500/10 transition-all duration-300">
//                 <RadioGroupItem
//                   value="domain"
//                   id="domain"
//                   className="border-emerald-400"
//                 />
//                 <Label
//                   htmlFor="domain"
//                   className="cursor-pointer flex items-center text-emerald-700 dark:text-emerald-300 font-medium"
//                 >
//                   <Globe className="mr-2 h-4 w-4" /> Domain
//                 </Label>
//               </div>
//               <div className="flex items-center space-x-2 p-3 rounded-lg glass-effect hover:bg-cyan-500/10 transition-all duration-300">
//                 <RadioGroupItem
//                   value="ipv4"
//                   id="ipv4"
//                   className="border-cyan-400"
//                 />
//                 <Label
//                   htmlFor="ipv4"
//                   className="cursor-pointer flex items-center text-cyan-700 dark:text-cyan-300 font-medium"
//                 >
//                   <Server className="mr-2 h-4 w-4" /> IPv4
//                 </Label>
//               </div>
//               <div className="flex items-center space-x-2 p-3 rounded-lg glass-effect hover:bg-purple-500/10 transition-all duration-300">
//                 <RadioGroupItem
//                   value="ipv6"
//                   id="ipv6"
//                   className="border-purple-400"
//                 />
//                 <Label
//                   htmlFor="ipv6"
//                   className="cursor-pointer flex items-center text-purple-700 dark:text-purple-300 font-medium"
//                 >
//                   <Server className="mr-2 h-4 w-4" /> IPv6
//                 </Label>
//               </div>
//             </RadioGroup>
//           </div>

//           <div className="space-y-3">
//             <Label
//               htmlFor="target-input"
//               className="text-sm font-medium text-slate-700 dark:text-slate-200 flex items-center"
//             >
//               <Network className="mr-2 h-4 w-4 text-emerald-400" />
//               Target{" "}
//               {targetType === "domain"
//                 ? "Domain"
//                 : targetType === "ipv4"
//                   ? "IPv4 Address"
//                   : "IPv6 Address"}
//             </Label>
//             <div className="relative">
//               <Input
//                 id="target-input"
//                 placeholder={getTargetPlaceholder()}
//                 value={targetValue}
//                 onChange={(e) => setTargetValue(e.target.value)}
//                 className="bg-white/90 dark:bg-slate-800/50 border-slate-300 dark:border-slate-600 text-slate-900 dark:text-slate-100 placeholder:text-slate-500 dark:placeholder:text-slate-400 focus:border-emerald-500 focus:ring-emerald-500/20 backdrop-blur-sm transition-all duration-300 pl-10"
//               />
//               <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
//                 {targetType === "domain" ? (
//                   <Globe className="h-4 w-4 text-emerald-400" />
//                 ) : (
//                   <Server className="h-4 w-4 text-cyan-400" />
//                 )}
//               </div>
//               {targetValue && (
//                 <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
//                   <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
//                 </div>
//               )}
//             </div>
//           </div>

//           <div className="space-y-4">
//             <Label className="text-sm font-medium">Assessment Profile</Label>
//             <Select
//               value={assessmentProfile}
//               onValueChange={handleAssessmentProfileChange}
//             >
//               <SelectTrigger className="w-full">
//                 <SelectValue placeholder="Select profile" />
//               </SelectTrigger>
//               <SelectContent>
//                 <SelectItem value="rapid">Rapid Assessment</SelectItem>
//                 <SelectItem value="comprehensive">
//                   Comprehensive Audit
//                 </SelectItem>
//                 <SelectItem value="fullPenTest">
//                   Full Penetration Test
//                 </SelectItem>
//               </SelectContent>
//             </Select>
//           </div>

//           <Tabs
//             value={assessmentProfile}
//             onValueChange={handleAssessmentProfileChange}
//             className="w-full"
//           >
//             <TabsList className="grid w-full grid-cols-3">
//               <TabsTrigger value="rapid">Rapid</TabsTrigger>
//               <TabsTrigger value="comprehensive">Comprehensive</TabsTrigger>
//               <TabsTrigger value="fullPenTest">Full Pen Test</TabsTrigger>
//             </TabsList>

//             <TabsContent value="rapid" className="space-y-4 pt-4">
//               <div className="bg-slate-800/50 p-4 rounded-lg border border-slate-700">
//                 <div className="flex items-center gap-2 mb-3">
//                   <Zap className="h-4 w-4 text-yellow-400" />
//                   <span className="text-sm font-medium text-slate-200">
//                     Quick Assessment Features
//                   </span>
//                 </div>
//                 <div className="space-y-3">
//                   <div className="space-y-2">
//                     <Label className="text-sm font-medium text-slate-300">
//                       Port Scan Range
//                     </Label>
//                     <Select
//                       value={configOptions.rapid.portScan}
//                       onValueChange={(value) =>
//                         handleConfigOptionChange("rapid", "portScan", value)
//                       }
//                     >
//                       <SelectTrigger className="bg-slate-700 border-slate-600">
//                         <SelectValue />
//                       </SelectTrigger>
//                       <SelectContent>
//                         <SelectItem value="top-100">Top 100 Ports</SelectItem>
//                         <SelectItem value="top-1000">Top 1000 Ports</SelectItem>
//                         <SelectItem value="common">Common Ports</SelectItem>
//                       </SelectContent>
//                     </Select>
//                   </div>
//                   <div className="grid grid-cols-2 gap-2 text-xs">
//                     <div className="flex items-center gap-1 text-emerald-400">
//                       <Network className="h-3 w-3" />
//                       <span>Basic Port Scan</span>
//                     </div>
//                     <div className="flex items-center gap-1 text-emerald-400">
//                       <Globe className="h-3 w-3" />
//                       <span>Web Scanning</span>
//                     </div>
//                     <div className="flex items-center gap-1 text-emerald-400">
//                       <Lock className="h-3 w-3" />
//                       <span>SSL/TLS Check</span>
//                     </div>
//                     <div className="flex items-center gap-1 text-emerald-400">
//                       <Brain className="h-3 w-3" />
//                       <span>AI Basic Analysis</span>
//                     </div>
//                     <div className="flex items-center gap-1 text-slate-400">
//                       <Shield className="h-3 w-3" />
//                       <span>Basic WAF Detection</span>
//                     </div>
//                     <div className="flex items-center gap-1 text-slate-400">
//                       <Globe className="h-3 w-3" />
//                       <span>Standard DNS Lookup</span>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </TabsContent>

//             <TabsContent value="comprehensive" className="space-y-4 pt-4">
//               <div className="bg-slate-800/50 p-4 rounded-lg border border-slate-700">
//                 <div className="flex items-center gap-2 mb-3">
//                   <Eye className="h-4 w-4 text-blue-400" />
//                   <span className="text-sm font-medium text-slate-200">
//                     Comprehensive Audit Features
//                   </span>
//                 </div>
//                 <div className="space-y-3">
//                   <div className="space-y-2">
//                     <Label className="text-sm font-medium text-slate-300">
//                       Port Scan Range
//                     </Label>
//                     <Select
//                       value={configOptions.comprehensive.portScan}
//                       onValueChange={(value) =>
//                         handleConfigOptionChange(
//                           "comprehensive",
//                           "portScan",
//                           value,
//                         )
//                       }
//                     >
//                       <SelectTrigger className="bg-slate-700 border-slate-600">
//                         <SelectValue />
//                       </SelectTrigger>
//                       <SelectContent>
//                         <SelectItem value="top-100">Top 100 Ports</SelectItem>
//                         <SelectItem value="top-1000">Top 1000 Ports</SelectItem>
//                         <SelectItem value="all">All Ports</SelectItem>
//                       </SelectContent>
//                     </Select>
//                   </div>
//                   <div className="grid grid-cols-2 gap-2 text-xs">
//                     <div className="flex items-center gap-1 text-emerald-400">
//                       <Network className="h-3 w-3" />
//                       <span>Full Port Scan</span>
//                     </div>
//                     <div className="flex items-center gap-1 text-emerald-400">
//                       <Globe className="h-3 w-3" />
//                       <span>DNS Reconnaissance</span>
//                     </div>
//                     <div className="flex items-center gap-1 text-emerald-400">
//                       <Server className="h-3 w-3" />
//                       <span>Tech Fingerprinting</span>
//                     </div>
//                     <div className="flex items-center gap-1 text-emerald-400">
//                       <Database className="h-3 w-3" />
//                       <span>Vulnerability Scan</span>
//                     </div>
//                     <div className="flex items-center gap-1 text-emerald-400">
//                       <Lock className="h-3 w-3" />
//                       <span>Auth Testing</span>
//                     </div>
//                     <div className="flex items-center gap-1 text-emerald-400">
//                       <Activity className="h-3 w-3" />
//                       <span>Web Crawling</span>
//                     </div>
//                     <div className="flex items-center gap-1 text-emerald-400">
//                       <Brain className="h-3 w-3" />
//                       <span>AI Advanced Analysis</span>
//                     </div>
//                     <div className="flex items-center gap-1 text-emerald-400">
//                       <Sparkles className="h-3 w-3" />
//                       <span>ML Threat Detection</span>
//                     </div>
//                     <div className="flex items-center gap-1 text-emerald-400">
//                       <Shield className="h-3 w-3" />
//                       <span>Advanced WAF Detection</span>
//                     </div>
//                     <div className="flex items-center gap-1 text-emerald-400">
//                       <Globe className="h-3 w-3" />
//                       <span>Advanced DNS Recon</span>
//                     </div>
//                     <div className="flex items-center gap-1 text-emerald-400">
//                       <Server className="h-3 w-3" />
//                       <span>Advanced Banner Grab</span>
//                     </div>
//                     <div className="flex items-center gap-1 text-emerald-400">
//                       <Database className="h-3 w-3" />
//                       <span>Cloud Hardening Check</span>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </TabsContent>

//             <TabsContent value="fullPenTest" className="space-y-4 pt-4">
//               <div className="bg-gradient-to-br from-red-900/20 to-purple-900/20 p-4 rounded-lg border border-red-800/30">
//                 <div className="flex items-center gap-2 mb-3">
//                   <Shield className="h-4 w-4 text-red-400" />
//                   <span className="text-sm font-medium text-slate-200">
//                     Full Penetration Test Suite
//                   </span>
//                 </div>
//                 <div className="space-y-3">
//                   <div className="space-y-2">
//                     <Label className="text-sm font-medium text-slate-300">
//                       OWASP Scan Depth
//                     </Label>
//                     <Select
//                       value={
//                         configOptions.fullPenTest.owaspScan ? "full" : "basic"
//                       }
//                       onValueChange={(value) =>
//                         handleConfigOptionChange(
//                           "fullPenTest",
//                           "owaspScan",
//                           value === "full",
//                         )
//                       }
//                     >
//                       <SelectTrigger className="bg-slate-700 border-slate-600">
//                         <SelectValue />
//                       </SelectTrigger>
//                       <SelectContent>
//                         <SelectItem value="basic">Basic (Top 5)</SelectItem>
//                         <SelectItem value="full">Full (Top 10)</SelectItem>
//                       </SelectContent>
//                     </Select>
//                   </div>
//                   <div className="grid grid-cols-2 gap-1 text-xs">
//                     <div className="flex items-center gap-1 text-emerald-400">
//                       <span>✓ SQL Injection Testing</span>
//                     </div>
//                     <div className="flex items-center gap-1 text-emerald-400">
//                       <span>✓ XSS Testing</span>
//                     </div>
//                     <div className="flex items-center gap-1 text-emerald-400">
//                       <span>✓ Path Traversal</span>
//                     </div>
//                     <div className="flex items-center gap-1 text-emerald-400">
//                       <span>✓ Business Logic</span>
//                     </div>
//                     <div className="flex items-center gap-1 text-emerald-400">
//                       <span>✓ Real-time Updates</span>
//                     </div>
//                     <div className="flex items-center gap-1 text-emerald-400">
//                       <span>✓ REST API</span>
//                     </div>
//                     <div className="flex items-center gap-1 text-emerald-400">
//                       <span>✓ AI Enterprise Analysis</span>
//                     </div>
//                     <div className="flex items-center gap-1 text-emerald-400">
//                       <span>✓ Neural Network Scanning</span>
//                     </div>
//                     <div className="flex items-center gap-1 text-emerald-400">
//                       <span>✓ Deep Learning Analysis</span>
//                     </div>
//                     <div className="flex items-center gap-1 text-emerald-400">
//                       <span>✓ AI Exploit Prediction</span>
//                     </div>
//                     <div className="flex items-center gap-1 text-emerald-400">
//                       <span>✓ WebSocket Support</span>
//                     </div>
//                     <div className="flex items-center gap-1 text-emerald-400">
//                       <span>✓ Risk Assessment</span>
//                     </div>
//                     <div className="flex items-center gap-1 text-emerald-400">
//                       <span>✓ Advanced WAF/Firewall Detection</span>
//                     </div>
//                     <div className="flex items-center gap-1 text-emerald-400">
//                       <span>✓ Full Port Scanning (65535)</span>
//                     </div>
//                     <div className="flex items-center gap-1 text-emerald-400">
//                       <span>✓ Advanced DNS Reconnaissance</span>
//                     </div>
//                     <div className="flex items-center gap-1 text-emerald-400">
//                       <span>✓ Advanced Banner Grabbing</span>
//                     </div>
//                     <div className="flex items-center gap-1 text-emerald-400">
//                       <span>✓ Cloud Hardening Assessment</span>
//                     </div>
//                     <div className="flex items-center gap-1 text-emerald-400">
//                       <span>✓ Infrastructure Security Analysis</span>
//                     </div>
//                   </div>
//                   <div className="mt-3 p-2 bg-amber-900/20 border border-amber-700/30 rounded">
//                     <p className="text-xs text-amber-300">
//                       <Shield className="inline h-3 w-3 mr-1" />
//                       Protected against private IP scanning
//                     </p>
//                   </div>
//                 </div>
//               </div>
//             </TabsContent>
//           </Tabs>

//           <div className="space-y-3">
//             <div className="flex items-center justify-between text-xs text-slate-400">
//               <span>Scan Features:</span>
//               <span className="text-emerald-400">
//                 {assessmentProfile === "rapid"
//                   ? "6"
//                   : assessmentProfile === "comprehensive"
//                     ? "12"
//                     : "18"}{" "}
//                 modules
//               </span>
//             </div>
//             <Progress
//               value={
//                 assessmentProfile === "rapid"
//                   ? 33
//                   : assessmentProfile === "comprehensive"
//                     ? 66
//                     : 100
//               }
//               className="h-2"
//             />
//             <Button
//               onClick={handleScanInitiate}
//               variant="scanner"
//               size="lg"
//               className="w-full relative overflow-hidden group"
//               disabled={!targetValue.trim()}
//             >
//               <div className="absolute inset-0 bg-gradient-to-r from-emerald-600 to-cyan-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
//               <div className="relative z-10 flex items-center justify-center">
//                 <Shield className="mr-3 h-6 w-6" />
//                 <span className="font-bold text-lg">INITIATE ELITE SCAN</span>
//                 <Zap className="ml-3 h-6 w-6" />
//               </div>
//               {!targetValue.trim() && (
//                 <div className="absolute inset-0 bg-slate-700/50 backdrop-blur-sm" />
//               )}
//             </Button>
//             <div className="grid grid-cols-3 gap-2 text-xs text-center">
//               <div className="text-slate-400">
//                 <Database className="h-3 w-3 mx-auto mb-1" />
//                 <span>SQLite DB</span>
//               </div>
//               <div className="text-slate-400">
//                 <Activity className="h-3 w-3 mx-auto mb-1" />
//                 <span>Real-time</span>
//               </div>
//               <div className="text-slate-400">
//                 <Network className="h-3 w-3 mx-auto mb-1" />
//                 <span>REST API</span>
//               </div>
//             </div>
//           </div>
//         </div>
//       </CardContent>
//     </Card>
//   );
// };

// export default TargetSpecificationPanel;
import React, { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Shield,
  Globe,
  Server,
  Cpu,
  Zap,
  CheckCircle2,
  Lock,
  Activity,
  Database,
  Play,
} from "lucide-react";

interface TargetSpecificationPanelProps {
  onScanInitiate: (targetData: {
    targetType: string;
    targetValue: string;
    assessmentProfile: string;
    configOptions: Record<string, any>;
  }) => void;
}

const TargetSpecificationPanel: React.FC<TargetSpecificationPanelProps> = ({
  onScanInitiate,
}) => {
  const [targetType, setTargetType] = useState<string>("domain");
  const [targetValue, setTargetValue] = useState<string>("");
  const [assessmentProfile, setAssessmentProfile] = useState<string>("rapid");
  const [portRange, setPortRange] = useState<string>("top100");
  const [authHeader, setAuthHeader] = useState<string>("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onScanInitiate({
      targetType,
      targetValue,
      assessmentProfile,
      configOptions: {
        portRange,
        authHeader,
      },
    });
  };

  return (
    <Card className="border-slate-800 bg-[#0b1322] text-slate-100 overflow-hidden shadow-xl">
      <div className="bg-gradient-to-r from-[#0a2540] to-[#0e7490] px-5 py-4 border-b border-cyan-500/20">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-lg bg-slate-950/50 border border-cyan-400/30">
            <Shield className="h-5 w-5 text-cyan-300" />
          </div>
          <div>
            <h2 className="text-sm font-bold text-white tracking-tight">
              CyberDNA Scanner
            </h2>
            <p className="text-[11px] text-cyan-100/80">
              Attack Surface &amp; Telemetry Engine
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5 mt-3">
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-mono bg-slate-950/60 text-emerald-300 border border-emerald-400/30">
            <Zap className="w-2.5 h-2.5" /> Enterprise-Grade
          </span>
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-mono bg-slate-950/60 text-cyan-200 border border-cyan-400/30">
            <Cpu className="w-2.5 h-2.5" /> AI-Powered
          </span>
        </div>
      </div>

      <CardContent className="p-5">
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Target Classification */}
          <div>
            <label className="flex items-center gap-1.5 text-xs font-semibold text-slate-300 mb-2">
              <Globe className="w-3.5 h-3.5 text-cyan-400" />
              Target Classification
            </label>
            <div className="grid grid-cols-3 gap-2">
              {[
                { id: "domain", label: "Domain" },
                { id: "ipv4", label: "IPv4" },
                { id: "ipv6", label: "IPv6" },
              ].map((type) => {
                const active = targetType === type.id;
                return (
                  <button
                    key={type.id}
                    type="button"
                    onClick={() => setTargetType(type.id)}
                    className={`h-9 px-2.5 rounded-lg text-xs font-semibold border transition-colors ${
                      active
                        ? "bg-[#0284c7] text-white border-[#0284c7]"
                        : "bg-[#050a14] text-slate-300 border-slate-800 hover:border-slate-700"
                    }`}
                  >
                    {type.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Target Input */}
          <div>
            <label className="flex items-center gap-1.5 text-xs font-semibold text-slate-300 mb-1.5">
              <Server className="w-3.5 h-3.5 text-cyan-400" />
              {targetType === "domain"
                ? "Target Domain"
                : targetType === "ipv4"
                  ? "Target IPv4 Address"
                  : "Target IPv6 Address"}
            </label>
            <input
              type="text"
              value={targetValue}
              onChange={(e) => setTargetValue(e.target.value)}
              placeholder={
                targetType === "domain"
                  ? "example.com"
                  : targetType === "ipv4"
                    ? "192.168.1.1"
                    : "2001:db8::1"
              }
              required
              className="w-full h-9 px-3.5 rounded-lg bg-[#050a14] border border-slate-700 text-xs font-mono text-white placeholder:text-slate-500 focus:outline-none focus:border-[#0284c7]"
            />
          </div>

          {/* Assessment Profile */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">
              Assessment Profile
            </label>
            <select
              value={assessmentProfile}
              onChange={(e) => setAssessmentProfile(e.target.value)}
              className="w-full h-9 px-3 rounded-lg bg-[#050a14] border border-slate-700 text-xs font-medium text-white focus:outline-none focus:border-[#0284c7]"
            >
              <option value="rapid">Rapid Assessment (Headers &amp; TLS)</option>
              <option value="comprehensive">
                Comprehensive Audit (Cookies &amp; Policies)
              </option>
              <option value="fullPenTest">
                Full MXDR Deep Audit (CORS &amp; Disclosure)
              </option>
            </select>

            <div className="grid grid-cols-3 gap-1.5 mt-2 p-1 rounded-lg bg-[#050a14] border border-slate-800">
              {[
                { id: "rapid", label: "Rapid" },
                { id: "comprehensive", label: "Deep" },
                { id: "fullPenTest", label: "Full Audit" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setAssessmentProfile(tab.id)}
                  className={`h-8 rounded-md text-[11px] font-semibold transition-colors ${
                    assessmentProfile === tab.id
                      ? "bg-[#0284c7] text-white"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Assessment Modules */}
          <div className="p-3.5 rounded-xl bg-[#050a14] border border-slate-800 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-200 flex items-center gap-1.5">
                <Lock className="w-3.5 h-3.5 text-cyan-400" />
                Assessment Modules
              </span>
              <span className="text-[11px] font-mono font-semibold text-emerald-400">
                6 active
              </span>
            </div>

            <div>
              <label className="block text-[11px] text-slate-400 mb-1">
                Port Verification Scope
              </label>
              <select
                value={portRange}
                onChange={(e) => setPortRange(e.target.value)}
                className="w-full h-9 px-2.5 rounded-md bg-[#0b1322] border border-slate-700 text-xs text-slate-200"
              >
                <option value="web">Standard Web Ports (80, 443, 8443)</option>
                <option value="top100">Top 100 Enterprise Ports</option>
                <option value="custom">Full Service Profile</option>
              </select>
            </div>

            <div className="grid grid-cols-2 gap-1.5 text-[11px] text-slate-400 pt-1">
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3 h-3 text-emerald-400 flex-shrink-0" />
                <span>TCP Port Probe</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3 h-3 text-emerald-400 flex-shrink-0" />
                <span>HTTP Headers</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3 h-3 text-emerald-400 flex-shrink-0" />
                <span>SSL/TLS Chain</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3 h-3 text-emerald-400 flex-shrink-0" />
                <span>Cloud AI Patch</span>
              </div>
            </div>
          </div>

          {/* Optional Auth Header */}
          <div>
            <label className="block text-[11px] text-slate-400 mb-1">
              Optional Authorization Header
            </label>
            <input
              type="text"
              value={authHeader}
              onChange={(e) => setAuthHeader(e.target.value)}
              placeholder="Bearer <token> (optional)"
              className="w-full h-9 px-3 rounded-lg bg-[#050a14] border border-slate-700 text-xs font-mono text-slate-200 placeholder:text-slate-500 focus:outline-none focus:border-[#0284c7]"
            />
          </div>

          {/* Primary Action Button */}
          <Button
            type="submit"
            className="w-full h-10 bg-[#0284c7] hover:bg-[#0369a1] text-white text-xs font-bold uppercase tracking-wider shadow-md flex items-center justify-center gap-2"
          >
            <Play className="w-3.5 h-3.5 fill-current" />
            Initiate CyberDNA Scan
          </Button>

          {/* Footer Telemetry Status */}
          <div className="pt-2 border-t border-slate-800 flex items-center justify-between text-[11px] text-slate-400 font-mono">
            <span className="inline-flex items-center gap-1">
              <Database className="w-3 h-3 text-cyan-400" /> Audit Log
            </span>
            <span className="inline-flex items-center gap-1 text-emerald-400">
              <Activity className="w-3 h-3" /> Real-time
            </span>
            <span>REST API</span>
          </div>
        </form>
      </CardContent>
    </Card>
  );
};

export default TargetSpecificationPanel;