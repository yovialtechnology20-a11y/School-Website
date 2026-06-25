import { useState, useEffect, useRef } from 'react';
import {
  Menu,
  X,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  Phone,
  Mail,
  MapPin,
  Clock,
  Facebook,
  Twitter,
  Linkedin,
  Instagram,
  Youtube,
  Play,
  Quote,
  Star,
  Calendar,
  Award,
  Users,
  BookOpen,
  GraduationCap,
  Building,
  Microscope,
  Laptop,
  Cpu,
  Settings,
  Wrench,
  Zap,
  Radio,
  Briefcase,
  TrendingUp,
  Globe,
  Heart,
  Target,
  Eye,
  Lightbulb,
  Shield,
  BookMarked,
  Send,
  ArrowRight,
  CheckCircle,
  Download,
  FileText,
  Bus,
  Utensils,
  BedDouble,
  Stethoscope,
  Wifi,
  Camera,
  Trophy,
  Medal,
  UserCheck,
  FlaskConical,
  Bot,
  Library,
  LightbulbIcon,
} from 'lucide-react';

// Types
interface NavItem {
  label: string;
  href: string;
  children?: NavItem[];
}

interface StatItem {
  value: string;
  suffix?: string;
  label: string;
  icon: React.ReactNode;
}

interface Department {
  name: string;
  icon: React.ReactNode;
  faculty: number;
  labs: number;
  research: number;
  placement: number;
  description: string;
}

interface Faculty {
  name: string;
  designation: string;
  qualification: string;
  experience: string;
  image: string;
  department: string;
}

interface Testimonial {
  name: string;
  course: string;
  year: string;
  rating: number;
  image: string;
  quote: string;
}

interface Event {
  title: string;
  date: string;
  time: string;
  type: string;
  description: string;
}

interface FAQItem {
  question: string;
  answer: string;
  category: string;
}

// Data
const navItems: NavItem[] = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Admissions', href: '#admissions' },
  { label: 'Academics', href: '#academics' },
  {
    label: 'Departments',
    href: '#departments',
    children: [
      { label: 'Computer Science', href: '#cs' },
      { label: 'Engineering', href: '#eng' },
      { label: 'Business', href: '#business' },
      { label: 'Arts & Science', href: '#arts' },
    ],
  },
  { label: 'Faculty', href: '#faculty' },
  { label: 'Campus Life', href: '#campus-life' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Events', href: '#events' },
  { label: 'Placements', href: '#placements' },
  { label: 'Contact', href: '#contact' },
];

const stats: StatItem[] = [
  { value: '5000', suffix: '+', label: 'Students', icon: <Users className="w-6 h-6" /> },
  { value: '300', suffix: '+', label: 'Faculty Members', icon: <GraduationCap className="w-6 h-6" /> },
  { value: '25', suffix: '+', label: 'Years of Excellence', icon: <Award className="w-6 h-6" /> },
  { value: '100', suffix: '%', label: 'Digital Campus', icon: <Laptop className="w-6 h-6" /> },
  { value: '98', suffix: '%', label: 'Placement Success', icon: <TrendingUp className="w-6 h-6" /> },
  { value: '50', suffix: '+', label: 'Awards & Achievements', icon: <Trophy className="w-6 h-6" /> },
];

const academicPrograms = [
  {
    title: 'Pre Primary',
    icon: <Heart className="w-8 h-8" />,
    description: 'Nurturing foundation for young learners through play-based learning and cognitive development.',
    features: ['Play Group', 'Nursery', 'LKG', 'UKG'],
    image: 'https://images.pexels.com/photos/326082/pexels-photo-326082.jpeg?auto=compress&cs=tinysrgb&w=400',
  },
  {
    title: 'Primary School',
    icon: <BookOpen className="w-8 h-8" />,
    description: 'Building strong academic foundations with focus on holistic development and creativity.',
    features: ['Grade 1-5', 'Activity Based Learning', 'Sports Integration', 'Language Skills'],
    image: 'https://images.pexels.com/photos/207692/pexels-photo-207692.jpeg?auto=compress&cs=tinysrgb&w=400',
  },
  {
    title: 'High School',
    icon: <GraduationCap className="w-8 h-8" />,
    description: 'Comprehensive curriculum preparing students for higher education and competitive exams.',
    features: ['Grade 6-10', 'CBSE/State Board', 'Science Labs', 'Career Guidance'],
    image: 'https://images.pexels.com/photos/5212345/pexels-photo-5212345.jpeg?auto=compress&cs=tinysrgb&w=400',
  },
  {
    title: 'Intermediate',
    icon: <BookMarked className="w-8 h-8" />,
    description: 'Specialized streams with expert faculty for MPC, BiPC, CEC, and MEC courses.',
    features: ['MPC/BiPC', 'CEC/MEC', 'IIT/JEE Coaching', 'NEET Preparation'],
    image: 'https://images.pexels.com/photos/1438072/pexels-photo-1438072.jpeg?auto=compress&cs=tinysrgb&w=400',
  },
  {
    title: 'Undergraduate',
    icon: <Building className="w-8 h-8" />,
    description: 'Industry-relevant degree programs with internships and practical training.',
    features: ['B.Tech', 'B.Sc', 'B.Com', 'BBA'],
    image: 'https://images.pexels.com/photos/1595385/pexels-photo-1595385.jpeg?auto=compress&cs=tinysrgb&w=400',
  },
  {
    title: 'Postgraduate',
    icon: <Microscope className="w-8 h-8" />,
    description: 'Advanced research programs with state-of-the-art labs and expert mentorship.',
    features: ['M.Tech', 'M.Sc', 'MBA', 'MCA'],
    image: 'https://images.pexels.com/photos/228057/pexels-photo-228057.jpeg?auto=compress&cs=tinysrgb&w=400',
  },
];

const departments: Department[] = [
  { name: 'Computer Science', icon: <Laptop className="w-6 h-6" />, faculty: 45, labs: 12, research: 28, placement: 95, description: 'Advanced computing and software development' },
  { name: 'Artificial Intelligence', icon: <Cpu className="w-6 h-6" />, faculty: 25, labs: 8, research: 35, placement: 98, description: 'Machine learning and AI solutions' },
  { name: 'Data Science', icon: <TrendingUp className="w-6 h-6" />, faculty: 22, labs: 6, research: 30, placement: 96, description: 'Big data analytics and insights' },
  { name: 'Information Technology', icon: <Globe className="w-6 h-6" />, faculty: 38, labs: 10, research: 20, placement: 92, description: 'Network systems and IT infrastructure' },
  { name: 'Mechanical Engineering', icon: <Settings className="w-6 h-6" />, faculty: 40, labs: 15, research: 25, placement: 88, description: 'Design and manufacturing systems' },
  { name: 'Civil Engineering', icon: <Building className="w-6 h-6" />, faculty: 35, labs: 12, research: 18, placement: 85, description: 'Construction and infrastructure' },
  { name: 'Electrical Engineering', icon: <Zap className="w-6 h-6" />, faculty: 32, labs: 10, research: 22, placement: 90, description: 'Power systems and electronics' },
  { name: 'Electronics', icon: <Radio className="w-6 h-6" />, faculty: 28, labs: 8, research: 24, placement: 91, description: 'Electronic devices and communication' },
  { name: 'Business Administration', icon: <Briefcase className="w-6 h-6" />, faculty: 30, labs: 4, research: 15, placement: 89, description: 'Management and entrepreneurship' },
  { name: 'Commerce', icon: <FileText className="w-6 h-6" />, faculty: 25, labs: 2, research: 12, placement: 82, description: 'Accounting and finance' },
  { name: 'Arts', icon: <Lightbulb className="w-6 h-6" />, faculty: 35, labs: 3, research: 20, placement: 78, description: 'Humanities and social sciences' },
  { name: 'Science', icon: <FlaskConical className="w-6 h-6" />, faculty: 42, labs: 18, research: 40, placement: 87, description: 'Pure and applied sciences' },
];

const facultyMembers: Faculty[] = [
  { name: 'Dr. Robert Anderson', designation: 'Principal', qualification: 'Ph.D. in Education', experience: '25 years', image: 'https://images.pexels.com/photos/2379005/pexels-photo-2379005.jpeg?auto=compress&cs=tinysrgb&w=200', department: 'Administration' },
  { name: 'Dr. Sarah Mitchell', designation: 'Vice Principal', qualification: 'Ph.D. in Physics', experience: '20 years', image: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=200', department: 'Science' },
  { name: 'Prof. James Wilson', designation: 'HOD - Computer Science', qualification: 'Ph.D. in Computer Science', experience: '18 years', image: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=200', department: 'Computer Science' },
  { name: 'Dr. Emily Chen', designation: 'HOD - Mathematics', qualification: 'Ph.D. in Mathematics', experience: '15 years', image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=200', department: 'Mathematics' },
  { name: 'Prof. Michael Brown', designation: 'HOD - Physics', qualification: 'Ph.D. in Physics', experience: '22 years', image: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=200', department: 'Physics' },
  { name: 'Dr. Lisa Johnson', designation: 'HOD - English', qualification: 'Ph.D. in English Literature', experience: '17 years', image: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=200', department: 'English' },
  { name: 'Prof. David Lee', designation: 'HOD - Chemistry', qualification: 'Ph.D. in Chemistry', experience: '19 years', image: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=200', department: 'Chemistry' },
  { name: 'Dr. Maria Garcia', designation: 'HOD - Biology', qualification: 'Ph.D. in Biotechnology', experience: '14 years', image: 'https://images.pexels.com/photos/1181695/pexels-photo-1181695.jpeg?auto=compress&cs=tinysrgb&w=200', department: 'Biology' },
];

const campusFeatures = [
  { icon: <Laptop className="w-8 h-8" />, title: 'Smart Classrooms', description: 'Interactive displays and digital learning tools' },
  { icon: <Cpu className="w-8 h-8" />, title: 'Computer Labs', description: '500+ workstations with latest software' },
  { icon: <Library className="w-8 h-8" />, title: 'Digital Library', description: '50,000+ ebooks and journals' },
  { icon: <LightbulbIcon className="w-8 h-8" />, title: 'Innovation Center', description: 'Makerspace and prototyping lab' },
  { icon: <Bot className="w-8 h-8" />, title: 'AI Lab', description: 'Advanced AI and ML research facility' },
  { icon: <Settings className="w-8 h-8" />, title: 'Robotics Lab', description: 'Industrial robot training systems' },
  { icon: <Award className="w-8 h-8" />, title: 'Sports Complex', description: 'Olympic-size pool and stadiums' },
  { icon: <Utensils className="w-8 h-8" />, title: 'Cafeteria', description: 'Hygienic multi-cuisine food court' },
  { icon: <BedDouble className="w-8 h-8" />, title: 'Hostel', description: 'AC and non-AC accommodation' },
  { icon: <Bus className="w-8 h-8" />, title: 'Transport', description: '50+ buses covering entire city' },
  { icon: <Stethoscope className="w-8 h-8" />, title: 'Medical Center', description: '24/7 healthcare facility' },
  { icon: <Wifi className="w-8 h-8" />, title: 'WiFi Campus', description: 'High-speed internet everywhere' },
];

const achievements = [
  { label: 'University Rank Holders', value: '150', icon: <Medal className="w-6 h-6" /> },
  { label: 'Gold Medalists', value: '85', icon: <Trophy className="w-6 h-6" /> },
  { label: 'Campus Placements', value: '5000', suffix: '+', icon: <UserCheck className="w-6 h-6" /> },
  { label: 'Research Papers', value: '200', suffix: '+', icon: <BookOpen className="w-6 h-6" /> },
  { label: 'International Collaborations', value: '25', icon: <Globe className="w-6 h-6" /> },
  { label: 'Student Clubs', value: '40', suffix: '+', icon: <Users className="w-6 h-6" /> },
  { label: 'Sports Championships', value: '50', suffix: '+', icon: <Trophy className="w-6 h-6" /> },
];

const recruiters = [
  'Google', 'Microsoft', 'Amazon', 'Infosys', 'TCS', 'Wipro', 'Deloitte', 'Accenture', 'IBM', 'Capgemini'
];

const galleryImages = [
  { src: 'https://images.pexels.com/photos/207692/pexels-photo-207692.jpeg?auto=compress&cs=tinysrgb&w=600', category: 'Campus', title: 'Main Building' },
  { src: 'https://images.pexels.com/photos/256232/pexels-photo-256232.jpeg?auto=compress&cs=tinysrgb&w=600', category: 'Library', title: 'Central Library' },
  { src: 'https://images.pexels.com/photos/228057/pexels-photo-228057.jpeg?auto=compress&cs=tinysrgb&w=600', category: 'Labs', title: 'Science Lab' },
  { src: 'https://images.pexels.com/photos/1595385/pexels-photo-1595385.jpeg?auto=compress&cs=tinysrgb&w=600', category: 'Campus', title: 'Campus View' },
  { src: 'https://images.pexels.com/photos/1426346/pexels-photo-1426346.jpeg?auto=compress&cs=tinysrgb&w=600', category: 'Sports', title: 'Sports Complex' },
  { src: 'https://images.pexels.com/photos/326082/pexels-photo-326082.jpeg?auto=compress&cs=tinysrgb&w=600', category: 'Events', title: 'Annual Day' },
  { src: 'https://images.pexels.com/photos/5212345/pexels-photo-5212345.jpeg?auto=compress&cs=tinysrgb&w=600', category: 'Campus', title: 'Main Entrance' },
  { src: 'https://images.pexels.com/photos/1438072/pexels-photo-1438072.jpeg?auto=compress&cs=tinysrgb&w=600', category: 'Events', title: 'Graduation Day' },
];

const testimonials: Testimonial[] = [
  { name: 'Priya Sharma', course: 'B.Tech Computer Science', year: '2023', rating: 5, image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=100', quote: 'Apex International gave me the perfect foundation for my career. The faculty mentorship and industry exposure helped me land my dream job at Google.' },
  { name: 'Rahul Kumar', course: 'MBA', year: '2022', rating: 5, image: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=100', quote: 'The practical learning approach and leadership training transformed my career. I am now leading a team at Amazon, thanks to the skills I developed here.' },
  { name: 'Aisha Patel', course: 'B.Sc Biotechnology', year: '2023', rating: 5, image: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=100', quote: 'The research facilities and supportive professors made my academic journey exceptional. I published my first research paper in my final year!' },
  { name: 'Vikram Singh', course: 'M.Tech AI', year: '2022', rating: 5, image: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=100', quote: 'The AI lab and industry partnerships provided hands-on experience with cutting-edge technology. Now working at Microsoft Research.' },
];

const events: Event[] = [
  { title: 'Annual Day Celebration', date: 'March 15, 2026', time: '10:00 AM', type: 'Cultural', description: 'Annual cultural extravaganza featuring performances from all departments' },
  { title: 'Tech Fest 2026', date: 'April 20-22, 2026', time: '9:00 AM', type: 'Technical', description: 'Three-day tech festival with hackathons, workshops, and competitions' },
  { title: 'Sports Meet', date: 'February 10-12, 2026', time: '8:00 AM', type: 'Sports', description: 'Inter-department sports championship' },
  { title: 'Industry Connect', date: 'January 25, 2026', time: '2:00 PM', type: 'Career', description: 'Networking event with top recruiters and industry leaders' },
  { title: 'Science Exhibition', date: 'May 5, 2026', time: '10:00 AM', type: 'Academic', description: 'Showcase of student innovations and research projects' },
  { title: 'Alumni Meet', date: 'December 20, 2025', time: '6:00 PM', type: 'Networking', description: 'Reunion of alumni across generations' },
];

const faqs: FAQItem[] = [
  { question: 'What is the admission process?', answer: 'The admission process includes online application, entrance test (if applicable), personal interview, and document verification. Applications open in January each year.', category: 'Admissions' },
  { question: 'What are the eligibility criteria?', answer: 'Eligibility varies by program. For UG programs, minimum 60% in 10+2 is required. For PG programs, minimum 55% in graduation is required. Specific criteria may vary by department.', category: 'Admissions' },
  { question: 'Is hostel accommodation available?', answer: 'Yes, we have separate hostel facilities for boys and girls with AC and non-AC options. All hostels have 24/7 security, WiFi, and study rooms.', category: 'Hostel' },
  { question: 'What is the placement record?', answer: 'We have a 98% placement rate with top recruiters like Google, Microsoft, Amazon, and Infosys. Average package is 8 LPA with highest package of 45 LPA.', category: 'Placements' },
  { question: 'Are scholarships available?', answer: 'Yes, we offer merit scholarships, sports scholarships, and need-based financial aid. Scholarships cover up to 100% of tuition fees for eligible students.', category: 'Scholarships' },
  { question: 'Is transport facility available?', answer: 'Yes, we operate 50+ buses covering all major areas of the city. Transport fees are additional to tuition fees.', category: 'Transport' },
  { question: 'What is the fee structure?', answer: 'Fee structure varies by program. UG programs range from 80,000 - 2,00,000 per year. PG programs range from 1,00,000 - 3,00,000 per year. Detailed fee structure is available in the admission brochure.', category: 'Fee' },
  { question: 'Are there extracurricular activities?', answer: 'Yes, we have 40+ student clubs covering sports, arts, technology, and social causes. Students are encouraged to participate in inter-college competitions.', category: 'Activities' },
];

// Components
const Counter = ({ end, suffix = '' }: { end: number; suffix?: string }) => {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    let start = 0;
    const duration = 2000;
    const increment = end / (duration / 16);

    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [isVisible, end]);

  return (
    <span ref={ref}>
      {count.toLocaleString()}{suffix}
    </span>
  );
};

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);
  const [activeGalleryCategory, setActiveGalleryCategory] = useState('All');
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const filteredGallery = activeGalleryCategory === 'All'
    ? galleryImages
    : galleryImages.filter(img => img.category === activeGalleryCategory);

  const galleryCategories = ['All', ...Array.from(new Set(galleryImages.map(img => img.category)))];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-lg shadow-lg py-2'
            : 'bg-transparent py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <a href="#home" className="flex items-center space-x-3">
              <div className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 ${
                isScrolled ? 'bg-primary-500' : 'bg-white/20 backdrop-blur-sm'
              }`}>
                <GraduationCap className={`w-7 h-7 ${isScrolled ? 'text-white' : 'text-white'}`} />
              </div>
              <div className="hidden sm:block">
                <h1 className={`font-display text-xl font-bold ${isScrolled ? 'text-primary-500' : 'text-white'}`}>
                  Apex International
                </h1>
                <p className={`text-xs ${isScrolled ? 'text-gray-500' : 'text-white/80'}`}>
                  School & College
                </p>
              </div>
            </a>

            {/* Desktop Navigation */}
            <div className="hidden xl:flex items-center space-x-1">
              {navItems.map((item) => (
                <div
                  key={item.label}
                  className="relative group"
                  onMouseEnter={() => setActiveDropdown(item.label)}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <a
                    href={item.href}
                    className={`px-3 py-2 text-sm font-medium rounded-lg transition-all duration-300 flex items-center gap-1 ${
                      isScrolled
                        ? 'text-gray-700 hover:text-primary-500 hover:bg-gray-100'
                        : 'text-white/90 hover:text-white hover:bg-white/10'
                    }`}
                  >
                    {item.label}
                    {item.children && (
                      <ChevronDown className="w-4 h-4 transition-transform group-hover:rotate-180" />
                    )}
                  </a>
                  {item.children && activeDropdown === item.label && (
                    <div className="absolute top-full left-0 mt-1 w-56 bg-white rounded-xl shadow-xl py-2 animate-fade-in">
                      {item.children.map((child) => (
                        <a
                          key={child.label}
                          href={child.href}
                          className="block px-4 py-2 text-sm text-gray-700 hover:text-primary-500 hover:bg-gray-50 transition-colors"
                        >
                          {child.label}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="hidden xl:flex items-center space-x-3">
              <a href="#contact" className={`${isScrolled ? 'btn-secondary' : 'bg-white/20 backdrop-blur-sm text-white border-white/30 hover:bg-white hover:text-primary-500'} px-4 py-2 text-sm`}>
                Contact
              </a>
              <a href="#admissions" className="btn-primary text-sm">
                Apply Now
              </a>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className={`xl:hidden p-2 rounded-lg transition-colors ${
                isScrolled ? 'text-gray-700 hover:bg-gray-100' : 'text-white hover:bg-white/10'
              }`}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="xl:hidden bg-white border-t animate-fade-in">
            <div className="px-4 py-3 space-y-1">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setIsMenuOpen(false)}
                  className="block px-3 py-2 text-gray-700 hover:text-primary-500 hover:bg-gray-50 rounded-lg transition-colors"
                >
                  {item.label}
                </a>
              ))}
              <div className="pt-3 flex space-x-3">
                <a href="#contact" className="btn-secondary flex-1 text-center">Contact</a>
                <a href="#admissions" className="btn-primary flex-1 text-center">Apply Now</a>
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section
        id="home"
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
      >
        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('https://images.pexels.com/photos/207692/pexels-photo-207692.jpeg?auto=compress&cs=tinysrgb&w=1920&q=80')`,
          }}
        />
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary-900/90 via-primary-800/85 to-primary-900/90" />

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="space-y-8">
            <div className="inline-flex items-center px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full border border-white/20 animate-fade-in">
              <Award className="w-5 h-5 text-gold-400 mr-2" />
              <span className="text-white/90 text-sm font-medium">25+ Years of Academic Excellence</span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight animate-fade-in-up">
              Empowering Minds.<br />
              <span className="text-gradient">Inspiring Futures.</span>
            </h1>

            <p className="max-w-3xl mx-auto text-lg sm:text-xl text-white/80 leading-relaxed animate-fade-in-up animate-delay-100">
              Providing world-class education that nurtures creativity, leadership, innovation, and lifelong learning in a safe and inspiring environment.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up animate-delay-200">
              <a href="#admissions" className="btn-gold text-lg px-8 py-4">
                Apply for Admission
                <ChevronRight className="w-5 h-5 ml-2" />
              </a>
              <button className="group flex items-center gap-3 text-white hover:text-gold-400 transition-colors">
                <div className="w-14 h-14 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Play className="w-6 h-6 ml-1" />
                </div>
                <span className="font-medium">Explore Campus</span>
              </button>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-float">
          <div className="w-8 h-12 rounded-full border-2 border-white/30 flex items-start justify-center p-2">
            <div className="w-1.5 h-3 bg-white/50 rounded-full animate-pulse" />
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="relative -mt-16 z-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="glass-card grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 p-6 md:p-8">
            {stats.map((stat, index) => (
              <div
                key={stat.label}
                className="text-center p-4 animate-fade-in-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary-50 text-primary-500 mb-3">
                  {stat.icon}
                </div>
                <div className="font-display text-2xl md:text-3xl font-bold text-primary-500">
                  <Counter end={parseInt(stat.value)} suffix={stat.suffix} />
                </div>
                <p className="text-gray-600 text-sm mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="section-padding">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Content */}
            <div className="space-y-6">
              <div className="inline-flex items-center px-4 py-2 bg-primary-50 rounded-full">
                <span className="text-primary-600 font-medium text-sm">About Our Institution</span>
              </div>

              <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900">
                Shaping Tomorrow's <span className="text-gradient">Leaders</span> Today
              </h2>

              <p className="text-gray-600 text-lg leading-relaxed">
                Founded in 2001, Apex International School & College has grown from a small institution to one of the most respected educational establishments in the region. Our commitment to academic excellence, combined with holistic development, has produced leaders who excel in every field.
              </p>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="glass-card p-4 card-hover">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-10 h-10 rounded-full bg-primary-50 flex items-center justify-center">
                      <Target className="w-5 h-5 text-primary-500" />
                    </div>
                    <h3 className="font-display font-semibold text-gray-900">Our Mission</h3>
                  </div>
                  <p className="text-gray-600 text-sm">To provide transformative education that empowers students to become responsible global citizens.</p>
                </div>
                <div className="glass-card p-4 card-hover">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-10 h-10 rounded-full bg-gold-50 flex items-center justify-center">
                      <Eye className="w-5 h-5 text-gold-500" />
                    </div>
                    <h3 className="font-display font-semibold text-gray-900">Our Vision</h3>
                  </div>
                  <p className="text-gray-600 text-sm">To be a premier institution recognized globally for innovation in education and research excellence.</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <div className="flex items-center gap-2 px-4 py-2 bg-gray-100 rounded-full text-sm text-gray-600">
                  <Shield className="w-4 h-4 text-primary-500" />
                  Safe Environment
                </div>
                <div className="flex items-center gap-2 px-4 py-2 bg-gray-100 rounded-full text-sm text-gray-600">
                  <Lightbulb className="w-4 h-4 text-gold-500" />
                  Innovation Focus
                </div>
                <div className="flex items-center gap-2 px-4 py-2 bg-gray-100 rounded-full text-sm text-gray-600">
                  <Users className="w-4 h-4 text-primary-500" />
                  Diverse Community
                </div>
              </div>
            </div>

            {/* Image Grid */}
            <div className="relative">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-4">
                  <div className="rounded-2xl overflow-hidden shadow-card card-hover">
                    <img
                      src="https://images.pexels.com/photos/5212345/pexels-photo-5212345.jpeg?auto=compress&cs=tinysrgb&w=400"
                      alt="Campus"
                      className="w-full h-48 object-cover"
                    />
                  </div>
                  <div className="rounded-2xl overflow-hidden shadow-card card-hover">
                    <img
                      src="https://images.pexels.com/photos/256232/pexels-photo-256232.jpeg?auto=compress&cs=tinysrgb&w=400"
                      alt="Library"
                      className="w-full h-64 object-cover"
                    />
                  </div>
                </div>
                <div className="space-y-4 pt-8">
                  <div className="rounded-2xl overflow-hidden shadow-card card-hover">
                    <img
                      src="https://images.pexels.com/photos/228057/pexels-photo-228057.jpeg?auto=compress&cs=tinysrgb&w=400"
                      alt="Lab"
                      className="w-full h-64 object-cover"
                    />
                  </div>
                  <div className="rounded-2xl overflow-hidden shadow-card card-hover">
                    <img
                      src="https://images.pexels.com/photos/1438072/pexels-photo-1438072.jpeg?auto=compress&cs=tinysrgb&w=400"
                      alt="Graduation"
                      className="w-full h-48 object-cover"
                    />
                  </div>
                </div>
              </div>
              {/* Floating Card */}
              <div className="absolute -bottom-6 -left-6 glass-card p-4 shadow-glass-lg animate-float">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-gold-100 flex items-center justify-center">
                    <Award className="w-6 h-6 text-gold-500" />
                  </div>
                  <div>
                    <p className="font-display font-bold text-gray-900">NAAC A+ Accredited</p>
                    <p className="text-sm text-gray-600">Quality Education Assured</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Principal's Message */}
          <div className="mt-20 glass-card p-8 md:p-12">
            <div className="grid lg:grid-cols-3 gap-8">
              <div className="lg:col-span-1">
                <div className="relative">
                  <img
                    src="https://images.pexels.com/photos/2379005/pexels-photo-2379005.jpeg?auto=compress&cs=tinysrgb&w=400"
                    alt="Principal"
                    className="w-full max-w-xs mx-auto rounded-2xl shadow-card"
                  />
                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 glass-card px-4 py-2">
                    <p className="font-display font-semibold text-gray-900 text-sm">Dr. Robert Anderson</p>
                    <p className="text-xs text-gray-600">Principal</p>
                  </div>
                </div>
              </div>
              <div className="lg:col-span-2 flex flex-col justify-center">
                <Quote className="w-12 h-12 text-primary-200 mb-4" />
                <blockquote className="text-lg md:text-xl text-gray-700 italic leading-relaxed mb-6">
                  "At Apex International, we believe every student has unique potential waiting to be discovered. Our mission is to create an environment where curiosity thrives, creativity flourishes, and character is built. We don't just teach subjects; we nurture thinkers, innovators, and leaders who will shape the future."
                </blockquote>
                <div className="flex items-center gap-4">
                  <div className="h-px flex-1 bg-primary-200" />
                  <p className="text-primary-500 font-medium">Principal's Message</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Academic Programs */}
      <section id="academics" className="section-padding bg-gradient-to-br from-gray-50 to-primary-50/30">
        <div className="container-custom">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center px-4 py-2 bg-primary-50 rounded-full mb-4">
              <span className="text-primary-600 font-medium text-sm">Academic Programs</span>
            </div>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Comprehensive <span className="text-gradient">Education</span> for Every Stage
            </h2>
            <p className="text-gray-600 text-lg">
              From early childhood to postgraduate studies, we offer programs that build knowledge, skills, and character.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {academicPrograms.map((program, index) => (
              <div
                key={program.title}
                className="group glass-card overflow-hidden card-hover"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={program.image}
                    alt={program.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                  <div className="absolute bottom-4 left-4">
                    <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white">
                      {program.icon}
                    </div>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-display text-xl font-bold text-gray-900 mb-2">{program.title}</h3>
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">{program.description}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {program.features.map((feature) => (
                      <span key={feature} className="text-xs px-2 py-1 bg-primary-50 text-primary-600 rounded-full">
                        {feature}
                      </span>
                    ))}
                  </div>
                  <button className="flex items-center text-primary-500 font-medium text-sm hover:text-primary-600 transition-colors group/btn">
                    Learn More
                    <ArrowRight className="w-4 h-4 ml-2 group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Departments */}
      <section id="departments" className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center px-4 py-2 bg-primary-50 rounded-full mb-4">
              <span className="text-primary-600 font-medium text-sm">Our Departments</span>
            </div>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              World-Class <span className="text-gradient">Departments</span>
            </h2>
            <p className="text-gray-600 text-lg">
              Explore our diverse departments, each equipped with modern facilities and expert faculty.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {departments.map((dept, index) => (
              <div
                key={dept.name}
                className="glass-card p-5 card-hover group"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-lg bg-primary-50 flex items-center justify-center text-primary-500 group-hover:bg-primary-500 group-hover:text-white transition-colors">
                    {dept.icon}
                  </div>
                  <h3 className="font-display font-semibold text-gray-900">{dept.name}</h3>
                </div>
                <p className="text-gray-600 text-sm mb-4">{dept.description}</p>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="flex items-center gap-1 text-gray-500">
                    <Users className="w-3.5 h-3.5" />
                    {dept.faculty} Faculty
                  </div>
                  <div className="flex items-center gap-1 text-gray-500">
                    <Microscope className="w-3.5 h-3.5" />
                    {dept.labs} Labs
                  </div>
                  <div className="flex items-center gap-1 text-gray-500">
                    <BookOpen className="w-3.5 h-3.5" />
                    {dept.research} Research
                  </div>
                  <div className="flex items-center gap-1 text-primary-500 font-medium">
                    <TrendingUp className="w-3.5 h-3.5" />
                    {dept.placement}% Placed
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Faculty Section */}
      <section id="faculty" className="section-padding bg-gradient-to-br from-primary-500 to-primary-700">
        <div className="container-custom">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full border border-white/20 mb-4">
              <span className="text-white font-medium text-sm">Our Faculty</span>
            </div>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
              Meet Our <span className="text-gold-400">Expert</span> Faculty
            </h2>
            <p className="text-white/80 text-lg">
              Learn from industry experts and renowned academicians who bring real-world experience to the classroom.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {facultyMembers.map((faculty, index) => (
              <div
                key={faculty.name}
                className="glass-card-dark p-6 text-center card-hover"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="w-24 h-24 mx-auto rounded-full overflow-hidden mb-4 border-4 border-white/20">
                  <img
                    src={faculty.image}
                    alt={faculty.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="font-display font-semibold text-white mb-1">{faculty.name}</h3>
                <p className="text-gold-300 text-sm mb-2">{faculty.designation}</p>
                <p className="text-white/70 text-xs mb-3">{faculty.qualification}</p>
                <div className="flex items-center justify-center gap-3">
                  <span className="text-xs px-2 py-1 bg-white/10 rounded-full text-white/80">
                    {faculty.experience}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Campus Features */}
      <section id="campus-life" className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center px-4 py-2 bg-primary-50 rounded-full mb-4">
              <span className="text-primary-600 font-medium text-sm">Campus Life</span>
            </div>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              World-Class <span className="text-gradient">Campus</span> Facilities
            </h2>
            <p className="text-gray-600 text-lg">
              Experience a modern campus equipped with everything you need for academic excellence and personal growth.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {campusFeatures.map((feature, index) => (
              <div
                key={feature.title}
                className="glass-card p-6 text-center card-hover group"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <div className="w-16 h-16 mx-auto rounded-2xl bg-primary-50 flex items-center justify-center text-primary-500 mb-4 group-hover:bg-primary-500 group-hover:text-white transition-colors">
                  {feature.icon}
                </div>
                <h3 className="font-display font-semibold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600 text-sm">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="py-16 bg-gradient-to-r from-gold-500 to-gold-600">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">
              Our Achievements
            </h2>
            <p className="text-white/80">Excellence recognized across generations</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
            {achievements.map((item, index) => (
              <div
                key={item.label}
                className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center border border-white/20"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="w-10 h-10 mx-auto rounded-full bg-white/20 flex items-center justify-center text-white mb-3">
                  {item.icon}
                </div>
                <div className="font-display text-2xl font-bold text-white">
                  <Counter end={parseInt(item.value)} suffix={item.suffix} />
                </div>
                <p className="text-white/80 text-xs mt-1">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Admissions */}
      <section id="admissions" className="section-padding bg-gradient-to-br from-gray-50 to-primary-50/30">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center px-4 py-2 bg-primary-50 rounded-full mb-4">
                <span className="text-primary-600 font-medium text-sm">Admissions 2026-27</span>
              </div>
              <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
                Begin Your Journey <span className="text-gradient">Here</span>
              </h2>
              <p className="text-gray-600 text-lg mb-8">
                Join a community of achievers. Our admission process is designed to identify potential and nurture talent.
              </p>

              <div className="space-y-4 mb-8">
                {[
                  'Online Application Submission',
                  'Entrance Test / Interview',
                  'Document Verification',
                  'Fee Payment & Enrollment',
                ].map((step, index) => (
                  <div key={step} className="flex items-center gap-4 group">
                    <div className="w-10 h-10 rounded-full bg-primary-500 text-white flex items-center justify-center font-display font-bold shrink-0 group-hover:bg-gold-500 transition-colors">
                      {index + 1}
                    </div>
                    <span className="text-gray-700">{step}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-4">
                <a href="#contact" className="btn-primary">
                  Apply Now
                  <ChevronRight className="w-5 h-5 ml-2" />
                </a>
                <button className="btn-secondary">
                  <Download className="w-5 h-5 mr-2" />
                  Download Brochure
                </button>
              </div>
            </div>

            {/* Admission Form */}
            <div className="glass-card p-6 md:p-8 shadow-glass-lg">
              <h3 className="font-display text-2xl font-bold text-gray-900 mb-6">
                Start Your Application
              </h3>
              <form className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">First Name</label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 outline-none transition-all"
                      placeholder="Enter first name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Last Name</label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 outline-none transition-all"
                      placeholder="Enter last name"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                  <input
                    type="email"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 outline-none transition-all"
                    placeholder="Enter email address"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                  <input
                    type="tel"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 outline-none transition-all"
                    placeholder="Enter phone number"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Program</label>
                  <select className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 outline-none transition-all bg-white">
                    <option>Select a program</option>
                    <option>Pre Primary</option>
                    <option>Primary School</option>
                    <option>High School</option>
                    <option>Intermediate - MPC</option>
                    <option>Intermediate - BiPC</option>
                    <option>Undergraduate - B.Tech</option>
                    <option>Undergraduate - B.Sc</option>
                    <option>Undergraduate - BBA</option>
                    <option>Postgraduate - M.Tech</option>
                    <option>Postgraduate - MBA</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Message (Optional)</label>
                  <textarea
                    rows={3}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 outline-none transition-all resize-none"
                    placeholder="Any specific questions or requirements"
                  />
                </div>
                <button type="submit" className="w-full btn-primary py-4">
                  Submit Application
                  <Send className="w-5 h-5 ml-2" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Placements */}
      <section id="placements" className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center px-4 py-2 bg-primary-50 rounded-full mb-4">
              <span className="text-primary-600 font-medium text-sm">Placements</span>
            </div>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Our Students <span className="text-gradient">Succeed</span>
            </h2>
            <p className="text-gray-600 text-lg">
              Exceptional placement record with top global companies recruiting our graduates.
            </p>
          </div>

          {/* Placement Stats */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            <div className="glass-card p-6 text-center">
              <div className="font-display text-4xl font-bold text-primary-500 mb-2">45 LPA</div>
              <p className="text-gray-600 text-sm">Highest Package</p>
            </div>
            <div className="glass-card p-6 text-center">
              <div className="font-display text-4xl font-bold text-primary-500 mb-2">8 LPA</div>
              <p className="text-gray-600 text-sm">Average Package</p>
            </div>
            <div className="glass-card p-6 text-center">
              <div className="font-display text-4xl font-bold text-primary-500 mb-2">98%</div>
              <p className="text-gray-600 text-sm">Placement Rate</p>
            </div>
            <div className="glass-card p-6 text-center">
              <div className="font-display text-4xl font-bold text-primary-500 mb-2">500+</div>
              <p className="text-gray-600 text-sm">Recruiters</p>
            </div>
          </div>

          {/* Top Recruiters */}
          <h3 className="font-display text-xl font-semibold text-gray-900 text-center mb-8">
            Our Top Recruiters
          </h3>
          <div className="flex flex-wrap items-center justify-center gap-6 md:gap-10">
            {recruiters.map((company) => (
              <div
                key={company}
                className="w-28 h-16 rounded-xl bg-gray-50 flex items-center justify-center text-gray-400 font-medium hover:bg-primary-50 hover:text-primary-500 transition-colors"
              >
                {company}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section id="gallery" className="section-padding bg-gradient-to-br from-gray-50 to-primary-50/30">
        <div className="container-custom">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center px-4 py-2 bg-primary-50 rounded-full mb-4">
              <span className="text-primary-600 font-medium text-sm">Gallery</span>
            </div>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Campus <span className="text-gradient">Gallery</span>
            </h2>
            <p className="text-gray-600 text-lg">
              Take a virtual tour of our beautiful campus and vibrant student life.
            </p>
          </div>

          {/* Filter */}
          <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
            {galleryCategories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveGalleryCategory(category)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  activeGalleryCategory === category
                    ? 'bg-primary-500 text-white'
                    : 'bg-white text-gray-600 hover:bg-gray-100'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Gallery Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {filteredGallery.map((image, index) => (
              <div
                key={image.title}
                className="relative group overflow-hidden rounded-2xl cursor-pointer"
                onClick={() => setLightboxImage(image.src)}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <img
                  src={image.src}
                  alt={image.title}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="absolute bottom-4 left-4 text-white">
                    <p className="font-display font-semibold">{image.title}</p>
                    <p className="text-sm text-white/80">{image.category}</p>
                  </div>
                </div>
                <div className="absolute top-4 right-4 w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <Camera className="w-5 h-5 text-white" />
                </div>
              </div>
            ))}
          </div>

          {/* Lightbox */}
          {lightboxImage && (
            <div
              className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
              onClick={() => setLightboxImage(null)}
            >
              <button className="absolute top-6 right-6 text-white hover:text-gray-300">
                <X className="w-8 h-8" />
              </button>
              <img
                src={lightboxImage.replace('w=600', 'w=1200')}
                alt="Gallery"
                className="max-w-full max-h-[90vh] rounded-2xl"
              />
            </div>
          )}
        </div>
      </section>

      {/* Events */}
      <section id="events" className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center px-4 py-2 bg-primary-50 rounded-full mb-4">
              <span className="text-primary-600 font-medium text-sm">Events & News</span>
            </div>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Upcoming <span className="text-gradient">Events</span>
            </h2>
            <p className="text-gray-600 text-lg">
              Stay connected with our vibrant campus community events and activities.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {events.map((event, index) => (
              <div
                key={event.title}
                className="glass-card overflow-hidden card-hover group"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="bg-primary-500 text-white px-3 py-1.5 rounded-lg text-sm font-medium">
                      {event.type}
                    </div>
                    <Calendar className="w-5 h-5 text-gray-400" />
                  </div>
                  <h3 className="font-display text-lg font-semibold text-gray-900 mb-2 group-hover:text-primary-500 transition-colors">
                    {event.title}
                  </h3>
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">{event.description}</p>
                  <div className="flex items-center justify-between text-sm text-gray-500">
                    <span>{event.date}</span>
                    <span>{event.time}</span>
                  </div>
                </div>
                <div className="px-6 pb-6">
                  <button className="w-full py-2 bg-gray-50 text-primary-500 rounded-lg font-medium text-sm hover:bg-primary-50 transition-colors">
                    Register Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-padding bg-gradient-to-br from-primary-500 to-primary-700">
        <div className="container-custom">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full border border-white/20 mb-4">
              <span className="text-white font-medium text-sm">Student Stories</span>
            </div>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
              What Our <span className="text-gold-400">Alumni</span> Say
            </h2>
            <p className="text-white/80 text-lg">
              Success stories from our graduates who are making a difference globally.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {testimonials.map((testimonial, index) => (
              <div
                key={testimonial.name}
                className="glass-card-dark p-6 animate-fade-in-up"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                <div className="flex items-center gap-3 mb-4">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover border-2 border-white/20"
                  />
                  <div>
                    <p className="font-display font-semibold text-white">{testimonial.name}</p>
                    <p className="text-white/60 text-xs">{testimonial.course}</p>
                  </div>
                </div>
                <div className="flex gap-1 mb-3">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-gold-400 fill-gold-400" />
                  ))}
                </div>
                <p className="text-white/80 text-sm italic leading-relaxed">"{testimonial.quote}"</p>
                <p className="text-white/40 text-xs mt-3">{testimonial.year} Graduate</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center px-4 py-2 bg-primary-50 rounded-full mb-4">
              <span className="text-primary-600 font-medium text-sm">FAQ's</span>
            </div>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Frequently Asked <span className="text-gradient">Questions</span>
            </h2>
            <p className="text-gray-600 text-lg">
              Find answers to common questions about admissions, programs, and campus life.
            </p>
          </div>

          <div className="max-w-3xl mx-auto space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="glass-card overflow-hidden"
              >
                <button
                  onClick={() => setExpandedFaq(expandedFaq === index ? null : index)}
                  className="w-full px-6 py-4 flex items-center justify-between text-left"
                >
                  <span className="font-medium text-gray-900 pr-4">{faq.question}</span>
                  {expandedFaq === index ? (
                    <ChevronUp className="w-5 h-5 text-primary-500 shrink-0" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-gray-400 shrink-0" />
                  )}
                </button>
                {expandedFaq === index && (
                  <div className="px-6 pb-4 text-gray-600 text-sm leading-relaxed animate-fade-in">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="section-padding bg-gradient-to-br from-gray-50 to-primary-50/30">
        <div className="container-custom">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center px-4 py-2 bg-primary-50 rounded-full mb-4">
              <span className="text-primary-600 font-medium text-sm">Contact Us</span>
            </div>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Get in <span className="text-gradient">Touch</span>
            </h2>
            <p className="text-gray-600 text-lg">
              We would love to hear from you. Reach out to us with any questions.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div className="space-y-6">
              <div className="glass-card p-6 flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary-100 flex items-center justify-center text-primary-500 shrink-0">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-display font-semibold text-gray-900 mb-1">Campus Address</h3>
                  <p className="text-gray-600 text-sm">
                    Apex International School & College<br />
                    Knowledge Park, Education City<br />
                    Hyderabad, Telangana 500081
                  </p>
                </div>
              </div>

              <div className="glass-card p-6 flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary-100 flex items-center justify-center text-primary-500 shrink-0">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-display font-semibold text-gray-900 mb-1">Phone Numbers</h3>
                  <p className="text-gray-600 text-sm">
                    Admissions: +91 40 2345 6789<br />
                    General Inquiries: +91 40 2345 6790
                  </p>
                </div>
              </div>

              <div className="glass-card p-6 flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary-100 flex items-center justify-center text-primary-500 shrink-0">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-display font-semibold text-gray-900 mb-1">Email</h3>
                  <p className="text-gray-600 text-sm">
                    admissions@apexinternational.edu<br />
                    info@apexinternational.edu
                  </p>
                </div>
              </div>

              <div className="glass-card p-6 flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary-100 flex items-center justify-center text-primary-500 shrink-0">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-display font-semibold text-gray-900 mb-1">Office Hours</h3>
                  <p className="text-gray-600 text-sm">
                    Monday - Friday: 8:00 AM - 5:00 PM<br />
                    Saturday: 9:00 AM - 1:00 PM
                  </p>
                </div>
              </div>

              {/* Social Media */}
              <div className="flex items-center gap-3 pt-4">
                <span className="text-sm text-gray-600">Follow us:</span>
                {[
                  { icon: <Facebook className="w-5 h-5" />, label: 'Facebook' },
                  { icon: <Twitter className="w-5 h-5" />, label: 'Twitter' },
                  { icon: <Linkedin className="w-5 h-5" />, label: 'LinkedIn' },
                  { icon: <Instagram className="w-5 h-5" />, label: 'Instagram' },
                  { icon: <Youtube className="w-5 h-5" />, label: 'YouTube' },
                ].map(({ icon, label }) => (
                  <a
                    key={label}
                    href="#"
                    className="w-10 h-10 rounded-full bg-white shadow-card flex items-center justify-center text-gray-500 hover:text-primary-500 hover:shadow-card-hover transition-all"
                    aria-label={label}
                  >
                    {icon}
                  </a>
                ))}
              </div>
            </div>

            {/* Contact Form */}
            <div className="glass-card p-6 md:p-8 shadow-glass-lg">
              <h3 className="font-display text-2xl font-bold text-gray-900 mb-6">
                Send us a Message
              </h3>
              <form className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Your Name</label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 outline-none transition-all"
                      placeholder="Enter your name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                    <input
                      type="email"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 outline-none transition-all"
                      placeholder="Enter email address"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                  <input
                    type="tel"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 outline-none transition-all"
                    placeholder="Enter phone number"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Subject</label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 outline-none transition-all"
                    placeholder="What is this about?"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
                  <textarea
                    rows={4}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 outline-none transition-all resize-none"
                    placeholder="Your message..."
                  />
                </div>
                <button type="submit" className="w-full btn-primary py-4">
                  Send Message
                  <Send className="w-5 h-5 ml-2" />
                </button>
              </form>
            </div>
          </div>

          {/* Map */}
          <div className="mt-12 rounded-2xl overflow-hidden shadow-card h-80 bg-gray-100 flex items-center justify-center">
            <div className="text-center text-gray-500">
              <MapPin className="w-12 h-12 mx-auto mb-2 text-primary-300" />
              <p className="font-medium">Interactive Map</p>
              <p className="text-sm">Apex International School & College, Knowledge Park</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white">
        <div className="container-custom py-16">
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-8">
            {/* About */}
            <div className="lg:col-span-2">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-full bg-primary-500 flex items-center justify-center">
                  <GraduationCap className="w-7 h-7" />
                </div>
                <div>
                  <h3 className="font-display text-xl font-bold">Apex International</h3>
                  <p className="text-gray-400 text-sm">School & College</p>
                </div>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed mb-6">
                Apex International School & College is committed to providing world-class education that nurtures creativity, leadership, innovation, and lifelong learning in a safe and inspiring environment.
              </p>
              <div className="flex gap-3">
                {[Facebook, Twitter, Linkedin, Instagram, Youtube].map((Icon, i) => (
                  <a
                    key={i}
                    href="#"
                    className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center text-gray-400 hover:bg-primary-500 hover:text-white transition-all"
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-display font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm">
                {['About Us', 'Admissions', 'Academics', 'Faculty', 'Campus Life', 'Gallery'].map((link) => (
                  <li key={link}>
                    <a href="#" className="text-gray-400 hover:text-white transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Academics */}
            <div>
              <h4 className="font-display font-semibold mb-4">Academics</h4>
              <ul className="space-y-2 text-sm">
                {['Pre Primary', 'Primary School', 'High School', 'Intermediate', 'Undergraduate', 'Postgraduate'].map((link) => (
                  <li key={link}>
                    <a href="#" className="text-gray-400 hover:text-white transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Resources */}
            <div>
              <h4 className="font-display font-semibold mb-4">Resources</h4>
              <ul className="space-y-2 text-sm">
                {['Student Portal', 'Library', 'Career Services', 'Financial Aid', 'Transport', 'Hostel'].map((link) => (
                  <li key={link}>
                    <a href="#" className="text-gray-400 hover:text-white transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Newsletter */}
          <div className="mt-12 p-6 bg-gray-800 rounded-2xl">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <div>
                <h4 className="font-display font-semibold text-lg mb-1">Subscribe to our Newsletter</h4>
                <p className="text-gray-400 text-sm">Stay updated with our latest news and events.</p>
              </div>
              <div className="flex gap-2 w-full md:w-auto">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 md:w-64 px-4 py-3 rounded-xl bg-gray-700 border border-gray-600 text-white placeholder-gray-400 focus:border-primary-500 outline-none"
                />
                <button className="btn-primary">Subscribe</button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800">
          <div className="container-custom py-6">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-400">
              <p>© 2026 Apex International School & College. All rights reserved.</p>
              <div className="flex items-center gap-6">
                <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                <a href="#" className="hover:text-white transition-colors">Terms & Conditions</a>
                <a href="#" className="hover:text-white transition-colors">Sitemap</a>
              </div>
            </div>
            <p className="text-center text-xs text-gray-500 mt-4">
              Website Designed & Developed by Yovial Technologies
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
