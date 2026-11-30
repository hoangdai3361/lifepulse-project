import type { LifeState, LocalizedText, MajorId } from '../types';

export interface MajorDefinition {
  id: MajorId;
  name: LocalizedText;
  description: LocalizedText;
  annualTuition: number; // USD
  minSmarts: number;
}

export interface CareerLevel {
  title: LocalizedText;
  usSalary: number; // USD
  vnSalary: number; // USD
  minTenureYears: number; // 2 - 4 years required in this rank before next promotion
  isCeoLevel?: boolean;
  isPresidentLevel?: boolean;
}

export interface CareerTrack {
  id: string;
  category: LocalizedText;
  requiredMajor: MajorId | null;
  requiresAnyDegree?: boolean;
  scoutOnly?: boolean;
  minSmarts: number;
  minLooks: number;
  levels: CareerLevel[];
}

export interface PartTimeGig {
  id: string;
  icon: import('../types').ActionIconName;
  tier: 'low' | 'skill';
  title: LocalizedText;
  description: LocalizedText;
  usSalary: number; // Annual part-time USD
  vnSalary: number; // Annual part-time USD
  shiftPayoutUs: number; // Instant gig shift USD
  shiftPayoutVn: number; // Instant gig shift USD
  minAge: number;
  minSmarts?: number;
  minHealth?: number;
  minLooks?: number;
  healthCost: number;
}

export function getCountrySalary(
  salaries: { usSalary: number; vnSalary: number },
  countryCode: string
): number {
  switch (countryCode) {
    case 'VN':
      return salaries.vnSalary;
    case 'US':
      return salaries.usSalary;
    case 'UK':
      return Math.round(salaries.usSalary * 0.88);
    case 'JP':
      return Math.round(salaries.usSalary * 0.78);
    case 'KR':
      return Math.round(salaries.usSalary * 0.72);
    default:
      return salaries.usSalary;
  }
}

export const MAJORS: MajorDefinition[] = [
  {
    id: 'cs',
    name: { en: 'Computer Science', vi: 'Khoa học Máy tính' },
    description: {
      en: 'Algorithms, software architecture, cybersecurity, and AI systems.',
      vi: 'Thuật toán, kiến trúc phần mềm, an ninh mạng và hệ thống AI.',
    },
    annualTuition: 8500,
    minSmarts: 55,
  },
  {
    id: 'medicine',
    name: { en: 'Medicine & Health', vi: 'Y khoa & Sức khỏe' },
    description: {
      en: 'Clinical practice, surgery, pharmacology, and biomedical care.',
      vi: 'Thực hành lâm sàng, phẫu thuật, dược học và nghiên cứu y sinh.',
    },
    annualTuition: 12000,
    minSmarts: 70,
  },
  {
    id: 'business',
    name: { en: 'Finance & Business', vi: 'Tài chính & Kinh doanh' },
    description: {
      en: 'Corporate strategy, management consulting, supply chain, and capital markets.',
      vi: 'Chiến lược doanh nghiệp, tư vấn quản trị, chuỗi cung ứng và tài chính.',
    },
    annualTuition: 7800,
    minSmarts: 45,
  },
  {
    id: 'law',
    name: { en: 'Law & Policy', vi: 'Luật & Chính sách' },
    description: {
      en: 'Constitutional law, corporate contracts, judiciary, and litigation.',
      vi: 'Luật doanh nghiệp, hợp đồng quốc tế, tư pháp và tranh tụng.',
    },
    annualTuition: 9500,
    minSmarts: 60,
  },
  {
    id: 'engineering',
    name: { en: 'Engineering', vi: 'Kỹ thuật & Công nghệ Cao' },
    description: {
      en: 'Mechanical, civil, aerospace, and semiconductor chip design.',
      vi: 'Cơ khí, xây dựng, hàng không vũ trụ và thiết kế vi mạch bán dẫn.',
    },
    annualTuition: 9200,
    minSmarts: 62,
  },
  {
    id: 'science',
    name: { en: 'Natural Sciences', vi: 'Khoa học Tự nhiên' },
    description: {
      en: 'Biotech R&D, quantum physics, data science, and climate systems.',
      vi: 'Công nghệ sinh học, vật lý lượng tử, khoa học dữ liệu và môi trường.',
    },
    annualTuition: 8800,
    minSmarts: 64,
  },
  {
    id: 'arts',
    name: { en: 'Design, Arts & Media', vi: 'Thiết kế, Nghệ thuật & Truyền thông' },
    description: {
      en: 'Visual direction, UX, architecture, journalism, and filmmaking.',
      vi: 'Đạo diễn hình ảnh, UX, kiến trúc, báo chí và làm phim.',
    },
    annualTuition: 6500,
    minSmarts: 30,
  },
  {
    id: 'education',
    name: { en: 'Education & Social Sciences', vi: 'Sư phạm & Khoa học Xã hội' },
    description: {
      en: 'Pedagogy, academic research, clinical psychology, and diplomacy.',
      vi: 'Sư phạm, nghiên cứu đại học, tâm lý học lâm sàng và ngoại giao.',
    },
    annualTuition: 5600,
    minSmarts: 48,
  },
];

export const PART_TIME_GIGS: PartTimeGig[] = [
  // ---- 5 LOW-BARRIER SIDE GIGS ----
  {
    id: 'delivery',
    icon: 'sideGigDriver',
    tier: 'low',
    title: { en: 'Ride-Share / Delivery Driver', vi: 'Tài xế Công nghệ / Giao hàng' },
    description: { en: 'Flexible urban deliveries & ride-hailing shifts.', vi: 'Chạy đơn giao hàng và chở khách công nghệ linh hoạt.' },
    usSalary: 9200,
    vnSalary: 2200,
    shiftPayoutUs: 650,
    shiftPayoutVn: 160,
    minAge: 16,
    healthCost: 2,
  },
  {
    id: 'barista',
    icon: 'sideGigBarista',
    tier: 'low',
    title: { en: 'Coffee Shop Barista', vi: 'Nhân viên Pha chế (Barista)' },
    description: { en: 'Craft espresso drinks and manage morning cafe rush.', vi: 'Pha chế cà phê đặc sản và phục vụ khách giờ cao điểm.' },
    usSalary: 7400,
    vnSalary: 1600,
    shiftPayoutUs: 480,
    shiftPayoutVn: 115,
    minAge: 14,
    healthCost: 1,
  },
  {
    id: 'retail_cashier',
    icon: 'sideGigCashier',
    tier: 'low',
    title: { en: 'Retail Cashier', vi: 'Thu ngân Cửa hàng Bán lẻ' },
    description: { en: 'Checkout counter shifts at busy supermarkets & boutiques.', vi: 'Trực quầy thu ngân và kiểm kê tại siêu thị bán lẻ.' },
    usSalary: 7000,
    vnSalary: 1500,
    shiftPayoutUs: 440,
    shiftPayoutVn: 105,
    minAge: 14,
    healthCost: 1,
  },
  {
    id: 'pet_sitter',
    icon: 'sideGigPet',
    tier: 'low',
    title: { en: 'Pet Sitter / Dog Walker', vi: 'Chăm sóc & Dắt thú cưng' },
    description: { en: 'Walk neighborhood dogs and care for luxury pets.', vi: 'Dắt chó đi dạo và trông giữ thú cưng cho chủ bận rộn.' },
    usSalary: 6800,
    vnSalary: 1450,
    shiftPayoutUs: 420,
    shiftPayoutVn: 100,
    minAge: 14,
    healthCost: 0,
  },
  {
    id: 'event_staff',
    icon: 'sideGigEvent',
    tier: 'low',
    title: { en: 'Event Staff', vi: 'Nhân sự Tổ chức Sự kiện' },
    description: { en: 'Manage VIP guest check-ins, concerts, and exhibitions.', vi: 'Điều phối khách mời VIP tại hội nghị và sự kiện lớn.' },
    usSalary: 8200,
    vnSalary: 1900,
    shiftPayoutUs: 580,
    shiftPayoutVn: 145,
    minAge: 16,
    healthCost: 2,
  },
  // ---- 7 SKILL-BASED SIDE GIGS ----
  {
    id: 'tutor',
    icon: 'sideGigTutor',
    tier: 'skill',
    title: { en: 'Academic Tutor', vi: 'Gia sư Học thuật Cấp tốc' },
    description: { en: 'Coach high schoolers for math, science & exam cutoffs.', vi: 'Luyện thi đại học và kèm môn chuyên cho học sinh.' },
    usSalary: 12400,
    vnSalary: 3200,
    shiftPayoutUs: 920,
    shiftPayoutVn: 240,
    minAge: 16,
    minSmarts: 55,
    healthCost: 0,
  },
  {
    id: 'freelance_dev',
    icon: 'sideGigDev',
    tier: 'skill',
    title: { en: 'Freelance Web/App Developer', vi: 'Lập trình viên Web/App Tự do' },
    description: { en: 'Ship custom SaaS dashboards and mobile storefronts.', vi: 'Nhận dự án gia công ứng dụng và website thương mại.' },
    usSalary: 22500,
    vnSalary: 5800,
    shiftPayoutUs: 1950,
    shiftPayoutVn: 520,
    minAge: 17,
    minSmarts: 68,
    healthCost: 2,
  },
  {
    id: 'freelance_design',
    icon: 'sideGigDesign',
    tier: 'skill',
    title: { en: 'Graphic Designer / Video Editor', vi: 'Thiết kế Đồ họa / Dựng phim' },
    description: { en: 'Produce commercial brand kits and viral motion edits.', vi: 'Thiết kế bộ nhận diện thương hiệu và dựng video quảng cáo.' },
    usSalary: 16800,
    vnSalary: 4200,
    shiftPayoutUs: 1380,
    shiftPayoutVn: 350,
    minAge: 16,
    minSmarts: 48,
    healthCost: 1,
  },
  {
    id: 'livestream_host',
    icon: 'sideGigStream',
    tier: 'skill',
    title: { en: 'Live-Stream Host', vi: 'MC / Host Livestream Bán hàng' },
    description: { en: 'Run high-conversion e-commerce & gaming livestreams.', vi: 'Dẫn phiên livestream thương mại điện tử chốt đơn hàng loạt.' },
    usSalary: 18200,
    vnSalary: 4800,
    shiftPayoutUs: 1550,
    shiftPayoutVn: 410,
    minAge: 16,
    minLooks: 50,
    healthCost: 1,
  },
  {
    id: 'fitness_trainer',
    icon: 'sideGigTrainer',
    tier: 'skill',
    title: { en: 'Fitness Personal Trainer', vi: 'Huấn luyện viên Thể hình (PT)' },
    description: { en: 'Lead private strength and conditioning sessions.', vi: 'Kèm tập thể lực 1-1 và xây dựng chế độ dinh dưỡng.' },
    usSalary: 15400,
    vnSalary: 3800,
    shiftPayoutUs: 1220,
    shiftPayoutVn: 300,
    minAge: 18,
    minHealth: 65,
    healthCost: 1,
  },
  {
    id: 'indie_modder',
    icon: 'sideGigModder',
    tier: 'skill',
    title: { en: 'Indie Game Modder', vi: 'Lập trình Mod Game Độc lập' },
    description: { en: 'Build popular total-conversion mods & Patreon assets.', vi: 'Phát triển bản mod cốt truyện và gói đồ họa gây sốt.' },
    usSalary: 16200,
    vnSalary: 4100,
    shiftPayoutUs: 1350,
    shiftPayoutVn: 340,
    minAge: 16,
    minSmarts: 62,
    healthCost: 1,
  },
  {
    id: 'quant_analyst',
    icon: 'sideGigQuant',
    tier: 'skill',
    title: { en: 'Quantitative Crypto / Stock Analyst', vi: 'Chuyên gia Phân tích Định lượng' },
    description: { en: 'Backtest algorithmic signals & publish institutional notes.', vi: 'Chạy mô hình thuật toán chứng khoán và báo cáo định lượng.' },
    usSalary: 28000,
    vnSalary: 7400,
    shiftPayoutUs: 2600,
    shiftPayoutVn: 680,
    minAge: 18,
    minSmarts: 75,
    healthCost: 2,
  },
];

export const CAREER_TRACKS: CareerTrack[] = [
  // ---- CS MAJOR ----
  {
    id: 'software',
    category: { en: 'Technology', vi: 'Công nghệ' },
    requiredMajor: 'cs',
    minSmarts: 60,
    minLooks: 0,
    levels: [
      { title: { en: 'Junior Software Engineer', vi: 'Kỹ sư Phần mềm Junior' }, usSalary: 92000, vnSalary: 13500, minTenureYears: 2 },
      { title: { en: 'Senior Software Engineer', vi: 'Kỹ sư Phần mềm Senior' }, usSalary: 138000, vnSalary: 24500, minTenureYears: 2 },
      { title: { en: 'Engineering Manager', vi: 'Trưởng phòng Kỹ thuật' }, usSalary: 195000, vnSalary: 38000, minTenureYears: 3 },
      { title: { en: 'Director of Engineering', vi: 'Giám đốc Kỹ thuật' }, usSalary: 275000, vnSalary: 58000, minTenureYears: 3 },
      { title: { en: 'VP of Engineering', vi: 'Phó Chủ tịch Kỹ thuật (VP)' }, usSalary: 390000, vnSalary: 85000, minTenureYears: 4 },
      { title: { en: 'Chief Technology Officer (CTO)', vi: 'Giám đốc Công nghệ (CTO)' }, usSalary: 560000, vnSalary: 118000, minTenureYears: 4 },
      { title: { en: 'Chief Executive Officer (CEO)', vi: 'Tổng Giám đốc (CEO)' }, usSalary: 780000, vnSalary: 148000, minTenureYears: 4, isCeoLevel: true },
    ],
  },
  {
    id: 'cybersecurity',
    category: { en: 'Cybersecurity', vi: 'An ninh Mạng' },
    requiredMajor: 'cs',
    minSmarts: 64,
    minLooks: 0,
    levels: [
      { title: { en: 'SOC Security Analyst', vi: 'Chuyên viên An ninh Mạng' }, usSalary: 88000, vnSalary: 12500, minTenureYears: 2 },
      { title: { en: 'Penetration Tester', vi: 'Chuyên gia Kiểm thử Xâm nhập' }, usSalary: 130000, vnSalary: 22500, minTenureYears: 2 },
      { title: { en: 'Security Architect', vi: 'Kiến trúc sư Bảo mật' }, usSalary: 185000, vnSalary: 36000, minTenureYears: 3 },
      { title: { en: 'Director of Cyber Defense', vi: 'Giám đốc An ninh Thông tin' }, usSalary: 255000, vnSalary: 54000, minTenureYears: 3 },
      { title: { en: 'VP of Trust & Security', vi: 'Phó Chủ tịch Bảo mật' }, usSalary: 360000, vnSalary: 78000, minTenureYears: 4 },
      { title: { en: 'Chief Information Security Officer (CISO)', vi: 'Giám đốc An ninh CISO' }, usSalary: 510000, vnSalary: 108000, minTenureYears: 4 },
      { title: { en: 'Cyber Defense CEO', vi: 'Tổng Giám đốc An ninh Mạng (CEO)' }, usSalary: 710000, vnSalary: 138000, minTenureYears: 4, isCeoLevel: true },
    ],
  },
  {
    id: 'gamedev',
    category: { en: 'Game Engineering', vi: 'Phát triển Game' },
    requiredMajor: 'cs',
    minSmarts: 56,
    minLooks: 0,
    levels: [
      { title: { en: 'Junior Gameplay Programmer', vi: 'Lập trình viên Game Junior' }, usSalary: 78000, vnSalary: 11000, minTenureYears: 2 },
      { title: { en: 'Senior Engine Engineer', vi: 'Kỹ sư Engine Senior' }, usSalary: 122000, vnSalary: 20500, minTenureYears: 2 },
      { title: { en: 'Lead Technical Designer', vi: 'Trưởng nhóm Kỹ thuật Game' }, usSalary: 168000, vnSalary: 32000, minTenureYears: 3 },
      { title: { en: 'Game Studio Director', vi: 'Giám đốc Studio Game' }, usSalary: 235000, vnSalary: 48000, minTenureYears: 3 },
      { title: { en: 'VP of Interactive Entertainment', vi: 'Phó Chủ tịch Giải trí Tương tác' }, usSalary: 340000, vnSalary: 72000, minTenureYears: 4 },
      { title: { en: 'Interactive Publisher CEO', vi: 'Tổng Giám đốc Hãng Game (CEO)' }, usSalary: 640000, vnSalary: 128000, minTenureYears: 4, isCeoLevel: true },
    ],
  },

  // ---- MEDICINE MAJOR ----
  {
    id: 'doctor',
    category: { en: 'Healthcare', vi: 'Y tế' },
    requiredMajor: 'medicine',
    minSmarts: 72,
    minLooks: 0,
    levels: [
      { title: { en: 'Medical Resident', vi: 'Bác sĩ Nội trú' }, usSalary: 88000, vnSalary: 12500, minTenureYears: 2 },
      { title: { en: 'Senior Attending Physician', vi: 'Bác sĩ Điều trị chính' }, usSalary: 215000, vnSalary: 34000, minTenureYears: 2 },
      { title: { en: 'Department Manager', vi: 'Trưởng khoa Lâm sàng' }, usSalary: 285000, vnSalary: 48000, minTenureYears: 3 },
      { title: { en: 'Medical Director', vi: 'Giám đốc Chuyên môn' }, usSalary: 345000, vnSalary: 64000, minTenureYears: 3 },
      { title: { en: 'VP of Clinical Operations', vi: 'Phó Chủ tịch Vận hành Y tế' }, usSalary: 440000, vnSalary: 86000, minTenureYears: 4 },
      { title: { en: 'Chief Medical Officer (CMO)', vi: 'Giám đốc Y khoa (CMO)' }, usSalary: 590000, vnSalary: 115000, minTenureYears: 4 },
      { title: { en: 'Healthcare CEO', vi: 'Tổng Giám đốc Tập đoàn Y tế (CEO)' }, usSalary: 800000, vnSalary: 145000, minTenureYears: 4, isCeoLevel: true },
    ],
  },
  {
    id: 'pharmacist',
    category: { en: 'Pharmacology', vi: 'Dược phẩm Lâm sàng' },
    requiredMajor: 'medicine',
    minSmarts: 66,
    minLooks: 0,
    levels: [
      { title: { en: 'Clinical Pharmacist', vi: 'Dược sĩ Lâm sàng' }, usSalary: 108000, vnSalary: 11500, minTenureYears: 2 },
      { title: { en: 'Senior Formulary Specialist', vi: 'Dược sĩ Chuyên khoa Cấp cao' }, usSalary: 146000, vnSalary: 21000, minTenureYears: 2 },
      { title: { en: 'Pharmacy Operations Manager', vi: 'Trưởng phòng Dược phẩm' }, usSalary: 192000, vnSalary: 33000, minTenureYears: 3 },
      { title: { en: 'Director of Clinical Trials', vi: 'Giám đốc Thử nghiệm Lâm sàng' }, usSalary: 265000, vnSalary: 52000, minTenureYears: 3 },
      { title: { en: 'VP of Regulatory Affairs', vi: 'Phó Chủ tịch Pháp chế Dược' }, usSalary: 370000, vnSalary: 74000, minTenureYears: 4 },
      { title: { en: 'Pharma Retail CEO', vi: 'Tổng Giám đốc Chuỗi Dược phẩm (CEO)' }, usSalary: 690000, vnSalary: 132000, minTenureYears: 4, isCeoLevel: true },
    ],
  },

  // ---- BUSINESS MAJOR ----
  {
    id: 'finance',
    category: { en: 'Finance', vi: 'Tài chính' },
    requiredMajor: 'business',
    minSmarts: 55,
    minLooks: 25,
    levels: [
      { title: { en: 'Junior Financial Analyst', vi: 'Chuyên viên Phân tích Junior' }, usSalary: 86000, vnSalary: 12000, minTenureYears: 2 },
      { title: { en: 'Senior Financial Analyst', vi: 'Chuyên viên Tài chính Senior' }, usSalary: 132000, vnSalary: 23000, minTenureYears: 2 },
      { title: { en: 'Portfolio Manager', vi: 'Quản lý Danh mục Đầu tư' }, usSalary: 198000, vnSalary: 39000, minTenureYears: 3 },
      { title: { en: 'Managing Director', vi: 'Giám đốc Điều hành Quỹ' }, usSalary: 310000, vnSalary: 62000, minTenureYears: 3 },
      { title: { en: 'VP of Corporate Finance', vi: 'Phó Chủ tịch Tài chính (VP)' }, usSalary: 430000, vnSalary: 90000, minTenureYears: 4 },
      { title: { en: 'Chief Financial Officer (CFO)', vi: 'Giám đốc Tài chính (CFO)' }, usSalary: 610000, vnSalary: 122000, minTenureYears: 4 },
      { title: { en: 'Chief Executive Officer (CEO)', vi: 'Tổng Giám đốc (CEO)' }, usSalary: 820000, vnSalary: 150000, minTenureYears: 4, isCeoLevel: true },
    ],
  },
  {
    id: 'consulting',
    category: { en: 'Strategy Consulting', vi: 'Tư vấn Chiến lược' },
    requiredMajor: 'business',
    minSmarts: 60,
    minLooks: 35,
    levels: [
      { title: { en: 'Business Strategy Associate', vi: 'Chuyên viên Tư vấn Chiến lược' }, usSalary: 96000, vnSalary: 14000, minTenureYears: 2 },
      { title: { en: 'Engagement Manager', vi: 'Quản lý Dự án Tư vấn' }, usSalary: 158000, vnSalary: 28000, minTenureYears: 2 },
      { title: { en: 'Principal Consultant', vi: 'Chuyên gia Tư vấn Cấp cao' }, usSalary: 235000, vnSalary: 45000, minTenureYears: 3 },
      { title: { en: 'Senior Partner', vi: 'Thành viên Hợp danh Cấp cao' }, usSalary: 360000, vnSalary: 74000, minTenureYears: 4 },
      { title: { en: 'Managing Partner (CEO)', vi: 'Tổng Giám đốc Công ty Tư vấn (CEO)' }, usSalary: 750000, vnSalary: 140000, minTenureYears: 4, isCeoLevel: true },
    ],
  },
  {
    id: 'supply_chain',
    category: { en: 'Global Logistics', vi: 'Chuỗi Cung ứng & Logistics' },
    requiredMajor: 'business',
    minSmarts: 48,
    minLooks: 0,
    levels: [
      { title: { en: 'Supply Chain Analyst', vi: 'Chuyên viên Chuỗi Cung ứng' }, usSalary: 72000, vnSalary: 10500, minTenureYears: 2 },
      { title: { en: 'Procurement Manager', vi: 'Trưởng phòng Thu mua Quốc tế' }, usSalary: 112000, vnSalary: 19500, minTenureYears: 2 },
      { title: { en: 'Operations Director', vi: 'Giám đốc Vận hành Logistics' }, usSalary: 178000, vnSalary: 35000, minTenureYears: 3 },
      { title: { en: 'VP of Global Supply Chain', vi: 'Phó Chủ tịch Chuỗi Cung ứng' }, usSalary: 295000, vnSalary: 62000, minTenureYears: 4 },
      { title: { en: 'Chief Supply Chain Officer (CEO)', vi: 'Tổng Giám đốc Tập đoàn Logistics (CEO)' }, usSalary: 660000, vnSalary: 128000, minTenureYears: 4, isCeoLevel: true },
    ],
  },

  // ---- LAW MAJOR ----
  {
    id: 'lawyer',
    category: { en: 'Legal', vi: 'Pháp lý' },
    requiredMajor: 'law',
    minSmarts: 65,
    minLooks: 30,
    levels: [
      { title: { en: 'Junior Associate', vi: 'Luật sư Tập sự' }, usSalary: 95000, vnSalary: 14000, minTenureYears: 2 },
      { title: { en: 'Senior Counsel', vi: 'Luật sư Cấp cao' }, usSalary: 142000, vnSalary: 25500, minTenureYears: 2 },
      { title: { en: 'Legal Practice Manager', vi: 'Trưởng nhóm Pháp lý' }, usSalary: 210000, vnSalary: 41000, minTenureYears: 3 },
      { title: { en: 'Director of Legal Affairs', vi: 'Giám đốc Pháp chế' }, usSalary: 295000, vnSalary: 61000, minTenureYears: 3 },
      { title: { en: 'VP & Senior Partner', vi: 'Phó Chủ tịch & Thành viên Hợp danh' }, usSalary: 410000, vnSalary: 84000, minTenureYears: 4 },
      { title: { en: 'Chief Legal Officer (CLO)', vi: 'Giám đốc Pháp lý (CLO)' }, usSalary: 560000, vnSalary: 112000, minTenureYears: 4 },
      { title: { en: 'Chief Executive Officer (CEO)', vi: 'Tổng Giám đốc (CEO)' }, usSalary: 740000, vnSalary: 142000, minTenureYears: 4, isCeoLevel: true },
    ],
  },
  {
    id: 'judge',
    category: { en: 'Judiciary', vi: 'Tư pháp & Tòa án' },
    requiredMajor: 'law',
    minSmarts: 72,
    minLooks: 25,
    levels: [
      { title: { en: 'Court Clerk & Examiner', vi: 'Thư ký Tòa án' }, usSalary: 68000, vnSalary: 8500, minTenureYears: 2 },
      { title: { en: 'Public Prosecutor', vi: 'Kiểm sát viên' }, usSalary: 114000, vnSalary: 16500, minTenureYears: 2 },
      { title: { en: 'District Court Judge', vi: 'Thẩm phán Tòa Sơ thẩm' }, usSalary: 175000, vnSalary: 26000, minTenureYears: 3 },
      { title: { en: 'Appellate Court Justice', vi: 'Thẩm phán Tòa Phúc thẩm' }, usSalary: 245000, vnSalary: 42000, minTenureYears: 4 },
      { title: { en: 'Supreme Court Chief Justice', vi: 'Chánh án Tòa án Tối cao' }, usSalary: 325000, vnSalary: 68000, minTenureYears: 4 },
    ],
  },

  // ---- ENGINEERING MAJOR ----
  {
    id: 'semiconductor_eng',
    category: { en: 'Semiconductor & Chips', vi: 'Vi mạch & Bán dẫn' },
    requiredMajor: 'engineering',
    minSmarts: 66,
    minLooks: 0,
    levels: [
      { title: { en: 'VLSI Verification Engineer', vi: 'Kỹ sư Thiết kế Vi mạch' }, usSalary: 105000, vnSalary: 16000, minTenureYears: 2 },
      { title: { en: 'Senior SoC Architect', vi: 'Kiến trúc sư Chip Senior' }, usSalary: 162000, vnSalary: 29000, minTenureYears: 2 },
      { title: { en: 'Silicon Engineering Manager', vi: 'Trưởng phòng Bán dẫn' }, usSalary: 235000, vnSalary: 46000, minTenureYears: 3 },
      { title: { en: 'VP of Hardware & Foundry', vi: 'Phó Chủ tịch Công nghệ Lõi' }, usSalary: 390000, vnSalary: 82000, minTenureYears: 4 },
      { title: { en: 'Semiconductor Giant CEO', vi: 'Tổng Giám đốc Tập đoàn Bán dẫn (CEO)' }, usSalary: 810000, vnSalary: 150000, minTenureYears: 4, isCeoLevel: true },
    ],
  },
  {
    id: 'aerospace_eng',
    category: { en: 'Aerospace', vi: 'Hàng không Vũ trụ' },
    requiredMajor: 'engineering',
    minSmarts: 68,
    minLooks: 0,
    levels: [
      { title: { en: 'Propulsion Systems Engineer', vi: 'Kỹ sư Động cơ Đẩy' }, usSalary: 94000, vnSalary: 13500, minTenureYears: 2 },
      { title: { en: 'Senior Flight Dynamics Lead', vi: 'Kỹ sư Khí động học Senior' }, usSalary: 145000, vnSalary: 25000, minTenureYears: 2 },
      { title: { en: 'Chief Spacecraft Engineer', vi: 'Tổng Công trình sư Vũ trụ' }, usSalary: 230000, vnSalary: 44000, minTenureYears: 3 },
      { title: { en: 'VP of Orbital Launch', vi: 'Phó Chủ tịch Phóng Tên lửa' }, usSalary: 375000, vnSalary: 78000, minTenureYears: 4 },
      { title: { en: 'Aerospace Corporation CEO', vi: 'Tổng Giám đốc Tập đoàn Vũ trụ (CEO)' }, usSalary: 790000, vnSalary: 146000, minTenureYears: 4, isCeoLevel: true },
    ],
  },
  {
    id: 'civil_eng',
    category: { en: 'Civil & Infrastructure', vi: 'Xây dựng & Hạ tầng' },
    requiredMajor: 'engineering',
    minSmarts: 56,
    minLooks: 0,
    levels: [
      { title: { en: 'Structural Engineer', vi: 'Kỹ sư Kết cấu Xây dựng' }, usSalary: 78000, vnSalary: 10500, minTenureYears: 2 },
      { title: { en: 'Senior Project Engineer', vi: 'Kỹ sư Dự án Cấp cao' }, usSalary: 118000, vnSalary: 19500, minTenureYears: 2 },
      { title: { en: 'Chief Site Director', vi: 'Giám đốc Dự án Trọng điểm' }, usSalary: 175000, vnSalary: 34000, minTenureYears: 3 },
      { title: { en: 'VP of Infrastructure', vi: 'Phó Chủ tịch Xây dựng' }, usSalary: 285000, vnSalary: 58000, minTenureYears: 4 },
      { title: { en: 'Construction Conglomerate CEO', vi: 'Tổng Giám đốc Tập đoàn Xây dựng (CEO)' }, usSalary: 680000, vnSalary: 132000, minTenureYears: 4, isCeoLevel: true },
    ],
  },
  {
    id: 'mechanical_eng',
    category: { en: 'Robotics & Mechanical', vi: 'Cơ khí & Tự động hóa' },
    requiredMajor: 'engineering',
    minSmarts: 58,
    minLooks: 0,
    levels: [
      { title: { en: 'Mechatronics Engineer', vi: 'Kỹ sư Cơ điện tử' }, usSalary: 82000, vnSalary: 11000, minTenureYears: 2 },
      { title: { en: 'Senior Robotics Specialist', vi: 'Chuyên gia Robotics Senior' }, usSalary: 128000, vnSalary: 21500, minTenureYears: 2 },
      { title: { en: 'Chief Mechanical Engineer', vi: 'Kỹ sư Trưởng Cơ khí' }, usSalary: 188000, vnSalary: 36000, minTenureYears: 3 },
      { title: { en: 'VP of Manufacturing', vi: 'Phó Chủ tịch Sản xuất Công nghiệp' }, usSalary: 310000, vnSalary: 64000, minTenureYears: 4 },
      { title: { en: 'Industrial Robotics CEO', vi: 'Tổng Giám đốc Tập đoàn Tự động hóa (CEO)' }, usSalary: 700000, vnSalary: 136000, minTenureYears: 4, isCeoLevel: true },
    ],
  },

  // ---- NATURAL SCIENCES MAJOR ----
  {
    id: 'biotech',
    category: { en: 'Biotechnology', vi: 'Công nghệ Sinh học' },
    requiredMajor: 'science',
    minSmarts: 68,
    minLooks: 0,
    levels: [
      { title: { en: 'Genomics Research Associate', vi: 'Nghiên cứu viên Sinh học Phân tử' }, usSalary: 86000, vnSalary: 12000, minTenureYears: 2 },
      { title: { en: 'Senior Biopharma Scientist', vi: 'Nhà khoa học Y sinh Senior' }, usSalary: 142000, vnSalary: 24000, minTenureYears: 2 },
      { title: { en: 'Director of Gene Therapy', vi: 'Giám đốc Nghiên cứu Gen' }, usSalary: 225000, vnSalary: 44000, minTenureYears: 3 },
      { title: { en: 'Chief Scientific Officer (CSO)', vi: 'Giám đốc Khoa học (CSO)' }, usSalary: 420000, vnSalary: 88000, minTenureYears: 4 },
      { title: { en: 'Biotech Pioneer CEO', vi: 'Tổng Giám đốc Tập đoàn Sinh học (CEO)' }, usSalary: 770000, vnSalary: 144000, minTenureYears: 4, isCeoLevel: true },
    ],
  },
  {
    id: 'data_scientist',
    category: { en: 'Data & AI Research', vi: 'Khoa học Dữ liệu & AI' },
    requiredMajor: 'science',
    minSmarts: 64,
    minLooks: 0,
    levels: [
      { title: { en: 'Quantitative Data Analyst', vi: 'Chuyên viên Dữ liệu Định lượng' }, usSalary: 98000, vnSalary: 14500, minTenureYears: 2 },
      { title: { en: 'Senior ML Research Scientist', vi: 'Nhà khoa học Học máy Senior' }, usSalary: 165000, vnSalary: 29500, minTenureYears: 2 },
      { title: { en: 'Head of AI Modeling', vi: 'Trưởng bộ phận Mô hình AI' }, usSalary: 255000, vnSalary: 52000, minTenureYears: 3 },
      { title: { en: 'VP of Applied AI', vi: 'Phó Chủ tịch Trí tuệ Nhân tạo' }, usSalary: 410000, vnSalary: 86000, minTenureYears: 4 },
      { title: { en: 'AI Research Lab CEO', vi: 'Tổng Giám đốc Viện AI (CEO)' }, usSalary: 800000, vnSalary: 148000, minTenureYears: 4, isCeoLevel: true },
    ],
  },
  {
    id: 'quantum_physicist',
    category: { en: 'Physics & Quantum', vi: 'Vật lý & Lượng tử' },
    requiredMajor: 'science',
    minSmarts: 74,
    minLooks: 0,
    levels: [
      { title: { en: 'Postdoctoral Physicist', vi: 'Nghiên cứu sinh Vật lý' }, usSalary: 76000, vnSalary: 10500, minTenureYears: 2 },
      { title: { en: 'Quantum Systems Researcher', vi: 'Chuyên gia Máy tính Lượng tử' }, usSalary: 148000, vnSalary: 24000, minTenureYears: 3 },
      { title: { en: 'Principal Lab Fellow', vi: 'Viện sĩ Nghiên cứu Trọng điểm' }, usSalary: 235000, vnSalary: 42000, minTenureYears: 3 },
      { title: { en: 'National Lab Director', vi: 'Giám đốc Phòng Thí nghiệm Quốc gia' }, usSalary: 340000, vnSalary: 68000, minTenureYears: 4 },
      { title: { en: 'Quantum Hardware CEO', vi: 'Tổng Giám đốc Công nghệ Lượng tử (CEO)' }, usSalary: 740000, vnSalary: 138000, minTenureYears: 4, isCeoLevel: true },
    ],
  },
  {
    id: 'environmental_consultant',
    category: { en: 'Climate & ESG Science', vi: 'Môi trường & Khí hậu ESG' },
    requiredMajor: 'science',
    minSmarts: 60,
    minLooks: 0,
    levels: [
      { title: { en: 'Environmental Field Analyst', vi: 'Chuyên viên Phân tích Môi trường' }, usSalary: 72000, vnSalary: 10200, minTenureYears: 2 },
      { title: { en: 'Senior Environmental Consultant', vi: 'Chuyên gia Tư vấn Môi trường Senior' }, usSalary: 118000, vnSalary: 19500, minTenureYears: 2 },
      { title: { en: 'Director of Sustainability & ESG', vi: 'Giám đốc Phát triển Bền vững ESG' }, usSalary: 186000, vnSalary: 36000, minTenureYears: 3 },
      { title: { en: 'Chief Climate Officer', vi: 'Giám đốc Chiến lược Khí hậu' }, usSalary: 310000, vnSalary: 64000, minTenureYears: 4 },
      { title: { en: 'CleanTech Advisory CEO', vi: 'Tổng Giám đốc Tập đoàn Năng lượng Xanh (CEO)' }, usSalary: 680000, vnSalary: 132000, minTenureYears: 4, isCeoLevel: true },
    ],
  },

  // ---- ARTS & DESIGN MAJOR ----
  {
    id: 'creative',
    category: { en: 'Media & Arts', vi: 'Sáng tạo & Truyền thông' },
    requiredMajor: 'arts',
    minSmarts: 35,
    minLooks: 45,
    levels: [
      { title: { en: 'Junior Brand Designer', vi: 'Thiết kế Thương hiệu Junior' }, usSalary: 48000, vnSalary: 5500, minTenureYears: 2 },
      { title: { en: 'Senior Art Director', vi: 'Giám đốc Nghệ thuật Senior' }, usSalary: 94000, vnSalary: 15500, minTenureYears: 2 },
      { title: { en: 'Creative Manager', vi: 'Trưởng phòng Sáng tạo' }, usSalary: 138000, vnSalary: 25000, minTenureYears: 3 },
      { title: { en: 'Creative Director', vi: 'Giám đốc Sáng tạo' }, usSalary: 215000, vnSalary: 42000, minTenureYears: 3 },
      { title: { en: 'VP of Brand Strategy', vi: 'Phó Chủ tịch Chiến lược Thương hiệu' }, usSalary: 355000, vnSalary: 72000, minTenureYears: 4 },
      { title: { en: 'Chief Creative Officer (CCO)', vi: 'Giám đốc Sáng tạo Tập đoàn (CCO)' }, usSalary: 480000, vnSalary: 96000, minTenureYears: 4 },
      { title: { en: 'Studio CEO', vi: 'Tổng Giám đốc Studio (CEO)' }, usSalary: 680000, vnSalary: 132000, minTenureYears: 4, isCeoLevel: true },
    ],
  },
  {
    id: 'ux_designer',
    category: { en: 'Product Design (UX)', vi: 'Thiết kế Sản phẩm UX' },
    requiredMajor: 'arts',
    minSmarts: 45,
    minLooks: 25,
    levels: [
      { title: { en: 'Product Designer', vi: 'Chuyên viên Thiết kế UX/UI' }, usSalary: 84000, vnSalary: 11500, minTenureYears: 2 },
      { title: { en: 'Senior Staff UX Lead', vi: 'Trưởng nhóm Thiết kế Sản phẩm' }, usSalary: 138000, vnSalary: 22500, minTenureYears: 2 },
      { title: { en: 'Head of Design Systems', vi: 'Giám đốc Hệ thống Thiết kế' }, usSalary: 205000, vnSalary: 39000, minTenureYears: 3 },
      { title: { en: 'VP of Experience Design', vi: 'Phó Chủ tịch Trải nghiệm Người dùng' }, usSalary: 330000, vnSalary: 68000, minTenureYears: 4 },
      { title: { en: 'Design Agency CEO', vi: 'Tổng Giám đốc Agency Thiết kế (CEO)' }, usSalary: 650000, vnSalary: 126000, minTenureYears: 4, isCeoLevel: true },
    ],
  },
  {
    id: 'architect',
    category: { en: 'Architecture', vi: 'Kiến trúc & Đô thị' },
    requiredMajor: 'arts',
    minSmarts: 55,
    minLooks: 20,
    levels: [
      { title: { en: 'Junior Architectural Designer', vi: 'Kiến trúc sư Tập sự' }, usSalary: 64000, vnSalary: 9000, minTenureYears: 2 },
      { title: { en: 'Licensed Project Architect', vi: 'Kiến trúc sư Chủ trì' }, usSalary: 110000, vnSalary: 18500, minTenureYears: 2 },
      { title: { en: 'Design Principal', vi: 'Kiến trúc sư Trưởng' }, usSalary: 176000, vnSalary: 35000, minTenureYears: 3 },
      { title: { en: 'Architecture Firm CEO', vi: 'Tổng Giám đốc Hãng Kiến trúc (CEO)' }, usSalary: 610000, vnSalary: 118000, minTenureYears: 4, isCeoLevel: true },
    ],
  },
  {
    id: 'film_producer',
    category: { en: 'Film Production', vi: 'Sản xuất Điện ảnh' },
    requiredMajor: 'arts',
    minSmarts: 44,
    minLooks: 30,
    levels: [
      { title: { en: 'Production Assistant', vi: 'Trợ lý Sản xuất Phim' }, usSalary: 52000, vnSalary: 6400, minTenureYears: 2 },
      { title: { en: 'Line Producer', vi: 'Nhà Sản xuất Hiện trường' }, usSalary: 108000, vnSalary: 17500, minTenureYears: 2 },
      { title: { en: 'Executive Film Producer', vi: 'Giám đốc Sản xuất Điện ảnh' }, usSalary: 225000, vnSalary: 42000, minTenureYears: 3 },
      { title: { en: 'Motion Picture Studio CEO', vi: 'Tổng Giám đốc Hãng Phim (CEO)' }, usSalary: 720000, vnSalary: 136000, minTenureYears: 4, isCeoLevel: true },
    ],
  },
  {
    id: 'journalist',
    category: { en: 'Journalism & Press', vi: 'Báo chí & Điều tra' },
    requiredMajor: 'arts',
    minSmarts: 52,
    minLooks: 20,
    levels: [
      { title: { en: 'Staff Reporter', vi: 'Phóng viên Tòa soạn' }, usSalary: 54000, vnSalary: 6800, minTenureYears: 2 },
      { title: { en: 'Investigative Journalist', vi: 'Nhà báo Điều tra Chuyên sâu' }, usSalary: 96000, vnSalary: 15500, minTenureYears: 2 },
      { title: { en: 'Managing Editor', vi: 'Thư ký Tòa soạn / Phó Tổng Biên tập' }, usSalary: 158000, vnSalary: 29000, minTenureYears: 3 },
      { title: { en: 'Editor-in-Chief', vi: 'Tổng Biên tập Báo Quốc gia' }, usSalary: 265000, vnSalary: 52000, minTenureYears: 4 },
      { title: { en: 'Global Media Group CEO', vi: 'Tổng Giám đốc Tập đoàn Báo chí (CEO)' }, usSalary: 640000, vnSalary: 124000, minTenureYears: 4, isCeoLevel: true },
    ],
  },

  // ---- EDUCATION & SOCIAL SCIENCES MAJOR ----
  {
    id: 'high_school_teacher',
    category: { en: 'Education', vi: 'Giáo dục Phổ thông' },
    requiredMajor: 'education',
    minSmarts: 48,
    minLooks: 0,
    levels: [
      { title: { en: 'School Teacher', vi: 'Giáo viên Bộ môn' }, usSalary: 52000, vnSalary: 5800, minTenureYears: 2 },
      { title: { en: 'Senior Department Head', vi: 'Tổ trưởng Chuyên môn' }, usSalary: 74000, vnSalary: 10500, minTenureYears: 2 },
      { title: { en: 'Vice Principal', vi: 'Phó Hiệu trưởng' }, usSalary: 104000, vnSalary: 17500, minTenureYears: 3 },
      { title: { en: 'Academy Principal', vi: 'Hiệu trưởng Trường Trọng điểm' }, usSalary: 142000, vnSalary: 28000, minTenureYears: 3 },
      { title: { en: 'EdTech Academy CEO', vi: 'Tổng Giám đốc Hệ thống Giáo dục (CEO)' }, usSalary: 520000, vnSalary: 104000, minTenureYears: 4, isCeoLevel: true },
    ],
  },
  {
    id: 'professor',
    category: { en: 'Academia & Research', vi: 'Giảng viên & Nghiên cứu' },
    requiredMajor: 'education',
    minSmarts: 70,
    minLooks: 0,
    levels: [
      { title: { en: 'University Lecturer', vi: 'Giảng viên Đại học' }, usSalary: 68000, vnSalary: 9000, minTenureYears: 2 },
      { title: { en: 'Assistant Professor', vi: 'Giáo sư Tập sự' }, usSalary: 102000, vnSalary: 16500, minTenureYears: 3 },
      { title: { en: 'Tenured Professor', vi: 'Phó Giáo sư / Giáo sư' }, usSalary: 158000, vnSalary: 28000, minTenureYears: 3 },
      { title: { en: 'University Dean', vi: 'Trưởng Khoa Đại học' }, usSalary: 225000, vnSalary: 44000, minTenureYears: 4 },
      { title: { en: 'University Chancellor', vi: 'Hiệu trưởng / Giám đốc Đại học' }, usSalary: 380000, vnSalary: 75000, minTenureYears: 4 },
    ],
  },
  {
    id: 'psychologist',
    category: { en: 'Psychology', vi: 'Tâm lý học Lâm sàng' },
    requiredMajor: 'education',
    minSmarts: 60,
    minLooks: 0,
    levels: [
      { title: { en: 'Counseling Therapist', vi: 'Chuyên viên Tham vấn Tâm lý' }, usSalary: 66000, vnSalary: 8800, minTenureYears: 2 },
      { title: { en: 'Licensed Clinical Psychologist', vi: 'Nhà Tâm lý học Lâm sàng' }, usSalary: 108000, vnSalary: 17000, minTenureYears: 2 },
      { title: { en: 'Mental Health Clinic Director', vi: 'Giám đốc Trung tâm Tâm lý' }, usSalary: 164000, vnSalary: 32000, minTenureYears: 3 },
      { title: { en: 'Wellness Network CEO', vi: 'Tổng Giám đốc Hệ thống Sức khỏe Tinh thần (CEO)' }, usSalary: 560000, vnSalary: 108000, minTenureYears: 4, isCeoLevel: true },
    ],
  },
  {
    id: 'diplomat',
    category: { en: 'Foreign Service', vi: 'Ngoại giao Quốc tế' },
    requiredMajor: 'education',
    minSmarts: 66,
    minLooks: 35,
    levels: [
      { title: { en: 'Foreign Service Attaché', vi: 'Tùy viên Ngoại giao' }, usSalary: 76000, vnSalary: 10200, minTenureYears: 2 },
      { title: { en: 'Consul General', vi: 'Tổng Lãnh sự' }, usSalary: 128000, vnSalary: 21000, minTenureYears: 3 },
      { title: { en: 'Senior Ambassador', vi: 'Đại sứ Đặc mệnh Toàn quyền' }, usSalary: 196000, vnSalary: 36000, minTenureYears: 3 },
      { title: { en: 'Secretary General Envoy', vi: 'Đặc phái viên Liên Hợp Quốc' }, usSalary: 265000, vnSalary: 58000, minTenureYears: 4 },
    ],
  },

  // ---- ANY DEGREE / POLITICS ----
  {
    id: 'politics',
    category: { en: 'Government & Politics', vi: 'Chính trị & Nhà nước' },
    requiredMajor: null,
    requiresAnyDegree: true,
    minSmarts: 68,
    minLooks: 35,
    levels: [
      { title: { en: 'Local Councilor', vi: 'Ủy viên Hội đồng Địa phương' }, usSalary: 46000, vnSalary: 5200, minTenureYears: 2 },
      { title: { en: 'Mayor / Provincial Chairman', vi: 'Thị trưởng / Chủ tịch Tỉnh' }, usSalary: 118000, vnSalary: 16500, minTenureYears: 2 },
      { title: { en: 'Senator / Assembly Member', vi: 'Nghị sĩ / Đại biểu Quốc hội' }, usSalary: 174000, vnSalary: 26000, minTenureYears: 3 },
      { title: { en: 'Cabinet Minister', vi: 'Bộ trưởng Nội các' }, usSalary: 235000, vnSalary: 42000, minTenureYears: 3 },
      { title: { en: 'Vice President', vi: 'Phó Tổng thống / Phó Chủ tịch' }, usSalary: 290000, vnSalary: 72000, minTenureYears: 4 },
      { title: { en: 'President / Head of State', vi: 'Tổng thống / Nguyên thủ Quốc gia' }, usSalary: 400000, vnSalary: 110000, minTenureYears: 4, isPresidentLevel: true },
    ],
  },

  // ---- GENERAL / NON-DEGREE / FAME TRACKS ----
  {
    id: 'culinary',
    category: { en: 'Hospitality', vi: 'Ẩm thực & Dịch vụ' },
    requiredMajor: null,
    minSmarts: 25,
    minLooks: 0,
    levels: [
      { title: { en: 'Line Cook', vi: 'Phụ bếp chuyên nghiệp' }, usSalary: 34000, vnSalary: 3200, minTenureYears: 2 },
      { title: { en: 'Senior Sous Chef', vi: 'Bếp phó Cấp cao' }, usSalary: 62000, vnSalary: 8800, minTenureYears: 2 },
      { title: { en: 'Restaurant Manager', vi: 'Quản lý Nhà hàng' }, usSalary: 98000, vnSalary: 16500, minTenureYears: 3 },
      { title: { en: 'Culinary Director', vi: 'Giám đốc Ẩm thực' }, usSalary: 185000, vnSalary: 32000, minTenureYears: 3 },
      { title: { en: 'VP of Hospitality', vi: 'Phó Chủ tịch Chuỗi Nhà hàng' }, usSalary: 350000, vnSalary: 70000, minTenureYears: 4 },
      { title: { en: 'Chief Operating Officer (COO)', vi: 'Giám đốc Vận hành (COO)' }, usSalary: 490000, vnSalary: 98000, minTenureYears: 4 },
      { title: { en: 'Hospitality Group CEO', vi: 'Tổng Giám đốc Tập đoàn Ẩm thực (CEO)' }, usSalary: 660000, vnSalary: 128000, minTenureYears: 4, isCeoLevel: true },
    ],
  },
  {
    id: 'sales',
    category: { en: 'Commerce', vi: 'Thương mại' },
    requiredMajor: null,
    minSmarts: 30,
    minLooks: 35,
    levels: [
      { title: { en: 'Junior Sales Associate', vi: 'Chuyên viên Bán hàng Junior' }, usSalary: 38000, vnSalary: 3800, minTenureYears: 2 },
      { title: { en: 'Senior Account Executive', vi: 'Chuyên viên Kinh doanh Senior' }, usSalary: 88000, vnSalary: 13500, minTenureYears: 2 },
      { title: { en: 'Sales Manager', vi: 'Trưởng phòng Kinh doanh' }, usSalary: 135000, vnSalary: 24000, minTenureYears: 3 },
      { title: { en: 'Regional Sales Director', vi: 'Giám đốc Kinh doanh Vùng' }, usSalary: 225000, vnSalary: 46000, minTenureYears: 3 },
      { title: { en: 'VP of Global Sales', vi: 'Phó Chủ tịch Kinh doanh (VP)' }, usSalary: 365000, vnSalary: 76000, minTenureYears: 4 },
      { title: { en: 'Chief Revenue Officer (CRO)', vi: 'Giám đốc Doanh thu (CRO)' }, usSalary: 520000, vnSalary: 108000, minTenureYears: 4 },
      { title: { en: 'Chief Executive Officer (CEO)', vi: 'Tổng Giám đốc (CEO)' }, usSalary: 720000, vnSalary: 138000, minTenureYears: 4, isCeoLevel: true },
    ],
  },
  {
    id: 'creator',
    category: { en: 'Digital Creator', vi: 'Sáng tạo Nội dung' },
    requiredMajor: null,
    minSmarts: 20,
    minLooks: 55,
    levels: [
      { title: { en: 'Micro-Influencer', vi: 'Nhà sáng tạo nội dung mới' }, usSalary: 32000, vnSalary: 3000, minTenureYears: 2 },
      { title: { en: 'Full-Time Streamer', vi: 'Streamer / Video Creator' }, usSalary: 86000, vnSalary: 12500, minTenureYears: 2 },
      { title: { en: 'Talent Channel Manager', vi: 'Quản lý Kênh Sáng tạo' }, usSalary: 132000, vnSalary: 22000, minTenureYears: 3 },
      { title: { en: 'Media Network Director', vi: 'Giám đốc Mạng lưới Truyền thông' }, usSalary: 210000, vnSalary: 42000, minTenureYears: 3 },
      { title: { en: 'VP of Digital Content', vi: 'Phó Chủ tịch Nội dung Số' }, usSalary: 360000, vnSalary: 74000, minTenureYears: 4 },
      { title: { en: 'Chief Media Officer (CMO)', vi: 'Giám đốc Truyền thông (CMO)' }, usSalary: 510000, vnSalary: 105000, minTenureYears: 4 },
      { title: { en: 'Media Network CEO', vi: 'Tổng Giám đốc Truyền thông (CEO)' }, usSalary: 710000, vnSalary: 136000, minTenureYears: 4, isCeoLevel: true },
    ],
  },
  {
    id: 'idol',
    category: { en: 'Music & Idol', vi: 'Ca sĩ & Thần tượng' },
    requiredMajor: null,
    minSmarts: 20,
    minLooks: 62,
    levels: [
      { title: { en: 'Idol Trainee', vi: 'Thực tập sinh Ca hát' }, usSalary: 28000, vnSalary: 3500, minTenureYears: 2 },
      { title: { en: 'Pop Debut Artist', vi: 'Ca sĩ Debut' }, usSalary: 95000, vnSalary: 18000, minTenureYears: 2 },
      { title: { en: 'Chart-Topping Vocalist', vi: 'Ngôi sao Bảng Xếp Hạng' }, usSalary: 240000, vnSalary: 45000, minTenureYears: 3 },
      { title: { en: 'Arena Headliner', vi: 'Ngôi sao Sân vận động' }, usSalary: 520000, vnSalary: 92000, minTenureYears: 3 },
      { title: { en: 'Global Pop Icon (Label CEO)', vi: 'Biểu tượng Âm nhạc Toàn cầu (CEO)' }, usSalary: 950000, vnSalary: 165000, minTenureYears: 4, isCeoLevel: true },
    ],
  },
  {
    id: 'actor',
    category: { en: 'Cinema & Acting', vi: 'Điện ảnh & Diễn xuất' },
    requiredMajor: null,
    minSmarts: 25,
    minLooks: 65,
    levels: [
      { title: { en: 'Commercial Extra', vi: 'Diễn viên Quần chúng' }, usSalary: 30000, vnSalary: 3600, minTenureYears: 2 },
      { title: { en: 'TV Drama Actor', vi: 'Diễn viên Truyền hình' }, usSalary: 105000, vnSalary: 19000, minTenureYears: 2 },
      { title: { en: 'Lead Film Star', vi: 'Diễn viên Chính Điện ảnh' }, usSalary: 280000, vnSalary: 48000, minTenureYears: 3 },
      { title: { en: 'A-List Box Office Star', vi: 'Ngôi sao Phòng vé Hạng A' }, usSalary: 620000, vnSalary: 105000, minTenureYears: 3 },
      { title: { en: 'Oscar / Film Empire CEO', vi: 'Biểu tượng Điện ảnh & Hãng phim (CEO)' }, usSalary: 980000, vnSalary: 168000, minTenureYears: 4, isCeoLevel: true },
    ],
  },
  {
    id: 'athlete',
    category: { en: 'Pro Sports', vi: 'Thể thao Chuyên nghiệp' },
    requiredMajor: null,
    minSmarts: 20,
    minLooks: 0,
    levels: [
      { title: { en: 'Academy Athlete', vi: 'Vận động viên Trẻ' }, usSalary: 38000, vnSalary: 4800, minTenureYears: 2 },
      { title: { en: 'League Pro Starter', vi: 'Tuyển thủ Giải Chuyên nghiệp' }, usSalary: 145000, vnSalary: 24000, minTenureYears: 2 },
      { title: { en: 'All-Star Captain', vi: 'Đội trưởng Ngôi sao' }, usSalary: 380000, vnSalary: 62000, minTenureYears: 3 },
      { title: { en: 'World Championship MVP', vi: 'Nhà Vô địch Thế giới (MVP)' }, usSalary: 740000, vnSalary: 118000, minTenureYears: 3 },
      { title: { en: 'Hall of Fame Franchise CEO', vi: 'Huyền thoại & Chủ tịch CLB (CEO)' }, usSalary: 1100000, vnSalary: 175000, minTenureYears: 4, isCeoLevel: true },
    ],
  },
  {
    id: 'model',
    category: { en: 'Fashion & Modeling', vi: 'Thời trang & Người mẫu' },
    requiredMajor: null,
    scoutOnly: true,
    minSmarts: 15,
    minLooks: 71,
    levels: [
      { title: { en: 'Ordinary Model', vi: 'Người mẫu Thường' }, usSalary: 32000, vnSalary: 4200, minTenureYears: 1 },
      { title: { en: 'Ad Model', vi: 'Người mẫu Quảng cáo' }, usSalary: 88000, vnSalary: 16500, minTenureYears: 2 },
      { title: { en: 'Fashion Model', vi: 'Người mẫu Thời trang' }, usSalary: 215000, vnSalary: 38000, minTenureYears: 2 },
      { title: { en: 'Luxury Fashion Model', vi: 'Người mẫu Thời trang Cao cấp' }, usSalary: 560000, vnSalary: 98000, minTenureYears: 3 },
      { title: { en: 'Supermodel', vi: 'Siêu mẫu Quốc tế' }, usSalary: 1450000, vnSalary: 240000, minTenureYears: 3 },
    ],
  },
];

export interface SyndicateLadderSpec {
  countryCode: string;
  clanName: LocalizedText;
  ranks: Array<{
    title: LocalizedText;
    payoutMultiplier: number;
  }>;
}

export const SYNDICATE_LADDERS: Record<string, SyndicateLadderSpec> = {
  VN: {
    countryCode: 'VN',
    clanName: { en: 'White Tiger Triad (Hội Bạch Hổ)', vi: 'Hội Bạch Hổ Chợ Lớn' },
    ranks: [
      { title: { en: 'Street Runner', vi: 'Đàn em Đòi nợ' }, payoutMultiplier: 1.0 },
      { title: { en: 'District Enforcer', vi: 'Tay anh chị Quận' }, payoutMultiplier: 2.2 },
      { title: { en: 'Port Smuggling Captain', vi: 'Đại ca Bến Cảng' }, payoutMultiplier: 5.0 },
      { title: { en: 'Underboss (Phó Trùm)', vi: 'Phó Trùm Thế giới ngầm' }, payoutMultiplier: 12.0 },
      { title: { en: 'Syndicate Godfather (Ông Trùm)', vi: 'Ông Trùm Giang Hồ' }, payoutMultiplier: 28.0 },
    ],
  },
  US: {
    countryCode: 'US',
    clanName: { en: 'Cosa Nostra Syndicate', vi: 'Băng đảng Cosa Nostra' },
    ranks: [
      { title: { en: 'Syndicate Associate', vi: 'Cộng tác viên Ngầm' }, payoutMultiplier: 1.0 },
      { title: { en: 'Made Enforcer', vi: 'Tay sai Chính thức' }, payoutMultiplier: 2.4 },
      { title: { en: 'Caporegime (Captain)', vi: 'Đội trưởng Caporegime' }, payoutMultiplier: 5.5 },
      { title: { en: 'Consigliere / Underboss', vi: 'Phó Trùm Consigliere' }, payoutMultiplier: 13.0 },
      { title: { en: 'Commission Boss', vi: 'Ông Trùm Hội Đồng' }, payoutMultiplier: 32.0 },
    ],
  },
  KR: {
    countryCode: 'KR',
    clanName: { en: 'Jaebeol Shadow Jopok', vi: 'Tổ chức Ngầm Jopok Seoul' },
    ranks: [
      { title: { en: 'Gangnam Fixer', vi: 'Tay sai Gangnam' }, payoutMultiplier: 1.0 },
      { title: { en: 'Nightclub Enforcer', vi: 'Bảo kê Khu Phố đêm' }, payoutMultiplier: 2.2 },
      { title: { en: 'Shadow Broker Captain', vi: 'Đội trưởng Môi giới Ngầm' }, payoutMultiplier: 5.2 },
      { title: { en: 'Syndicate Executive', vi: 'Phó Chủ tịch Ngầm' }, payoutMultiplier: 12.5 },
      { title: { en: 'Grand Chairman (Hwejang)', vi: 'Đại Ca Tài Phiệt Ngầm' }, payoutMultiplier: 30.0 },
    ],
  },
  JP: {
    countryCode: 'JP',
    clanName: { en: 'Kurogane Yakuza Clan', vi: 'Gia tộc Yakuza Kurogane' },
    ranks: [
      { title: { en: 'Shatei (Apprentice)', vi: 'Đệ tử Shatei' }, payoutMultiplier: 1.0 },
      { title: { en: 'Kyodai Enforcer', vi: 'Cán bộ Kyodai' }, payoutMultiplier: 2.3 },
      { title: { en: 'Shingiin Advisor', vi: 'Quân sư Shingiin' }, payoutMultiplier: 5.4 },
      { title: { en: 'Wakagashira (Underboss)', vi: 'Phó Tướng Wakagashira' }, payoutMultiplier: 13.0 },
      { title: { en: 'Kumicho (Supreme Oyabun)', vi: 'Thủ lĩnh Kumicho' }, payoutMultiplier: 30.0 },
    ],
  },
  UK: {
    countryCode: 'UK',
    clanName: { en: 'The East End London Firm', vi: 'Tổ chức The Firm London' },
    ranks: [
      { title: { en: 'Docklands Courier', vi: 'Chân rết Bến Cảng' }, payoutMultiplier: 1.0 },
      { title: { en: 'East End Enforcer', vi: 'Cận vệ East End' }, payoutMultiplier: 2.3 },
      { title: { en: 'Vault Heist Planner', vi: 'Chỉ huy Phi vụ Két sắt' }, payoutMultiplier: 5.4 },
      { title: { en: 'Firm Underboss', vi: 'Phó Trùm The Firm' }, payoutMultiplier: 12.8 },
      { title: { en: 'London Kingpin', vi: 'Bố Già London' }, payoutMultiplier: 30.0 },
    ],
  },
};

export interface CountryMartialArtSpec {
  styleId: 'vovinam' | 'taekwondo' | 'karate' | 'boxing' | 'mma';
  styleName: LocalizedText;
  belts: LocalizedText[];
}

export const COUNTRY_MARTIAL_ARTS: Record<string, CountryMartialArtSpec> = {
  VN: {
    styleId: 'vovinam',
    styleName: { en: 'Vovinam Việt Võ Đạo', vi: 'Vovinam Việt Võ Đạo' },
    belts: [
      { en: 'Self-Defense Blue Belt', vi: 'Lam Đai Tự Vệ' },
      { en: 'Blue Belt I–III', vi: 'Lam Đai Nhất – Tam' },
      { en: 'Yellow Belt (Hoàng Đai)', vi: 'Hoàng Đai' },
      { en: 'High Yellow Instructor', vi: 'Hoàng Đai Nhị – Tam' },
      { en: 'Red Belt Master (Hồng Đai)', vi: 'Hồng Đai Võ Sư' },
      { en: 'Grandmaster (Chưởng Môn)', vi: 'Bạch Đai Chưởng Môn' },
    ],
  },
  KR: {
    styleId: 'taekwondo',
    styleName: { en: 'Taekwondo (태권도)', vi: 'Taekwondo (Hàn Quốc)' },
    belts: [
      { en: 'White Belt', vi: 'Đai Trắng' },
      { en: 'Yellow & Green Belt', vi: 'Đai Vàng – Xanh' },
      { en: 'Blue & Red Belt', vi: 'Đai Lam – Đỏ' },
      { en: '1st Dan Black Belt', vi: 'Đai Đen Nhất Đẳng' },
      { en: '4th Dan Sabumnim', vi: 'Võ Sư Tứ Đẳng' },
      { en: '9th Dan Grandmaster', vi: 'Đại Võ Sư Cửu Đẳng' },
    ],
  },
  JP: {
    styleId: 'karate',
    styleName: { en: 'Karate & Judo (空手・柔道)', vi: 'Karate & Judo (Nhật Bản)' },
    belts: [
      { en: 'White Belt (Shiro-obi)', vi: 'Đai Trắng' },
      { en: 'Green & Brown Kyu', vi: 'Đai Xanh – Nâu' },
      { en: '1st Dan Shodan', vi: 'Đai Đen Shodan' },
      { en: '3rd Dan Sandan', vi: 'Đai Đen Tam Đẳng' },
      { en: '6th Dan Shihan', vi: 'Võ Sư Shihan' },
      { en: '10th Dan Judan Grandmaster', vi: 'Đại Tông Sư Thập Đẳng' },
    ],
  },
  UK: {
    styleId: 'boxing',
    styleName: { en: 'British Boxing', vi: 'Quyền Anh Cổ điển (Boxing)' },
    belts: [
      { en: 'Amateur Gym Novice', vi: 'Võ sĩ Nghiệp dư' },
      { en: 'Regional Contender', vi: 'Võ sĩ Thi đấu Vùng' },
      { en: 'National Golden Gloves', vi: 'Găng Vàng Quốc gia' },
      { en: 'Commonwealth Challenger', vi: 'Ứng viên Khối Thịnh vượng' },
      { en: 'World Title Contender', vi: 'Võ sĩ Tranh Đai Thế giới' },
      { en: 'Undisputed Champion', vi: 'Nhà Vô địch Tuyệt đối' },
    ],
  },
  US: {
    styleId: 'mma',
    styleName: { en: 'MMA & Wrestling', vi: 'Võ Tổng hợp MMA & Vật' },
    belts: [
      { en: 'Octagon Amateur', vi: 'Võ sĩ MMA Nghiệp dư' },
      { en: 'Grappling Blue Tier', vi: 'Đai Lam Nhu thuật' },
      { en: 'Regional Cage Pro', vi: 'Võ sĩ Lồng Sắt Chuyên nghiệp' },
      { en: 'Ranked Main Card Fighter', vi: 'Võ sĩ Top Bảng Xếp Hạng' },
      { en: 'Co-Main Contender', vi: 'Ứng viên Đai Vô địch' },
      { en: 'Pound-for-Pound Champion', vi: 'Nhà Vô địch Độc tôn MMA' },
    ],
  },
};

export const MODEL_CAREER_MIN_LOOKS = 70;

export function enforceModelAppearanceRequirement(life: LifeState): {
  life: LifeState;
  lostModelJob: boolean;
  message?: LocalizedText;
} {
  if (
    !life.career ||
    life.career.trackId !== 'model' ||
    life.career.retired ||
    life.stats.looks >= MODEL_CAREER_MIN_LOOKS
  ) {
    return { life, lostModelJob: false };
  }

  const prevTitle = life.career.title;
  const message: LocalizedText = {
    en: `Your agency terminated your modeling contract (${prevTitle.en}) because your Looks dropped below ${MODEL_CAREER_MIN_LOOKS}% (${life.stats.looks}%).`,
    vi: `Công ty quản lý đã chấm dứt hợp đồng người mẫu (${prevTitle.vi}) vì chỉ số Ngoại hình của bạn xuống dưới ${MODEL_CAREER_MIN_LOOKS}% (${life.stats.looks}%).`,
  };

  return {
    lostModelJob: true,
    message,
    life: {
      ...life,
      formerCareers: [...life.formerCareers, prevTitle],
      career: null,
    },
  };
}

