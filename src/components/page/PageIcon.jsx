import {
  Brain, Sparkles, Bot, Workflow, LineChart, Eye, Database, Users, Boxes, Cloud,
  GraduationCap, ShieldCheck, Compass, Network, Handshake, Gauge, Cpu, Layers,
  Search, PenLine, Lightbulb, FileText, BookOpen, MonitorPlay, PlayCircle,
  Newspaper, Library, LayoutGrid, Mail, Briefcase, Building2, Car, Factory,
  Landmark, HeartPulse, ShoppingBag, Flame, Scale, Target, Rocket, Settings,
  GitBranch, Lock, Activity, TrendingUp, Zap, BarChart3, Layers3, Plug, Clock,
  CheckCircle2, Cog, Server, Blocks, Wand2, LineChart as Chart, CircuitBoard,
  Fingerprint, Globe, Workflow as FlowKanban, Repeat, Sliders, Boxes as BoxesIcon,
  ArrowRight, ArrowUpRight, Calendar, MapPin, Phone, MailOpen, Send, Quote,
  Headset, Users as UsersIcon, Star, Award, MapPinned, Linkedin, Github, Twitter,
} from "lucide-react";

const MAP = {
  Brain, Sparkles, Bot, Workflow, LineChart, Eye, Database, Users, Boxes, Cloud,
  GraduationCap, ShieldCheck, Compass, Network, Handshake, Gauge, Cpu, Layers,
  Search, PenLine, Lightbulb, FileText, BookOpen, MonitorPlay, PlayCircle,
  Newspaper, Library, LayoutGrid, Mail, Briefcase, Building2, Car, Factory,
  Landmark, HeartPulse, ShoppingBag, Flame, Scale, Target, Rocket, Settings,
  GitBranch, Lock, Activity, TrendingUp, Zap, BarChart3, Layers3, Plug, Clock,
  CheckCircle2, Cog, Server, Blocks, Wand2, Chart, CircuitBoard, Fingerprint,
  Globe, FlowKanban, Repeat, Sliders, BoxesIcon, ArrowRight, ArrowUpRight,
  Calendar, MapPin, Phone, MailOpen, Send, Quote,
  Headset, UsersIcon, Star, Award, MapPinned, Linkedin, Github, Twitter,
};

export default function PageIcon({ name, className = "h-5 w-5" }) {
  const Cmp = MAP[name] || Sparkles;
  return <Cmp className={className} strokeWidth={1.75} />;
}