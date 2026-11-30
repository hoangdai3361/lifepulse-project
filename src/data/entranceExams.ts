import type { ActionIconName, ExtracurricularId, LocalizedText } from '../types';

export interface ExtracurricularSpec {
  id: ExtracurricularId;
  icon: ActionIconName;
  name: LocalizedText;
  description: LocalizedText;
  scoreGain: number;
  smartsDelta?: number;
  happinessDelta?: number;
  healthDelta?: number;
}

export const EXTRACURRICULAR_ACTIVITIES: ExtracurricularSpec[] = [
  {
    id: 'olympiad',
    icon: 'olympiad',
    name: { en: 'Academic Olympiad / Debate', vi: 'Đội tuyển Học sinh Giỏi / Tranh biện' },
    description: {
      en: '+18 Extracurricular Score · +3 Smarts',
      vi: '+18 Điểm Ngoại khóa · +3 Trí tuệ',
    },
    scoreGain: 18,
    smartsDelta: 3,
    happinessDelta: -1,
  },
  {
    id: 'council',
    icon: 'studentCouncil',
    name: { en: 'Student Council', vi: 'Ban Chấp hành Hội Học sinh' },
    description: {
      en: '+16 Extracurricular Score · +2 Smarts & +2 Happiness',
      vi: '+16 Điểm Ngoại khóa · +2 Trí tuệ & +2 Hạnh phúc',
    },
    scoreGain: 16,
    smartsDelta: 2,
    happinessDelta: 2,
  },
  {
    id: 'sports',
    icon: 'varsitySports',
    name: { en: 'Varsity Sports', vi: 'Đội tuyển Thể thao Trường' },
    description: {
      en: '+15 Extracurricular Score · +4 Health',
      vi: '+15 Điểm Ngoại khóa · +4 Sức khỏe',
    },
    scoreGain: 15,
    healthDelta: 4,
    happinessDelta: 2,
  },
  {
    id: 'volunteer',
    icon: 'volunteering',
    name: { en: 'Community Volunteering', vi: 'Tình nguyện Cộng đồng' },
    description: {
      en: '+16 Extracurricular Score · +4 Happiness',
      vi: '+16 Điểm Ngoại khóa · +4 Hạnh phúc',
    },
    scoreGain: 16,
    happinessDelta: 4,
  },
  {
    id: 'robotics',
    icon: 'roboticsClub',
    name: { en: 'Coding / Robotics Club', vi: 'CLB Lập trình & Robotics' },
    description: {
      en: '+18 Extracurricular Score · +4 Smarts',
      vi: '+18 Điểm Ngoại khóa · +4 Trí tuệ',
    },
    scoreGain: 18,
    smartsDelta: 4,
    happinessDelta: 1,
  },
  {
    id: 'arts_music',
    icon: 'artsMusic',
    name: { en: 'Arts / Music Ensemble', vi: 'CLB Mỹ thuật & Âm nhạc' },
    description: {
      en: '+14 Extracurricular Score · +5 Happiness',
      vi: '+14 Điểm Ngoại khóa · +5 Hạnh phúc',
    },
    scoreGain: 14,
    happinessDelta: 5,
  },
];

export interface ExamQuestion {
  id: string;
  points: number; // e.g., 4, 3, 2, 1 or SAT progressive 100..60
  difficultyTier?: 1 | 2 | 3 | 4 | 5;
  skillTag?: 'vocab' | 'inference' | 'purpose' | 'evidence' | 'transition';
  passage?: LocalizedText;
  prompt: LocalizedText;
  options: [LocalizedText, LocalizedText, LocalizedText, LocalizedText];
  correctIndex: 0 | 1 | 2 | 3;
}

export interface ExamSubject {
  id: string;
  name: LocalizedText;
  questions: ExamQuestion[];
}

export interface VnCombinationSpec {
  id: 'A00' | 'A01' | 'D01' | 'B00' | 'C00';
  label: LocalizedText;
  subjects: [string, string, string];
  recommendedElectives: [string, string];
}

export const VN_COMBINATIONS: VnCombinationSpec[] = [
  {
    id: 'A00',
    label: { en: 'A00 (Math · Physics · Chemistry)', vi: 'Khối A00 (Toán · Lý · Hóa)' },
    subjects: ['math', 'physics', 'chemistry'],
    recommendedElectives: ['physics', 'chemistry'],
  },
  {
    id: 'A01',
    label: { en: 'A01 (Math · Physics · English)', vi: 'Khối A01 (Toán · Lý · Anh)' },
    subjects: ['math', 'physics', 'english'],
    recommendedElectives: ['physics', 'english'],
  },
  {
    id: 'D01',
    label: { en: 'D01 (Math · Literature · English)', vi: 'Khối D01 (Toán · Văn · Anh)' },
    subjects: ['math', 'literature', 'english'],
    recommendedElectives: ['english', 'economics_law'],
  },
  {
    id: 'B00',
    label: { en: 'B00 (Math · Chemistry · Biology)', vi: 'Khối B00 (Toán · Hóa · Sinh)' },
    subjects: ['math', 'chemistry', 'biology'],
    recommendedElectives: ['chemistry', 'biology'],
  },
  {
    id: 'C00',
    label: { en: 'C00 (Literature · History · Geography)', vi: 'Khối C00 (Văn · Sử · Địa)' },
    subjects: ['literature', 'history', 'geography'],
    recommendedElectives: ['history', 'geography'],
  },
];

export const VN_MANDATORY_SUBJECTS: ExamSubject[] = [
  {
    id: 'math',
    name: { en: 'Mathematics', vi: 'Toán học' },
    questions: [
      {
        id: 'vn_math_1',
        points: 4,
        prompt: { en: 'Solve for x: 2x + 6 = 18', vi: 'Giải phương trình: 2x + 6 = 18' },
        options: [
          { en: 'x = 5', vi: 'x = 5' },
          { en: 'x = 6', vi: 'x = 6' },
          { en: 'x = 8', vi: 'x = 8' },
          { en: 'x = 12', vi: 'x = 12' },
        ],
        correctIndex: 1,
      },
      {
        id: 'vn_math_2',
        points: 3,
        prompt: { en: 'What is the derivative of f(x) = x³ - 3x?', vi: 'Đạo hàm của hàm số f(x) = x³ - 3x là gì?' },
        options: [
          { en: '3x² - 3', vi: '3x² - 3' },
          { en: 'x² - 3', vi: 'x² - 3' },
          { en: '3x - 3', vi: '3x - 3' },
          { en: '3x² + 3', vi: '3x² + 3' },
        ],
        correctIndex: 0,
      },
      {
        id: 'vn_math_3',
        points: 2,
        prompt: { en: 'Evaluate ∫₀² 3x² dx:', vi: 'Tính tích phân ∫₀² 3x² dx:' },
        options: [
          { en: '6', vi: '6' },
          { en: '8', vi: '8' },
          { en: '12', vi: '12' },
          { en: '4', vi: '4' },
        ],
        correctIndex: 1,
      },
      {
        id: 'vn_math_4',
        points: 1,
        prompt: {
          en: 'How many integer values of m make y = x³ - 3x² + m have 2 extrema with opposite signs?',
          vi: 'Có bao nhiêu giá trị nguyên của m để y = x³ - 3x² + m có 2 cực trị trái dấu?',
        },
        options: [
          { en: '2 values', vi: '2 giá trị' },
          { en: '3 values', vi: '3 giá trị' },
          { en: '4 values', vi: '4 giá trị' },
          { en: '5 values', vi: '5 giá trị' },
        ],
        correctIndex: 1, // m in (0, 4) -> 1, 2, 3 -> 3 values
      },
    ],
  },
  {
    id: 'literature',
    name: { en: 'Literature', vi: 'Ngữ văn' },
    questions: [
      {
        id: 'vn_lit_1',
        points: 4,
        prompt: {
          en: 'Who authored the masterpiece "Truyện Kiều" (The Tale of Kiều)?',
          vi: 'Ai là tác giả kiệt tác "Truyện Kiều"?',
        },
        options: [
          { en: 'Nguyễn Trãi', vi: 'Nguyễn Trãi' },
          { en: 'Nguyễn Du', vi: 'Nguyễn Du' },
          { en: 'Hồ Xuân Hương', vi: 'Hồ Xuân Hương' },
          { en: 'Nguyễn Khuyến', vi: 'Nguyễn Khuyến' },
        ],
        correctIndex: 1,
      },
      {
        id: 'vn_lit_2',
        points: 3,
        prompt: {
          en: 'Which poet wrote the anti-colonial poem "Tây Tiến"?',
          vi: 'Bài thơ "Tây Tiến" là sáng tác tiêu biểu của nhà thơ nào?',
        },
        options: [
          { en: 'Quang Dũng', vi: 'Quang Dũng' },
          { en: 'Tố Hữu', vi: 'Tố Hữu' },
          { en: 'Xuân Diệu', vi: 'Xuân Diệu' },
          { en: 'Huy Cận', vi: 'Huy Cận' },
        ],
        correctIndex: 0,
      },
      {
        id: 'vn_lit_3',
        points: 2,
        prompt: {
          en: 'In "Vợ Nhặt" by Kim Lân, in which tragic historical year is the story set?',
          vi: 'Truyện ngắn "Vợ nhặt" của Kim Lân lấy bối cảnh nạn đói năm nào?',
        },
        options: [
          { en: '1930', vi: '1930' },
          { en: '1945', vi: '1945' },
          { en: '1954', vi: '1954' },
          { en: '1968', vi: '1968' },
        ],
        correctIndex: 1,
      },
      {
        id: 'vn_lit_4',
        points: 1,
        prompt: {
          en: 'Which rhetorical device repeats the same structure across successive clauses?',
          vi: 'Biện pháp tu từ lặp lại cấu trúc ngữ pháp giống nhau ở các vế câu liên tiếp là gì?',
        },
        options: [
          { en: 'Anaphora / Parallelism (Điệp cấu trúc)', vi: 'Điệp cấu trúc (Phép lặp cú pháp)' },
          { en: 'Metonymy (Hoán dụ)', vi: 'Hoán dụ' },
          { en: 'Hyperbole (Nói quá)', vi: 'Nói quá' },
          { en: 'Euphemism (Nói giảm)', vi: 'Nói giảm nói tránh' },
        ],
        correctIndex: 0,
      },
    ],
  },
];

export const VN_ELECTIVE_SUBJECTS: ExamSubject[] = [
  {
    id: 'physics',
    name: { en: 'Physics', vi: 'Vật lý' },
    questions: [
      {
        id: 'vn_phy_1',
        points: 4,
        prompt: { en: 'What is the SI unit of electrical resistance?', vi: 'Đơn vị đo điện trở trong hệ SI là gì?' },
        options: [
          { en: 'Volt (V)', vi: 'Vôn (V)' },
          { en: 'Ohm (Ω)', vi: 'Ôm (Ω)' },
          { en: 'Watt (W)', vi: 'Oát (W)' },
          { en: 'Tesla (T)', vi: 'Tesla (T)' },
        ],
        correctIndex: 1,
      },
      {
        id: 'vn_phy_2',
        points: 3,
        prompt: { en: 'If wave frequency f = 50 Hz and wavelength λ = 2 m, wave speed v is:', vi: 'Sóng có tần số f = 50 Hz và bước sóng λ = 2 m thì tốc độ truyền sóng v là:' },
        options: [
          { en: '25 m/s', vi: '25 m/s' },
          { en: '52 m/s', vi: '52 m/s' },
          { en: '100 m/s', vi: '100 m/s' },
          { en: '200 m/s', vi: '200 m/s' },
        ],
        correctIndex: 2,
      },
      {
        id: 'vn_phy_3',
        points: 2,
        prompt: { en: 'Period of a simple pendulum of length l under gravity g is:', vi: 'Chu kỳ dao động điều hòa của con lắc đơn chiều dài l tại nơi có gia tốc g là:' },
        options: [
          { en: 'T = 2π√(l/g)', vi: 'T = 2π√(l/g)' },
          { en: 'T = 2π√(g/l)', vi: 'T = 2π√(g/l)' },
          { en: 'T = π√(l/g)', vi: 'T = π√(l/g)' },
          { en: 'T = √(l/g) / 2π', vi: 'T = √(l/g) / 2π' },
        ],
        correctIndex: 0,
      },
      {
        id: 'vn_phy_4',
        points: 1,
        prompt: {
          en: 'In an RLC series AC circuit at resonance, what is the phase difference between u and i?',
          vi: 'Trong mạch RLC nối tiếp xảy ra cộng hưởng điện, độ lệch pha giữa u và i bằng bao nhiêu?',
        },
        options: [
          { en: 'π/2 rad', vi: 'π/2 rad' },
          { en: 'π rad', vi: 'π rad' },
          { en: '0 rad', vi: '0 rad' },
          { en: '-π/4 rad', vi: '-π/4 rad' },
        ],
        correctIndex: 2,
      },
    ],
  },
  {
    id: 'chemistry',
    name: { en: 'Chemistry', vi: 'Hóa học' },
    questions: [
      {
        id: 'vn_chem_1',
        points: 4,
        prompt: { en: 'Which chemical symbol represents Sodium?', vi: 'Ký hiệu hóa học của nguyên tố Natri là gì?' },
        options: [
          { en: 'K', vi: 'K' },
          { en: 'Na', vi: 'Na' },
          { en: 'N', vi: 'N' },
          { en: 'S', vi: 'S' },
        ],
        correctIndex: 1,
      },
      {
        id: 'vn_chem_2',
        points: 3,
        prompt: { en: 'What is the molar mass of H₂SO₄ (H=1, S=32, O=16)?', vi: 'Phân tử khối của axit sunfuric H₂SO₄ là bao nhiêu?' },
        options: [
          { en: '82 g/mol', vi: '82 g/mol' },
          { en: '96 g/mol', vi: '96 g/mol' },
          { en: '98 g/mol', vi: '98 g/mol' },
          { en: '100 g/mol', vi: '100 g/mol' },
        ],
        correctIndex: 2,
      },
      {
        id: 'vn_chem_3',
        points: 2,
        prompt: { en: 'Alkaline hydrolysis (saponification) of an ester yields alcohol and:', vi: 'Phản ứng thủy phân este trong môi trường kiềm (xà phòng hóa) tạo ra ancol và:' },
        options: [
          { en: 'Carboxylic acid', vi: 'Axit cacboxylic' },
          { en: 'Carboxylate salt', vi: 'Muối của axit cacboxylic' },
          { en: 'Aldehyde', vi: 'Anđehit' },
          { en: 'Alkane', vi: 'Ankan' },
        ],
        correctIndex: 1,
      },
      {
        id: 'vn_chem_4',
        points: 1,
        prompt: { en: 'Which metal does NOT react with concentrated cold HNO₃ due to passivation?', vi: 'Kim loại nào bị thụ động hóa trong dung dịch HNO₃ đặc, nguội?' },
        options: [
          { en: 'Cu', vi: 'Cu' },
          { en: 'Zn', vi: 'Zn' },
          { en: 'Fe', vi: 'Fe' },
          { en: 'Mg', vi: 'Mg' },
        ],
        correctIndex: 2,
      },
    ],
  },
  {
    id: 'biology',
    name: { en: 'Biology', vi: 'Sinh học' },
    questions: [
      {
        id: 'vn_bio_1',
        points: 4,
        prompt: { en: 'Which organelle produces most cellular ATP ("powerhouse of the cell")?', vi: 'Bào quan nào sản sinh phần lớn ATP cho tế bào?' },
        options: [
          { en: 'Ribosome', vi: 'Ribôxôm' },
          { en: 'Mitochondrion', vi: 'Ti thể' },
          { en: 'Golgi apparatus', vi: 'Bộ máy Gôngi' },
          { en: 'Lysosome', vi: 'Lizôxôm' },
        ],
        correctIndex: 1,
      },
      {
        id: 'vn_bio_2',
        points: 3,
        prompt: { en: 'In DNA base pairing, Adenine (A) always pairs with:', vi: 'Theo nguyên tắc bổ sung trong ADN, Ađênin (A) liên kết với:' },
        options: [
          { en: 'Uracil (U)', vi: 'Uraxin (U)' },
          { en: 'Guanine (G)', vi: 'Guanin (G)' },
          { en: 'Thymine (T)', vi: 'Timin (T)' },
          { en: 'Cytosine (C)', vi: 'Xitôzin (X)' },
        ],
        correctIndex: 2,
      },
      {
        id: 'vn_bio_3',
        points: 2,
        prompt: { en: 'Crossing two heterozygous Aa × Aa parents yields what recessive aa ratio?', vi: 'Phép lai Aa × Aa cho tỷ lệ kiểu gen đồng hợp lặn aa là bao nhiêu?' },
        options: [
          { en: '50%', vi: '50%' },
          { en: '25%', vi: '25%' },
          { en: '75%', vi: '75%' },
          { en: '12.5%', vi: '12.5%' },
        ],
        correctIndex: 1,
      },
      {
        id: 'vn_bio_4',
        points: 1,
        prompt: { en: 'Which enzyme synthesizes RNA from a DNA template during transcription?', vi: 'Enzim nào xúc tác tổng hợp ARN từ mạch khuôn ADN trong phiên mã?' },
        options: [
          { en: 'DNA polymerase', vi: 'ADN pôlimeraza' },
          { en: 'RNA polymerase', vi: 'ARN pôlimeraza' },
          { en: 'Helicase', vi: 'Hêlicaza' },
          { en: 'Ligase', vi: 'Ligaza' },
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: 'history',
    name: { en: 'History', vi: 'Lịch sử' },
    questions: [
      {
        id: 'vn_hist_1',
        points: 4,
        prompt: { en: 'In which year did Vietnam proclaim independence at Ba Đình Square?', vi: 'Nước Việt Nam Dân chủ Cộng hòa tuyên bố độc lập vào năm nào?' },
        options: [
          { en: '1941', vi: '1941' },
          { en: '1945', vi: '1945' },
          { en: '1954', vi: '1954' },
          { en: '1975', vi: '1975' },
        ],
        correctIndex: 1,
      },
      {
        id: 'vn_hist_2',
        points: 3,
        prompt: { en: 'Which historic victory in 1954 ended French colonial rule in Indochina?', vi: 'Chiến thắng lịch sử nào năm 1954 buộc Pháp ký Hiệp định Giơ-ne-vơ?' },
        options: [
          { en: 'Điện Biên Phủ', vi: 'Điện Biên Phủ' },
          { en: 'Việt Bắc', vi: 'Việt Bắc' },
          { en: 'Ấp Bắc', vi: 'Ấp Bắc' },
          { en: 'Bạch Đằng', vi: 'Bạch Đằng' },
        ],
        correctIndex: 0,
      },
      {
        id: 'vn_hist_3',
        points: 2,
        prompt: { en: 'In what year did Vietnam launch its Đổi Mới economic reforms?', vi: 'Công cuộc Đổi mới ở Việt Nam được đề ra từ Đại hội VI năm nào?' },
        options: [
          { en: '1979', vi: '1979' },
          { en: '1986', vi: '1986' },
          { en: '1991', vi: '1991' },
          { en: '1995', vi: '1995' },
        ],
        correctIndex: 1,
      },
      {
        id: 'vn_hist_4',
        points: 1,
        prompt: { en: 'Which 1945 conference laid out the post-WWII world order and United Nations?', vi: 'Hội nghị quốc tế nào năm 1945 định hình trật tự thế giới hai cực sau Thế chiến II?' },
        options: [
          { en: 'Versailles Conference', vi: 'Hội nghị Vécxai' },
          { en: 'Yalta Conference', vi: 'Hội nghị Ianta' },
          { en: 'Bandung Conference', vi: 'Hội nghị Băng-đung' },
          { en: 'Geneva Conference', vi: 'Hội nghị Giơ-ne-vơ' },
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: 'geography',
    name: { en: 'Geography', vi: 'Địa lý' },
    questions: [
      {
        id: 'vn_geo_1',
        points: 4,
        prompt: { en: 'Which river forms Vietnam’s largest southern delta (Rice Bowl)?', vi: 'Con sông nào bồi đắp nên đồng bằng châu thổ lớn nhất ở miền Nam Việt Nam?' },
        options: [
          { en: 'Red River (Sông Hồng)', vi: 'Sông Hồng' },
          { en: 'Mekong River (Sông Cửu Long)', vi: 'Sông Mê Kông (Sông Cửu Long)' },
          { en: 'Thu Bồn River', vi: 'Sông Thu Bồn' },
          { en: 'Mã River', vi: 'Sông Mã' },
        ],
        correctIndex: 1,
      },
      {
        id: 'vn_geo_2',
        points: 3,
        prompt: { en: 'Which climate zone dominates Vietnam’s weather patterns?', vi: 'Khí hậu nước ta mang tính chất chủ yếu nào sau đây?' },
        options: [
          { en: 'Mediterranean', vi: 'Cận nhiệt Địa Trung Hải' },
          { en: 'Tropical Monsoon Humid', vi: 'Nhiệt đới ẩm gió mùa' },
          { en: 'Continental Steppe', vi: 'Ôn đới lục địa' },
          { en: 'Subpolar Tundra', vi: 'Cận cực' },
        ],
        correctIndex: 1,
      },
      {
        id: 'vn_geo_3',
        points: 2,
        prompt: { en: 'Which mountain range acts as a barrier causing dry Foehn winds in Central Vietnam?', vi: 'Dãy núi nào gây ra hiệu ứng gió phơn khô nóng cho miền Trung nước ta?' },
        options: [
          { en: 'Hoàng Liên Sơn', vi: 'Hoàng Liên Sơn' },
          { en: 'Trường Sơn', vi: 'Trường Sơn' },
          { en: 'Bạch Mã', vi: 'Đông Triều' },
          { en: 'Tam Đảo', vi: 'Tam Đảo' },
        ],
        correctIndex: 1,
      },
      {
        id: 'vn_geo_4',
        points: 1,
        prompt: { en: 'Which Vietnamese economic region holds the highest share of national GDP?', vi: 'Vùng kinh tế nào đóng góp tỷ trọng GDP lớn nhất cả nước?' },
        options: [
          { en: 'Southeast Region (Đông Nam Bộ)', vi: 'Đông Nam Bộ' },
          { en: 'Mekong Delta', vi: 'Đồng bằng sông Cửu Long' },
          { en: 'Central Highlands', vi: 'Tây Nguyên' },
          { en: 'North Central Coast', vi: 'Bắc Trung Bộ' },
        ],
        correctIndex: 0,
      },
    ],
  },
  {
    id: 'english',
    name: { en: 'English', vi: 'Tiếng Anh' },
    questions: [
      {
        id: 'vn_eng_1',
        points: 4,
        prompt: {
          en: 'Choose the grammatically correct sentence:',
          vi: 'Chọn câu đúng ngữ pháp:',
        },
        options: [
          { en: 'She go to school every day.', vi: 'She go to school every day.' },
          { en: 'She goes to school every day.', vi: 'She goes to school every day.' },
          { en: 'She going to school every day.', vi: 'She going to school every day.' },
          { en: 'She gone to school every day.', vi: 'She gone to school every day.' },
        ],
        correctIndex: 1,
      },
      {
        id: 'vn_eng_2',
        points: 3,
        prompt: {
          en: 'Complete: "If I had studied harder, I ___ the top university."',
          vi: 'Điền từ đúng: "If I had studied harder, I ___ the top university."',
        },
        options: [
          { en: 'will enter', vi: 'will enter' },
          { en: 'would have entered', vi: 'would have entered' },
          { en: 'entered', vi: 'entered' },
          { en: 'am entering', vi: 'am entering' },
        ],
        correctIndex: 1,
      },
      {
        id: 'vn_eng_3',
        points: 2,
        prompt: {
          en: 'Which word is closest in meaning to "ubiquitous"?',
          vi: 'Từ nào đồng nghĩa với "ubiquitous"?',
        },
        options: [
          { en: 'Rare', vi: 'Hiếm gặp' },
          { en: 'Omnipresent', vi: 'Có mặt khắp nơi' },
          { en: 'Fragile', vi: 'Mong manh' },
          { en: 'Obsolete', vi: 'Lỗi thời' },
        ],
        correctIndex: 1,
      },
      {
        id: 'vn_eng_4',
        points: 1,
        prompt: {
          en: 'Correct inversion: "Scarcely ___ the room when the phone rang."',
          vi: 'Chọn cấu trúc đảo ngữ đúng: "Scarcely ___ the room when the phone rang."',
        },
        options: [
          { en: 'had she entered', vi: 'had she entered' },
          { en: 'she had entered', vi: 'she had entered' },
          { en: 'did she had entered', vi: 'did she had entered' },
          { en: 'was she enter', vi: 'was she enter' },
        ],
        correctIndex: 0,
      },
    ],
  },
  {
    id: 'economics_law',
    name: { en: 'Economics & Law', vi: 'Giáo dục Kinh tế & Pháp luật' },
    questions: [
      {
        id: 'vn_econ_1',
        points: 4,
        prompt: { en: 'When market demand exceeds supply at current prices, prices tend to:', vi: 'Khi cầu vượt quá cung trên thị trường, giá cả hàng hóa thường có xu hướng:' },
        options: [
          { en: 'Fall sharply', vi: 'Giảm mạnh' },
          { en: 'Rise', vi: 'Tăng lên' },
          { en: 'Stay fixed at zero', vi: 'Bằng không' },
          { en: 'Disappear', vi: 'Không đổi mãi mãi' },
        ],
        correctIndex: 1,
      },
      {
        id: 'vn_econ_2',
        points: 3,
        prompt: { en: 'What does CPI measure in macroeconomics?', vi: 'Chỉ số giá tiêu dùng (CPI) phản ánh điều gì trong nền kinh tế?' },
        options: [
          { en: 'Inflation / cost of consumer basket', vi: 'Mức độ lạm phát / biến động giá rổ hàng tiêu dùng' },
          { en: 'National population growth', vi: 'Tốc độ tăng dân số' },
          { en: 'Total military exports', vi: 'Kim ngạch xuất khẩu vũ khí' },
          { en: 'Corporate tax loopholes', vi: 'Số lượng doanh nghiệp mới' },
        ],
        correctIndex: 0,
      },
      {
        id: 'vn_econ_3',
        points: 2,
        prompt: { en: 'In Vietnam’s legal hierarchy, which document holds the highest legal authority?', vi: 'Trong hệ thống pháp luật Việt Nam, văn bản nào có hiệu lực pháp lý cao nhất?' },
        options: [
          { en: 'Ministerial Circular', vi: 'Thông tư của Bộ trưởng' },
          { en: 'The Constitution (Hiến pháp)', vi: 'Hiến pháp' },
          { en: 'Provincial Decree', vi: 'Quyết định của UBND tỉnh' },
          { en: 'Corporate Charter', vi: 'Điều lệ công ty' },
        ],
        correctIndex: 1,
      },
      {
        id: 'vn_econ_4',
        points: 1,
        prompt: { en: 'Which policy tool does a Central Bank use to curb high inflation?', vi: 'Ngân hàng Trung ương thường sử dụng công cụ nào để kiềm chế lạm phát cao?' },
        options: [
          { en: 'Raise policy interest rates', vi: 'Tăng lãi suất điều hành và thắt chặt cung tiền' },
          { en: 'Print unlimited currency', vi: 'In thêm tiền mặt ồ ạt' },
          { en: 'Eliminate all reserve requirements', vi: 'Xóa bỏ dự trữ bắt buộc' },
          { en: 'Subsidize luxury imports', vi: 'Trợ giá hàng xa xỉ nhập khẩu' },
        ],
        correctIndex: 0,
      },
    ],
  },
];

// ===================== US SAT VERBAL BANK (18 VALIDATED PASSAGE QUESTIONS) =====================
export const US_SAT_VERBAL_POOL: ExamQuestion[] = [
  // ---------- TIER 1 (Foundation — 100 pts) ----------
  {
    id: 'us_rw_t1_1',
    points: 100,
    difficultyTier: 1,
    skillTag: 'vocab',
    passage: {
      en: 'For decades, marine biologists assumed deep-sea hydrothermal vents were lifeless because no sunlight reaches the ocean floor. When submersibles discovered dense colonies of tube worms thriving around superheated mineral chimneys, the finding forced scientists to revise their assumptions about where life can persist.',
      vi: 'Suốt nhiều thập kỷ, các nhà sinh học biển từng cho rằng miệng phun thủy nhiệt dưới đáy đại dương không có sự sống vì ánh sáng mặt trời không thể chiếu tới. Khi tàu lặn phát hiện các quần thể giun ống dày đặc phát triển quanh các cột khoáng nóng rực, phát hiện này buộc giới khoa học phải xem lại giả định về giới hạn của sự sống.',
    },
    prompt: {
      en: 'As used in the passage, what is the closest meaning of "persist"?',
      vi: 'Trong ngữ cảnh đoạn văn trên, từ "persist" (duy trì/tồn tại) có nghĩa gần nhất với phương án nào?',
    },
    options: [
      { en: 'Evaporate rapidly under heat', vi: 'Bốc hơi nhanh dưới nhiệt độ cao' },
      { en: 'Continue to exist despite harsh conditions', vi: 'Tiếp tục tồn tại bất chấp điều kiện khắc nghiệt' },
      { en: 'Migrate toward shallower waters', vi: 'Di cư lên vùng nước nông hơn' },
      { en: 'Remain invisible to radar sensors', vi: 'Không thể bị cảm biến radar phát hiện' },
    ],
    correctIndex: 1,
  },
  {
    id: 'us_rw_t1_2',
    points: 100,
    difficultyTier: 1,
    skillTag: 'transition',
    passage: {
      en: 'Early electric streetcars reduced urban air pollution by replacing thousands of coal-powered carriages across major industrial cities. ___, municipal planners struggled to fund the overhead power lines required to expand streetcar routes into outer residential districts.',
      vi: 'Những tuyến tàu điện mặt đất đời đầu đã giảm ô nhiễm không khí đô thị bằng cách thay thế hàng nghìn cỗ xe chạy than tại các thành phố công nghiệp lớn. ___, các nhà quy hoạch đô thị lại chật vật tìm ngân sách xây dựng đường dây điện trên cao để mở rộng tuyến ra vùng ngoại ô.',
    },
    prompt: {
      en: 'Which choice completes the passage with the most logical transition?',
      vi: 'Lựa chọn nào điền vào chỗ trống với từ chuyển tiếp logic nhất?',
    },
    options: [
      { en: 'For example', vi: 'For example (Ví dụ)' },
      { en: 'Consequently', vi: 'Consequently (Do đó)' },
      { en: 'Nevertheless', vi: 'Nevertheless (Tuy nhiên)' },
      { en: 'In the same way', vi: 'In the same way (Tương tự như vậy)' },
    ],
    correctIndex: 2,
  },
  {
    id: 'us_rw_t1_3',
    points: 100,
    difficultyTier: 1,
    skillTag: 'purpose',
    passage: {
      en: 'In 1912, Japanese botanists gifted 3,000 cherry blossom trees to Washington, D.C., as a symbol of diplomatic friendship. Although the first shipment had to be destroyed due to agricultural pests, a carefully inspected second shipment took root along the Tidal Basin and still draws over a million visitors every spring.',
      vi: 'Năm 1912, các nhà thực vật học Nhật Bản đã trao tặng 3.000 cây hoa anh đào cho Washington, D.C. như biểu tượng hữu nghị ngoại giao. Dù lô cây đầu tiên buộc phải tiêu hủy do sâu bệnh nông nghiệp, lô cây thứ hai được kiểm dịch kỹ lưỡng đã bén rễ quanh hồ Tidal Basin và vẫn thu hút hơn một triệu du khách mỗi mùa xuân.',
    },
    prompt: {
      en: 'What is the main purpose of the passage?',
      vi: 'Mục đích chính của đoạn văn trên là gì?',
    },
    options: [
      { en: 'To explain how a famous diplomatic gift overcame an early setback to endure', vi: 'Giải thích cách một món quà ngoại giao nổi tiếng vượt qua trở ngại ban đầu để trường tồn' },
      { en: 'To argue that cherry trees require warmer climates than Washington, D.C.', vi: 'Lập luận rằng cây anh đào cần khí hậu ấm hơn Washington, D.C.' },
      { en: 'To criticize early twentieth-century agricultural inspection agencies', vi: 'Chỉ trích các cơ quan kiểm dịch nông nghiệp đầu thế kỷ XX' },
      { en: 'To compare spring tourism revenues between Tokyo and Washington', vi: 'So sánh doanh thu du lịch mùa xuân giữa Tokyo và Washington' },
    ],
    correctIndex: 0,
  },
  {
    id: 'us_rw_t1_4',
    points: 100,
    difficultyTier: 1,
    skillTag: 'vocab',
    passage: {
      en: 'Although the architect’s early sketches looked unconventional to city council members, her finalized bridge blueprint won unanimous praise for its structural elegance. Engineers noted that the curved steel arches distributed wind load far more efficiently than standard rectangular trusses.',
      vi: 'Dù các bản phác thảo ban đầu của nữ kiến trúc sư trông khá khác lạ với hội đồng thành phố, bản thiết kế cầu hoàn chỉnh của bà đã nhận được sự tán dương nhất trí nhờ vẻ thanh thoát trong kết cấu. Các kỹ sư ghi nhận hệ vòm thép uốn cong phân tán lực gió hiệu quả hơn nhiều so với giàn chữ nhật truyền thống.',
    },
    prompt: {
      en: 'In context, which choice best describes the meaning of "unanimous"?',
      vi: 'Trong ngữ cảnh đoạn văn, từ "unanimous" mang nghĩa nào sau đây?',
    },
    options: [
      { en: 'Delayed by public hearings', vi: 'Bị trì hoãn bởi các phiên điều trần' },
      { en: 'Cautiously skeptical', vi: 'Hoài nghi một cách thận trọng' },
      { en: 'Restricted to senior engineers', vi: 'Chỉ giới hạn trong nhóm kỹ sư cấp cao' },
      { en: 'Shared by every member without exception', vi: 'Được toàn bộ thành viên đồng thuận tuyệt đối' },
    ],
    correctIndex: 3,
  },

  // ---------- TIER 2 (Standard — 90 pts) ----------
  {
    id: 'us_rw_t2_1',
    points: 90,
    difficultyTier: 2,
    skillTag: 'vocab',
    passage: {
      en: 'When early telescopes captured only a faint blur in the constellation Andromeda, many astronomers dismissed it as a nearby cloud of glowing gas. Subsequent spectroscopic measurements, however, ___ Edwin Hubble’s revolutionary thesis that Andromeda is an independent galaxy millions of light-years away.',
      vi: 'Khi kính thiên văn đời đầu chỉ ghi nhận một vệt mờ nhạt ở chòm sao Tiên Nữ, nhiều nhà thiên văn đã xem nhẹ đó là đám mây khí phát sáng ở gần. Tuy nhiên, các phép đo quang phổ sau đó đã ___ luận thuyết mang tính cách mạng của Edwin Hubble rằng Tiên Nữ là một thiên hà độc lập cách hàng triệu năm ánh sáng.',
    },
    prompt: {
      en: 'Which choice completes the text with the most logical and precise word?',
      vi: 'Từ học thuật nào điền vào chỗ trống phù hợp và chuẩn xác nhất?',
    },
    options: [
      { en: 'corroborated', vi: 'corroborated (chứng thực, củng cố)' },
      { en: 'obscured', vi: 'obscured (làm lu mờ)' },
      { en: 'repudiated', vi: 'repudiated (bác bỏ hoàn toàn)' },
      { en: 'fabricated', vi: 'fabricated (bịa đặt)' },
    ],
    correctIndex: 0,
  },
  {
    id: 'us_rw_t2_2',
    points: 90,
    difficultyTier: 2,
    skillTag: 'inference',
    passage: {
      en: 'Urban ecologists tracked daytime surface temperatures across 40 neighborhoods in Phoenix over three summers. Districts with at least 25 percent native tree canopy recorded afternoon pavement temperatures up to 9°C cooler than adjacent asphalt-heavy blocks, even when building height and traffic density were identical.',
      vi: 'Các nhà sinh thái đô thị theo dõi nhiệt độ bề mặt ban ngày tại 40 khu dân cư ở Phoenix suốt ba mùa hè. Những khu vực có tối thiểu 25% độ che phủ cây bản địa ghi nhận mặt đường buổi chiều mát hơn tới 9°C so với các dãy phố nhiều nhựa đường kế bên, ngay cả khi chiều cao tòa nhà và mật độ giao thông như nhau.',
    },
    prompt: {
      en: 'Which conclusion is best supported by the passage?',
      vi: 'Kết luận nào được đoạn văn ủng hộ trực tiếp nhất?',
    },
    options: [
      { en: 'Traffic restrictions are the sole effective way to cool desert cities.', vi: 'Hạn chế giao thông là cách duy nhất hiệu quả để làm mát đô thị sa mạc.' },
      { en: 'Expanding native tree canopy measurably lowers urban surface heat.', vi: 'Mở rộng độ che phủ cây bản địa giúp giảm rõ rệt nhiệt độ bề mặt đô thị.' },
      { en: 'High-rise towers consistently trap more heat than low-rise homes.', vi: 'Nhà cao tầng luôn giữ nhiệt nhiều hơn nhà thấp tầng.' },
      { en: 'Phoenix experienced unusually mild summers during the three-year study.', vi: 'Phoenix trải qua ba mùa hè mát mẻ bất thường trong thời gian nghiên cứu.' },
    ],
    correctIndex: 1,
  },
  {
    id: 'us_rw_t2_3',
    points: 90,
    difficultyTier: 2,
    skillTag: 'transition',
    passage: {
      en: 'During the 1990s, maritime archaeologists discovered a 2,000-year-old bronze gear mechanism inside an ancient Greek shipwreck off Antikythera. Initially assumed to be a decorative astrolabe, X-ray tomography later revealed interlocking differentials capable of predicting lunar eclipses decades in advance. ___, historians had to push back the timeline of precision mechanical engineering by over a millennium.',
      vi: 'Vào thập niên 1990, các nhà khảo cổ biển tái phân tích cỗ máy bánh răng đồng 2.000 năm tuổi từ một xác tàu đắm cổ Hy Lạp ngoài khơi Antikythera. Ban đầu bị nhầm là thước thiên văn trang trí, chụp cắt lớp tia X sau đó hé lộ hệ bánh răng vi sai dự báo nhật nguyệt thực trước nhiều thập kỷ. ___, giới sử học buộc phải lùi mốc thời gian ra đời của cơ khí chính xác sớm hơn cả nghìn năm.',
    },
    prompt: {
      en: 'Which transition most logically connects the final sentence to the preceding evidence?',
      vi: 'Từ chuyển tiếp nào kết nối câu cuối với bằng chứng phía trước hợp lý nhất?',
    },
    options: [
      { en: 'On the other hand', vi: 'On the other hand (Mặt khác)' },
      { en: 'In contrast', vi: 'In contrast (Trái lại)' },
      { en: 'Accordingly', vi: 'Accordingly (Theo đó / Vì lẽ đó)' },
      { en: 'Regardless', vi: 'Regardless (Bất kể điều đó)' },
    ],
    correctIndex: 2,
  },
  {
    id: 'us_rw_t2_4',
    points: 90,
    difficultyTier: 2,
    skillTag: 'evidence',
    passage: {
      en: 'An agricultural economist argues that introducing solar-powered cold-storage hubs in rural farming districts significantly raises smallholders’ annual incomes by letting them wait to sell perishable harvests after peak-season gluts subside.',
      vi: 'Một nhà kinh tế nông nghiệp lập luận rằng việc lắp đặt kho lạnh chạy điện mặt trời tại vùng nông thôn giúp nông hộ nhỏ tăng mạnh thu nhập hằng năm, vì họ có thể trữ nông sản dễ hỏng qua giai đoạn rớt giá chính vụ.',
    },
    prompt: {
      en: 'Which finding, if true, would most directly support the economist’s argument?',
      vi: 'Phát hiện nào sau đây nếu đúng sẽ củng cố trực tiếp nhất lập luận của nhà kinh tế?',
    },
    options: [
      { en: 'Solar panels require quarterly cleaning in dusty agricultural regions.', vi: 'Tấm pin mặt trời cần được vệ sinh định kỳ hằng quý ở vùng nhiều bụi.' },
      { en: 'Consumers in urban centers prefer organic tomatoes over greenhouse varieties.', vi: 'Người tiêu dùng đô thị ưa chuộng cà chua hữu cơ hơn giống trồng nhà kính.' },
      { en: 'Farmers near cold-storage hubs sold crops 3 weeks later at 38% higher net profit.', vi: 'Nông dân gần kho lạnh bán nông sản muộn hơn 3 tuần với lợi nhuận ròng cao hơn 38%.' },
      { en: 'Rural road paving projects reduced fuel costs for long-haul freight trucks.', vi: 'Dự án trải nhựa đường nông thôn giúp giảm chi phí nhiên liệu xe tải đường dài.' },
    ],
    correctIndex: 2,
  },

  // ---------- TIER 3 (Intermediate-Hard — 80 pts) ----------
  {
    id: 'us_rw_t3_1',
    points: 80,
    difficultyTier: 3,
    skillTag: 'evidence',
    passage: {
      en: 'A coastal biologist claims that restoring seagrass meadows sequesters atmospheric carbon far more effectively per hectare than reforesting inland tropical zones. She recommends redirecting international carbon-offset funds primarily toward shallow coastal seagrass initiatives.',
      vi: 'Một nhà sinh học ven biển khẳng định việc phục hồi thảm cỏ biển cô lập carbon khí quyển trên mỗi héc-ta hiệu quả hơn nhiều so với trồng rừng nhiệt đới nội địa. Bà khuyến nghị chuyển phần lớn quỹ tín chỉ carbon quốc tế sang các dự án cỏ biển ven bờ.',
    },
    prompt: {
      en: 'Which empirical finding would most directly weaken the biologist’s recommendation?',
      vi: 'Phát hiện thực nghiệm nào sau đây làm suy yếu trực tiếp nhất khuyến nghị của nhà sinh học?',
    },
    options: [
      { en: 'Tropical forests occupy a larger total surface area worldwide than coastlines.', vi: 'Rừng nhiệt đới chiếm tổng diện tích toàn cầu lớn hơn vùng ven biển.' },
      { en: 'Restored seagrass sediments emit dissolved methane that offsets 80% of net carbon capture.', vi: 'Trầm tích cỏ biển phục hồi phát thải khí mê-tan triệt tiêu tới 80% lượng carbon hấp thụ ròng.' },
      { en: 'Juvenile reef fish use healthy seagrass blades as shelter from predators.', vi: 'Cá rạn con sử dụng thảm cỏ biển khỏe mạnh làm nơi trú ẩn khỏi thiên địch.' },
      { en: 'Coastal tourism often rises when murky bay waters become clearer.', vi: 'Du lịch ven biển thường tăng khi nước vịnh trong xanh hơn.' },
    ],
    correctIndex: 1,
  },
  {
    id: 'us_rw_t3_2',
    points: 80,
    difficultyTier: 3,
    skillTag: 'vocab',
    passage: {
      en: 'Critics initially dismissed the novelist’s sparse, unadorned sentences as lacking emotional depth. Yet literary scholars later argued that this deliberate restraint made moments of grief far more ___, since readers filled the silences with their own lived empathy.',
      vi: 'Giới phê bình ban đầu chê bai những câu văn tối giản, không hoa mỹ của nhà văn là thiếu chiều sâu cảm xúc. Thế nhưng các học giả văn học sau đó lập luận rằng chính sự tiết chế có chủ đích ấy khiến những khoảnh khắc mất mát trở nên ___ hơn nhiều, bởi độc giả tự lấp đầy khoảng lặng bằng sự đồng cảm của chính mình.',
    },
    prompt: {
      en: 'Which word best completes the sentence in context?',
      vi: 'Từ nào điền vào chỗ trống phù hợp nhất với sắc thái đoạn văn?',
    },
    options: [
      { en: 'redundant', vi: 'redundant (dư thừa)' },
      { en: 'ambiguous', vi: 'ambiguous (mơ hồ)' },
      { en: 'trivial', vi: 'trivial (tầm thường)' },
      { en: 'poignant', vi: 'poignant (sâu sắc, day dứt)' },
    ],
    correctIndex: 3,
  },
  {
    id: 'us_rw_t3_3',
    points: 80,
    difficultyTier: 3,
    skillTag: 'purpose',
    passage: {
      en: 'Conventional histories of Renaissance banking focus heavily on Florence’s Medici family. However, recently digitized merchant ledgers from Venice and Antwerp reveal that cooperative guilds of mid-sized traders pioneered standardized bills of exchange decades earlier, lowering cross-border settlement risk long before elite banking dynasties emerged.',
      vi: 'Lịch sử truyền thống về ngành ngân hàng thời Phục hưng thường tập trung dày đặc vào gia tộc Medici ở Florence. Tuy nhiên, các sổ cái thương nhân mới được số hóa từ Venice và Antwerp cho thấy những phường hội thương nhân quy mô vừa đã tiên phong chuẩn hóa hối phiếu sớm hơn hàng thập kỷ, giảm rủi ro thanh toán xuyên biên giới từ rất lâu trước khi các triều đại ngân hàng tinh hoa xuất hiện.',
    },
    prompt: {
      en: 'What is the primary function of the second sentence in the passage?',
      vi: 'Chức năng chính của câu thứ hai trong đoạn văn là gì?',
    },
    options: [
      { en: 'It introduces archival evidence that challenges a widely accepted historical narrative.', vi: 'Đưa ra bằng chứng lưu trữ nhằm thách thức một cách nhìn lịch sử phổ biến.' },
      { en: 'It confirms that the Medici family invented bills of exchange in Florence.', vi: 'Xác nhận gia tộc Medici là người phát minh ra hối phiếu tại Florence.' },
      { en: 'It explains why Antwerp’s textile trade declined during the sixteenth century.', vi: 'Giải thích lý do ngành dệt may Antwerp suy thoái vào thế kỷ XVI.' },
      { en: 'It summarizes modern digital preservation methods used by European libraries.', vi: 'Tóm tắt các phương pháp bảo tồn số hiện đại của thư viện châu Âu.' },
    ],
    correctIndex: 0,
  },
  {
    id: 'us_rw_t3_4',
    points: 80,
    difficultyTier: 3,
    skillTag: 'inference',
    passage: {
      en: 'Neuroscientists studying bilingual adults noticed that participants who switched languages multiple times daily outperformed monolingual peers on rapid task-switching tests, though both groups scored identically on pure short-term memory recall. Interestingly, bilinguals who used each language in strictly separate settings showed no task-switching advantage.',
      vi: 'Các nhà khoa học thần kinh nghiên cứu người trưởng thành song ngữ nhận thấy những người chuyển đổi ngôn ngữ nhiều lần mỗi ngày vượt trội nhóm đơn ngữ ở bài kiểm tra chuyển đổi tác vụ nhanh, dù cả hai nhóm đạt điểm tương đương về trí nhớ ngắn hạn thuần túy. Đáng chú ý, người song ngữ sử dụng hai ngôn ngữ ở các bối cảnh hoàn toàn tách biệt lại không có lợi thế chuyển đổi tác vụ này.',
    },
    prompt: {
      en: 'Which inference is most strongly supported by the study’s findings?',
      vi: 'Suy luận nào được kết quả nghiên cứu ủng hộ mạnh mẽ nhất?',
    },
    options: [
      { en: 'Learning a second language automatically expands short-term memory capacity.', vi: 'Học ngôn ngữ thứ hai tự động mở rộng dung lượng trí nhớ ngắn hạn.' },
      { en: 'Frequent active switching between languages, rather than bilingualism alone, drives the cognitive flexibility gain.', vi: 'Việc chuyển đổi ngôn ngữ thường xuyên, chứ không chỉ bản thân việc biết hai ngôn ngữ, mới tạo ra lợi thế linh hoạt nhận thức.' },
      { en: 'Monolingual adults perform better when given verbal rather than visual prompts.', vi: 'Người đơn ngữ làm bài tốt hơn khi nhận chỉ dẫn bằng lời nói thay vì hình ảnh.' },
      { en: 'Bilingual speakers should avoid mixing languages within the same workplace.', vi: 'Người song ngữ nên tránh sử dụng xen kẽ ngôn ngữ trong cùng môi trường làm việc.' },
    ],
    correctIndex: 1,
  },

  // ---------- TIER 4 (Hard — 70 pts) ----------
  {
    id: 'us_rw_t4_1',
    points: 70,
    difficultyTier: 4,
    skillTag: 'evidence',
    passage: {
      en: 'Paleoclimatologists long attributed the sudden decline of the Bronze Age Indus urban centers solely to an abrupt century-long megadrought. Yet sediment cores extracted from ancient riverbeds show that while monsoon rainfall gradually weakened over 300 years, inhabitants adapted by shifting from water-intensive wheat to drought-tolerant millet and decentralizing into smaller farming villages.',
      vi: 'Các nhà cổ khí hậu học từ lâu quy sự suy tàn đột ngột của các đô thị sông Ấn thời Đồ đồng chỉ do một đợt đại hạn hán bất ngờ kéo dài cả thế kỷ. Thế nhưng lõi trầm tích từ lòng sông cổ cho thấy lượng mưa gió mùa thực chất suy giảm dần trong 300 năm, còn cư dân đã thích nghi bằng cách chuyển từ lúa mì cần nhiều nước sang cây kê chịu hạn và phân tán thành các làng nông nghiệp nhỏ hơn.',
    },
    prompt: {
      en: 'How does the sediment core evidence affect the traditional megadrought hypothesis?',
      vi: 'Bằng chứng lõi trầm tích tác động thế nào đến giả thuyết đại hạn hán truyền thống?',
    },
    options: [
      { en: 'It proves that Indus cities were abandoned due to volcanic eruptions rather than climate.', vi: 'Chứng minh các đô thị sông Ấn bị bỏ hoang do núi lửa chứ không phải khí hậu.' },
      { en: 'It demonstrates that wheat yields actually increased during drier monsoon cycles.', vi: 'Cho thấy năng suất lúa mì thực chất tăng lên trong chu kỳ gió mùa khô hạn.' },
      { en: 'It reframes the transition as a gradual agricultural adaptation rather than an abrupt collapse.', vi: 'Tái định hình quá trình biến đổi là sự thích nghi nông nghiệp dần dần thay vì sụp đổ đột ngột.' },
      { en: 'It confirms that monsoon rainfall vanished overnight across northern India.', vi: 'Xác nhận lượng mưa gió mùa đã biến mất chỉ sau một đêm trên khắp miền bắc Ấn Độ.' },
    ],
    correctIndex: 2,
  },
  {
    id: 'us_rw_t4_2',
    points: 70,
    difficultyTier: 4,
    skillTag: 'vocab',
    passage: {
      en: 'While early artificial-intelligence benchmarks rewarded models that memorized curated textbook answers, modern evaluation panels emphasize dynamic reasoning tests. Because real-world diagnostics rarely present textbook symmetry, a model’s ability to generalize under uncertainty has become ___ for clinical deployment.',
      vi: 'Trong khi các bộ tiêu chuẩn AI đời đầu khen thưởng những mô hình học thuộc đáp án sách giáo khoa chuẩn hóa, các hội đồng đánh giá hiện đại nhấn mạnh bài kiểm tra suy luận linh hoạt. Vì chẩn đoán thực tế hiếm khi hoàn hảo như sách vở, năng lực khái quát hóa trong điều kiện bất định đã trở nên ___ đối với ứng dụng lâm sàng.',
    },
    prompt: {
      en: 'Which choice completes the passage with the most precise academic word?',
      vi: 'Lựa chọn nào hoàn thiện đoạn văn với từ học thuật chính xác nhất?',
    },
    options: [
      { en: 'indispensable', vi: 'indispensable (tất yếu, không thể thiếu)' },
      { en: 'superfluous', vi: 'superfluous (dư thừa, không cần thiết)' },
      { en: 'ephemeral', vi: 'ephemeral (chóng tàn, phù du)' },
      { en: 'ornamental', vi: 'ornamental (mang tính trang trí)' },
    ],
    correctIndex: 0,
  },
  {
    id: 'us_rw_t4_3',
    points: 70,
    difficultyTier: 4,
    skillTag: 'transition',
    passage: {
      en: 'Initial solid-state battery prototypes suffered from microscopic lithium dendrites that pierced internal separators after fewer than fifty charge cycles. ___, the ceramic-composite electrolyte unveiled by Kyoto materials chemists this year sustained over 1,200 rapid cycles with less than four percent capacity fade.',
      vi: 'Các nguyên mẫu pin thể rắn đời đầu gặp hiện tượng sợi tinh thể lithium siêu nhỏ đâm thủng màng ngăn sau chưa đầy 50 chu kỳ sạc. ___, chất điện phân gốm tổng hợp do các nhà hóa học vật liệu Kyoto công bố năm nay duy trì trên 1.200 chu kỳ sạc nhanh với độ suy giảm dung lượng dưới 4%.',
    },
    prompt: {
      en: 'Which transition best signals the relationship between the two sentences?',
      vi: 'Cụm từ chuyển tiếp nào thể hiện chuẩn xác nhất quan hệ giữa hai câu?',
    },
    options: [
      { en: 'In addition', vi: 'In addition (Ngoài ra)' },
      { en: 'For instance', vi: 'For instance (Ví dụ)' },
      { en: 'Therefore', vi: 'Therefore (Vì vậy)' },
      { en: 'By contrast', vi: 'By contrast (Trái lại / Ngược lại)' },
    ],
    correctIndex: 3,
  },

  // ---------- TIER 5 (Elite — 60 pts) ----------
  {
    id: 'us_rw_t5_1',
    points: 60,
    difficultyTier: 5,
    skillTag: 'inference',
    passage: {
      en: 'Behavioral economists compared two identical retirement savings plans offered to employees at separate branches of a logistics firm. Branch A required workers to opt in by signing a one-page form, yielding 41% enrollment; Branch B enrolled workers automatically while allowing penalty-free opt-out via the exact same form, yielding 89% enrollment after twelve months.',
      vi: 'Các nhà kinh tế học hành vi so sánh hai chương trình tiết kiệm hưu trí giống hệt nhau tại hai chi nhánh của cùng một công ty logistics. Chi nhánh A yêu cầu nhân viên tự đăng ký bằng mẫu đơn một trang, đạt tỷ lệ tham gia 41%; Chi nhánh B tự động đăng ký kèm quyền hủy miễn phí bằng đúng mẫu đơn đó, đạt tỷ lệ tham gia 89% sau 12 tháng.',
    },
    prompt: {
      en: 'What does this experiment most compellingly illustrate about economic decision-making?',
      vi: 'Thí nghiệm này minh họa thuyết phục nhất điều gì về hành vi ra quyết định kinh tế?',
    },
    options: [
      { en: 'Logistics workers at Branch B earned significantly higher base wages than those at Branch A.', vi: 'Nhân viên chi nhánh B có mức lương cơ bản cao hơn hẳn chi nhánh A.' },
      { en: 'Default choice architecture exerts a powerful influence even when switching costs are minimal.', vi: 'Thiết kế lựa chọn mặc định tạo ảnh hưởng cực mạnh ngay cả khi chi phí thay đổi rất nhỏ.' },
      { en: 'Employees universally distrust retirement funds that require written signatures.', vi: 'Nhân viên nói chung không tin tưởng các quỹ hưu trí yêu cầu chữ ký văn bản.' },
      { en: 'Automatic enrollment increases long-term investment returns regardless of market cycles.', vi: 'Tự động đăng ký làm tăng tỷ suất sinh lời đầu tư bất chấp chu kỳ thị trường.' },
    ],
    correctIndex: 1,
  },
  {
    id: 'us_rw_t5_2',
    points: 60,
    difficultyTier: 5,
    skillTag: 'evidence',
    passage: {
      en: 'Astrophysicist Dr. Maya Lin proposes that irregular brightness dips around star KIC-8462852 are caused by a shattered swarm of icy exocomets rather than an opaque solid ring. Because tiny ice dust scatters shorter blue wavelengths more strongly than longer infrared wavelengths, the two hypotheses predict measurably different light signatures during dimming events.',
      vi: 'Nhà vật lý thiên văn TS. Maya Lin đề xuất rằng các đợt giảm độ sáng bất thường quanh ngôi sao KIC-8462852 bắt nguồn từ đám mảnh vỡ sao chổi băng thay vì một vành đai rắn đặc. Vì bụi băng siêu mịn tán xạ mạnh bước sóng xanh ngắn hơn so với tia hồng ngoại bước sóng dài, hai giả thuyết dự báo dấu hiệu quang phổ khác nhau rõ rệt trong lúc độ sáng suy giảm.',
    },
    prompt: {
      en: 'Which observation during a dimming event would best corroborate Dr. Lin’s exocomet hypothesis?',
      vi: 'Quan sát nào trong đợt giảm sáng sẽ củng cố tốt nhất giả thuyết sao chổi băng của TS. Lin?',
    },
    options: [
      { en: 'Ultraviolet and blue light dims far more sharply than infrared light.', vi: 'Ánh sáng tử ngoại và xanh lam giảm mạnh hơn nhiều so với ánh sáng hồng ngoại.' },
      { en: 'All wavelengths from X-ray to radio dim by the exact same percentage simultaneously.', vi: 'Mọi bước sóng từ tia X đến sóng vô tuyến đều giảm đúng cùng một tỷ lệ phần trăm.' },
      { en: 'The star’s surface temperature increases by 400 Kelvin during every dip.', vi: 'Nhiệt độ bề mặt ngôi sao tăng thêm 400 Kelvin trong mỗi đợt giảm sáng.' },
      { en: 'Nearby galaxies display identical periodic brightness fluctuations.', vi: 'Các thiên hà lân cận cũng xuất hiện dao động độ sáng tuần hoàn giống hệt.' },
    ],
    correctIndex: 0,
  },
  {
    id: 'us_rw_t5_3',
    points: 60,
    difficultyTier: 5,
    skillTag: 'purpose',
    passage: {
      en: 'In 1854, physician John Snow mapped cholera fatalities around London’s Broad Street water pump, demonstrating clusters centered on a single contaminated well. Though contemporary medical journals initially clung to miasma theory—blaming "bad air"—Snow’s spatial visualization laid the methodological cornerstone for modern epidemiology, turning raw municipal death records into actionable public-health evidence.',
      vi: 'Năm 1854, bác sĩ John Snow vẽ bản đồ các ca tử vong do dịch tả quanh giếng bơm Broad Street ở London, chứng minh các ổ dịch tập trung quanh một nguồn nước nhiễm bẩn duy nhất. Dù tạp chí y khoa đương thời ban đầu vẫn bám víu thuyết chướng khí — đổ lỗi cho "không khí độc" — bản đồ không gian của Snow đã đặt nền móng phương pháp luận cho dịch tễ học hiện đại, biến hồ sơ tử vong thành bằng chứng y tế công cộng có giá trị hành động.',
    },
    prompt: {
      en: 'Which statement best captures the overarching claim of the passage?',
      vi: 'Nhận định nào khái quát chính xác nhất luận điểm trung tâm của đoạn văn?',
    },
    options: [
      { en: 'Victorian medical journals immediately abandoned miasma theory in 1854.', vi: 'Các tạp chí y khoa thời Victoria đã lập tức từ bỏ thuyết chướng khí vào năm 1854.' },
      { en: 'London rebuilt its entire underground sewer system before Snow completed his map.', vi: 'London đã xây lại toàn bộ hệ thống cống ngầm trước khi Snow hoàn thiện bản đồ.' },
      { en: 'John Snow’s geographic analysis pioneered data-driven epidemiology despite initial institutional resistance.', vi: 'Phân tích địa lý của John Snow đã khai sinh dịch tễ học dựa trên dữ liệu bất chấp sự phản đối ban đầu của giới học thuật.' },
      { en: 'Cholera outbreaks in Europe were caused exclusively by airborne industrial pollutants.', vi: 'Các đợt dịch tả tại châu Âu hoàn toàn bắt nguồn từ chất ô nhiễm công nghiệp trong không khí.' },
    ],
    correctIndex: 2,
  },
];

export function selectUsSatVerbalQuestions(rng: () => number = Math.random): ExamQuestion[] {
  const tiers: Array<1 | 2 | 3 | 4 | 5> = [1, 2, 3, 4, 5];
  return tiers.map((tier) => {
    const candidates = US_SAT_VERBAL_POOL.filter((q) => q.difficultyTier === tier);
    const idx = Math.floor(rng() * candidates.length) % candidates.length;
    return candidates[idx];
  });
}

// ===================== US SAT EXAM (5 RW + 5 MATH = 10 QUESTIONS) =====================
export const US_SAT_SUBJECTS: ExamSubject[] = [
  {
    id: 'sat_rw',
    name: { en: 'Reading & Writing (5 Qs)', vi: 'Đọc hiểu & Viết SAT (5 câu)' },
    questions: [
      US_SAT_VERBAL_POOL[0],
      US_SAT_VERBAL_POOL[4],
      US_SAT_VERBAL_POOL[8],
      US_SAT_VERBAL_POOL[12],
      US_SAT_VERBAL_POOL[15],
    ],
  },
  {
    id: 'sat_math',
    name: { en: 'SAT Mathematics (5 Qs)', vi: 'Toán SAT (5 câu)' },
    questions: [
      {
        id: 'us_math_1',
        points: 100,
        prompt: {
          en: 'If 3(x - 4) = 21, what is the value of x + 2?',
          vi: 'Nếu 3(x - 4) = 21, giá trị của x + 2 là bao nhiêu?',
        },
        options: [
          { en: '11', vi: '11' },
          { en: '13', vi: '13' },
          { en: '9', vi: '9' },
          { en: '15', vi: '15' },
        ],
        correctIndex: 1,
      },
      {
        id: 'us_math_2',
        points: 90,
        prompt: {
          en: 'A quadratic function f(x) = x² - 8x + k has exactly one real x-intercept. What is k?',
          vi: 'Hàm bậc hai f(x) = x² - 8x + k có đúng 1 nghiệm thực duy nhất. Giá trị của k là?',
        },
        options: [
          { en: '8', vi: '8' },
          { en: '12', vi: '12' },
          { en: '16', vi: '16' },
          { en: '64', vi: '64' },
        ],
        correctIndex: 2,
      },
      {
        id: 'us_math_3',
        points: 80,
        prompt: {
          en: 'A line passes through (2, 5) and (6, 17). What is its y-intercept?',
          vi: 'Một đường thẳng đi qua (2, 5) và (6, 17). Tung độ gốc (y-intercept) bằng bao nhiêu?',
        },
        options: [
          { en: '-1', vi: '-1' },
          { en: '1', vi: '1' },
          { en: '3', vi: '3' },
          { en: '-3', vi: '-3' },
        ],
        correctIndex: 0, // slope = 3, y = 3x - 1
      },
      {
        id: 'us_math_4',
        points: 70,
        prompt: {
          en: 'If 2x + 3y = 18 and x - y = 4, what is the value of x + y?',
          vi: 'Cho hệ 2x + 3y = 18 và x - y = 4. Giá trị của x + y là bao nhiêu?',
        },
        options: [
          { en: '6', vi: '6' },
          { en: '8', vi: '8' },
          { en: '10', vi: '10' },
          { en: '7', vi: '7' },
        ],
        correctIndex: 1, // x=6, y=2 -> x+y=8
      },
      {
        id: 'us_math_5',
        points: 60,
        prompt: {
          en: 'A circle has equation (x - 3)² + (y + 2)² = 49. What is its circumference?',
          vi: 'Đường tròn có phương trình (x - 3)² + (y + 2)² = 49. Chu vi của đường tròn là?',
        },
        options: [
          { en: '7π', vi: '7π' },
          { en: '14π', vi: '14π' },
          { en: '49π', vi: '49π' },
          { en: '28π', vi: '28π' },
        ],
        correctIndex: 1,
      },
    ],
  },
];

// ===================== SOUTH KOREA SUNEUNG (수능) =====================
export const KR_SUNEUNG_SUBJECTS: ExamSubject[] = [
  {
    id: 'kr_korean',
    name: { en: 'Korean (국어)', vi: 'Tiếng Hàn (국어)' },
    questions: [
      {
        id: 'kr_kor_1',
        points: 4,
        prompt: { en: 'What is the native Korean alphabet created under King Sejong called?', vi: 'Bảng chữ cái Hàn Quốc do Vua Sejong sáng chế có tên là gì?' },
        options: [
          { en: 'Hangul (한글)', vi: 'Hangul (한글)' },
          { en: 'Katakana', vi: 'Katakana' },
          { en: 'Pinyin', vi: 'Bính âm' },
          { en: 'Kanji', vi: 'Chữ Hán' },
        ],
        correctIndex: 0,
      },
      {
        id: 'kr_kor_2',
        points: 3,
        prompt: { en: 'In Korean literary analysis, "사자성어" refers to:', vi: 'Trong văn học Hàn Quốc, thuật ngữ "사자성어" chỉ điều gì?' },
        options: [
          { en: 'Four-character idioms', vi: 'Thành ngữ Hán-Hàn bốn chữ' },
          { en: 'Modern free verse', vi: 'Thơ tự do hiện đại' },
          { en: 'Folk drum rhythm', vi: 'Nhịp trống dân gian' },
          { en: 'Newspaper editorials', vi: 'Xã luận báo chí' },
        ],
        correctIndex: 0,
      },
      {
        id: 'kr_kor_3',
        points: 2,
        prompt: { en: 'In argumentative passages, a counterargument followed by refutation strengthens:', vi: 'Trong bài đọc nghị luận, việc nêu phản đề rồi bác bỏ giúp củng cố điều gì?' },
        options: [
          { en: 'Logical persuasiveness of the thesis', vi: 'Tính thuyết phục và chặt chẽ của luận điểm' },
          { en: 'Poetic rhyme', vi: 'Vần điệu thơ ca' },
          { en: 'Ambiguity', vi: 'Sự mơ hồ' },
          { en: 'Subjective bias', vi: 'Cảm tính chủ quan' },
        ],
        correctIndex: 0,
      },
      {
        id: 'kr_kor_4',
        points: 1,
        prompt: { en: 'Which Joseon prose poem genre celebrates exile and nature ("속미인곡")?', vi: 'Thể loại văn học trung đại nào của Triều Tiên tiêu biểu qua tác phẩm "속미인곡"?' },
        options: [
          { en: 'Gasa (가사)', vi: 'Ca từ (Gasa / 가사)' },
          { en: 'Haiku', vi: 'Haiku' },
          { en: 'Sonnet', vi: 'Sonnet' },
          { en: 'Novella', vi: 'Tiểu thuyết ngắn' },
        ],
        correctIndex: 0,
      },
    ],
  },
  {
    id: 'kr_math',
    name: { en: 'Mathematics (수학)', vi: 'Toán học (수학)' },
    questions: [
      {
        id: 'kr_m_1',
        points: 4,
        prompt: { en: 'Compute log₂(32):', vi: 'Tính giá trị của log₂(32):' },
        options: [
          { en: '4', vi: '4' },
          { en: '5', vi: '5' },
          { en: '6', vi: '6' },
          { en: '16', vi: '16' },
        ],
        correctIndex: 1,
      },
      {
        id: 'kr_m_2',
        points: 3,
        prompt: { en: 'An arithmetic sequence has a₁ = 3 and common difference d = 4. Find a₆:', vi: 'Cấp số cộng có số hạng đầu a₁ = 3 và công sai d = 4. Tìm a₆:' },
        options: [
          { en: '19', vi: '19' },
          { en: '23', vi: '23' },
          { en: '27', vi: '27' },
          { en: '24', vi: '24' },
        ],
        correctIndex: 1,
      },
      {
        id: 'kr_m_3',
        points: 2,
        prompt: { en: 'If f(x) = x³ - 6x² + 9x, at which x does f(x) reach a local maximum?', vi: 'Hàm số f(x) = x³ - 6x² + 9x đạt cực đại tại x bằng bao nhiêu?' },
        options: [
          { en: 'x = 1', vi: 'x = 1' },
          { en: 'x = 2', vi: 'x = 2' },
          { en: 'x = 3', vi: 'x = 3' },
          { en: 'x = 0', vi: 'x = 0' },
        ],
        correctIndex: 0,
      },
      {
        id: 'kr_m_4',
        points: 1,
        prompt: { en: 'Evaluate lim(n→∞) (3n² + 5n) / (n² + 2):', vi: 'Tính giới hạn lim(n→∞) (3n² + 5n) / (n² + 2):' },
        options: [
          { en: '0', vi: '0' },
          { en: '2.5', vi: '2.5' },
          { en: '3', vi: '3' },
          { en: '∞', vi: '∞' },
        ],
        correctIndex: 2,
      },
    ],
  },
  {
    id: 'kr_english',
    name: { en: 'English (영어)', vi: 'Tiếng Anh (영어)' },
    questions: [
      {
        id: 'kr_e_1',
        points: 4,
        prompt: { en: 'Select the synonym of "resilient":', vi: 'Từ nào đồng nghĩa với "resilient"?' },
        options: [
          { en: 'Adaptable & tough', vi: 'Kiên cường & phục hồi nhanh' },
          { en: 'Brittle', vi: 'Giòn dễ vỡ' },
          { en: 'Indifferent', vi: 'Thờ ơ' },
          { en: 'Temporary', vi: 'Tạm bợ' },
        ],
        correctIndex: 0,
      },
      {
        id: 'kr_e_2',
        points: 3,
        prompt: { en: '"Not only ___ the experiment succeed, but it also cut costs in half."', vi: 'Hoàn thành câu đảo ngữ: "Not only ___ the experiment succeed, but it also cut costs in half."' },
        options: [
          { en: 'did', vi: 'did' },
          { en: 'was', vi: 'was' },
          { en: 'had', vi: 'had' },
          { en: 'does', vi: 'does' },
        ],
        correctIndex: 0,
      },
      {
        id: 'kr_e_3',
        points: 2,
        prompt: { en: 'In reading comprehension, "empirical evidence" means proof based on:', vi: 'Trong đọc hiểu học thuật, "empirical evidence" nghĩa là bằng chứng dựa trên:' },
        options: [
          { en: 'Observation and experiment', vi: 'Quan sát và thực nghiệm' },
          { en: 'Pure myth', vi: 'Truyền thuyết dân gian' },
          { en: 'Personal preference', vi: 'Sở thích cá nhân' },
          { en: 'Rumor', vi: 'Tin đồn' },
        ],
        correctIndex: 0,
      },
      {
        id: 'kr_e_4',
        points: 1,
        prompt: { en: '"The policy’s unintended consequences ___ its stated benefits."', vi: 'Chọn động từ phù hợp ngữ cảnh: "The policy’s unintended consequences ___ its stated benefits."' },
        options: [
          { en: 'outweighed', vi: 'outweighed (lớn hơn / lấn át)' },
          { en: 'applauded', vi: 'applauded' },
          { en: 'inhabited', vi: 'inhabited' },
          { en: 'borrowed', vi: 'borrowed' },
        ],
        correctIndex: 0,
      },
    ],
  },
  {
    id: 'kr_inquiry',
    name: { en: 'Elective Inquiry (탐구)', vi: 'Khoa học & Xã hội (탐구)' },
    questions: [
      {
        id: 'kr_inq_1',
        points: 4,
        prompt: { en: 'Which phenomenon explains why semiconductors conduct better when doped?', vi: 'Hiện tượng nào giúp chất bán dẫn dẫn điện tốt hơn khi pha tạp chất?' },
        options: [
          { en: 'Extra charge carriers (electrons/holes)', vi: 'Tăng mật độ hạt tải điện (electron hoặc lỗ trống)' },
          { en: 'Nuclear fission', vi: 'Phân hạch hạt nhân' },
          { en: 'Magnetic levitation', vi: 'Từ trường nâng' },
          { en: 'Thermal freezing', vi: 'Đóng băng nhiệt' },
        ],
        correctIndex: 0,
      },
      {
        id: 'kr_inq_2',
        points: 3,
        prompt: { en: 'Opportunity cost in economics represents:', vi: 'Chi phí cơ hội trong kinh tế học là gì?' },
        options: [
          { en: 'Value of the next best alternative foregone', vi: 'Giá trị của lựa chọn thay thế tốt nhất bị bỏ qua' },
          { en: 'Zero-risk profit', vi: 'Lợi nhuận phi rủi ro' },
          { en: 'Government VAT rate', vi: 'Thuế giá trị gia tăng' },
          { en: 'Fixed factory rent', vi: 'Tiền thuê nhà xưởng cố định' },
        ],
        correctIndex: 0,
      },
      {
        id: 'kr_inq_3',
        points: 2,
        prompt: { en: 'A catalyst increases a chemical reaction rate by:', vi: 'Chất xúc tác làm tăng tốc độ phản ứng hóa học bằng cách nào?' },
        options: [
          { en: 'Lowering activation energy', vi: 'Làm giảm năng lượng hoạt hóa' },
          { en: 'Increasing molar mass', vi: 'Tăng khối lượng mol' },
          { en: 'Freezing the solvent', vi: 'Đóng băng dung môi' },
          { en: 'Being permanently consumed', vi: 'Bị tiêu hao hết sau phản ứng' },
        ],
        correctIndex: 0,
      },
      {
        id: 'kr_inq_4',
        points: 1,
        prompt: { en: 'According to Kepler’s Second Law, a planet moves fastest in its elliptical orbit when:', vi: 'Theo Định luật II Kepler, hành tinh chuyển động nhanh nhất trên quỹ đạo elip khi:' },
        options: [
          { en: 'Closest to the Sun (perihelion)', vi: 'Ở điểm cận nhật (gần Mặt Trời nhất)' },
          { en: 'Farthest from the Sun (aphelion)', vi: 'Ở điểm viễn nhật' },
          { en: 'At the vernal equinox', vi: 'Vào ngày xuân phân' },
          { en: 'During a lunar eclipse', vi: 'Khi nguyệt thực xảy ra' },
        ],
        correctIndex: 0,
      },
    ],
  },
];

// ===================== JAPAN KYOTSU COMMON TEST (共通テスト) =====================
export const JP_KYOTSU_SUBJECTS: ExamSubject[] = [
  {
    id: 'jp_japanese',
    name: { en: 'Japanese (国語)', vi: 'Ngữ văn Nhật (国語)' },
    questions: [
      {
        id: 'jp_j_1',
        points: 4,
        prompt: { en: 'Which classical work by Murasaki Shikibu is regarded as the world’s first novel?', vi: 'Tác phẩm kinh điển nào của Murasaki Shikibu được xem là tiểu thuyết đầu tiên của nhân loại?' },
        options: [
          { en: 'The Tale of Genji (源氏物語)', vi: 'Truyện Genji (源氏物語)' },
          { en: 'The Pillow Book', vi: 'Sách Gối Đầu' },
          { en: 'Kokoro', vi: 'Kokoro' },
          { en: 'Snow Country', vi: 'Xứ Tuyết' },
        ],
        correctIndex: 0,
      },
      {
        id: 'jp_j_2',
        points: 3,
        prompt: { en: 'A haiku traditionally follows which syllable (mora) structure?', vi: 'Một bài thơ Haiku truyền thống tuân theo cấu trúc âm tiết nào?' },
        options: [
          { en: '5 - 7 - 5', vi: '5 - 7 - 5' },
          { en: '7 - 7 - 5', vi: '7 - 7 - 5' },
          { en: '4 - 4 - 4', vi: '4 - 4 - 4' },
          { en: '6 - 8 - 6', vi: '6 - 8 - 6' },
        ],
        correctIndex: 0,
      },
      {
        id: 'jp_j_3',
        points: 2,
        prompt: { en: 'Who wrote the Meiji-era masterpiece "Kokoro"?', vi: 'Tác giả kiệt tác "Nỗi lòng (Kokoro)" thời Minh Trị là ai?' },
        options: [
          { en: 'Natsume Sōseki', vi: 'Natsume Sōseki' },
          { en: 'Ryūnosuke Akutagawa', vi: 'Ryūnosuke Akutagawa' },
          { en: 'Osamu Dazai', vi: 'Osamu Dazai' },
          { en: 'Yukio Mishima', vi: 'Yukio Mishima' },
        ],
        correctIndex: 0,
      },
      {
        id: 'jp_j_4',
        points: 1,
        prompt: { en: 'In Kanbun (漢文) classical reading, kaeriten marks indicate:', vi: 'Trong đọc hiểu Hán văn cổ Nhật Bản (Kanbun), dấu "kaeriten" dùng để làm gì?' },
        options: [
          { en: 'Japanese grammatical reading order', vi: 'Thứ tự đảo ngữ khi đọc theo tiếng Nhật' },
          { en: 'Musical pitch accent', vi: 'Cao độ âm nhạc' },
          { en: 'Currency exchange values', vi: 'Quy đổi tiền tệ' },
          { en: 'Calendar dates', vi: 'Ngày tháng' },
        ],
        correctIndex: 0,
      },
    ],
  },
  {
    id: 'jp_math',
    name: { en: 'Mathematics (数学)', vi: 'Toán học (数学)' },
    questions: [
      {
        id: 'jp_m_1',
        points: 4,
        prompt: { en: 'What is the value of sin(30°) + cos(60°)?', vi: 'Tính giá trị biểu thức sin(30°) + cos(60°):' },
        options: [
          { en: '0.5', vi: '0.5' },
          { en: '1', vi: '1' },
          { en: '√3', vi: '√3' },
          { en: '1.5', vi: '1.5' },
        ],
        correctIndex: 1,
      },
      {
        id: 'jp_m_2',
        points: 3,
        prompt: { en: 'How many permutations of 3 distinct items can be chosen from 5?', vi: 'Có bao nhiêu chỉnh hợp chập 3 của 5 phần tử (₅P₃)?' },
        options: [
          { en: '10', vi: '10' },
          { en: '60', vi: '60' },
          { en: '120', vi: '120' },
          { en: '15', vi: '15' },
        ],
        correctIndex: 1,
      },
      {
        id: 'jp_m_3',
        points: 2,
        prompt: { en: 'Vectors a = (2, -1) and b = (k, 6) are perpendicular. Find k:', vi: 'Hai vectơ a = (2, -1) và b = (k, 6) vuông góc với nhau. Tìm k:' },
        options: [
          { en: '3', vi: '3' },
          { en: '-3', vi: '-3' },
          { en: '6', vi: '6' },
          { en: '12', vi: '12' },
        ],
        correctIndex: 0,
      },
      {
        id: 'jp_m_4',
        points: 1,
        prompt: { en: 'Find the area bounded by y = x² and y = 2x:', vi: 'Tính diện tích hình phẳng giới hạn bởi parabol y = x² và đường thẳng y = 2x:' },
        options: [
          { en: '4/3', vi: '4/3' },
          { en: '2/3', vi: '2/3' },
          { en: '8/3', vi: '8/3' },
          { en: '2', vi: '2' },
        ],
        correctIndex: 0,
      },
    ],
  },
  {
    id: 'jp_english',
    name: { en: 'English (英語)', vi: 'Tiếng Anh (英語)' },
    questions: [
      {
        id: 'jp_e_1',
        points: 4,
        prompt: { en: '"She has lived in Kyoto ___ 2019."', vi: 'Chọn giới từ đúng: "She has lived in Kyoto ___ 2019."' },
        options: [
          { en: 'since', vi: 'since' },
          { en: 'for', vi: 'for' },
          { en: 'during', vi: 'during' },
          { en: 'from', vi: 'from' },
        ],
        correctIndex: 0,
      },
      {
        id: 'jp_e_2',
        points: 3,
        prompt: { en: '"The report was ___ clear that everyone understood immediately."', vi: 'Chọn từ nối đúng: "The report was ___ clear that everyone understood immediately."' },
        options: [
          { en: 'so', vi: 'so' },
          { en: 'such', vi: 'such' },
          { en: 'too', vi: 'too' },
          { en: 'very', vi: 'very' },
        ],
        correctIndex: 0,
      },
      {
        id: 'jp_e_3',
        points: 2,
        prompt: { en: 'What does "mitigate" mean in academic texts?', vi: 'Trong văn bản học thuật, động từ "mitigate" có nghĩa là gì?' },
        options: [
          { en: 'Make less severe', vi: 'Làm giảm nhẹ / xoa dịu mức độ nghiêm trọng' },
          { en: 'Multiply rapidly', vi: 'Nhân lên nhanh chóng' },
          { en: 'Abandon completely', vi: 'Từ bỏ hoàn toàn' },
          { en: 'Enforce strictly', vi: 'Áp đặt nghiêm ngặt' },
        ],
        correctIndex: 0,
      },
      {
        id: 'jp_e_4',
        points: 1,
        prompt: { en: '"Had the train arrived on time, we ___ the opening keynote."', vi: 'Hoàn thành câu điều kiện đảo ngữ: "Had the train arrived on time, we ___ the opening keynote."' },
        options: [
          { en: 'would not have missed', vi: 'would not have missed' },
          { en: 'will not miss', vi: 'will not miss' },
          { en: 'did not miss', vi: 'did not miss' },
          { en: 'had not missed', vi: 'had not missed' },
        ],
        correctIndex: 0,
      },
    ],
  },
  {
    id: 'jp_science_soc',
    name: { en: 'Science & Social Studies (理科・地歴)', vi: 'Khoa học & Lịch sử-Địa lý (理科・地歴)' },
    questions: [
      {
        id: 'jp_ss_1',
        points: 4,
        prompt: { en: 'Which rapid 1868 transformation modernized Japan into an industrial power?', vi: 'Cuộc cải cách năm 1868 nào đã đưa Nhật Bản thành cường quốc công nghiệp hiện đại?' },
        options: [
          { en: 'Meiji Restoration (明治維新)', vi: 'Minh Trị Duy Tân (明治維新)' },
          { en: 'Taika Reforms', vi: 'Cải cách Taika' },
          { en: 'Kamakura Shogunate', vi: 'Mạc phủ Kamakura' },
          { en: 'Sakoku Isolation', vi: 'Chính sách Bế quan Tỏa cảng' },
        ],
        correctIndex: 0,
      },
      {
        id: 'jp_ss_2',
        points: 3,
        prompt: { en: 'Which subatomic particle carries a negative charge?', vi: 'Hạt cơ bản nào mang điện tích âm?' },
        options: [
          { en: 'Proton', vi: 'Proton' },
          { en: 'Neutron', vi: 'Nơtron' },
          { en: 'Electron', vi: 'Electron' },
          { en: 'Alpha particle', vi: 'Hạt Alpha' },
        ],
        correctIndex: 2,
      },
      {
        id: 'jp_ss_3',
        points: 2,
        prompt: { en: 'Japan sits along the Pacific Ring of Fire primarily because of:', vi: 'Nhật Bản nằm trên Vành đai Lửa Thái Bình Dương chủ yếu do vị trí:' },
        options: [
          { en: 'Tectonic plate subduction zones', vi: 'Vùng hút chìm của nhiều mảng kiến tạo' },
          { en: 'Equatorial trade winds', vi: 'Gió tín phong xích đạo' },
          { en: 'Glacial erosion', vi: 'Xói mòn băng hà' },
          { en: 'Desert expansion', vi: 'Sa mạc hóa' },
        ],
        correctIndex: 0,
      },
      {
        id: 'jp_ss_4',
        points: 1,
        prompt: { en: 'By the Ideal Gas Law (PV = nRT), doubling T at constant V and n makes pressure P:', vi: 'Theo phương trình khí lý tưởng (PV = nRT), khi V và n không đổi, tăng nhiệt độ tuyệt đối T gấp đôi thì áp suất P:' },
        options: [
          { en: 'Double', vi: 'Tăng gấp đôi' },
          { en: 'Halve', vi: 'Giảm một nửa' },
          { en: 'Quadruple', vi: 'Tăng gấp bốn' },
          { en: 'Remain unchanged', vi: 'Không đổi' },
        ],
        correctIndex: 0,
      },
    ],
  },
];

// ===================== ENGLAND A-LEVELS (9 SUBJECTS) =====================
export const UK_ALEVEL_SUBJECTS: ExamSubject[] = [
  {
    id: 'alevel_math',
    name: { en: 'Mathematics', vi: 'Toán học (A-Level)' },
    questions: [
      {
        id: 'uk_m_1',
        points: 4,
        prompt: { en: 'Expand (x + 3)²:', vi: 'Khai triển (x + 3)²:' },
        options: [
          { en: 'x² + 9', vi: 'x² + 9' },
          { en: 'x² + 6x + 9', vi: 'x² + 6x + 9' },
          { en: 'x² + 3x + 9', vi: 'x² + 3x + 9' },
          { en: '2x + 6', vi: '2x + 6' },
        ],
        correctIndex: 1,
      },
      {
        id: 'uk_m_2',
        points: 3,
        prompt: { en: 'Differentiate y = e^(2x):', vi: 'Đạo hàm của y = e^(2x) là:' },
        options: [
          { en: '2e^(2x)', vi: '2e^(2x)' },
          { en: 'e^(2x)', vi: 'e^(2x)' },
          { en: '2xe^(2x)', vi: '2xe^(2x)' },
          { en: '0.5e^(2x)', vi: '0.5e^(2x)' },
        ],
        correctIndex: 0,
      },
      {
        id: 'uk_m_3',
        points: 2,
        prompt: { en: 'Find ∫ (1/x) dx for x > 0:', vi: 'Nguyên hàm của 1/x với x > 0 là:' },
        options: [
          { en: 'ln(x) + C', vi: 'ln(x) + C' },
          { en: '-1/x² + C', vi: '-1/x² + C' },
          { en: 'e^x + C', vi: 'e^x + C' },
          { en: 'x ln(x) + C', vi: 'x ln(x) + C' },
        ],
        correctIndex: 0,
      },
      {
        id: 'uk_m_4',
        points: 1,
        prompt: { en: 'For binomial (1 + 2x)⁵, what is the coefficient of x²?', vi: 'Trong khai triển (1 + 2x)⁵, hệ số của x² là bao nhiêu?' },
        options: [
          { en: '20', vi: '20' },
          { en: '40', vi: '40' },
          { en: '80', vi: '80' },
          { en: '10', vi: '10' },
        ],
        correctIndex: 1, // 5C2 * 4 = 40
      },
    ],
  },
  {
    id: 'alevel_further_math',
    name: { en: 'Further Maths', vi: 'Toán Nâng cao (Further Maths)' },
    questions: [
      {
        id: 'uk_fm_1',
        points: 4,
        prompt: { en: 'If i² = -1, compute (1 + i)²:', vi: 'Với i² = -1, tính (1 + i)²:' },
        options: [
          { en: '2i', vi: '2i' },
          { en: '0', vi: '0' },
          { en: '2', vi: '2' },
          { en: '1 - i', vi: '1 - i' },
        ],
        correctIndex: 0,
      },
      {
        id: 'uk_fm_2',
        points: 3,
        prompt: { en: 'What is the determinant of [[3, 1], [2, 4]]?', vi: 'Định thức của ma trận [[3, 1], [2, 4]] bằng bao nhiêu?' },
        options: [
          { en: '10', vi: '10' },
          { en: '14', vi: '14' },
          { en: '6', vi: '6' },
          { en: '-10', vi: '-10' },
        ],
        correctIndex: 0,
      },
      {
        id: 'uk_fm_3',
        points: 2,
        prompt: { en: 'By De Moivre’s theorem, (cos θ + i sin θ)ⁿ equals:', vi: 'Theo công thức De Moivre, (cos θ + i sin θ)ⁿ bằng:' },
        options: [
          { en: 'cos(nθ) + i sin(nθ)', vi: 'cos(nθ) + i sin(nθ)' },
          { en: 'n cos θ + i sin θ', vi: 'n cos θ + i sin θ' },
          { en: 'cosⁿ θ - sinⁿ θ', vi: 'cosⁿ θ - sinⁿ θ' },
          { en: 'e^(θ/n)', vi: 'e^(θ/n)' },
        ],
        correctIndex: 0,
      },
      {
        id: 'uk_fm_4',
        points: 1,
        prompt: { en: 'Sum of the infinite series ∑(k=1 to ∞) 1/k² (Basel problem):', vi: 'Tổng chuỗi vô hạn ∑(k=1 đến ∞) 1/k² bằng giá trị nào?' },
        options: [
          { en: 'π² / 6', vi: 'π² / 6' },
          { en: 'π / 2', vi: 'π / 2' },
          { en: 'e', vi: 'e' },
          { en: 'ln(2)', vi: 'ln(2)' },
        ],
        correctIndex: 0,
      },
    ],
  },
  {
    id: 'alevel_physics',
    name: { en: 'Physics', vi: 'Vật lý (A-Level)' },
    questions: [
      {
        id: 'uk_p_1',
        points: 4,
        prompt: { en: 'According to Newton’s Second Law, net force F equals:', vi: 'Theo Định luật II Newton, hợp lực F bằng:' },
        options: [
          { en: 'm × a', vi: 'm × a' },
          { en: 'm / a', vi: 'm / a' },
          { en: '½mv²', vi: '½mv²' },
          { en: 'm × g × h', vi: 'm × g × h' },
        ],
        correctIndex: 0,
      },
      {
        id: 'uk_p_2',
        points: 3,
        prompt: { en: 'Energy of a photon with frequency f and Planck constant h is:', vi: 'Năng lượng của một photon có tần số f là:' },
        options: [
          { en: 'E = hf', vi: 'E = hf' },
          { en: 'E = h/f', vi: 'E = h/f' },
          { en: 'E = mc', vi: 'E = mc' },
          { en: 'E = hf²', vi: 'E = hf²' },
        ],
        correctIndex: 0,
      },
      {
        id: 'uk_p_3',
        points: 2,
        prompt: { en: 'In the photoelectric effect, increasing light frequency above threshold increases:', vi: 'Trong hiện tượng quang điện, tăng tần số ánh sáng vượt ngưỡng sẽ làm tăng:' },
        options: [
          { en: 'Maximum kinetic energy of photoelectrons', vi: 'Động năng cực đại của quang electron' },
          { en: 'Work function of metal', vi: 'Công thoát của kim loại' },
          { en: 'Wavelength', vi: 'Bước sóng' },
          { en: 'Atomic mass', vi: 'Khối lượng nguyên tử' },
        ],
        correctIndex: 0,
      },
      {
        id: 'uk_p_4',
        points: 1,
        prompt: { en: 'Which conservation law explains why neutrino was proposed in beta-minus decay?', vi: 'Định luật bảo toàn nào dẫn đến việc giả thuyết hạt nơtrino trong phân rã beta trừ?' },
        options: [
          { en: 'Conservation of energy & momentum', vi: 'Bảo toàn năng lượng và động lượng' },
          { en: 'Hooke’s Law', vi: 'Định luật Hooke' },
          { en: 'Snell’s Law', vi: 'Định luật khúc xạ' },
          { en: 'Boyle’s Law', vi: 'Định luật Boyle' },
        ],
        correctIndex: 0,
      },
    ],
  },
  {
    id: 'alevel_chemistry',
    name: { en: 'Chemistry', vi: 'Hóa học (A-Level)' },
    questions: [
      {
        id: 'uk_c_1',
        points: 4,
        prompt: { en: 'What pH value represents a neutral aqueous solution at 25°C?', vi: 'Giá trị pH của dung dịch trung tính ở 25°C là bao nhiêu?' },
        options: [
          { en: '0', vi: '0' },
          { en: '7', vi: '7' },
          { en: '14', vi: '14' },
          { en: '1', vi: '1' },
        ],
        correctIndex: 1,
      },
      {
        id: 'uk_c_2',
        points: 3,
        prompt: { en: 'Which intermolecular force explains water’s unusually high boiling point?', vi: 'Loại liên kết nào giải thích nhiệt độ sôi cao bất thường của nước?' },
        options: [
          { en: 'Hydrogen bonding', vi: 'Liên kết hiđro' },
          { en: 'Ionic lattice', vi: 'Liên kết ion' },
          { en: 'Metallic sea', vi: 'Liên kết kim loại' },
          { en: 'Nuclear force', vi: 'Lực hạt nhân' },
        ],
        correctIndex: 0,
      },
      {
        id: 'uk_c_3',
        points: 2,
        prompt: { en: 'By Le Chatelier’s principle, raising pressure favors the side with:', vi: 'Theo nguyên lý Le Chatelier, tăng áp suất sẽ làm cân bằng chuyển dịch về phía:' },
        options: [
          { en: 'Fewer gas moles', vi: 'Ít số mol khí hơn' },
          { en: 'More gas moles', vi: 'Nhiều số mol khí hơn' },
          { en: 'Higher color intensity', vi: 'Màu đậm hơn' },
          { en: 'Solid catalysts', vi: 'Xúc tác rắn' },
        ],
        correctIndex: 0,
      },
      {
        id: 'uk_c_4',
        points: 1,
        prompt: { en: 'Benzene undergoes electrophilic substitution rather than addition primarily to preserve:', vi: 'Benzen ưu tiên phản ứng thế hơn phản ứng cộng nhằm bảo toàn cấu trúc nào?' },
        options: [
          { en: 'Aromatic delocalized π-ring stability', vi: 'Hệ vòng thơm liên hợp π bền vững' },
          { en: 'Tetrahedral bond angles', vi: 'Góc liên kết tứ diện' },
          { en: 'Hydrogen peroxide chains', vi: 'Mạch peoxit' },
          { en: 'Ionic conductivity', vi: 'Độ dẫn ion' },
        ],
        correctIndex: 0,
      },
    ],
  },
  {
    id: 'alevel_biology',
    name: { en: 'Biology', vi: 'Sinh học (A-Level)' },
    questions: [
      {
        id: 'uk_b_1',
        points: 4,
        prompt: { en: 'Which macromolecule is built from amino acid monomers?', vi: 'Đại phân tử nào được cấu tạo từ các đơn phân axit amin?' },
        options: [
          { en: 'Protein', vi: 'Protein' },
          { en: 'Starch', vi: 'Tinh bột' },
          { en: 'Triglyceride', vi: 'Chất béo' },
          { en: 'Cellulose', vi: 'Xenlulôzơ' },
        ],
        correctIndex: 0,
      },
      {
        id: 'uk_b_2',
        points: 3,
        prompt: { en: 'Osmosis is specifically the net movement of water across a:', vi: 'Thẩm thấu là sự khuếch tán của các phân tử nước qua:' },
        options: [
          { en: 'Partially permeable membrane', vi: 'Màng bán thấm' },
          { en: 'Solid bone matrix', vi: 'Mô xương đặc' },
          { en: 'Dry vacuum', vi: 'Chân không khô' },
          { en: 'Stomatal wax only', vi: 'Lớp sáp hoàn toàn kín' },
        ],
        correctIndex: 0,
      },
      {
        id: 'uk_b_3',
        points: 2,
        prompt: { en: 'Where do the light-independent reactions (Calvin cycle) occur?', vi: 'Chu trình Calvin (pha tối quang hợp) diễn ra ở vị trí nào của lục lạp?' },
        options: [
          { en: 'Chloroplast stroma', vi: 'Chất nền (stroma) lục lạp' },
          { en: 'Mitochondrial matrix', vi: 'Chất nền ti thể' },
          { en: 'Nucleolus', vi: 'Hạch nhân' },
          { en: 'Rough ER', vi: 'Lưới nội chất hạt' },
        ],
        correctIndex: 0,
      },
      {
        id: 'uk_b_4',
        points: 1,
        prompt: { en: 'During an action potential, rapid depolarization is driven by opening of:', vi: 'Trong điện thế hoạt động của tế bào thần kinh, pha khử cực nhanh xảy ra do mở kênh:' },
        options: [
          { en: 'Voltage-gated Na⁺ channels', vi: 'Kênh Na⁺ phụ thuộc điện thế' },
          { en: 'Aquaporins', vi: 'Kênh nước Aquaporin' },
          { en: 'Chloride pumps', vi: 'Bơm Cl⁻' },
          { en: 'ATP synthase', vi: 'ATP tổng hợp' },
        ],
        correctIndex: 0,
      },
    ],
  },
  {
    id: 'alevel_economics',
    name: { en: 'Economics', vi: 'Kinh tế học (A-Level)' },
    questions: [
      {
        id: 'uk_ec_1',
        points: 4,
        prompt: { en: 'If price elasticity of demand (PED) is -2.0, demand is:', vi: 'Nếu độ co giãn của cầu theo giá PED = -2.0, cầu hàng hóa thuộc loại:' },
        options: [
          { en: 'Price elastic', vi: 'Co giãn nhiều theo giá' },
          { en: 'Perfectly inelastic', vi: 'Hoàn toàn không co giãn' },
          { en: 'Negative good', vi: 'Hàng hóa thứ cấp' },
          { en: 'Unit inelastic', vi: 'Bằng không' },
        ],
        correctIndex: 0,
      },
      {
        id: 'uk_ec_2',
        points: 3,
        prompt: { en: 'A negative externality in production occurs when:', vi: 'Ngoại ứng tiêu cực trong sản xuất xảy ra khi:' },
        options: [
          { en: 'Social cost exceeds private cost', vi: 'Chi phí xã hội lớn hơn chi phí tư nhân' },
          { en: 'Private revenue is infinite', vi: 'Doanh thu vô hạn' },
          { en: 'Taxes are zero', vi: 'Thuế bằng không' },
          { en: 'Demand is vertical', vi: 'Đường cầu thẳng đứng' },
        ],
        correctIndex: 0,
      },
      {
        id: 'uk_ec_3',
        points: 2,
        prompt: { en: 'Profit-maximizing output in any market occurs where:', vi: 'Mức sản lượng tối đa hóa lợi nhuận của doanh nghiệp nằm tại điểm:' },
        options: [
          { en: 'Marginal Cost = Marginal Revenue (MC = MR)', vi: 'Chi phí biên bằng Doanh thu biên (MC = MR)' },
          { en: 'Total Cost = 0', vi: 'Tổng chi phí = 0' },
          { en: 'Average Cost = Price × 2', vi: 'Chi phí bình quân = 2P' },
          { en: 'Marginal Revenue = 0', vi: 'Doanh thu biên = 0' },
        ],
        correctIndex: 0,
      },
      {
        id: 'uk_ec_4',
        points: 1,
        prompt: { en: 'Stagflation combines high inflation with:', vi: 'Hiện tượng "Lạm phát đình trệ" (Stagflation) là sự kết hợp giữa lạm phát cao và:' },
        options: [
          { en: 'Stagnant growth & high unemployment', vi: 'Tăng trưởng trì trệ và thất nghiệp cao' },
          { en: 'Rapid GDP boom', vi: 'GDP tăng vọt' },
          { en: 'Budget surplus', vi: 'Thặng dư ngân sách' },
          { en: 'Deflationary spiral', vi: 'Giảm phát kéo dài' },
        ],
        correctIndex: 0,
      },
    ],
  },
  {
    id: 'alevel_history',
    name: { en: 'History', vi: 'Lịch sử (A-Level)' },
    questions: [
      {
        id: 'uk_h_1',
        points: 4,
        prompt: { en: 'Which 1215 English charter limited royal power under King John?', vi: 'Bản hiến chương nào năm 1215 tại Anh đặt nền móng giới hạn quyền lực nhà vua?' },
        options: [
          { en: 'Magna Carta', vi: 'Đại Hiến chương Magna Carta' },
          { en: 'Treaty of Rome', vi: 'Hiệp ước Rome' },
          { en: 'Peace of Westphalia', vi: 'Hòa ước Westphalia' },
          { en: 'Edict of Nantes', vi: 'Sắc lệnh Nantes' },
        ],
        correctIndex: 0,
      },
      {
        id: 'uk_h_2',
        points: 3,
        prompt: { en: 'Which British revolution began in the 1760s with steam power & textiles?', vi: 'Cuộc cách mạng nào khởi phát tại Anh từ thập niên 1760 với máy hơi nước và ngành dệt?' },
        options: [
          { en: 'The Industrial Revolution', vi: 'Cách mạng Công nghiệp lần thứ nhất' },
          { en: 'The Glorious Revolution', vi: 'Cách mạng Vinh quang' },
          { en: 'The War of the Roses', vi: 'Chiến tranh Hoa Hồng' },
          { en: 'The Chartist Strike', vi: 'Phong trào Hiến chương' },
        ],
        correctIndex: 0,
      },
      {
        id: 'uk_h_3',
        points: 2,
        prompt: { en: 'The 1689 Bill of Rights established supremacy of:', vi: 'Đạo luật Quyền năm 1689 tại Anh xác lập quyền tối cao của:' },
        options: [
          { en: 'Parliament over the Monarch', vi: 'Nghị viện đối với Nhà vua' },
          { en: 'Feudal barons over courts', vi: 'Lãnh chúa phong kiến' },
          { en: 'East India Company over taxes', vi: 'Công ty Đông Ấn' },
          { en: 'City mayors over trade', vi: 'Thị trưởng' },
        ],
        correctIndex: 0,
      },
      {
        id: 'uk_h_4',
        points: 1,
        prompt: { en: 'In historiography, evaluating "provenance" of a primary source examines:', vi: 'Trong sử học, đánh giá "nguồn gốc (provenance)" của sử liệu gốc là xem xét:' },
        options: [
          { en: 'Author, date, purpose & audience', vi: 'Tác giả, thời điểm, mục đích và đối tượng tiếp nhận' },
          { en: 'Font size in modern textbooks', vi: 'Cỡ chữ sách giáo khoa' },
          { en: 'Number of chapters', vi: 'Số chương sách' },
          { en: 'Paper weight only', vi: 'Trọng lượng giấy' },
        ],
        correctIndex: 0,
      },
    ],
  },
  {
    id: 'alevel_english_lit',
    name: { en: 'English Literature', vi: 'Văn học Anh (A-Level)' },
    questions: [
      {
        id: 'uk_el_1',
        points: 4,
        prompt: { en: 'In Shakespeare’s "Macbeth", what drives Macbeth’s downfall?', vi: 'Trong vở kịch "Macbeth" của Shakespeare, điều gì dẫn đến bi kịch của Macbeth?' },
        options: [
          { en: 'Unchecked ambition ("vaulting ambition")', vi: 'Tham vọng quyền lực mù quáng' },
          { en: 'Fear of sailing', vi: 'Nỗi sợ đi biển' },
          { en: 'Financial bankruptcy', vi: 'Phá sản thương mại' },
          { en: 'Scientific curiosity', vi: 'Tò mò khoa học' },
        ],
        correctIndex: 0,
      },
      {
        id: 'uk_el_2',
        points: 3,
        prompt: { en: 'A Shakespearean sonnet traditionally consists of how many lines?', vi: 'Một bài thơ Sonnet kiểu Shakespeare truyền thống gồm bao nhiêu dòng?' },
        options: [
          { en: '14 lines', vi: '14 dòng' },
          { en: '10 lines', vi: '10 dòng' },
          { en: '12 lines', vi: '12 dòng' },
          { en: '16 lines', vi: '16 dòng' },
        ],
        correctIndex: 0,
      },
      {
        id: 'uk_el_3',
        points: 2,
        prompt: { en: 'In Mary Shelley’s "Frankenstein", the subtitle "The Modern Prometheus" alludes to:', vi: 'Phụ đề "Prometheus hiện đại" của tiểu thuyết Frankenstein ám chỉ điều gì?' },
        options: [
          { en: 'Overreaching hubris & stolen fire of creation', vi: 'Sự kiêu ngạo vượt giới hạn tự nhiên khi đánh cắp ngọn lửa sáng tạo' },
          { en: 'Industrial coal mining', vi: 'Khai thác than công nghiệp' },
          { en: 'Ancient Olympic racing', vi: 'Đua xe Olympic cổ đại' },
          { en: 'Victorian railway laws', vi: 'Luật đường sắt' },
        ],
        correctIndex: 0,
      },
      {
        id: 'uk_el_4',
        points: 1,
        prompt: { en: 'Dramatic irony occurs when:', vi: 'Kỹ thuật "trớ trêu kịch tính" (Dramatic irony) xảy ra khi:' },
        options: [
          { en: 'The audience knows crucial truth hidden from characters', vi: 'Khán giả biết sự thật quan trọng mà nhân vật trên sân khấu không hay biết' },
          { en: 'Two characters agree completely', vi: 'Hai nhân vật đồng tình tuyệt đối' },
          { en: 'The stage lights fail', vi: 'Đèn sân khấu tắt' },
          { en: 'Every line rhymes', vi: 'Mọi câu đều gieo vần' },
        ],
        correctIndex: 0,
      },
    ],
  },
  {
    id: 'alevel_cs',
    name: { en: 'Computer Science', vi: 'Khoa học Máy tính (A-Level)' },
    questions: [
      {
        id: 'uk_cs_1',
        points: 4,
        prompt: { en: 'Convert binary 10110 to decimal:', vi: 'Chuyển số nhị phân 10110 sang hệ thập phân:' },
        options: [
          { en: '18', vi: '18' },
          { en: '22', vi: '22' },
          { en: '24', vi: '24' },
          { en: '14', vi: '14' },
        ],
        correctIndex: 1,
      },
      {
        id: 'uk_cs_2',
        points: 3,
        prompt: { en: 'What is the average-case time complexity of Binary Search on a sorted array?', vi: 'Độ phức tạp thời gian trung bình của thuật toán Tìm kiếm nhị phân là:' },
        options: [
          { en: 'O(log n)', vi: 'O(log n)' },
          { en: 'O(n²)', vi: 'O(n²)' },
          { en: 'O(1)', vi: 'O(1)' },
          { en: 'O(2ⁿ)', vi: 'O(2ⁿ)' },
        ],
        correctIndex: 0,
      },
      {
        id: 'uk_cs_3',
        points: 2,
        prompt: { en: 'Which data structure strictly follows LIFO (Last-In, First-Out)?', vi: 'Cấu trúc dữ liệu nào hoạt động theo nguyên tắc Vào sau – Ra trước (LIFO)?' },
        options: [
          { en: 'Stack', vi: 'Ngăn xếp (Stack)' },
          { en: 'Queue', vi: 'Hàng đợi (Queue)' },
          { en: 'Hash Table', vi: 'Bảng băm' },
          { en: 'Binary Heap', vi: 'Cây Heap' },
        ],
        correctIndex: 0,
      },
      {
        id: 'uk_cs_4',
        points: 1,
        prompt: { en: 'By De Morgan’s Law, NOT (A AND B) is logically equivalent to:', vi: 'Theo định luật De Morgan, biểu thức NOT (A AND B) tương đương với:' },
        options: [
          { en: '(NOT A) OR (NOT B)', vi: '(NOT A) OR (NOT B)' },
          { en: '(NOT A) AND (NOT B)', vi: '(NOT A) AND (NOT B)' },
          { en: 'A OR B', vi: 'A OR B' },
          { en: 'A XOR B', vi: 'A XOR B' },
        ],
        correctIndex: 0,
      },
    ],
  },
];
