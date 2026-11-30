import type {
  ActionIconName,
  K12SchoolTier,
  LanguageCertId,
  LocalizedText,
  MajorId,
  OlympiadDisciplineId,
  PostgradProgramId,
  ProfessionalLicenseId,
} from '../types';

export type StudyQuizTier = 'elementary' | 'middle' | 'high' | 'university';

export interface StudyQuizQuestion {
  id: string;
  tier: StudyQuizTier;
  difficulty: 'standard' | 'hard';
  subject: LocalizedText;
  majorId?: MajorId;
  question: LocalizedText;
  options: [LocalizedText, LocalizedText, LocalizedText, LocalizedText];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: LocalizedText;
}

// ============================================================================
// 1. ELEMENTARY SCHOOL QUIZ BANK (16 QUESTIONS: 10 STANDARD + 6 HARD CRAM)
// ============================================================================
export const STUDY_QUIZ_ELEMENTARY: StudyQuizQuestion[] = [
  {
    id: 'el_std_1',
    tier: 'elementary',
    difficulty: 'standard',
    subject: { en: 'Mathematics', vi: 'Toán học' },
    question: {
      en: 'What is 14 + 29?',
      vi: 'Kết quả của phép tính 14 + 29 là bao nhiêu?',
    },
    options: [
      { en: '41', vi: '41' },
      { en: '43', vi: '43' },
      { en: '45', vi: '45' },
      { en: '33', vi: '33' },
    ],
    correctIndex: 1,
    explanation: {
      en: '14 + 29 = 43 because 14 + 20 = 34 and 34 + 9 = 43.',
      vi: '14 + 29 = 43 vì 14 + 20 = 34 và 34 + 9 = 43.',
    },
  },
  {
    id: 'el_std_2',
    tier: 'elementary',
    difficulty: 'standard',
    subject: { en: 'Mathematics', vi: 'Toán học' },
    question: {
      en: 'A notebook costs $3. How much do 7 identical notebooks cost?',
      vi: 'Một quyển vở giá $3. Hỏi 7 quyển vở như thế giá bao nhiêu?',
    },
    options: [
      { en: '$18', vi: '$18' },
      { en: '$21', vi: '$21' },
      { en: '$24', vi: '$24' },
      { en: '$10', vi: '$10' },
    ],
    correctIndex: 1,
    explanation: {
      en: '7 × $3 = $21.',
      vi: '7 × $3 = $21.',
    },
  },
  {
    id: 'el_std_3',
    tier: 'elementary',
    difficulty: 'standard',
    subject: { en: 'Nature & Science', vi: 'Tự nhiên & Khoa học' },
    question: {
      en: 'Which part of a green plant absorbs sunlight to make food?',
      vi: 'Bộ phận nào của cây xanh hấp thụ ánh sáng mặt trời để tạo chất dinh dưỡng?',
    },
    options: [
      { en: 'The roots', vi: 'Rễ cây' },
      { en: 'The leaves', vi: 'Lá cây' },
      { en: 'The bark', vi: 'Vỏ cây' },
      { en: 'The soil', vi: 'Đất trồng' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Chlorophyll inside green leaves captures sunlight for photosynthesis.',
      vi: 'Chất diệp lục trong lá xanh hấp thụ ánh sáng để thực hiện quang hợp.',
    },
  },
  {
    id: 'el_std_4',
    tier: 'elementary',
    difficulty: 'standard',
    subject: { en: 'Language & Vocabulary', vi: 'Ngôn ngữ & Từ vựng' },
    question: {
      en: 'Which word is the opposite (antonym) of "generous"?',
      vi: 'Từ nào trái nghĩa với từ "rộng lượng" (generous)?',
    },
    options: [
      { en: 'Kind', vi: 'Tử tế' },
      { en: 'Stingy', vi: 'Keo kiệt' },
      { en: 'Cheerful', vi: 'Vui vẻ' },
      { en: 'Brave', vi: 'Dũng cảm' },
    ],
    correctIndex: 1,
    explanation: {
      en: '"Stingy" means unwilling to share or spend, the opposite of generous.',
      vi: '"Keo kiệt" (stingy) trái nghĩa với tính cách rộng lượng, sẵn sàng chia sẻ.',
    },
  },
  {
    id: 'el_std_5',
    tier: 'elementary',
    difficulty: 'standard',
    subject: { en: 'Geography', vi: 'Địa lý' },
    question: {
      en: 'Which is the largest ocean on Earth?',
      vi: 'Đại dương nào có diện tích lớn nhất trên Trái Đất?',
    },
    options: [
      { en: 'Atlantic Ocean', vi: 'Đại Tây Dương' },
      { en: 'Indian Ocean', vi: 'Ấn Độ Dương' },
      { en: 'Pacific Ocean', vi: 'Thái Bình Dương' },
      { en: 'Arctic Ocean', vi: 'Bắc Băng Dương' },
    ],
    correctIndex: 2,
    explanation: {
      en: 'The Pacific Ocean covers nearly one-third of Earth’s entire surface.',
      vi: 'Thái Bình Dương bao phủ gần một phần ba bề mặt Trái Đất.',
    },
  },
  {
    id: 'el_std_6',
    tier: 'elementary',
    difficulty: 'standard',
    subject: { en: 'Nature & Science', vi: 'Tự nhiên & Khoa học' },
    question: {
      en: 'How many legs does every insect have?',
      vi: 'Mọi loài côn trùng đều có bao nhiêu cái chân?',
    },
    options: [
      { en: '4 legs', vi: '4 chân' },
      { en: '6 legs', vi: '6 chân' },
      { en: '8 legs', vi: '8 chân' },
      { en: '10 legs', vi: '10 chân' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Insects always have 6 legs attached to their thorax (spiders have 8).',
      vi: 'Côn trùng luôn có 6 chân gắn ở phần ngực (còn nhện có 8 chân).',
    },
  },
  {
    id: 'el_std_7',
    tier: 'elementary',
    difficulty: 'standard',
    subject: { en: 'Mathematics', vi: 'Toán học' },
    question: {
      en: 'How many minutes are in 2 hours and 15 minutes?',
      vi: '2 giờ 15 phút bằng tổng cộng bao nhiêu phút?',
    },
    options: [
      { en: '125 minutes', vi: '125 phút' },
      { en: '135 minutes', vi: '135 phút' },
      { en: '145 minutes', vi: '145 phút' },
      { en: '215 minutes', vi: '215 phút' },
    ],
    correctIndex: 1,
    explanation: {
      en: '2 × 60 = 120 minutes, plus 15 equals 135 minutes.',
      vi: '2 × 60 = 120 phút, cộng thêm 15 phút bằng 135 phút.',
    },
  },
  {
    id: 'el_std_8',
    tier: 'elementary',
    difficulty: 'standard',
    subject: { en: 'Language & Vocabulary', vi: 'Ngôn ngữ & Từ vựng' },
    question: {
      en: 'Which sentence is grammatically complete and punctuated correctly?',
      vi: 'Câu nào dưới đây viết đúng ngữ pháp và dấu câu chuẩn mực nhất?',
    },
    options: [
      { en: 'Running fast through the quiet park.', vi: 'Chạy thật nhanh qua công viên yên tĩnh.' },
      { en: 'The diligent student finished her homework early.', vi: 'Cô học sinh chăm chỉ đã làm xong bài tập sớm.' },
      { en: 'Because the rain fell all morning long.', vi: 'Bởi vì trời mưa suốt cả buổi sáng.' },
      { en: 'Books on the wooden shelf near.', vi: 'Những quyển sách trên kệ gỗ gần.' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Only option B has both a subject ("student") and a complete predicate.',
      vi: 'Chỉ lựa chọn B có đầy đủ chủ ngữ và vị ngữ trọn vẹn ý nghĩa.',
    },
  },
  {
    id: 'el_std_9',
    tier: 'elementary',
    difficulty: 'standard',
    subject: { en: 'Nature & Science', vi: 'Tự nhiên & Khoa học' },
    question: {
      en: 'At sea level, at what temperature does liquid water freeze into ice?',
      vi: 'Ở mực nước biển, nước tinh khiết đóng băng thành đá ở nhiệt độ nào?',
    },
    options: [
      { en: '100°C', vi: '100°C' },
      { en: '50°C', vi: '50°C' },
      { en: '0°C', vi: '0°C' },
      { en: '-100°C', vi: '-100°C' },
    ],
    correctIndex: 2,
    explanation: {
      en: 'Pure water freezes at 0°C (32°F) and boils at 100°C.',
      vi: 'Nước tinh khiết đóng băng ở 0°C và sôi ở 100°C.',
    },
  },
  {
    id: 'el_std_10',
    tier: 'elementary',
    difficulty: 'standard',
    subject: { en: 'Geography', vi: 'Địa lý' },
    question: {
      en: 'Which continent contains the Sahara Desert and the Nile River?',
      vi: 'Châu lục nào có sa mạc Sahara và dòng sông Nile?',
    },
    options: [
      { en: 'Asia', vi: 'Châu Á' },
      { en: 'South America', vi: 'Nam Mỹ' },
      { en: 'Africa', vi: 'Châu Phi' },
      { en: 'Europe', vi: 'Châu Âu' },
    ],
    correctIndex: 2,
    explanation: {
      en: 'Both the Sahara Desert and the Nile River are located in Africa.',
      vi: 'Cả sa mạc Sahara và sông Nile đều nằm ở Châu Phi.',
    },
  },
  {
    id: 'el_hard_1',
    tier: 'elementary',
    difficulty: 'hard',
    subject: { en: 'Mathematics', vi: 'Toán học' },
    question: {
      en: 'A square garden has a perimeter of 36 meters. What is its area?',
      vi: 'Một khu vườn hình vuông có chu vi là 36 mét. Diện tích khu vườn là bao nhiêu?',
    },
    options: [
      { en: '72 m²', vi: '72 m²' },
      { en: '81 m²', vi: '81 m²' },
      { en: '36 m²', vi: '36 m²' },
      { en: '64 m²', vi: '64 m²' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Side length = 36 ÷ 4 = 9 m, so Area = 9 × 9 = 81 m².',
      vi: 'Cạnh hình vuông = 36 ÷ 4 = 9 m, nên Diện tích = 9 × 9 = 81 m².',
    },
  },
  {
    id: 'el_hard_2',
    tier: 'elementary',
    difficulty: 'hard',
    subject: { en: 'Mathematics', vi: 'Toán học' },
    question: {
      en: 'What is 3/4 + 5/8 expressed as an improper fraction?',
      vi: 'Tổng của 3/4 + 5/8 bằng phân số nào dưới đây?',
    },
    options: [
      { en: '8/12', vi: '8/12' },
      { en: '11/8', vi: '11/8' },
      { en: '9/8', vi: '9/8' },
      { en: '15/32', vi: '15/32' },
    ],
    correctIndex: 1,
    explanation: {
      en: '3/4 equals 6/8; 6/8 + 5/8 = 11/8.',
      vi: 'Quy đồng 3/4 = 6/8; lấy 6/8 + 5/8 = 11/8.',
    },
  },
  {
    id: 'el_hard_3',
    tier: 'elementary',
    difficulty: 'hard',
    subject: { en: 'Nature & Science', vi: 'Tự nhiên & Khoa học' },
    question: {
      en: 'Why do we see lightning before we hear thunder during a storm?',
      vi: 'Vì sao trong cơn giông ta luôn nhìn thấy tia chớp trước khi nghe tiếng sấm?',
    },
    options: [
      { en: 'Lightning happens higher than clouds', vi: 'Tia chớp xuất hiện cao hơn đám mây' },
      { en: 'Light travels much faster than sound', vi: 'Ánh sáng truyền nhanh hơn âm thanh rất nhiều' },
      { en: 'Human eyes react faster than ears', vi: 'Mắt người phản xạ nhanh hơn tai' },
      { en: 'Thunder begins only after rain falls', vi: 'Tiếng sấm chỉ phát ra sau khi mưa rơi' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Light travels at ~300,000 km/s while sound travels at ~343 m/s in air.',
      vi: 'Ánh sáng truyền với tốc độ ~300.000 km/giây, nhanh hơn tốc độ âm thanh (~343 m/giây) rất nhiều.',
    },
  },
  {
    id: 'el_hard_4',
    tier: 'elementary',
    difficulty: 'hard',
    subject: { en: 'Language & Vocabulary', vi: 'Ngôn ngữ & Từ vựng' },
    question: {
      en: 'Choose the best meaning of "perseverance" in: "Through quiet perseverance, she solved the puzzle."',
      vi: 'Từ "kiên trì" (perseverance) thể hiện phẩm chất nào sau đây?',
    },
    options: [
      { en: 'Giving up when work gets difficult', vi: 'Bỏ cuộc ngay khi gặp việc khó' },
      { en: 'Continuing steadily despite obstacles', vi: 'Bền bỉ cố gắng dù gặp trở ngại' },
      { en: 'Asking others to do your work', vi: 'Nhờ người khác làm hộ bài tập' },
      { en: 'Celebrating before finishing a task', vi: 'Ăn mừng trước khi hoàn thành công việc' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Perseverance means steady effort even when progress is slow or challenging.',
      vi: 'Kiên trì là nỗ lực bền bỉ vượt qua khó khăn cho đến khi đạt kết quả.',
    },
  },
  {
    id: 'el_hard_5',
    tier: 'elementary',
    difficulty: 'hard',
    subject: { en: 'Geography', vi: 'Địa lý' },
    question: {
      en: 'Which imaginary line divides Earth into the Northern and Southern Hemispheres?',
      vi: 'Đường tưởng tượng nào chia Trái Đất thành Bán cầu Bắc và Bán cầu Nam?',
    },
    options: [
      { en: 'The Prime Meridian', vi: 'Kinh tuyến gốc' },
      { en: 'The Tropic of Cancer', vi: 'Chí tuyến Bắc' },
      { en: 'The Equator', vi: 'Đường Xích đạo' },
      { en: 'The Arctic Circle', vi: 'Vòng cực Bắc' },
    ],
    correctIndex: 2,
    explanation: {
      en: 'The Equator sits at 0° latitude between the North and South Poles.',
      vi: 'Đường Xích đạo nằm ở vĩ độ 0°, chia đôi Bắc bán cầu và Nam bán cầu.',
    },
  },
  {
    id: 'el_hard_6',
    tier: 'elementary',
    difficulty: 'hard',
    subject: { en: 'Mathematics', vi: 'Toán học' },
    question: {
      en: 'If a train leaves at 08:40 and arrives at 11:15 the same morning, how long was the trip?',
      vi: 'Một chuyến tàu khởi hành lúc 08:40 và đến nơi lúc 11:15 cùng buổi sáng. Thời gian đi là bao lâu?',
    },
    options: [
      { en: '2 hours 25 minutes', vi: '2 giờ 25 phút' },
      { en: '2 hours 35 minutes', vi: '2 giờ 35 phút' },
      { en: '3 hours 25 minutes', vi: '3 giờ 25 phút' },
      { en: '2 hours 45 minutes', vi: '2 giờ 45 phút' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'From 08:40 to 10:40 is 2 hours, plus 35 minutes to reach 11:15.',
      vi: 'Từ 08:40 đến 10:40 là 2 giờ, cộng thêm 35 phút nữa để tới 11:15.',
    },
  },
];

// ============================================================================
// 2. MIDDLE SCHOOL QUIZ BANK (16 QUESTIONS: 10 STANDARD + 6 HARD CRAM)
// ============================================================================
export const STUDY_QUIZ_MIDDLE: StudyQuizQuestion[] = [
  {
    id: 'ms_std_1',
    tier: 'middle',
    difficulty: 'standard',
    subject: { en: 'Pre-Algebra', vi: 'Đại số Cơ bản' },
    question: {
      en: 'Solve for x: 3x - 7 = 14.',
      vi: 'Tìm giá trị của x thỏa mãn: 3x - 7 = 14.',
    },
    options: [
      { en: 'x = 5', vi: 'x = 5' },
      { en: 'x = 7', vi: 'x = 7' },
      { en: 'x = 9', vi: 'x = 9' },
      { en: 'x = 21', vi: 'x = 21' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Add 7 to both sides: 3x = 21, so x = 7.',
      vi: 'Cộng 7 vào hai vế được 3x = 21, suy ra x = 7.',
    },
  },
  {
    id: 'ms_std_2',
    tier: 'middle',
    difficulty: 'standard',
    subject: { en: 'Geometry', vi: 'Hình học' },
    question: {
      en: 'Two interior angles of a triangle measure 48° and 67°. What is the third angle?',
      vi: 'Một tam giác có hai góc trong lần lượt là 48° và 67°. Góc thứ ba bằng bao nhiêu độ?',
    },
    options: [
      { en: '55°', vi: '55°' },
      { en: '65°', vi: '65°' },
      { en: '75°', vi: '75°' },
      { en: '115°', vi: '115°' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Angles in a Euclidean triangle sum to 180°: 180 - (48 + 67) = 65°.',
      vi: 'Tổng ba góc trong một tam giác là 180°: 180 - (48 + 67) = 65°.',
    },
  },
  {
    id: 'ms_std_3',
    tier: 'middle',
    difficulty: 'standard',
    subject: { en: 'Biology & Chemistry', vi: 'Sinh học & Hóa học' },
    question: {
      en: 'Which gas makes up roughly 78% of Earth’s atmosphere?',
      vi: 'Loại khí nào chiếm khoảng 78% thành phần khí quyển Trái Đất?',
    },
    options: [
      { en: 'Oxygen (O₂)', vi: 'Khí Oxy (O₂)' },
      { en: 'Carbon Dioxide (CO₂)', vi: 'Khí Cacbonic (CO₂)' },
      { en: 'Nitrogen (N₂)', vi: 'Khí Nitơ (N₂)' },
      { en: 'Hydrogen (H₂)', vi: 'Khí Hydro (H₂)' },
    ],
    correctIndex: 2,
    explanation: {
      en: 'Air is ~78% nitrogen, ~21% oxygen, and ~1% argon/other gases.',
      vi: 'Không khí gồm khoảng 78% Nitơ, 21% Oxy và 1% các khí khác.',
    },
  },
  {
    id: 'ms_std_4',
    tier: 'middle',
    difficulty: 'standard',
    subject: { en: 'Intro Physics', vi: 'Vật lý THCS' },
    question: {
      en: 'A cyclist travels 45 km in 1.5 hours. What is their average speed?',
      vi: 'Một người đi xe đạp đi được quãng đường 45 km trong 1,5 giờ. Vận tốc trung bình là bao nhiêu?',
    },
    options: [
      { en: '25 km/h', vi: '25 km/giờ' },
      { en: '30 km/h', vi: '30 km/giờ' },
      { en: '35 km/h', vi: '35 km/giờ' },
      { en: '67.5 km/h', vi: '67,5 km/giờ' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Speed = Distance ÷ Time = 45 ÷ 1.5 = 30 km/h.',
      vi: 'Vận tốc = Quãng đường ÷ Thời gian = 45 ÷ 1,5 = 30 km/giờ.',
    },
  },
  {
    id: 'ms_std_5',
    tier: 'middle',
    difficulty: 'standard',
    subject: { en: 'World History', vi: 'Lịch sử Thế giới' },
    question: {
      en: 'Which invention by Johannes Gutenberg around 1440 dramatically spread literacy across Europe?',
      vi: 'Phát minh nào của Johannes Gutenberg vào khoảng năm 1440 đã giúp sách và tri thức lan rộng nhanh chóng?',
    },
    options: [
      { en: 'The steam locomotive', vi: 'Đầu máy hơi nước' },
      { en: 'The movable-type printing press', vi: 'Máy in chữ rời cơ học' },
      { en: 'The magnetic compass', vi: 'La bàn từ tính' },
      { en: 'The electric telegraph', vi: 'Máy điện báo' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Gutenberg’s movable-type printing press made books affordable for the public.',
      vi: 'Máy in chữ rời giúp in ấn sách báo hàng loạt với chi phí thấp hơn nhiều so với chép tay.',
    },
  },
  {
    id: 'ms_std_6',
    tier: 'middle',
    difficulty: 'standard',
    subject: { en: 'Reading Comprehension', vi: 'Đọc hiểu Văn bản' },
    question: {
      en: 'When an author uses "bitter winter wind clawed at the shutters," what literary device is used?',
      vi: 'Câu "gió đông lạnh buốt cào mạnh lên những cánh cửa gỗ" sử dụng biện pháp tu từ nào?',
    },
    options: [
      { en: 'Personification', vi: 'Nhân hóa' },
      { en: 'Oxymoron', vi: 'Nghịch ngữ' },
      { en: 'Alliteration', vi: 'Điệp âm' },
      { en: 'Hyperbole', vi: 'Nói quá' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Giving wind a human/animal action ("clawed") is personification.',
      vi: 'Gán hành động của sinh vật ("cào mạnh") cho hiện tượng tự nhiên là phép nhân hóa.',
    },
  },
  {
    id: 'ms_std_7',
    tier: 'middle',
    difficulty: 'standard',
    subject: { en: 'Biology', vi: 'Sinh học' },
    question: {
      en: 'Which organelle is known as the powerhouse of a eukaryotic cell because it produces ATP energy?',
      vi: 'Bào quan nào tạo ra phần lớn năng lượng ATP cho tế bào nhân thực?',
    },
    options: [
      { en: 'Ribosome', vi: 'Ribosome' },
      { en: 'Mitochondrion', vi: 'Ti thể' },
      { en: 'Vacuole', vi: 'Không bào' },
      { en: 'Cell wall', vi: 'Thành tế bào' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Mitochondria convert glucose and oxygen into usable cellular energy (ATP).',
      vi: 'Ti thể thực hiện hô hấp tế bào để chuyển hóa năng lượng thành ATP.',
    },
  },
  {
    id: 'ms_std_8',
    tier: 'middle',
    difficulty: 'standard',
    subject: { en: 'Pre-Algebra', vi: 'Đại số Cơ bản' },
    question: {
      en: 'A jacket priced at $80 is discounted by 25%. What is the sale price?',
      vi: 'Một chiếc áo khoác giá $80 được giảm giá 25%. Giá bán sau giảm là bao nhiêu?',
    },
    options: [
      { en: '$55', vi: '$55' },
      { en: '$60', vi: '$60' },
      { en: '$65', vi: '$65' },
      { en: '$20', vi: '$20' },
    ],
    correctIndex: 1,
    explanation: {
      en: '25% of $80 is $20; $80 - $20 = $60.',
      vi: '25% của $80 là $20; $80 - $20 = $60.',
    },
  },
  {
    id: 'ms_std_9',
    tier: 'middle',
    difficulty: 'standard',
    subject: { en: 'Chemistry', vi: 'Hóa học' },
    question: {
      en: 'On the pH scale (0–14), which value represents pure neutral water at 25°C?',
      vi: 'Trên thang đo pH (0–14), giá trị nào biểu thị nước cất trung tính ở 25°C?',
    },
    options: [
      { en: 'pH 0', vi: 'pH 0' },
      { en: 'pH 5', vi: 'pH 5' },
      { en: 'pH 7', vi: 'pH 7' },
      { en: 'pH 14', vi: 'pH 14' },
    ],
    correctIndex: 2,
    explanation: {
      en: 'Below 7 is acidic, 7 is neutral, and above 7 is basic/alkaline.',
      vi: 'Dưới 7 có tính axit, đúng 7 là trung tính và trên 7 là bazơ/kiềm.',
    },
  },
  {
    id: 'ms_std_10',
    tier: 'middle',
    difficulty: 'standard',
    subject: { en: 'History & Geography', vi: 'Lịch sử & Địa lý' },
    question: {
      en: 'What ancient trade network connected East Asia with the Mediterranean world for centuries?',
      vi: 'Mạng lưới giao thương cổ đại nào nối liền Đông Á với vùng Địa Trung Hải trong nhiều thế kỷ?',
    },
    options: [
      { en: 'The Amber Highway', vi: 'Đại lộ Hổ phách' },
      { en: 'The Silk Road', vi: 'Con đường Tơ lụa' },
      { en: 'The Panama Canal', vi: 'Kênh đào Panama' },
      { en: 'The Trans-Siberian Rail', vi: 'Đường sắt Xuyên Siberia' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'The Silk Road carried silk, paper, spices, and cultural exchange across Eurasia.',
      vi: 'Con đường Tơ lụa vận chuyển tơ lụa, giấy, gia vị và giao lưu văn hóa Á-Âu.',
    },
  },
  {
    id: 'ms_hard_1',
    tier: 'middle',
    difficulty: 'hard',
    subject: { en: 'Geometry', vi: 'Hình học' },
    question: {
      en: 'A right triangle has legs of length 9 cm and 12 cm. What is the length of its hypotenuse?',
      vi: 'Một tam giác vuông có hai cạnh góc vuông dài 9 cm và 12 cm. Độ dài cạnh huyền là bao nhiêu?',
    },
    options: [
      { en: '14 cm', vi: '14 cm' },
      { en: '15 cm', vi: '15 cm' },
      { en: '18 cm', vi: '18 cm' },
      { en: '21 cm', vi: '21 cm' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'By Pythagoras: √(9² + 12²) = √(81 + 144) = √225 = 15 cm.',
      vi: 'Theo định lý Pytago: √(9² + 12²) = √(81 + 144) = √225 = 15 cm.',
    },
  },
  {
    id: 'ms_hard_2',
    tier: 'middle',
    difficulty: 'hard',
    subject: { en: 'Pre-Algebra', vi: 'Đại số' },
    question: {
      en: 'If f(x) = 2x² - 3x + 1, what is f(4)?',
      vi: 'Cho hàm số f(x) = 2x² - 3x + 1. Giá trị của f(4) bằng bao nhiêu?',
    },
    options: [
      { en: '19', vi: '19' },
      { en: '21', vi: '21' },
      { en: '25', vi: '25' },
      { en: '33', vi: '33' },
    ],
    correctIndex: 1,
    explanation: {
      en: '2(16) - 3(4) + 1 = 32 - 12 + 1 = 21.',
      vi: '2×(16) - 3×(4) + 1 = 32 - 12 + 1 = 21.',
    },
  },
  {
    id: 'ms_hard_3',
    tier: 'middle',
    difficulty: 'hard',
    subject: { en: 'Intro Physics', vi: 'Vật lý THCS' },
    question: {
      en: 'If the net force acting on a 4 kg object is 18 N, what is its acceleration?',
      vi: 'Một vật khối lượng 4 kg chịu hợp lực 18 N. Gia tốc của vật là bao nhiêu?',
    },
    options: [
      { en: '4.5 m/s²', vi: '4,5 m/s²' },
      { en: '72 m/s²', vi: '72 m/s²' },
      { en: '14 m/s²', vi: '14 m/s²' },
      { en: '0.22 m/s²', vi: '0,22 m/s²' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Using Newton’s Second Law (F = ma): a = 18 / 4 = 4.5 m/s².',
      vi: 'Theo Định luật II Newton (F = ma): a = 18 / 4 = 4,5 m/s².',
    },
  },
  {
    id: 'ms_hard_4',
    tier: 'middle',
    difficulty: 'hard',
    subject: { en: 'Chemistry', vi: 'Hóa học' },
    question: {
      en: 'In a neutral atom of Carbon-12 (atomic number 6), how many protons and neutrons are in the nucleus?',
      vi: 'Trong hạt nhân nguyên tử trung hòa Cacbon-12 (số hiệu nguyên tử 6) có bao nhiêu proton và neutron?',
    },
    options: [
      { en: '6 protons, 12 neutrons', vi: '6 proton, 12 neutron' },
      { en: '6 protons, 6 neutrons', vi: '6 proton, 6 neutron' },
      { en: '12 protons, 6 neutrons', vi: '12 proton, 6 neutron' },
      { en: '4 protons, 8 neutrons', vi: '4 proton, 8 neutron' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Mass number 12 = protons (6) + neutrons (6).',
      vi: 'Số khối 12 = số proton (6) + số neutron (6).',
    },
  },
  {
    id: 'ms_hard_5',
    tier: 'middle',
    difficulty: 'hard',
    subject: { en: 'Reading Comprehension', vi: 'Đọc hiểu' },
    question: {
      en: 'Passage: "Though solar panels cost more upfront, declining battery prices have lowered lifetime grid expenses." What is the main contrast?',
      vi: 'Đoạn văn: "Dù pin mặt trời tốn chi phí lắp đặt ban đầu cao, giá pin lưu trữ giảm giúp tổng chi phí dài hạn thấp hơn." Điểm tương phản chính là gì?',
    },
    options: [
      { en: 'Initial installation cost vs. long-term savings', vi: 'Chi phí đầu tư ban đầu và hiệu quả tiết kiệm dài hạn' },
      { en: 'Daytime weather vs. nighttime darkness', vi: 'Thời tiết ban ngày và bóng tối ban đêm' },
      { en: 'Coal mining vs. hydroelectric dams', vi: 'Khai thác than và thủy điện' },
      { en: 'Consumer preference vs. government mandates', vi: 'Sở thích người dùng và quy định bắt buộc' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'The sentence contrasts high upfront expense with lower lifetime costs.',
      vi: 'Câu văn đối chiếu giữa chi phí ban đầu cao với lợi ích tiết kiệm tổng thể về lâu dài.',
    },
  },
  {
    id: 'ms_hard_6',
    tier: 'middle',
    difficulty: 'hard',
    subject: { en: 'World History', vi: 'Lịch sử Thế giới' },
    question: {
      en: 'Which 18th-century shift replaced hand tools with steam-powered factories and mechanized textile mills?',
      vi: 'Cuộc chuyển dịch thế kỷ XVIII nào đã thay thế lao động thủ công bằng máy hơi nước và nhà máy cơ khí?',
    },
    options: [
      { en: 'The Neolithic Transition', vi: 'Cách mạng Nông nghiệp Đá mới' },
      { en: 'The First Industrial Revolution', vi: 'Cách mạng Công nghiệp lần thứ nhất' },
      { en: 'The Bronze Age Collapse', vi: 'Sự sụp đổ Thời đại Đồ đồng' },
      { en: 'The Bretton Woods Conference', vi: 'Hội nghị Bretton Woods' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Beginning in Britain in the 1760s, steam engines transformed manufacturing.',
      vi: 'Khởi phát từ Anh vào thập niên 1760, động cơ hơi nước làm thay đổi hoàn toàn sản xuất công nghiệp.',
    },
  },
];

// ============================================================================
// 3. HIGH SCHOOL QUIZ BANK (16 QUESTIONS: 10 STANDARD + 6 HARD CRAM)
// ============================================================================
export const STUDY_QUIZ_HIGH: StudyQuizQuestion[] = [
  {
    id: 'hs_std_1',
    tier: 'high',
    difficulty: 'standard',
    subject: { en: 'Algebra & Functions', vi: 'Đại số & Hàm số' },
    question: {
      en: 'What are the roots of the quadratic equation x² - 7x + 12 = 0?',
      vi: 'Các nghiệm của phương trình bậc hai x² - 7x + 12 = 0 là gì?',
    },
    options: [
      { en: 'x = 2 and x = 6', vi: 'x = 2 và x = 6' },
      { en: 'x = 3 and x = 4', vi: 'x = 3 và x = 4' },
      { en: 'x = -3 and x = -4', vi: 'x = -3 và x = -4' },
      { en: 'x = 1 and x = 12', vi: 'x = 1 và x = 12' },
    ],
    correctIndex: 1,
    explanation: {
      en: '(x - 3)(x - 4) = 0 yields x = 3 and x = 4.',
      vi: 'Phân tích thành (x - 3)(x - 4) = 0 cho hai nghiệm x = 3 và x = 4.',
    },
  },
  {
    id: 'hs_std_2',
    tier: 'high',
    difficulty: 'standard',
    subject: { en: 'Trigonometry', vi: 'Lượng giác' },
    question: {
      en: 'For any real angle θ, what is the value of sin²(θ) + cos²(θ)?',
      vi: 'Với mọi góc thực θ, giá trị của biểu thức sin²(θ) + cos²(θ) bằng bao nhiêu?',
    },
    options: [
      { en: '0', vi: '0' },
      { en: '1', vi: '1' },
      { en: '2', vi: '2' },
      { en: 'tan(θ)', vi: 'tan(θ)' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'The fundamental Pythagorean trigonometric identity states sin²(θ) + cos²(θ) = 1.',
      vi: 'Hằng đẳng thức lượng giác cơ bản: sin²(θ) + cos²(θ) = 1.',
    },
  },
  {
    id: 'hs_std_3',
    tier: 'high',
    difficulty: 'standard',
    subject: { en: 'Physics', vi: 'Vật lý THPT' },
    question: {
      en: 'In an electric circuit, Ohm’s Law relates Voltage (V), Current (I), and Resistance (R) as:',
      vi: 'Theo Định luật Ôm, mối quan hệ giữa Hiệu điện thế (V), Cường độ dòng điện (I) và Điện trở (R) là:',
    },
    options: [
      { en: 'V = I / R', vi: 'V = I / R' },
      { en: 'V = I × R', vi: 'V = I × R' },
      { en: 'R = I × V', vi: 'R = I × V' },
      { en: 'I = V × R²', vi: 'I = V × R²' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Voltage equals Current multiplied by Resistance (V = I·R).',
      vi: 'Hiệu điện thế bằng cường độ dòng điện nhân điện trở (V = I·R).',
    },
  },
  {
    id: 'hs_std_4',
    tier: 'high',
    difficulty: 'standard',
    subject: { en: 'Biology', vi: 'Sinh học THPT' },
    question: {
      en: 'In DNA base pairing, which nitrogenous base always pairs with Guanine (G)?',
      vi: 'Theo nguyên tắc bổ sung trong phân tử ADN, bazơ nitơ Guanin (G) luôn liên kết với loại nào?',
    },
    options: [
      { en: 'Adenine (A)', vi: 'Ađênin (A)' },
      { en: 'Thymine (T)', vi: 'Timin (T)' },
      { en: 'Cytosine (C)', vi: 'Xitôzin (C)' },
      { en: 'Uracil (U)', vi: 'Uraxin (U)' },
    ],
    correctIndex: 2,
    explanation: {
      en: 'In double-stranded DNA, G pairs with C and A pairs with T.',
      vi: 'Trong ADN mạch kép, G liên kết bổ sung với X/C, còn A liên kết với T.',
    },
  },
  {
    id: 'hs_std_5',
    tier: 'high',
    difficulty: 'standard',
    subject: { en: 'Literature & Rhetoric', vi: 'Văn học & Nghị luận' },
    question: {
      en: 'In persuasive essay writing, what is a "counterargument"?',
      vi: 'Trong văn nghị luận, "phản đề / ý kiến trái chiều" (counterargument) có vai trò gì?',
    },
    options: [
      { en: 'An unrelated story added at the end', vi: 'Một câu chuyện không liên quan chèn vào cuối bài' },
      { en: 'An opposing viewpoint addressed and refuted to strengthen the thesis', vi: 'Quan điểm đối lập được nêu ra và phân tích phản bác để tăng sức thuyết phục' },
      { en: 'Repeating the exact same sentence three times', vi: 'Lặp lại nguyên văn một câu đúng ba lần' },
      { en: 'Listing only dictionary definitions', vi: 'Chỉ chép lại định nghĩa từ điển' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Addressing opposing views demonstrates rigor and reinforces your own argument.',
      vi: 'Nhìn nhận và phản biện quan điểm trái chiều giúp lập luận chặt chẽ, khách quan hơn.',
    },
  },
  {
    id: 'hs_std_6',
    tier: 'high',
    difficulty: 'standard',
    subject: { en: 'Chemistry', vi: 'Hóa học THPT' },
    question: {
      en: 'What type of chemical bond forms when two non-metal atoms share a pair of electrons?',
      vi: 'Liên kết hóa học nào hình thành khi hai nguyên tử phi kim góp chung cặp electron?',
    },
    options: [
      { en: 'Ionic bond', vi: 'Liên kết ion' },
      { en: 'Covalent bond', vi: 'Liên kết cộng hóa trị' },
      { en: 'Metallic bond', vi: 'Liên kết kim loại' },
      { en: 'Nuclear fission', vi: 'Phản ứng phân hạch' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Covalent bonds involve shared electron pairs (e.g., H₂O, CO₂).',
      vi: 'Liên kết cộng hóa trị được tạo thành do sự dùng chung cặp electron giữa các nguyên tử.',
    },
  },
  {
    id: 'hs_std_7',
    tier: 'high',
    difficulty: 'standard',
    subject: { en: 'Civics & Economics', vi: 'Giáo dục Công dân & Kinh tế' },
    question: {
      en: 'If demand for a product rises sharply while supply remains fixed, what generally happens to equilibrium price?',
      vi: 'Khi cầu về một mặt hàng tăng mạnh trong khi nguồn cung giữ nguyên, giá cân bằng thường thay đổi thế nào?',
    },
    options: [
      { en: 'Equilibrium price decreases', vi: 'Giá cân bằng giảm xuống' },
      { en: 'Equilibrium price increases', vi: 'Giá cân bằng tăng lên' },
      { en: 'Supply instantly becomes infinite', vi: 'Nguồn cung tự động tăng vô hạn' },
      { en: 'Price drops to zero', vi: 'Giá giảm về 0' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Higher demand chasing unchanged supply pushes market price upward.',
      vi: 'Nhu cầu tăng vượt cung khiến giá thị trường bị đẩy lên cao hơn.',
    },
  },
  {
    id: 'hs_std_8',
    tier: 'high',
    difficulty: 'standard',
    subject: { en: 'Calculus Intro', vi: 'Giải tích Cơ bản' },
    question: {
      en: 'What is the first derivative f\'(x) of f(x) = 3x⁴?',
      vi: 'Đạo hàm bậc nhất f\'(x) của hàm số f(x) = 3x⁴ là biểu thức nào?',
    },
    options: [
      { en: '12x³', vi: '12x³' },
      { en: '4x³', vi: '4x³' },
      { en: '12x⁴', vi: '12x⁴' },
      { en: '3x³', vi: '3x³' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'By the power rule: d/dx(3x⁴) = 3 × 4x³ = 12x³.',
      vi: 'Áp dụng quy tắc lũy thừa: (3x⁴)\' = 3 × 4x³ = 12x³.',
    },
  },
  {
    id: 'hs_std_9',
    tier: 'high',
    difficulty: 'standard',
    subject: { en: 'Modern History', vi: 'Lịch sử Hiện đại' },
    question: {
      en: 'Which international organization was founded in 1945 to maintain global peace and prevent future world wars?',
      vi: 'Tổ chức quốc tế nào được thành lập năm 1945 nhằm duy trì hòa bình và an ninh thế giới?',
    },
    options: [
      { en: 'The Hanseatic League', vi: 'Liên minh Hanse' },
      { en: 'The United Nations (UN)', vi: 'Liên Hợp Quốc (UN)' },
      { en: 'OPEC', vi: 'Tổ chức OPEC' },
      { en: 'CERN', vi: 'Tổ chức CERN' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'The United Nations Charter took effect in October 1945 after World War II.',
      vi: 'Hiến chương Liên Hợp Quốc chính thức có hiệu lực vào tháng 10/1945 sau Thế chiến II.',
    },
  },
  {
    id: 'hs_std_10',
    tier: 'high',
    difficulty: 'standard',
    subject: { en: 'Probability', vi: 'Xác suất Thống kê' },
    question: {
      en: 'Two fair 6-sided dice are rolled. What is the probability of rolling a sum of 12?',
      vi: 'Gieo hai con xúc xắc cân đối 6 mặt. Xác suất để tổng số chấm bằng 12 là bao nhiêu?',
    },
    options: [
      { en: '1/12', vi: '1/12' },
      { en: '1/18', vi: '1/18' },
      { en: '1/36', vi: '1/36' },
      { en: '1/6', vi: '1/6' },
    ],
    correctIndex: 2,
    explanation: {
      en: 'Only (6, 6) out of 36 ordered pairs sums to 12.',
      vi: 'Chỉ có đúng 1 kết quả (6, 6) trong tổng số 36 trường hợp có thể xảy ra.',
    },
  },
  {
    id: 'hs_hard_1',
    tier: 'high',
    difficulty: 'hard',
    subject: { en: 'Calculus', vi: 'Giải tích THPT' },
    question: {
      en: 'Evaluate the definite integral ∫₀² 3x² dx.',
      vi: 'Giá trị của tích phân xác định ∫₀² 3x² dx bằng bao nhiêu?',
    },
    options: [
      { en: '6', vi: '6' },
      { en: '8', vi: '8' },
      { en: '12', vi: '12' },
      { en: '4', vi: '4' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Antiderivative of 3x² is x³. Evaluating x³ from 0 to 2 gives 2³ - 0³ = 8.',
      vi: 'Nguyên hàm của 3x² là x³. Thay cận từ 0 đến 2 được 2³ - 0³ = 8.',
    },
  },
  {
    id: 'hs_hard_2',
    tier: 'high',
    difficulty: 'hard',
    subject: { en: 'Physics', vi: 'Vật lý THPT' },
    question: {
      en: 'A 2 kg block moves at 6 m/s. What is its kinetic energy?',
      vi: 'Một vật khối lượng 2 kg chuyển động với vận tốc 6 m/s. Động năng của vật là bao nhiêu?',
    },
    options: [
      { en: '12 J', vi: '12 J' },
      { en: '36 J', vi: '36 J' },
      { en: '72 J', vi: '72 J' },
      { en: '18 J', vi: '18 J' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'KE = ½mv² = 0.5 × 2 × 6² = 36 Joules.',
      vi: 'Động năng Wđ = ½mv² = 0,5 × 2 × 36 = 36 Jun.',
    },
  },
  {
    id: 'hs_hard_3',
    tier: 'high',
    difficulty: 'hard',
    subject: { en: 'Chemistry', vi: 'Hóa học THPT' },
    question: {
      en: 'What volume does 2.0 moles of an ideal gas occupy at STP (22.4 L/mol)?',
      vi: 'Ở điều kiện chuẩn (22,4 lít/mol), 2,0 mol khí lý tưởng chiếm thể tích bao nhiêu?',
    },
    options: [
      { en: '11.2 L', vi: '11,2 lít' },
      { en: '22.4 L', vi: '22,4 lít' },
      { en: '44.8 L', vi: '44,8 lít' },
      { en: '67.2 L', vi: '67,2 lít' },
    ],
    correctIndex: 2,
    explanation: {
      en: 'V = n × 22.4 = 2.0 × 22.4 = 44.8 liters.',
      vi: 'V = n × 22,4 = 2,0 × 22,4 = 44,8 lít.',
    },
  },
  {
    id: 'hs_hard_4',
    tier: 'high',
    difficulty: 'hard',
    subject: { en: 'Logarithms', vi: 'Logarit & Mũ' },
    question: {
      en: 'Solve for x: log₂(x - 1) = 4.',
      vi: 'Giải phương trình logarit: log₂(x - 1) = 4.',
    },
    options: [
      { en: 'x = 9', vi: 'x = 9' },
      { en: 'x = 15', vi: 'x = 15' },
      { en: 'x = 17', vi: 'x = 17' },
      { en: 'x = 16', vi: 'x = 16' },
    ],
    correctIndex: 2,
    explanation: {
      en: 'x - 1 = 2⁴ = 16, therefore x = 17.',
      vi: 'x - 1 = 2⁴ = 16, suy ra x = 17.',
    },
  },
  {
    id: 'hs_hard_5',
    tier: 'high',
    difficulty: 'hard',
    subject: { en: 'Literature & Rhetoric', vi: 'Văn học & Phân tích' },
    question: {
      en: 'What distinguishes dramatic irony from verbal irony?',
      vi: 'Điểm khác biệt giữa "mỉa mai kịch tính" (dramatic irony) và "nói ngược" (verbal irony) là gì?',
    },
    options: [
      { en: 'Dramatic irony occurs when the audience knows a critical truth the character does not', vi: 'Mỉa mai kịch tính xảy ra khi khán giả biết sự thật quan trọng mà nhân vật không biết' },
      { en: 'Dramatic irony only appears in historical documentaries', vi: 'Mỉa mai kịch tính chỉ xuất hiện trong phim tài liệu lịch sử' },
      { en: 'Verbal irony requires three characters on stage', vi: 'Nói ngược bắt buộc phải có ba nhân vật trên sân khấu' },
      { en: 'There is no difference between the two terms', vi: 'Hai khái niệm hoàn toàn giống nhau' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'In dramatic irony, readers/viewers hold knowledge hidden from characters.',
      vi: 'Trong dramatic irony, người đọc/khán giả nắm được thông tin mà nhân vật trong truyện chưa hay biết.',
    },
  },
  {
    id: 'hs_hard_6',
    tier: 'high',
    difficulty: 'hard',
    subject: { en: 'Civics & Macroeconomics', vi: 'Kinh tế Vĩ mô' },
    question: {
      en: 'To combat severe demand-pull inflation, what monetary policy tool does a central bank typically apply?',
      vi: 'Để kiềm chế lạm phát do cầu kéo tăng nóng, ngân hàng trung ương thường dùng công cụ tiền tệ nào?',
    },
    options: [
      { en: 'Raise policy interest rates to tighten credit', vi: 'Tăng lãi suất điều hành để thắt chặt tín dụng' },
      { en: 'Print double the currency supply immediately', vi: 'In thêm gấp đôi lượng tiền mặt lưu thông' },
      { en: 'Lower reserve requirements to 0%', vi: 'Giảm tỷ lệ dự trữ bắt buộc xuống 0%' },
      { en: 'Abolish corporate accounting rules', vi: 'Bãi bỏ toàn bộ chuẩn mực kế toán' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Higher interest rates raise borrowing costs and cool aggregate demand.',
      vi: 'Tăng lãi suất làm chi phí vay vốn đắt hơn, giúp hạ nhiệt tổng cầu và kiểm soát lạm phát.',
    },
  },
];

// ============================================================================
// 4. UNIVERSITY & POSTGRAD QUIZ BANK (24 QUESTIONS: 8 GENERAL + 16 MAJOR-SPECIFIC)
// ============================================================================
export const STUDY_QUIZ_UNIVERSITY: StudyQuizQuestion[] = [
  // ---- GENERAL HIGHER-ED RESEARCH & LOGIC (4 STANDARD + 4 HARD) ----
  {
    id: 'uni_gen_std_1',
    tier: 'university',
    difficulty: 'standard',
    subject: { en: 'Research Methodology', vi: 'Phương pháp Nghiên cứu' },
    question: {
      en: 'In empirical research, what is the primary purpose of a double-blind randomized controlled trial?',
      vi: 'Trong nghiên cứu thực nghiệm, mục đích chính của thử nghiệm đối chứng ngẫu nhiên mù đôi là gì?',
    },
    options: [
      { en: 'Eliminate both participant and researcher bias', vi: 'Loại bỏ thiên lệch chủ quan từ cả người tham gia và nhà nghiên cứu' },
      { en: 'Guarantee every participant receives the experimental drug', vi: 'Đảm bảo tất cả tình nguyện viên đều dùng thuốc thử nghiệm' },
      { en: 'Avoid publishing raw statistical variance', vi: 'Tránh phải công bố độ lệch chuẩn thống kê' },
      { en: 'Double the length of survey questionnaires', vi: 'Tăng gấp đôi độ dài bảng câu hỏi khảo sát' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Masking assignments prevents placebo expectations and observer bias.',
      vi: 'Che giấu phân nhóm giúp triệt tiêu hiệu ứng giả dược và thiên vị của người đánh giá.',
    },
  },
  {
    id: 'uni_gen_std_2',
    tier: 'university',
    difficulty: 'standard',
    subject: { en: 'Statistical Reasoning', vi: 'Tư duy Thống kê' },
    question: {
      en: 'Why does a high correlation (r = 0.89) between two variables NOT automatically prove causation?',
      vi: 'Tại sao tương quan cao (r = 0,89) giữa hai biến KHÔNG tự động chứng minh quan hệ nhân quả?',
    },
    options: [
      { en: 'A confounding third variable or reverse causality may explain both', vi: 'Có thể tồn tại biến nhiễu thứ ba hoặc quan hệ nhân quả ngược' },
      { en: 'Pearson r values only apply to prime numbers', vi: 'Hệ số tương quan r chỉ áp dụng cho số nguyên tố' },
      { en: 'Sample sizes above 30 erase causal links', vi: 'Cỡ mẫu lớn hơn 30 làm mất liên kết nhân quả' },
      { en: 'Correlation always implies zero statistical significance', vi: 'Tương quan luôn đồng nghĩa không có ý nghĩa thống kê' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Confounders (lurking variables) often drive two metrics simultaneously.',
      vi: 'Biến nhiễu (confounding variable) thường đồng thời tác động lên cả hai đại lượng.',
    },
  },
  {
    id: 'uni_gen_std_3',
    tier: 'university',
    difficulty: 'standard',
    subject: { en: 'Academic Ethics', vi: 'Đạo đức Học thuật' },
    question: {
      en: 'Which practice constitutes "p-hacking" in quantitative academia?',
      vi: 'Hành vi nào bị coi là "p-hacking" (thao túng trị số p) trong nghiên cứu định lượng?',
    },
    options: [
      { en: 'Pre-registering hypotheses before collecting data', vi: 'Đăng ký trước giả thuyết nghiên cứu trước khi thu thập dữ liệu' },
      { en: 'Selectively dropping observations or testing dozens of subsets until p < 0.05', vi: 'Loại bỏ có chọn lọc dữ liệu hoặc thử nhiều nhóm nhỏ cho đến khi đạt p < 0,05' },
      { en: 'Sharing open-source replication code', vi: 'Công khai mã nguồn kiểm chứng dữ liệu' },
      { en: 'Reporting null findings transparently', vi: 'Công bố minh bạch cả kết quả âm tính' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Cherry-picking analyses until p < 0.05 inflates false-positive findings.',
      vi: 'Thay đổi biến hoặc lọc dữ liệu có chủ đích để ép p < 0,05 làm sai lệch chân lý khoa học.',
    },
  },
  {
    id: 'uni_gen_std_4',
    tier: 'university',
    difficulty: 'standard',
    subject: { en: 'Formal Logic', vi: 'Logic Hình thức' },
    question: {
      en: 'Given "If P, then Q" is true, which statement MUST also be logically true?',
      vi: 'Nếu mệnh đề "Nếu P thì Q" là đúng, mệnh đề nào sau đây chắc chắn đúng về mặt logic?',
    },
    options: [
      { en: 'If Q, then P', vi: 'Nếu Q thì P' },
      { en: 'If not P, then not Q', vi: 'Nếu không P thì không Q' },
      { en: 'If not Q, then not P (Contrapositive)', vi: 'Nếu không Q thì không P (Mệnh đề phản đảo)' },
      { en: 'Q implies both P and not P', vi: 'Q suy ra cả P lẫn không P' },
    ],
    correctIndex: 2,
    explanation: {
      en: 'A conditional statement is always logically equivalent to its contrapositive (¬Q → ¬P).',
      vi: 'Một mệnh đề kéo theo P → Q luôn tương đương logic với mệnh đề phản đảo ¬Q → ¬P.',
    },
  },
  {
    id: 'uni_gen_hard_1',
    tier: 'university',
    difficulty: 'hard',
    subject: { en: 'Bayesian Inference', vi: 'Suy luận Bayes' },
    question: {
      en: 'A rare condition affects 1% of a population. A test has 99% sensitivity and 5% false-positive rate. Why is a positive result still likely < 20% true positive?',
      vi: 'Một bệnh hiếm gặp ở 1% dân số. Xét nghiệm có độ nhạy 99% và dương tính giả 5%. Vì sao xác suất mắc bệnh thực sự khi dương tính vẫn dưới 20%?',
    },
    options: [
      { en: 'Because the 5% false positives come from the huge 99% healthy base rate', vi: 'Vì 5% dương tính giả tính trên 99% dân số khỏe mạnh tạo số lượng lớn hơn số ca bệnh thật' },
      { en: 'Because sensitivity exceeds 50%', vi: 'Vì độ nhạy lớn hơn 50%' },
      { en: 'Because Bayes theorem ignores prevalence', vi: 'Vì định lý Bayes bỏ qua tỷ lệ hiện mắc' },
      { en: 'Because true positives cancel out false negatives', vi: 'Vì dương tính thật triệt tiêu âm tính giả' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'In 1,000 people: ~10 true positives vs. ~50 false positives → ~16.7% PPV (Base Rate Fallacy).',
      vi: 'Trong 1.000 người: ~10 dương tính thật nhưng có tới ~50 dương tính giả → tỷ lệ đúng chỉ ~16,7%.',
    },
  },
  {
    id: 'uni_gen_hard_2',
    tier: 'university',
    difficulty: 'hard',
    subject: { en: 'Econometrics', vi: 'Kinh tế lượng' },
    question: {
      en: 'In an OLS regression, omitted variable bias occurs when an excluded variable:',
      vi: 'Trong hồi quy OLS, sai lệch do bỏ sót biến xảy ra khi biến bị loại bỏ đồng thời thỏa mãn:',
    },
    options: [
      { en: 'Affects the outcome Y AND correlates with an included regressor X', vi: 'Tác động lên biến phụ thuộc Y VÀ có tương quan với biến giải thích X' },
      { en: 'Has mean equal to zero', vi: 'Có giá trị trung bình bằng 0' },
      { en: 'Is measured in US dollars rather than percentages', vi: 'Được đo bằng USD thay vì phần trăm' },
      { en: 'Appears only in the control group', vi: 'Chỉ xuất hiện trong nhóm đối chứng' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Both conditions must hold for an omitted factor to bias OLS slope estimates.',
      vi: 'Phải hội tụ cả hai điều kiện: ảnh hưởng đến Y và tương quan với X mới gây chệch ước lượng.',
    },
  },
  {
    id: 'uni_gen_hard_3',
    tier: 'university',
    difficulty: 'hard',
    subject: { en: 'Peer Review & Epistemology', vi: 'Triết học Khoa học' },
    question: {
      en: 'According to Karl Popper’s criterion of demarcation, what makes a scientific theory falsifiable?',
      vi: 'Theo tiêu chuẩn phân định của Karl Popper, điều gì làm cho một lý thuyết khoa học có "tính khả bác" (falsifiable)?',
    },
    options: [
      { en: 'It makes risky predictions that an empirical observation could prove false', vi: 'Nó đưa ra dự đoán cụ thể có thể bị bác bỏ bởi quan sát thực nghiệm nếu sai' },
      { en: 'It has already been proven false in every textbook', vi: 'Nó đã bị chứng minh sai trong mọi giáo trình' },
      { en: 'It explains every outcome equally after the fact', vi: 'Nó giải thích mọi kết cục sau khi sự việc đã xảy ra' },
      { en: 'It relies purely on consensus voting', vi: 'Nó chỉ dựa trên biểu quyết đồng thuận' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'A scientific claim must specify conceivable evidence that would refute it.',
      vi: 'Lý thuyết khoa học phải chỉ ra được phép thử thực nghiệm có khả năng bác bỏ nó.',
    },
  },
  {
    id: 'uni_gen_hard_4',
    tier: 'university',
    difficulty: 'hard',
    subject: { en: 'Linear Algebra', vi: 'Đại số Tuyến tính' },
    question: {
      en: 'If a square matrix A has determinant det(A) = 0, which statement holds true?',
      vi: 'Nếu một ma trận vuông A có định thức det(A) = 0, khẳng định nào sau đây đúng?',
    },
    options: [
      { en: 'A is singular (non-invertible) and its columns are linearly dependent', vi: 'A là ma trận suy biến (không khả nghịch) và các cột phụ thuộc tuyến tính' },
      { en: 'All eigenvalues of A must be positive', vi: 'Mọi trị riêng của A đều phải dương' },
      { en: 'A equals the identity matrix', vi: 'A bắt buộc là ma trận đơn vị' },
      { en: 'Ax = b always has a unique solution', vi: 'Hệ Ax = b luôn có nghiệm duy nhất' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Zero determinant means rank deficiency, linear dependence, and no inverse.',
      vi: 'Định thức bằng 0 đồng nghĩa hạng không đầy đủ và không tồn tại ma trận nghịch đảo.',
    },
  },

  // ---- MAJOR-SPECIFIC QUESTIONS (2 PER MAJOR = 16 QUESTIONS) ----
  {
    id: 'uni_cs_std',
    tier: 'university',
    difficulty: 'standard',
    majorId: 'cs',
    subject: { en: 'Algorithms & Data Structures', vi: 'Thuật toán & Cấu trúc Dữ liệu' },
    question: {
      en: 'What is the average-case time complexity of looking up a key in a well-sized hash table?',
      vi: 'Độ phức tạp thời gian trung bình để tìm kiếm một khóa trong bảng băm (Hash Table) chuẩn là gì?',
    },
    options: [
      { en: 'O(1)', vi: 'O(1)' },
      { en: 'O(log n)', vi: 'O(log n)' },
      { en: 'O(n)', vi: 'O(n)' },
      { en: 'O(n²)', vi: 'O(n²)' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Direct hash indexing gives constant O(1) expected lookup time.',
      vi: 'Hàm băm ánh xạ trực tiếp tới vị trí lưu trữ nên cho tốc độ truy xuất trung bình O(1).',
    },
  },
  {
    id: 'uni_cs_hard',
    tier: 'university',
    difficulty: 'hard',
    majorId: 'cs',
    subject: { en: 'Distributed Systems', vi: 'Hệ thống Phân tán' },
    question: {
      en: 'According to the CAP Theorem, during a network partition (P), a distributed data store must choose between:',
      vi: 'Theo định lý CAP, khi xảy ra phân mảnh mạng (Partition), hệ phân tán buộc phải lựa chọn giữa:',
    },
    options: [
      { en: 'Consistency (C) and Availability (A)', vi: 'Tính nhất quán (Consistency) và Tính sẵn sàng (Availability)' },
      { en: 'Caching and Indexing', vi: 'Bộ nhớ đệm và Đánh chỉ mục' },
      { en: 'Encryption and Compression', vi: 'Mã hóa và Nén dữ liệu' },
      { en: 'Latency and Bandwidth', vi: 'Độ trễ và Băng thông' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'When nodes cannot communicate, a system must either reject stale reads/writes (CP) or serve potentially stale responses (AP).',
      vi: 'Khi mất kết nối liên nút, hệ thống chỉ có thể ưu tiên Nhất quán (CP) hoặc Sẵn sàng (AP).',
    },
  },
  {
    id: 'uni_med_std',
    tier: 'university',
    difficulty: 'standard',
    majorId: 'medicine',
    subject: { en: 'Clinical Pharmacology', vi: 'Dược lý Lâm sàng' },
    question: {
      en: 'Why must broad-spectrum antibiotics NEVER be prescribed casually for uncomplicated viral colds?',
      vi: 'Vì sao tuyệt đối không kê đơn kháng sinh phổ rộng cho cảm lạnh thông thường do virus?',
    },
    options: [
      { en: 'Antibiotics target bacteria, not viruses, and misuse drives antimicrobial resistance', vi: 'Kháng sinh chỉ diệt vi khuẩn, không diệt được virus và lạm dụng gây kháng kháng sinh' },
      { en: 'Antibiotics raise body fever instantaneously', vi: 'Kháng sinh làm tăng sốt tức thời' },
      { en: 'Viruses multiply faster when exposed to aspirin', vi: 'Virus nhân đôi nhanh hơn khi gặp aspirin' },
      { en: 'Antibiotics convert red blood cells into plasma', vi: 'Kháng sinh biến hồng cầu thành huyết tương' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Unnecessary antibiotic exposure selects resistant bacterial strains without treating viral illness.',
      vi: 'Dùng kháng sinh sai mục đích không trị được virus mà còn tạo áp lực chọn lọc vi khuẩn kháng thuốc.',
    },
  },
  {
    id: 'uni_med_hard',
    tier: 'university',
    difficulty: 'hard',
    majorId: 'medicine',
    subject: { en: 'Cardiovascular Physiology', vi: 'Sinh lý Tim mạch' },
    question: {
      en: 'In an electrocardiogram (ECG), what electrical event does the QRS complex represent?',
      vi: 'Trên điện tâm đồ (ECG), phức bộ QRS biểu thị sự kiện điện học nào của tim?',
    },
    options: [
      { en: 'Atrial depolarization', vi: 'Khử cực tâm nhĩ' },
      { en: 'Ventricular depolarization', vi: 'Khử cực tâm thất' },
      { en: 'Ventricular repolarization', vi: 'Tái cực tâm thất' },
      { en: 'Sinoatrial node delay', vi: 'Trễ dẫn truyền nút xoang' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'P wave = atrial depolarization; QRS = ventricular depolarization; T wave = ventricular repolarization.',
      vi: 'Sóng P là khử cực nhĩ, phức bộ QRS là khử cực thất, còn sóng T là tái cực thất.',
    },
  },
  {
    id: 'uni_law_std',
    tier: 'university',
    difficulty: 'standard',
    majorId: 'law',
    subject: { en: 'Criminal Procedure', vi: 'Tố tụng Hình sự' },
    question: {
      en: 'What does the legal principle "presumption of innocence" require in a criminal trial?',
      vi: 'Nguyên tắc "suy đoán vô tội" trong tố tụng hình sự đòi hỏi điều gì?',
    },
    options: [
      { en: 'The prosecution bears the burden of proving guilt beyond reasonable doubt', vi: 'Bên công tố gánh nghĩa vụ chứng minh tội phạm ngoài mọi nghi ngờ hợp lý' },
      { en: 'The defendant must prove their own innocence on day one', vi: 'Bị cáo phải tự chứng minh mình vô tội ngay từ đầu' },
      { en: 'Juries must rule within 10 minutes', vi: 'Bồi thẩm đoàn phải phán quyết trong vòng 10 phút' },
      { en: 'Prior rumors count as primary evidence', vi: 'Tin đồn trước đó được coi là chứng cứ chính' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Every accused person is legally innocent unless the state meets the burden of proof.',
      vi: 'Người bị buộc tội được coi là vô tội cho đến khi cơ quan công tố chứng minh đủ căn cứ theo luật định.',
    },
  },
  {
    id: 'uni_law_hard',
    tier: 'university',
    difficulty: 'hard',
    majorId: 'law',
    subject: { en: 'Corporate & Contract Law', vi: 'Luật Doanh nghiệp & Hợp đồng' },
    question: {
      en: 'In corporate governance, what is the "Duty of Loyalty" owed by board directors to shareholders?',
      vi: 'Trong quản trị công ty, "Nghĩa vụ Trung thành" (Duty of Loyalty) của Hội đồng Quản trị đòi hỏi điều gì?',
    },
    options: [
      { en: 'Putting corporate and shareholder interests ahead of undisclosed personal self-dealing', vi: 'Đặt lợi ích công ty và cổ đông lên trên lợi ích tư lợi xung đột cá nhân' },
      { en: 'Guaranteeing stock price appreciation every quarter', vi: 'Cam kết giá cổ phiếu tăng mỗi quý' },
      { en: 'Never hiring external legal counsel', vi: 'Không bao giờ thuê luật sư tư vấn ngoài' },
      { en: 'Paying zero taxes regardless of statute', vi: 'Không nộp thuế bất chấp quy định luật' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Fiduciaries cannot secretly profit at the company’s expense or usurp corporate opportunities.',
      vi: 'Người ủy thác quản trị không được trục lợi bí mật hay tước đoạt cơ hội kinh doanh của công ty.',
    },
  },
  {
    id: 'uni_bus_std',
    tier: 'university',
    difficulty: 'standard',
    majorId: 'business',
    subject: { en: 'Corporate Finance', vi: 'Tài chính Doanh nghiệp' },
    question: {
      en: 'In capital budgeting, when should a firm accept an independent investment project using Net Present Value (NPV)?',
      vi: 'Trong thẩm định dự án đầu tư, doanh nghiệp nên chấp nhận dự án độc lập khi Giá trị hiện tại ròng (NPV) như thế nào?',
    },
    options: [
      { en: 'When NPV > 0', vi: 'Khi NPV > 0' },
      { en: 'When NPV < 0', vi: 'Khi NPV < 0' },
      { en: 'Only when debt equals 100%', vi: 'Chỉ khi tỷ lệ nợ vay đạt 100%' },
      { en: 'Whenever depreciation exceeds revenue', vi: 'Khi khấu hao lớn hơn doanh thu' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'A positive NPV indicates projected cash flows exceed the required cost of capital.',
      vi: 'NPV dương nghĩa là dòng tiền chiết khấu vượt chi phí sử dụng vốn, tạo thêm giá trị ròng cho cổ đông.',
    },
  },
  {
    id: 'uni_bus_hard',
    tier: 'university',
    difficulty: 'hard',
    majorId: 'business',
    subject: { en: 'Valuation & WACC', vi: 'Định giá & WACC' },
    question: {
      en: 'Why does moderate corporate debt often carry a lower after-tax cost than equity financing?',
      vi: 'Vì sao nợ vay doanh nghiệp ở mức hợp lý thường có chi phí sau thuế thấp hơn vốn chủ sở hữu?',
    },
    options: [
      { en: 'Interest payments are tax-deductible (creating a tax shield) and lenders hold senior priority', vi: 'Chi phí lãi vay được khấu trừ thuế (tạo lá chắn thuế) và chủ nợ có quyền ưu tiên thanh toán cao hơn' },
      { en: 'Banks never require principal repayment', vi: 'Ngân hàng không bao giờ thu hồi nợ gốc' },
      { en: 'Equity holders receive fixed statutory interest', vi: 'Cổ đông nhận lãi suất cố định bắt buộc' },
      { en: 'Debt automatically increases operating revenue', vi: 'Nợ vay tự động làm tăng doanh thu bán hàng' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'The interest tax shield reduces effective debt cost: Kd × (1 - TaxRate).',
      vi: 'Lá chắn thuế từ lãi vay làm chi phí nợ sau thuế giảm theo công thức Kd × (1 - Thuế suất).',
    },
  },
  {
    id: 'uni_eng_std',
    tier: 'university',
    difficulty: 'standard',
    majorId: 'engineering',
    subject: { en: 'Materials & Mechanics', vi: 'Sức bền Vật liệu' },
    question: {
      en: 'Within a material’s elastic limit, Hooke’s Law states that axial stress is directly proportional to:',
      vi: 'Trong giới hạn đàn hồi của vật liệu, Định luật Hooke khẳng định ứng suất tỷ lệ thuận với:',
    },
    options: [
      { en: 'Strain (relative deformation)', vi: 'Biến dạng tỷ đối (Strain)' },
      { en: 'Thermal conductivity', vi: 'Độ dẫn nhiệt' },
      { en: 'Optical refraction', vi: 'Chiết suất quang học' },
      { en: 'Magnetic flux', vi: 'Từ thông' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'σ = E·ε, where E is Young’s modulus and ε is elastic strain.',
      vi: 'Công thức σ = E·ε với E là mô-đun đàn hồi Young và ε là biến dạng tỷ đối.',
    },
  },
  {
    id: 'uni_eng_hard',
    tier: 'university',
    difficulty: 'hard',
    majorId: 'engineering',
    subject: { en: 'Semiconductor & Thermodynamics', vi: 'Bán dẫn & Nhiệt động lực' },
    question: {
      en: 'According to the Carnot Efficiency limit, the maximum theoretical efficiency of a heat engine operating between hot TH and cold TC (in Kelvin) is:',
      vi: 'Theo giới hạn hiệu suất Carnot, hiệu suất tối đa lý thuyết của động cơ nhiệt hoạt động giữa nguồn nóng TH và nguồn lạnh TC (đơn vị Kelvin) là:',
    },
    options: [
      { en: '1 - (TC / TH)', vi: '1 - (TC / TH)' },
      { en: '1 + (TH / TC)', vi: '1 + (TH / TC)' },
      { en: 'TC / TH', vi: 'TC / TH' },
      { en: '(TH - TC) / TC', vi: '(TH - TC) / TC' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'η_max = 1 - TC/TH; 100% efficiency would require TC = 0 K.',
      vi: 'Hiệu suất Carnot η = 1 - TC/TH, luôn nhỏ hơn 100% khi TC > 0 K.',
    },
  },
  {
    id: 'uni_sci_std',
    tier: 'university',
    difficulty: 'standard',
    majorId: 'science',
    subject: { en: 'Molecular Biology', vi: 'Sinh học Phân tử' },
    question: {
      en: 'What role does CRISPR-Cas9 serve in modern biotechnology laboratories?',
      vi: 'Hệ thống CRISPR-Cas9 giữ vai trò gì trong phòng thí nghiệm công nghệ sinh học hiện đại?',
    },
    options: [
      { en: 'Precision genome editing via guide-RNA-directed DNA cleavage', vi: 'Chỉnh sửa gen chính xác nhờ RNA dẫn đường cắt ADN mục tiêu' },
      { en: 'Measuring atmospheric ozone density', vi: 'Đo mật độ tầng ozone khí quyển' },
      { en: 'Synthesizing stainless steel alloys', vi: 'Luyện hợp kim thép không gỉ' },
      { en: 'Imaging deep-ocean tectonic plates', vi: 'Chụp ảnh kiến tạo mảng đáy đại dương' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'CRISPR-Cas9 uses a programmable guide RNA to target and edit specific DNA sequences.',
      vi: 'CRISPR-Cas9 dùng đoạn RNA dẫn đường để định vị và chỉnh sửa chính xác trình tự ADN.',
    },
  },
  {
    id: 'uni_sci_hard',
    tier: 'university',
    difficulty: 'hard',
    majorId: 'science',
    subject: { en: 'Quantum Mechanics', vi: 'Cơ học Lượng tử' },
    question: {
      en: 'What does Heisenberg’s Uncertainty Principle fundamentally prohibit?',
      vi: 'Nguyên lý Bất định Heisenberg khẳng định giới hạn cơ bản nào trong thế giới lượng tử?',
    },
    options: [
      { en: 'Simultaneously measuring a particle’s exact position and momentum with arbitrary precision', vi: 'Không thể đo đồng thời chính xác tuyệt đối cả vị trí lẫn động lượng của một hạt' },
      { en: 'Particles having electrical charge', vi: 'Các hạt vi mô không thể mang điện tích' },
      { en: 'Light refracting through glass', vi: 'Ánh sáng khúc xạ qua thấu kính' },
      { en: 'Atoms forming covalent bonds', vi: 'Nguyên tử hình thành liên kết cộng hóa trị' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Δx·Δp ≥ ħ/2 represents an intrinsic wave-particle property of quantum states.',
      vi: 'Hệ thức Δx·Δp ≥ ħ/2 là bản chất sóng-hạt nội tại chứ không chỉ do sai số dụng cụ.',
    },
  },
  {
    id: 'uni_arts_std',
    tier: 'university',
    difficulty: 'standard',
    majorId: 'arts',
    subject: { en: 'Design & Architecture', vi: 'Thiết kế & Kiến trúc' },
    question: {
      en: 'In typography and UI/editorial layout, what is "visual hierarchy"?',
      vi: 'Trong nghệ thuật sắp chữ và thiết kế sản phẩm, "phân cấp thị giác" (visual hierarchy) có ý nghĩa gì?',
    },
    options: [
      { en: 'Ordering scale, contrast, and spacing so viewers scan key information first', vi: 'Sắp xếp kích thước, độ tương phản và khoảng trống để người xem nắm bắt thông tin trọng tâm trước' },
      { en: 'Using 10 bright neon fonts on every screen', vi: 'Dùng 10 phông chữ neon sặc sỡ trên cùng một trang' },
      { en: 'Removing all margins around paragraphs', vi: 'Xóa bỏ toàn bộ lề và khoảng thở quanh văn bản' },
      { en: 'Hiding primary titles in the footer', vi: 'Ẩn tiêu đề chính xuống phần chân trang' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Visual hierarchy guides attention clearly through size, weight, and spacing.',
      vi: 'Phân cấp thị giác dẫn dắt ánh nhìn tự nhiên qua tỷ lệ chữ, độ đậm nhạt và bố cục.',
    },
  },
  {
    id: 'uni_arts_hard',
    tier: 'university',
    difficulty: 'hard',
    majorId: 'arts',
    subject: { en: 'Cinema & Architectural Theory', vi: 'Điện ảnh & Lý thuyết Kiến trúc' },
    question: {
      en: 'In film theory, what does the "Kuleshov Effect" demonstrate about editing?',
      vi: 'Trong lý thuyết dựng phim, "Hiệu ứng Kuleshov" chứng minh điều gì về nghệ thuật cắt ghép?',
    },
    options: [
      { en: 'Viewers derive emotional meaning from the juxtaposition of sequential shots rather than a single shot alone', vi: 'Khán giả kiến tạo ý nghĩa cảm xúc từ sự đặt cạnh nhau giữa hai cú máy nối tiếp chứ không chỉ từng khung hình đơn lẻ' },
      { en: 'Black-and-white film always outperforms color cinema', vi: 'Phim đen trắng luôn hay hơn phim màu' },
      { en: 'Background music should drown out all dialogue', vi: 'Nhạc nền phải lấn át toàn bộ lời thoại' },
      { en: 'Wide-angle lenses eliminate narrative pacing', vi: 'Ống kính góc rộng triệt tiêu nhịp điệu kể chuyện' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Cutting between an identical expressionless face and soup, a coffin, or a child creates distinct perceived emotions.',
      vi: 'Cùng một gương mặt vô cảm khi ghép nối tiếp với bát súp hay quan tài sẽ tạo ấn tượng cảm xúc khác hẳn.',
    },
  },
  {
    id: 'uni_edu_std',
    tier: 'university',
    difficulty: 'standard',
    majorId: 'education',
    subject: { en: 'Cognitive Pedagogy', vi: 'Sư phạm & Tâm lý Nhận thức' },
    question: {
      en: 'Which study technique consistently produces stronger long-term memory retention than passive re-reading?',
      vi: 'Phương pháp học tập nào giúp ghi nhớ dài hạn hiệu quả vượt trội hơn việc đọc lại thụ động?',
    },
    options: [
      { en: 'Active recall paired with spaced repetition', vi: 'Chủ động gợi nhớ (Active Recall) kết hợp lặp lại ngắt quãng' },
      { en: 'Highlighting every line in bright yellow', vi: 'Tô vàng toàn bộ mọi dòng trong sách' },
      { en: 'Reading notes once right before midnight without testing', vi: 'Đọc lướt một lần lúc nửa đêm mà không tự kiểm tra' },
      { en: 'Copying chapter titles mechanically', vi: 'Chép lại tên chương một cách máy móc' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Retrieving concepts from memory at spaced intervals strengthens neural consolidation.',
      vi: 'Tự truy xuất kiến thức qua các khoảng thời gian giãn cách củng cố mạnh mẽ trí nhớ dài hạn.',
    },
  },
  {
    id: 'uni_edu_hard',
    tier: 'university',
    difficulty: 'hard',
    majorId: 'education',
    subject: { en: 'Public Policy & Psychometrics', vi: 'Chính sách Công & Tâm lý học' },
    question: {
      en: 'In Lev Vygotsky’s educational psychology, what is the "Zone of Proximal Development" (ZPD)?',
      vi: 'Trong tâm lý học giáo dục của Lev Vygotsky, "Vùng phát triển gần" (ZPD) chỉ khoảng cách nào?',
    },
    options: [
      { en: 'The gap between what a learner can do independently and what they can achieve with skilled guidance', vi: 'Khoảng cách giữa năng lực tự làm độc lập của người học và mức đạt được khi có hướng dẫn phù hợp' },
      { en: 'The physical distance between desks in an auditorium', vi: 'Khoảng cách vật lý giữa các dãy bàn trong giảng đường' },
      { en: 'The minimum age for university matriculation', vi: 'Độ tuổi tối thiểu để nhập học đại học' },
      { en: 'Standardized test grading curves', vi: 'Đường cong phân phối điểm thi chuẩn hóa' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Effective scaffolding targets tasks right inside the learner’s ZPD.',
      vi: 'Hỗ trợ sư phạm hiệu quả nhất khi nhắm đúng vào các nhiệm vụ nằm trong vùng ZPD của học viên.',
    },
  },
];

// ============================================================================
// 5. K-12 SCHOOL TIERS & AGE 15 PLACEMENT EXAM
// ============================================================================
export interface K12TierSpec {
  id: K12SchoolTier;
  icon: ActionIconName;
  name: LocalizedText;
  description: LocalizedText;
  annualTuitionByCountry: Record<'VN' | 'US' | 'KR' | 'JP' | 'UK', number>; // USD
  gpaGainBonus: number; // extra 0.0-4.0 boost per year
  examReadinessBonus: number;
  countryNames: Record<'VN' | 'US' | 'KR' | 'JP' | 'UK', { middle: LocalizedText; high: LocalizedText }>;
}

export const K12_SCHOOL_TIERS: Record<K12SchoolTier, K12TierSpec> = {
  public: {
    id: 'public',
    icon: 'education',
    name: { en: 'Public School', vi: 'Trường Công lập Chuẩn' },
    description: {
      en: 'Standard community school funded publicly with balanced academics.',
      vi: 'Hệ thống trường công lập tiêu chuẩn với học phí thấp và môi trường gần gũi.',
    },
    annualTuitionByCountry: { VN: 0, US: 0, KR: 0, JP: 0, UK: 0 },
    gpaGainBonus: 0,
    examReadinessBonus: 0,
    countryNames: {
      VN: {
        middle: { en: 'Public Middle School (THCS)', vi: 'Trường THCS Công lập' },
        high: { en: 'Public High School (THPT)', vi: 'Trường THPT Công lập' },
      },
      US: {
        middle: { en: 'District Public Middle School', vi: 'Trường THCS Công lập Bang' },
        high: { en: 'District Public High School', vi: 'Trường THPT Công lập Bang' },
      },
      KR: {
        middle: { en: 'Public Middle School (Jung-hakgyo)', vi: 'Trường THCS Công lập Seoul' },
        high: { en: 'General Public High School (Ilban-go)', vi: 'Trường THPT Công lập Thường' },
      },
      JP: {
        middle: { en: 'Municipal Junior High (Chugakko)', vi: 'Trường THCS Công lập Thành phố' },
        high: { en: 'Prefectural Public High School', vi: 'Trường THPT Công lập Tỉnh' },
      },
      UK: {
        middle: { en: 'State Comprehensive Lower School', vi: 'Trường Trung học Công lập Anh' },
        high: { en: 'State Sixth Form College', vi: 'Trường Dự bị Công lập Sixth Form' },
      },
    },
  },
  gifted: {
    id: 'gifted',
    icon: 'giftedSchool',
    name: { en: 'Selective Gifted / Magnet Track', vi: 'Trường THPT Chuyên / Năng khiếu' },
    description: {
      en: 'Competitive merit track unlocked via the Age-15 Placement Exam. Accelerates GPA and University Entrance Exam prep.',
      vi: 'Lớp chuyên / Trường Chuyên danh giá mở khóa qua Kỳ thi Tuyển sinh Lớp 10. Tăng tốc GPA và luyện thi Đại học.',
    },
    annualTuitionByCountry: { VN: 320, US: 0, KR: 1200, JP: 1500, UK: 0 },
    gpaGainBonus: 0.08,
    examReadinessBonus: 10,
    countryNames: {
      VN: {
        middle: { en: 'High-Quality Selective Middle School', vi: 'Trường THCS Chất lượng cao' },
        high: { en: 'High School for the Gifted (Trường THPT Chuyên)', vi: 'Trường THPT Chuyên Trọng điểm Quốc gia' },
      },
      US: {
        middle: { en: 'STEM Honors Middle Academy', vi: 'Học viện THCS Năng khiếu STEM' },
        high: { en: 'Selective Magnet High School (Stuyvesant / TJHSST)', vi: 'Trường THPT Chuyên Magnet (Stuyvesant)' },
      },
      KR: {
        middle: { en: 'Gifted Education Center Track', vi: 'Trung tâm Bồi dưỡng Tài năng THCS' },
        high: { en: 'Science & Foreign Language Special High School (Teukmok-go)', vi: 'Trường THPT Chuyên Khoa học / Ngoại ngữ' },
      },
      JP: {
        middle: { en: 'University-Affiliated Junior High', vi: 'Trường THCS Thực hành Đại học Quốc gia' },
        high: { en: 'Super Science Selective High School (SSH)', vi: 'Trường THPT Chuyên Khoa học Siêu cấp SSH' },
      },
      UK: {
        middle: { en: 'Selective Grammar Lower School', vi: 'Trường Trung học Chọn Grammar' },
        high: { en: 'Selective Grammar & Sixth Form Academy', vi: 'Trường Chuyên Grammar School Anh Quốc' },
      },
    },
  },
  boarding: {
    id: 'boarding',
    icon: 'boardingSchool',
    name: { en: 'Elite International Boarding School', vi: 'Trường Nội trú Quốc tế Tinh hoa' },
    description: {
      en: 'High-tuition global prep academy. Wealthy/Elite families sponsor tuition; builds strong GPA, global readiness & elite peer links.',
      vi: 'Học viện nội trú quốc tế học phí cao (gia đình Giàu/Thượng lưu đài thọ). Nâng mạnh GPA, cơ hội du học & quan hệ tinh hoa.',
    },
    annualTuitionByCountry: { VN: 18000, US: 42000, KR: 28000, JP: 30000, UK: 40000 },
    gpaGainBonus: 0.12,
    examReadinessBonus: 15,
    countryNames: {
      VN: {
        middle: { en: 'Saigon International Boarding Academy', vi: 'Trường Nội trú Quốc tế Tinh hoa' },
        high: { en: 'Vietnam-British International Prep College', vi: 'Học viện Quốc tế Dự bị Đại học Tinh hoa' },
      },
      US: {
        middle: { en: 'New England Junior Prep Academy', vi: 'Học viện Nội trú Dự bị New England' },
        high: { en: 'Phillips Exeter & Andover Boarding Prep', vi: 'Trường Nội trú Tinh hoa Phillips Exeter' },
      },
      KR: {
        middle: { en: 'Jeju Global International Middle School', vi: 'Trường Quốc tế Nội trú Jeju' },
        high: { en: 'Minjok Leadership Boarding Academy (KMLA)', vi: 'Học viện Nội trú Lãnh đạo Minjok (KMLA)' },
      },
      JP: {
        middle: { en: 'Karuizawa International Middle School', vi: 'Trường Quốc tế Nội trú Karuizawa' },
        high: { en: 'UWC ISAK Japan International Boarding School', vi: 'Trường Nội trú Quốc tế ISAK Nhật Bản' },
      },
      UK: {
        middle: { en: 'Winchester Junior Prep School', vi: 'Trường Dự bị Nội trú Winchester' },
        high: { en: 'Eton & Harrow Independent Boarding College', vi: 'Trường Nội trú Hoàng gia Eton / Harrow' },
      },
    },
  },
};

export interface HighSchoolExamQuestion {
  id: string;
  subject: LocalizedText;
  question: LocalizedText;
  options: [LocalizedText, LocalizedText, LocalizedText, LocalizedText];
  correctIndex: 0 | 1 | 2 | 3;
}

export const HIGH_SCHOOL_ENTRANCE_QUESTIONS: HighSchoolExamQuestion[] = [
  {
    id: 'hs_adm_1',
    subject: { en: 'Mathematics', vi: 'Toán Chuyên' },
    question: {
      en: 'If x + y = 10 and x² + y² = 58, what is the value of xy?',
      vi: 'Cho x + y = 10 và x² + y² = 58. Giá trị của tích xy bằng bao nhiêu?',
    },
    options: [
      { en: '18', vi: '18' },
      { en: '21', vi: '21' },
      { en: '24', vi: '24' },
      { en: '42', vi: '42' },
    ],
    correctIndex: 1,
  },
  {
    id: 'hs_adm_2',
    subject: { en: 'Logical Reasoning', vi: 'Tư duy Logic' },
    question: {
      en: 'In a class of 40 students, 24 study Robotics and 19 study Debate. If 7 study neither, how many study BOTH?',
      vi: 'Một lớp có 40 học sinh, 24 bạn học Robotics và 19 bạn học Hùng biện. Có 7 bạn không học môn nào. Hỏi có bao nhiêu bạn học CẢ HAI môn?',
    },
    options: [
      { en: '8 students', vi: '8 học sinh' },
      { en: '10 students', vi: '10 học sinh' },
      { en: '12 students', vi: '12 học sinh' },
      { en: '17 students', vi: '17 học sinh' },
    ],
    correctIndex: 1,
  },
  {
    id: 'hs_adm_3',
    subject: { en: 'Physical Science', vi: 'Khoa học Tự nhiên' },
    question: {
      en: 'Which law explains why passengers lurch forward when a speeding bus brakes suddenly?',
      vi: 'Định luật nào giải thích hiện tượng hành khách bị chúi người về phía trước khi xe buýt phanh gấp?',
    },
    options: [
      { en: 'Newton’s First Law (Inertia)', vi: 'Định luật I Newton (Quán tính)' },
      { en: 'Archimedes’ Buoyancy Principle', vi: 'Lực đẩy Ác-si-mét' },
      { en: 'Boyle’s Gas Law', vi: 'Định luật Bôi-lơ' },
      { en: 'Faraday’s Induction Law', vi: 'Định luật Cảm ứng Faraday' },
    ],
    correctIndex: 0,
  },
  {
    id: 'hs_adm_4',
    subject: { en: 'Literature & Language', vi: 'Ngữ văn & Ngôn ngữ' },
    question: {
      en: 'Choose the most precise academic word to complete: "The historian refused to speculate, insisting on ______ archival records."',
      vi: 'Chọn từ học thuật chính xác nhất: "Nhà sử học từ chối suy đoán cảm tính mà yêu cầu phải dựa trên hồ sơ lưu trữ ______."',
    },
    options: [
      { en: 'corroborated', vi: 'được kiểm chứng đối chiếu' },
      { en: 'ephemeral', vi: 'phù du ngắn ngủi' },
      { en: 'arbitrary', vi: 'tùy tiện võ đoán' },
      { en: 'ambiguous', vi: 'mơ hồ khó hiểu' },
    ],
    correctIndex: 0,
  },
  {
    id: 'hs_adm_5',
    subject: { en: 'Geometry', vi: 'Hình học Phẳng' },
    question: {
      en: 'A circle has circumference 14π cm. What is its area?',
      vi: 'Một hình tròn có chu vi bằng 14π cm. Diện tích của hình tròn đó là bao nhiêu?',
    },
    options: [
      { en: '28π cm²', vi: '28π cm²' },
      { en: '49π cm²', vi: '49π cm²' },
      { en: '98π cm²', vi: '98π cm²' },
      { en: '196π cm²', vi: '196π cm²' },
    ],
    correctIndex: 1,
  },
];

// ============================================================================
// 6. ACADEMIC OLYMPIADS (5 DISCIPLINES × 3 ROUNDS = 15 CHALLENGES)
// ============================================================================
export interface OlympiadQuestion {
  id: string;
  level: 'city' | 'national' | 'international';
  question: LocalizedText;
  options: [LocalizedText, LocalizedText, LocalizedText, LocalizedText];
  correctIndex: 0 | 1 | 2 | 3;
}

export interface OlympiadDisciplineSpec {
  id: OlympiadDisciplineId;
  icon: ActionIconName;
  name: LocalizedText;
  abbreviation: string;
  questions: OlympiadQuestion[];
}

export const OLYMPIAD_DISCIPLINES: OlympiadDisciplineSpec[] = [
  {
    id: 'math',
    icon: 'olympiad',
    abbreviation: 'IMO',
    name: { en: 'Mathematics Olympiad (IMO)', vi: 'Olympic Toán học (IMO)' },
    questions: [
      {
        id: 'oly_math_city',
        level: 'city',
        question: {
          en: '[City Round] What is the remainder when 2¹⁰ is divided by 7?',
          vi: '[Vòng Thành phố] Số dư khi chia 2¹⁰ cho 7 là bao nhiêu?',
        },
        options: [
          { en: '1', vi: '1' },
          { en: '2', vi: '2' },
          { en: '4', vi: '4' },
          { en: '6', vi: '6' },
        ],
        correctIndex: 1,
      },
      {
        id: 'oly_math_nat',
        level: 'national',
        question: {
          en: '[National Round] How many positive integer divisors does 360 have?',
          vi: '[Vòng Quốc gia] Số 360 có tất cả bao nhiêu ước nguyên dương?',
        },
        options: [
          { en: '18', vi: '18' },
          { en: '24', vi: '24' },
          { en: '30', vi: '30' },
          { en: '36', vi: '36' },
        ],
        correctIndex: 1,
      },
      {
        id: 'oly_math_intl',
        level: 'international',
        question: {
          en: '[International IMO] For all positive reals a, b, c with abc = 1, what is the minimum possible value of a + b + c?',
          vi: '[Vòng Quốc tế IMO] Với mọi số thực dương a, b, c thỏa mãn abc = 1, giá trị nhỏ nhất của (a + b + c) là bao nhiêu?',
        },
        options: [
          { en: '1', vi: '1' },
          { en: '√3', vi: '√3' },
          { en: '3', vi: '3' },
          { en: '9', vi: '9' },
        ],
        correctIndex: 2,
      },
    ],
  },
  {
    id: 'physics',
    icon: 'olympiad',
    abbreviation: 'IPhO',
    name: { en: 'Physics Olympiad (IPhO)', vi: 'Olympic Vật lý (IPhO)' },
    questions: [
      {
        id: 'oly_phy_city',
        level: 'city',
        question: {
          en: '[City Round] Two resistors of 6 Ω and 3 Ω are wired in parallel. What is their equivalent resistance?',
          vi: '[Vòng Thành phố] Hai điện trở 6 Ω và 3 Ω mắc song song. Điện trở tương đương là bao nhiêu?',
        },
        options: [
          { en: '2 Ω', vi: '2 Ω' },
          { en: '4.5 Ω', vi: '4,5 Ω' },
          { en: '9 Ω', vi: '9 Ω' },
          { en: '18 Ω', vi: '18 Ω' },
        ],
        correctIndex: 0,
      },
      {
        id: 'oly_phy_nat',
        level: 'national',
        question: {
          en: '[National Round] If a satellite moves from a circular orbit of radius R to 4R around Earth, how does its orbital period T change?',
          vi: '[Vòng Quốc gia] Nếu bán kính quỹ đạo tròn của vệ tinh tăng từ R lên 4R, chu kỳ quay T thay đổi thế nào?',
        },
        options: [
          { en: 'Doubles (2T)', vi: 'Tăng gấp 2 (2T)' },
          { en: 'Quadruples (4T)', vi: 'Tăng gấp 4 (4T)' },
          { en: 'Increases 8-fold (8T)', vi: 'Tăng gấp 8 (8T)' },
          { en: 'Remains unchanged', vi: 'Không thay đổi' },
        ],
        correctIndex: 2,
      },
      {
        id: 'oly_phy_intl',
        level: 'international',
        question: {
          en: '[International IPhO] In a double-slit interference setup, doubling screen distance L while halving slit separation d changes fringe spacing Δy by:',
          vi: '[Vòng Quốc tế IPhO] Trong thí nghiệm giao thoa khe Y-âng, nếu tăng gấp đôi khoảng cách màn L và giảm một nửa khoảng cách hai khe a thì khoảng vân i thay đổi:',
        },
        options: [
          { en: '2× wider', vi: 'Tăng gấp 2' },
          { en: '4× wider', vi: 'Tăng gấp 4' },
          { en: '4× narrower', vi: 'Giảm 4 lần' },
          { en: 'Unchanged', vi: 'Không đổi' },
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: 'chemistry',
    icon: 'olympiad',
    abbreviation: 'IChO',
    name: { en: 'Chemistry Olympiad (IChO)', vi: 'Olympic Hóa học (IChO)' },
    questions: [
      {
        id: 'oly_chem_city',
        level: 'city',
        question: {
          en: '[City Round] Which gas is evolved when metallic Zinc reacts with dilute hydrochloric acid (HCl)?',
          vi: '[Vòng Thành phố] Khí nào thoát ra khi cho kim loại Kẽm (Zn) tác dụng với dung dịch axit HCl loãng?',
        },
        options: [
          { en: 'Hydrogen (H₂)', vi: 'Khí Hydro (H₂)' },
          { en: 'Oxygen (O₂)', vi: 'Khí Oxy (O₂)' },
          { en: 'Chlorine (Cl₂)', vi: 'Khí Clo (Cl₂)' },
          { en: 'Nitrogen (N₂)', vi: 'Khí Nitơ (N₂)' },
        ],
        correctIndex: 0,
      },
      {
        id: 'oly_chem_nat',
        level: 'national',
        question: {
          en: '[National Round] For the exothermic Haber synthesis N₂(g) + 3H₂(g) ⇌ 2NH₃(g), what shifts equilibrium toward higher NH₃ yield?',
          vi: '[Vòng Quốc gia] Với phản ứng tỏa nhiệt tổng hợp amoniac N₂ + 3H₂ ⇌ 2NH₃, yếu tố nào làm cân bằng chuyển dịch sang phải?',
        },
        options: [
          { en: 'Increasing pressure and lowering temperature modestly', vi: 'Tăng áp suất và giảm nhiệt độ thích hợp' },
          { en: 'Lowering pressure to vacuum', vi: 'Giảm áp suất về gần chân không' },
          { en: 'Removing N₂ gas continuously', vi: 'Rút liên tục khí N₂ ra ngoài' },
          { en: 'Adding an inert solvent at constant volume', vi: 'Thêm khí trơ ở thể tích không đổi' },
        ],
        correctIndex: 0,
      },
      {
        id: 'oly_chem_intl',
        level: 'international',
        question: {
          en: '[International IChO] Which rule determines whether a cyclic conjugated molecule like benzene (6 π electrons) is aromatic?',
          vi: '[Vòng Quốc tế IChO] Quy tắc nào xác định tính thơm của hợp chất vòng liên hợp như benzen (6 electron π)?',
        },
        options: [
          { en: 'Hückel’s (4n + 2) π-electron rule', vi: 'Quy tắc Hückel (4n + 2) electron π' },
          { en: 'Raoult’s vapor rule', vi: 'Định luật áp suất hơi Raoult' },
          { en: 'Henry’s solubility constant', vi: 'Hằng số hòa tan Henry' },
          { en: 'Graham’s effusion law', vi: 'Định luật khuếch tán Graham' },
        ],
        correctIndex: 0,
      },
    ],
  },
  {
    id: 'informatics',
    icon: 'roboticsClub',
    abbreviation: 'IOI',
    name: { en: 'Informatics / Coding Olympiad (IOI)', vi: 'Olympic Tin học (IOI)' },
    questions: [
      {
        id: 'oly_inf_city',
        level: 'city',
        question: {
          en: '[City Round] Binary search on a sorted array of 1,024 elements takes at most how many comparisons?',
          vi: '[Vòng Thành phố] Thuật toán tìm kiếm nhị phân trên mảng đã sắp xếp gồm 1.024 phần tử cần tối đa khoảng bao nhiêu phép so sánh?',
        },
        options: [
          { en: '11 comparisons', vi: '11 phép so sánh' },
          { en: '64 comparisons', vi: '64 phép so sánh' },
          { en: '512 comparisons', vi: '512 phép so sánh' },
          { en: '1,024 comparisons', vi: '1.024 phép so sánh' },
        ],
        correctIndex: 0,
      },
      {
        id: 'oly_inf_nat',
        level: 'national',
        question: {
          en: '[National Round] Which algorithm finds shortest paths from a single source in a graph with non-negative edge weights in O((V + E) log V)?',
          vi: '[Vòng Quốc gia] Thuật toán nào tìm đường đi ngắn nhất từ một đỉnh trên đồ thị có trọng số không âm với độ phức tạp O((V + E) log V)?',
        },
        options: [
          { en: 'Dijkstra’s Algorithm with a Min-Heap', vi: 'Thuật toán Dijkstra dùng Min-Heap' },
          { en: 'Bubble Sort', vi: 'Sắp xếp nổi bọt' },
          { en: 'Depth-First Search alone', vi: 'Chỉ duyệt DFS đơn thuần' },
          { en: 'Kruskal’s Spanning Tree', vi: 'Cây khung nhỏ nhất Kruskal' },
        ],
        correctIndex: 0,
      },
      {
        id: 'oly_inf_intl',
        level: 'international',
        question: {
          en: '[International IOI] What key technique solves Longest Increasing Subsequence (LIS) of length N in O(N log N)?',
          vi: '[Vòng Quốc tế IOI] Kỹ thuật nào giải bài toán Dãy con tăng dài nhất (LIS) độ dài N trong thời gian O(N log N)?',
        },
        options: [
          { en: 'Maintaining smallest tail values per length + Binary Search', vi: 'Lưu giá trị kết thúc nhỏ nhất theo từng độ dài kết hợp Tìm kiếm nhị phân' },
          { en: 'Brute-force enumerating all 2^N subsets', vi: 'Duyệt vét cạn toàn bộ 2^N tập con' },
          { en: 'Random permutation shuffling', vi: 'Trộn ngẫu nhiên mảng đầu vào' },
          { en: 'Breadth-First Search on adjacency matrix', vi: 'Duyệt BFS trên ma trận kề' },
        ],
        correctIndex: 0,
      },
    ],
  },
  {
    id: 'debate',
    icon: 'studentCouncil',
    abbreviation: 'MUN',
    name: { en: 'Debate & Model UN Championship', vi: 'Hùng biện & Mô phỏng LHQ (MUN)' },
    questions: [
      {
        id: 'oly_deb_city',
        level: 'city',
        question: {
          en: '[City Round] In formal parliamentary debate, what is the "burden of rejoinder"?',
          vi: '[Vòng Thành phố] Trong tranh biện nghị viện chuẩn quốc tế, nguyên tắc phản hồi lập luận đối phương đòi hỏi:',
        },
        options: [
          { en: 'Directly engaging and refuting the opposing team’s strongest claims rather than ignoring them', vi: 'Trực diện đối chất và phản bác luận điểm mạnh nhất của đội đối thủ thay vì né tránh' },
          { en: 'Speaking twice as fast as the timer', vi: 'Nói nhanh gấp đôi tốc độ bình thường' },
          { en: 'Attacking the speaker’s personal background', vi: 'Công kích đời tư cá nhân của diễn giả' },
          { en: 'Reading unrelated poetry', vi: 'Đọc thơ không liên quan chủ đề' },
        ],
        correctIndex: 0,
      },
      {
        id: 'oly_deb_nat',
        level: 'national',
        question: {
          en: '[National Round] What logical fallacy occurs when someone misrepresents an opponent’s argument into an extreme caricature before attacking it?',
          vi: 'Ngụy biện nào xảy ra khi một người bóp méo lập luận của đối thủ thành phiên bản cực đoan dễ đánh bại rồi mới công kích?',
        },
        options: [
          { en: 'Straw Man Fallacy', vi: 'Ngụy biện Người rơm (Straw Man)' },
          { en: 'Appeal to Tradition', vi: 'Ngụy biện Truyền thống' },
          { en: 'Circular Equivalence', vi: 'Tương đương vòng tròn' },
          { en: 'Socratic Induction', vi: 'Quy nạp Socratic' },
        ],
        correctIndex: 0,
      },
      {
        id: 'oly_deb_intl',
        level: 'international',
        question: {
          en: '[International MUN] Under the UN Charter, which body holds primary authority to pass legally binding sanctions or peacekeeping resolutions?',
          vi: '[Vòng Quốc tế MUN] Theo Hiến chương Liên Hợp Quốc, cơ quan nào có thẩm quyền chính thông qua nghị quyết trừng phạt hoặc gìn giữ hòa bình có giá trị ràng buộc pháp lý?',
        },
        options: [
          { en: 'The UN Security Council', vi: 'Hội đồng Bảo an Liên Hợp Quốc' },
          { en: 'The International Olympic Committee', vi: 'Ủy ban Olympic Quốc tế' },
          { en: 'UNESCO Cultural Committee', vi: 'Ủy ban Văn hóa UNESCO' },
          { en: 'The World Meteorological Panel', vi: 'Hội đồng Khí tượng Thế giới' },
        ],
        correctIndex: 0,
      },
    ],
  },
];

// ============================================================================
// 7. POSTGRADUATE PROGRAMS & PHD 3-PROFESSOR DISSERTATION DEFENSE
// ============================================================================
export interface PostgradProgramSpec {
  id: PostgradProgramId;
  icon: ActionIconName;
  name: LocalizedText;
  durationYears: number;
  baseAnnualTuitionUsd: number;
  minUndergradGpa: number;
  minWorkYears?: number;
  recommendedMajors?: MajorId[];
  summary: LocalizedText;
}

export const POSTGRAD_PROGRAMS: PostgradProgramSpec[] = [
  {
    id: 'master',
    icon: 'postgrad',
    name: { en: 'Master’s Degree (M.Sc. / M.A.)', vi: 'Thạc sĩ Chuyên ngành (M.Sc./M.A.)' },
    durationYears: 2,
    baseAnnualTuitionUsd: 22000,
    minUndergradGpa: 2.8,
    summary: {
      en: '2 yrs · +25% base career salary, faster promotions, senior specialist tracks.',
      vi: '2 năm · +25% lương khởi điểm, thăng chức nhanh hơn, mở vị trí chuyên gia cao cấp.',
    },
  },
  {
    id: 'mba',
    icon: 'ceoCrown',
    name: { en: 'Executive MBA', vi: 'Thạc sĩ Quản trị Kinh doanh (MBA)' },
    durationYears: 2,
    baseAnnualTuitionUsd: 38000,
    minUndergradGpa: 3.0,
    minWorkYears: 2,
    summary: {
      en: '2 yrs (Requires 2+ yrs work exp) · Direct entry into Manager/Director roles, +$2M startup capital cap, +10 Board Approval.',
      vi: '2 năm (Cần 2+ năm kinh nghiệm) · Tuyển thẳng vị trí Trưởng phòng/Giám đốc, tăng hạn mức gọi vốn & +10 Tín nhiệm HĐQT.',
    },
  },
  {
    id: 'md',
    icon: 'doctor',
    name: { en: 'Doctor of Medicine (M.D. Medical School)', vi: 'Bác sĩ Chuyên khoa / Tiến sĩ Y khoa (MD)' },
    durationYears: 4,
    baseAnnualTuitionUsd: 42000,
    minUndergradGpa: 3.2,
    recommendedMajors: ['medicine', 'science'],
    summary: {
      en: '4 yrs · Mandatory credential for Senior Attending Physician, Department Chief & CMO.',
      vi: '4 năm · Bằng cấp bắt buộc để thăng tiến lên Bác sĩ Điều trị chính, Trưởng khoa & Giám đốc Y khoa.',
    },
  },
  {
    id: 'jd',
    icon: 'courtroom',
    name: { en: 'Juris Doctor (J.D. Law School)', vi: 'Thạc sĩ / Tiến sĩ Luật học Thực hành (JD)' },
    durationYears: 3,
    baseAnnualTuitionUsd: 39000,
    minUndergradGpa: 3.1,
    recommendedMajors: ['law', 'business', 'education'],
    summary: {
      en: '3 yrs · Mandatory advanced credential for Corporate Partner, Appellate & Supreme Court Justice.',
      vi: '3 năm · Bằng cấp nâng cao bắt buộc cho Luật sư Hợp danh, Thẩm phán Tòa Phúc thẩm & Tối cao.',
    },
  },
  {
    id: 'phd',
    icon: 'phdDefense',
    name: { en: 'Doctor of Philosophy (Ph.D.)', vi: 'Tiến sĩ Nghiên cứu (Ph.D.)' },
    durationYears: 4,
    baseAnnualTuitionUsd: 16000,
    minUndergradGpa: 3.3,
    summary: {
      en: '4 yrs + 3-Professor Defense · Unlocks Tenured Professor, Principal AI/Quantum/Biotech Scientist & National Policy Advisor.',
      vi: '4 năm + Bảo vệ trước Hội đồng 3 Giáo sư · Mở khóa Giáo sư Đại học, Nhà khoa học Trưởng & Cố vấn Chính sách Quốc gia.',
    },
  },
];

export interface PhdDefenseRound {
  id: string;
  professorRole: LocalizedText;
  professorName: string;
  question: LocalizedText;
  options: [LocalizedText, LocalizedText, LocalizedText, LocalizedText];
  correctIndex: 0 | 1 | 2 | 3;
}

export const PHD_DEFENSE_ROUNDS: PhdDefenseRound[] = [
  {
    id: 'phd_prof_1',
    professorRole: { en: 'Committee Chair · Methodology Rigor', vi: 'Chủ tịch Hội đồng · Phương pháp luận' },
    professorName: 'Prof. Dr. Eleanor Vance',
    question: {
      en: '“Your sample shows promising improvements, Candidate. How do you defend your causal claims against selection bias and unobserved confounders?”',
      vi: '“Số liệu mẫu của nghiên cứu sinh khá ấn tượng. Anh/chị bảo vệ kết luận nhân quả thế nào trước nguy cơ sai lệch chọn mẫu và biến nhiễu ẩn?”',
    },
    options: [
      {
        en: '“We applied instrumental-variable sensitivity checks, placebo robustness tests, and out-of-sample cross-validation.”',
        vi: '“Tôi đã thực hiện kiểm định biến công cụ, kiểm thử độ bền giả dược (placebo) và kiểm chứng chéo ngoài mẫu.”',
      },
      {
        en: '“We manually deleted the noisy rows until the chart looked smoother.”',
        vi: '“Tôi tự tay xóa bớt các dòng dữ liệu nhiễu cho đến khi biểu đồ đẹp hơn.”',
      },
      {
        en: '“Confounders rarely matter when the font size is large enough.”',
        vi: '“Biến nhiễu ít khi quan trọng nếu phông chữ trình bày đủ lớn.”',
      },
      {
        en: '“I simply assumed correlation equals causation throughout Chapter 3.”',
        vi: '“Tôi mặc định coi tương quan đồng nghĩa nhân quả xuyên suốt Chương 3.”',
      },
    ],
    correctIndex: 0,
  },
  {
    id: 'phd_prof_2',
    professorRole: { en: 'External Examiner · Theoretical Novelty', vi: 'Phản biện Độc lập · Đóng góp Lý thuyết' },
    professorName: 'Prof. Kenji Takahashi',
    question: {
      en: '“Existing literature already models linear equilibrium. What exact original contribution justifies awarding a Doctorate to this dissertation?”',
      vi: '“Các công trình trước đây đã mô hình hóa cân bằng tuyến tính. Đóng góp nguyên bản chính xác nào xứng đáng cấp bằng Tiến sĩ cho luận án này?”',
    },
    options: [
      {
        en: '“I summarized five textbooks without adding new proofs or empirical tests.”',
        vi: '“Tôi tóm tắt lại năm cuốn giáo trình mà không bổ sung chứng minh mới.”',
      },
      {
        en: '“Chapter 4 proves a non-linear boundary condition that resolves previously unexplained regime anomalies and yields verifiable predictions.”',
        vi: '“Chương 4 chứng minh điều kiện biên phi tuyến giúp giải thích các dị thường trước đây và đưa ra dự đoán kiểm chứng được.”',
      },
      {
        en: '“My bibliography is 40 pages longer than last year’s graduates.”',
        vi: '“Danh mục tài liệu tham khảo của tôi dài hơn khóa trước 40 trang.”',
      },
      {
        en: '“None of the previous scholars wrote in bold italics.”',
        vi: '“Không học giả nào trước đây in nghiêng đậm như luận án của tôi.”',
      },
    ],
    correctIndex: 1,
  },
  {
    id: 'phd_prof_3',
    professorRole: { en: 'Ethics & Impact Panelist · Reproducibility', vi: 'Ủy viên Đạo đức & Tác động Thực tiễn' },
    professorName: 'Prof. Minh-Tuấn Nguyễn',
    question: {
      en: '“When independent labs attempt to replicate your findings at global scale, what limitations and safeguards must be disclosed?”',
      vi: '“Khi các phòng thí nghiệm độc lập tái lập nghiên cứu này ở quy mô lớn, những giới hạn và chuẩn mực nào cần được công bố minh bạch?”',
    },
    options: [
      {
        en: '“We keep the calibration code private forever so nobody can criticize edge cases.”',
        vi: '“Tôi giữ bí mật vĩnh viễn mã nguồn hiệu chỉnh để không ai soi xét sai số.”',
      },
      {
        en: '“Full boundary constraints, confidence intervals, open replication artifacts, and conflict-of-interest disclosures are archived in Appendix B.”',
        vi: '“Mọi giới hạn biên, khoảng tin cậy, dữ liệu tái lập mở và tuyên bố xung đột lợi ích đều được lưu trữ công khai ở Phụ lục B.”',
      },
      {
        en: '“Replication is unnecessary once a paper wins social media likes.”',
        vi: '“Không cần tái lập kiểm chứng nếu bài báo đã có nhiều lượt thích trên mạng.”',
      },
      {
        en: '“Ignore negative trials and publish only one lucky experiment.”',
        vi: '“Bỏ qua các thí nghiệm thất bại và chỉ công bố duy nhất một lần thành công.”',
      },
    ],
    correctIndex: 1,
  },
];

// ============================================================================
// 8. INTERNATIONAL LANGUAGE CERTS & PROFESSIONAL LICENSES
// ============================================================================
export interface CertQuestion {
  id: string;
  question: LocalizedText;
  options: [LocalizedText, LocalizedText, LocalizedText, LocalizedText];
  correctIndex: 0 | 1 | 2 | 3;
}

export interface LanguageCertSpec {
  id: LanguageCertId;
  icon: ActionIconName;
  name: LocalizedText;
  countryHint: LocalizedText;
  feeUsd: number;
  levels: Array<{ minCorrect: number; label: string; numericTier: number; topTier: boolean }>;
  questions: CertQuestion[];
}

export const LANGUAGE_CERTS: LanguageCertSpec[] = [
  {
    id: 'ielts',
    icon: 'languageCert',
    name: { en: 'IELTS / TOEFL Academic English', vi: 'Chứng chỉ Anh ngữ Quốc tế IELTS / TOEFL' },
    countryHint: { en: 'US & UK Universities · Diplomat / Multinational +15%', vi: 'Du học Mỹ/Anh · Ngoại giao & Đa quốc gia +15% lương' },
    feeUsd: 260,
    levels: [
      { minCorrect: 3, label: 'IELTS 8.5 (C2)', numericTier: 8.5, topTier: true },
      { minCorrect: 2, label: 'IELTS 7.0 (C1)', numericTier: 7.0, topTier: false },
      { minCorrect: 1, label: 'IELTS 5.5 (B2)', numericTier: 5.5, topTier: false },
      { minCorrect: 0, label: 'IELTS 4.5 (B1)', numericTier: 4.5, topTier: false },
    ],
    questions: [
      {
        id: 'ielts_1',
        question: {
          en: 'Choose the most accurate academic synonym for "ameliorate":',
          vi: 'Chọn từ đồng nghĩa học thuật chính xác nhất với động từ "ameliorate":',
        },
        options: [
          { en: 'To improve or make a bad situation better', vi: 'Cải thiện, làm giảm nhẹ tình trạng xấu' },
          { en: 'To sabotage deliberately', vi: 'Cố tình phá hoại' },
          { en: 'To ignore completely', vi: 'Phớt lờ hoàn toàn' },
          { en: 'To multiply exponentially', vi: 'Nhân lên theo cấp số nhân' },
        ],
        correctIndex: 0,
      },
      {
        id: 'ielts_2',
        question: {
          en: 'Which Academic Writing sentence avoids informal phrasing and maintains formal cohesion?',
          vi: 'Câu văn học thuật nào chuẩn mực nhất cho bài luận IELTS Task 2?',
        },
        options: [
          { en: '“Lots of folks kinda think public transit is super awesome.”', vi: '“Lots of folks kinda think public transit is super awesome.”' },
          { en: '“Empirical urban data indicate that subsidized transit substantially reduces commuter emissions.”', vi: '“Empirical urban data indicate that subsidized transit substantially reduces commuter emissions.”' },
          { en: '“Buses are cool lol, cars stink.”', vi: '“Buses are cool lol, cars stink.”' },
          { en: '“Nobody drives if trains exist duh.”', vi: '“Nobody drives if trains exist duh.”' },
        ],
        correctIndex: 1,
      },
      {
        id: 'ielts_3',
        question: {
          en: 'Complete: "Notwithstanding rising input costs, the semiconductor firm ______ its R&D allocation."',
          vi: 'Hoàn thành câu: "Notwithstanding rising input costs, the semiconductor firm ______ its R&D allocation."',
        },
        options: [
          { en: 'sustained', vi: 'sustained' },
          { en: 'sustaining', vi: 'sustaining' },
          { en: 'to sustain', vi: 'to sustain' },
          { en: 'were sustain', vi: 'were sustain' },
        ],
        correctIndex: 0,
      },
    ],
  },
  {
    id: 'topik',
    icon: 'languageCert',
    name: { en: 'TOPIK (Korean Proficiency)', vi: 'Chứng chỉ Tiếng Hàn TOPIK' },
    countryHint: { en: 'South Korea Universities & Chaebol Executive Bonus', vi: 'Du học Hàn Quốc & Thưởng lương Tập đoàn Hàn' },
    feeUsd: 180,
    levels: [
      { minCorrect: 3, label: 'TOPIK Level 6', numericTier: 6, topTier: true },
      { minCorrect: 2, label: 'TOPIK Level 4', numericTier: 4, topTier: false },
      { minCorrect: 1, label: 'TOPIK Level 2', numericTier: 2, topTier: false },
      { minCorrect: 0, label: 'TOPIK Level 1', numericTier: 1, topTier: false },
    ],
    questions: [
      {
        id: 'topik_1',
        question: {
          en: 'What does the Korean formal phrase "감사합니다 (Gamsahamnida)" express?',
          vi: 'Cụm từ trang trọng tiếng Hàn "감사합니다 (Gamsahamnida)" mang ý nghĩa gì?',
        },
        options: [
          { en: 'Thank you very much', vi: 'Xin chân thành cảm ơn' },
          { en: 'Goodnight', vi: 'Chúc ngủ ngon' },
          { en: 'Where is the subway?', vi: 'Ga tàu điện ngầm ở đâu?' },
          { en: 'Congratulations on graduation', vi: 'Chúc mừng tốt nghiệp' },
        ],
        correctIndex: 0,
      },
      {
        id: 'topik_2',
        question: {
          en: 'In Korean business etiquette, which honorific suffix is attached to titles when addressing seniors (e.g., 부장님)?',
          vi: 'Trong văn hóa công sở Hàn Quốc, hậu tố kính ngữ nào gắn sau chức danh khi gọi cấp trên (vd: 부장님)?',
        },
        options: [
          { en: '-님 (-nim)', vi: '-님 (-nim)' },
          { en: '-야 (-ya)', vi: '-야 (-ya)' },
          { en: '-만 (-man)', vi: '-만 (-man)' },
          { en: '-보다 (-boda)', vi: '-보다 (-boda)' },
        ],
        correctIndex: 0,
      },
      {
        id: 'topik_3',
        question: {
          en: 'Which Sino-Korean term means "Economy" (경제 / Kyungje)?',
          vi: 'Thuật ngữ Hán-Hàn nào mang nghĩa là "Kinh tế"?',
        },
        options: [
          { en: '경제 (Kyungje)', vi: '경제 (Kyungje)' },
          { en: '날씨 (Nalssi)', vi: '날씨 (Nalssi)' },
          { en: '도서관 (Doseogwan)', vi: '도서관 (Doseogwan)' },
          { en: '선생님 (Seonsaengnim)', vi: '선생님 (Seonsaengnim)' },
        ],
        correctIndex: 0,
      },
    ],
  },
  {
    id: 'jlpt',
    icon: 'languageCert',
    name: { en: 'JLPT (Japanese Language N1–N5)', vi: 'Chứng chỉ Tiếng Nhật JLPT N1–N5' },
    countryHint: { en: 'Japan Universities & Multinational +15%', vi: 'Du học Nhật Bản & Thưởng lương Đa quốc gia +15%' },
    feeUsd: 190,
    levels: [
      { minCorrect: 3, label: 'JLPT N1', numericTier: 1, topTier: true },
      { minCorrect: 2, label: 'JLPT N2', numericTier: 2, topTier: false },
      { minCorrect: 1, label: 'JLPT N4', numericTier: 4, topTier: false },
      { minCorrect: 0, label: 'JLPT N5', numericTier: 5, topTier: false },
    ],
    questions: [
      {
        id: 'jlpt_1',
        question: {
          en: 'What does the Japanese business term "報連相 (Hou-Ren-Sou)" stand for?',
          vi: 'Nguyên tắc làm việc Nhật Bản "報連相 (Hou-Ren-Sou)" là viết tắt của 3 bước nào?',
        },
        options: [
          { en: 'Report, Communicate, Consult', vi: 'Báo cáo, Liên lạc, Thảo luận/Hỏi ý kiến' },
          { en: 'Sleep, Eat, Travel', vi: 'Ngủ, Ăn, Du lịch' },
          { en: 'Buy, Hold, Sell', vi: 'Mua, Nắm giữ, Bán' },
          { en: 'Design, Print, Ship', vi: 'Thiết kế, In ấn, Giao hàng' },
        ],
        correctIndex: 0,
      },
      {
        id: 'jlpt_2',
        question: {
          en: 'In Japanese grammar, which form expresses polite keigo honorific speech toward a client?',
          vi: 'Trong ngữ pháp tiếng Nhật, hệ thống kính ngữ lịch sự hướng tới khách hàng/đối tác gọi là gì?',
        },
        options: [
          { en: 'Sonkeigo / Kenjougo (Keigo)', vi: 'Tôn kính ngữ / Khiêm nhường ngữ (Keigo)' },
          { en: 'Onomatopoeia only', vi: 'Chỉ dùng từ tượng thanh' },
          { en: 'Casual slang', vi: 'Tiếng lóng thân mật' },
          { en: 'Imperative command form', vi: 'Thể mệnh lệnh thô' },
        ],
        correctIndex: 0,
      },
      {
        id: 'jlpt_3',
        question: {
          en: 'What does the kanji compound "大学 (Daigaku)" mean?',
          vi: 'Từ ghép Kanji "大学 (Daigaku)" có nghĩa là gì?',
        },
        options: [
          { en: 'University / College', vi: 'Trường Đại học' },
          { en: 'Train Station', vi: 'Nhà ga tàu điện' },
          { en: 'Hospital Clinic', vi: 'Bệnh viện' },
          { en: 'Central Bank', vi: 'Ngân hàng Trung ương' },
        ],
        correctIndex: 0,
      },
    ],
  },
  {
    id: 'cefr',
    icon: 'languageCert',
    name: { en: 'CEFR European Diplomatic Language', vi: 'Chứng chỉ Ngoại ngữ Châu Âu CEFR' },
    countryHint: { en: 'Foreign Service & Global Diplomacy +15%', vi: 'Mở rộng Ngoại giao Quốc tế & Thưởng +15%' },
    feeUsd: 240,
    levels: [
      { minCorrect: 3, label: 'CEFR C2 Mastery', numericTier: 6, topTier: true },
      { minCorrect: 2, label: 'CEFR C1', numericTier: 5, topTier: false },
      { minCorrect: 1, label: 'CEFR B2', numericTier: 4, topTier: false },
      { minCorrect: 0, label: 'CEFR B1', numericTier: 3, topTier: false },
    ],
    questions: [
      {
        id: 'cefr_1',
        question: {
          en: 'In diplomatic protocol, what does "Persona non grata" mean?',
          vi: 'Trong luật ngoại giao quốc tế, thuật ngữ "Persona non grata" mang nghĩa gì?',
        },
        options: [
          { en: 'An unwelcome foreign envoy declared inadmissible by the host state', vi: 'Nhân vật không được hoan nghênh, buộc phải rời khỏi nước sở tại' },
          { en: 'A bilateral free-trade treaty', vi: 'Hiệp định thương mại tự do song phương' },
          { en: 'An honorary medal for ambassadors', vi: 'Huân chương danh dự dành cho đại sứ' },
          { en: 'A cultural exchange scholarship', vi: 'Học bổng giao lưu văn hóa' },
        ],
        correctIndex: 0,
      },
      {
        id: 'cefr_2',
        question: {
          en: 'Which level on the CEFR scale represents near-native mastery (able to synthesize complex arguments effortlessly)?',
          vi: 'Cấp độ nào trên khung tham chiếu Châu Âu CEFR đại diện cho trình độ thông thạo cao nhất?',
        },
        options: [
          { en: 'Level C2', vi: 'Cấp độ C2' },
          { en: 'Level A1', vi: 'Cấp độ A1' },
          { en: 'Level A2', vi: 'Cấp độ A2' },
          { en: 'Level B1', vi: 'Cấp độ B1' },
        ],
        correctIndex: 0,
      },
      {
        id: 'cefr_3',
        question: {
          en: 'In multilateral negotiations, a "memorandum of understanding (MoU)" typically serves as:',
          vi: 'Trong đàm phán đa phương, "Biên bản ghi nhớ (MoU)" thường đóng vai trò gì?',
        },
        options: [
          { en: 'A formal non-binding framework outlining shared diplomatic intent prior to a treaty', vi: 'Văn bản khung thể hiện thiện chí và lộ trình hợp tác trước khi ký hiệp ước ràng buộc' },
          { en: 'A declaration of war', vi: 'Tuyên bố chiến tranh' },
          { en: 'A domestic tax audit notice', vi: 'Thông báo kiểm toán thuế nội địa' },
          { en: 'A court eviction order', vi: 'Lệnh thu hồi tài sản' },
        ],
        correctIndex: 0,
      },
    ],
  },
];

export interface ProfessionalLicenseSpec {
  id: ProfessionalLicenseId;
  icon: ActionIconName;
  name: LocalizedText;
  feeUsd: number;
  minAge: number;
  summary: LocalizedText;
  questions: CertQuestion[];
}

export const PROFESSIONAL_LICENSES: ProfessionalLicenseSpec[] = [
  {
    id: 'cfa_cpa',
    icon: 'licenseCert',
    name: { en: 'CFA / CPA Charter', vi: 'Chứng chỉ Tài chính CFA / CPA' },
    feeUsd: 1800,
    minAge: 20,
    summary: {
      en: 'Required for top Portfolio Director, CFO & Investment Banking roles; +15% Finance salary.',
      vi: 'Điều kiện cho vị trí Giám đốc Quỹ, CFO & Ngân hàng Đầu tư cấp cao; +15% lương Tài chính.',
    },
    questions: [
      {
        id: 'cfa_1',
        question: {
          en: 'Under accrual accounting (GAAP/IFRS), when is revenue recognized?',
          vi: 'Theo chuẩn mực kế toán dồn tích (GAAP/IFRS), doanh thu được ghi nhận khi nào?',
        },
        options: [
          { en: 'When performance obligations are satisfied and earned, regardless of cash timing', vi: 'Khi nghĩa vụ cung cấp hàng hóa/dịch vụ hoàn thành, bất kể đã thu tiền hay chưa' },
          { en: 'Only when physical banknotes are deposited', vi: 'Chỉ khi nộp tiền mặt vào két' },
          { en: 'Five years after invoice signing', vi: '5 năm sau khi ký hóa đơn' },
          { en: 'Whenever dividends are announced', vi: 'Bất cứ khi nào công bố cổ tức' },
        ],
        correctIndex: 0,
      },
      {
        id: 'cfa_2',
        question: {
          en: 'What does a bond’s "Modified Duration" measure?',
          vi: 'Chỉ số "Modified Duration" của trái phiếu dùng để đo lường điều gì?',
        },
        options: [
          { en: 'Sensitivity of bond price to a 1% change in market interest yields', vi: 'Độ nhạy của giá trái phiếu khi lãi suất thị trường biến động 1%' },
          { en: 'Annual dividend payout ratio', vi: 'Tỷ lệ chi trả cổ tức hàng năm' },
          { en: 'Corporate headcount turnover', vi: 'Tỷ lệ nghỉ việc nhân sự' },
          { en: 'Foreign exchange reserve coverage', vi: 'Dự trữ ngoại hối quốc gia' },
        ],
        correctIndex: 0,
      },
      {
        id: 'cfa_3',
        question: {
          en: 'In portfolio theory, diversification across uncorrelated assets primarily reduces:',
          vi: 'Trong lý thuyết danh mục đầu tư, đa dạng hóa các tài sản không tương quan chủ yếu giúp giảm:',
        },
        options: [
          { en: 'Unsystematic (idiosyncratic) firm-specific risk', vi: 'Rủi ro phi hệ thống đặc thù của từng doanh nghiệp' },
          { en: 'All inflation worldwide', vi: 'Toàn bộ lạm phát toàn cầu' },
          { en: 'Statutory corporate income tax', vi: 'Thuế thu nhập doanh nghiệp' },
          { en: 'Central bank base rates', vi: 'Lãi suất điều hành ngân hàng trung ương' },
        ],
        correctIndex: 0,
      },
    ],
  },
  {
    id: 'bar_exam',
    icon: 'courtroom',
    name: { en: 'National Bar Exam License', vi: 'Chứng chỉ Hành nghề Luật sư (Bar Exam)' },
    feeUsd: 1500,
    minAge: 21,
    summary: {
      en: 'Required to practice as Senior Counsel, Corporate Partner, Prosecutor or Judge.',
      vi: 'Giấy phép bắt buộc để hành nghề Luật sư Cấp cao, Luật sư Hợp danh, Kiểm sát viên & Thẩm phán.',
    },
    questions: [
      {
        id: 'bar_1',
        question: {
          en: 'What is "res judicata" (claim preclusion) in civil litigation?',
          vi: 'Nguyên tắc "res judicata" (bản án đã có hiệu lực pháp luật) trong tố tụng dân sự có nghĩa là gì?',
        },
        options: [
          { en: 'A matter already judged on the merits cannot be re-litigated between the same parties', vi: 'Vụ việc đã có phán quyết cuối cùng về nội dung không thể bị khởi kiện lại giữa cùng các bên' },
          { en: 'Any plaintiff can file identical lawsuits infinitely', vi: 'Nguyên đơn có thể kiện lại vô hạn lần cùng một nội dung' },
          { en: 'Evidence discovered late replaces constitutional rights', vi: 'Chứng cứ mới xóa bỏ quyền hiến định' },
          { en: 'Verbal contracts override statutory crimes', vi: 'Hợp đồng miệng vô hiệu hóa luật hình sự' },
        ],
        correctIndex: 0,
      },
      {
        id: 'bar_2',
        question: {
          en: 'Which elements are strictly required for a valid enforceable contract?',
          vi: 'Những yếu tố nào bắt buộc phải có để một hợp đồng có hiệu lực pháp lý?',
        },
        options: [
          { en: 'Offer, acceptance, mutual consideration/intent, legal capacity, and lawful purpose', vi: 'Đề nghị, chấp nhận giao kết, năng lực hành vi hợp pháp và mục đích không trái luật' },
          { en: 'Handwritten signatures in red ink only', vi: 'Chỉ cần ký tay bằng mực đỏ' },
          { en: 'Approval from a municipal mayor', vi: 'Phải có chữ ký của thị trưởng' },
          { en: 'Zero written or spoken terms', vi: 'Không cần bất kỳ điều khoản nào' },
        ],
        correctIndex: 0,
      },
      {
        id: 'bar_3',
        question: {
          en: 'Attorney-client privilege protects confidential legal communications EXCEPT when:',
          vi: 'Nghĩa vụ bảo mật thông tin luật sư - thân chủ bị loại trừ trong trường hợp nào?',
        },
        options: [
          { en: 'The client seeks legal advice to commit an ongoing or future crime/fraud', vi: 'Thân chủ lợi dụng tư vấn để thực hiện hành vi phạm tội hoặc gian lận trong tương lai' },
          { en: 'The opposing party asks politely in a letter', vi: 'Bên đối lập gửi thư hỏi lịch sự' },
          { en: 'The case takes longer than two months', vi: 'Vụ án kéo dài hơn hai tháng' },
          { en: 'The client pays via wire transfer', vi: 'Thân chủ thanh toán bằng chuyển khoản' },
        ],
        correctIndex: 0,
      },
    ],
  },
  {
    id: 'medical_board',
    icon: 'doctor',
    name: { en: 'Medical Board License', vi: 'Chứng chỉ Hành nghề Y khoa (Medical Board)' },
    feeUsd: 2000,
    minAge: 22,
    summary: {
      en: 'Required to advance as Licensed Attending Physician, Surgeon, Dept. Head & CMO.',
      vi: 'Giấy phép bắt buộc để trở thành Bác sĩ Điều trị chính, Bác sĩ Phẫu thuật, Trưởng khoa & CMO.',
    },
    questions: [
      {
        id: 'medb_1',
        question: {
          en: 'During acute anaphylactic shock with airway swelling, what is the immediate first-line medication?',
          vi: 'Trong cấp cứu sốc phản vệ cấp tính gây phù nề đường thở, thuốc đầu tay khẩn cấp nhất là gì?',
        },
        options: [
          { en: 'Intramuscular Epinephrine (Adrenaline)', vi: 'Tiêm bắp Epinephrine (Adrenaline)' },
          { en: 'Oral Vitamin C tablet', vi: 'Viên uống Vitamin C' },
          { en: 'Topical sunscreen', vi: 'Kem chống nắng' },
          { en: 'Routine lipid statin', vi: 'Thuốc hạ mỡ máu statin' },
        ],
        correctIndex: 0,
      },
      {
        id: 'medb_2',
        question: {
          en: 'What does "Informed Consent" require before performing an elective surgical procedure?',
          vi: 'Nguyên tắc "Chấp thuận dựa trên thông tin đầy đủ" (Informed Consent) trước phẫu thuật đòi hỏi:',
        },
        options: [
          { en: 'Explaining risks, benefits, and alternatives clearly so a competent patient decides voluntarily', vi: 'Giải thích rõ rủi ro, lợi ích và phương án thay thế để bệnh nhân tự nguyện đồng ý' },
          { en: 'Signing blank forms after anesthesia', vi: 'Ký giấy trắng sau khi đã gây mê' },
          { en: 'Withholding complication rates to save time', vi: 'Giấu tỷ lệ biến chứng để tiết kiệm thời gian' },
          { en: 'Asking the hospital accountant only', vi: 'Chỉ cần hỏi kế toán bệnh viện' },
        ],
        correctIndex: 0,
      },
      {
        id: 'medb_3',
        question: {
          en: 'Why is rapid blood pressure reduction contraindicated in acute ischemic stroke unless extreme (>220/120 mmHg) or receiving thrombolysis?',
          vi: 'Vì sao không nên hạ huyết áp quá nhanh trong đột quỵ thiếu máu não cấp trừ khi quá cao hoặc dùng tiêu sợi huyết?',
        },
        options: [
          { en: 'Over-aggressive lowering drops cerebral perfusion pressure to the ischemic penumbra', vi: 'Hạ áp quá mức làm giảm áp lực tưới máu não tới vùng tranh tối tranh sáng đang thiếu máu' },
          { en: 'Low blood pressure turns blood cells blue', vi: 'Huyết áp thấp làm tế bào máu chuyển màu xanh' },
          { en: 'Brain tissue prefers zero oxygen', vi: 'Mô não không cần oxy' },
          { en: 'Antihypertensives block ultrasound imaging', vi: 'Thuốc hạ áp làm hỏng hình ảnh siêu âm' },
        ],
        correctIndex: 0,
      },
    ],
  },
  {
    id: 'ai_cloud',
    icon: 'sideGigDev',
    name: { en: 'AI & Cloud Architecture Cert', vi: 'Chứng chỉ Kiến trúc AI & Cloud' },
    feeUsd: 1200,
    minAge: 18,
    summary: {
      en: '+20% Tech hiring probability and +15% Tech/AI Startup & Product Valuation bonus.',
      vi: 'Tăng +20% tỷ lệ trúng tuyển ngành Công nghệ và +15% định giá Startup / Sản phẩm AI.',
    },
    questions: [
      {
        id: 'aic_1',
        question: {
          en: 'In Transformer neural architectures, what does the Self-Attention mechanism compute?',
          vi: 'Trong kiến trúc mạng Transformer, cơ chế Self-Attention thực hiện chức năng gì?',
        },
        options: [
          { en: 'Dynamic relevance weights between every token pair in a sequence simultaneously', vi: 'Tính toán trọng số liên hệ động giữa các cặp token trong chuỗi cùng lúc' },
          { en: 'Deleting 90% of input words randomly', vi: 'Xóa ngẫu nhiên 90% từ đầu vào' },
          { en: 'Cooling GPU heatsinks physically', vi: 'Làm mát tản nhiệt vật lý cho GPU' },
          { en: 'Compressing PNG images into MP3 audio', vi: 'Nén ảnh PNG thành âm thanh MP3' },
        ],
        correctIndex: 0,
      },
      {
        id: 'aic_2',
        question: {
          en: 'In cloud architecture, why deploy stateless microservices behind an auto-scaling load balancer?',
          vi: 'Trong kiến trúc Cloud, vì sao nên triển khai microservice phi trạng thái sau bộ cân bằng tải tự co giãn?',
        },
        options: [
          { en: 'Requests route to any healthy replica, enabling horizontal scaling and zero-downtime failover', vi: 'Yêu cầu có thể chuyển tới bất kỳ bản sao khỏe mạnh nào, giúp mở rộng ngang và chịu lỗi không gián đoạn' },
          { en: 'It forces all users onto a single CPU core', vi: 'Ép toàn bộ người dùng chạy trên một nhân CPU duy nhất' },
          { en: 'It removes the need for HTTPS TLS certificates', vi: 'Loại bỏ nhu cầu bảo mật HTTPS' },
          { en: 'It slows database queries intentionally', vi: 'Cố tình làm chậm truy vấn cơ sở dữ liệu' },
        ],
        correctIndex: 0,
      },
      {
        id: 'aic_3',
        question: {
          en: 'What is Retrieval-Augmented Generation (RAG) used for in enterprise AI systems?',
          vi: 'Kỹ thuật RAG (Retrieval-Augmented Generation) được dùng để giải quyết vấn đề gì trong AI doanh nghiệp?',
        },
        options: [
          { en: 'Grounding model outputs in verified external knowledge bases to reduce hallucinations', vi: 'Neo câu trả lời vào cơ sở tri thức xác thực bên ngoài để giảm ảo giác thông tin' },
          { en: 'Erasing all training weights after every prompt', vi: 'Xóa sạch trọng số mô hình sau mỗi câu hỏi' },
          { en: 'Converting SQL tables into handwritten faxes', vi: 'Chuyển bảng SQL thành bản fax viết tay' },
          { en: 'Bypassing user authentication tokens', vi: 'Vượt qua xác thực người dùng' },
        ],
        correctIndex: 0,
      },
    ],
  },
  {
    id: 'command_staff',
    icon: 'commandPuzzle',
    name: { en: 'National Defense / Command Staff College', vi: 'Học viện Quốc phòng / Tham mưu Chỉ huy' },
    feeUsd: 2500,
    minAge: 24,
    summary: {
      en: 'For Military/Police Majors (Thiếu tá+) & Civil Leaders · Permanent +15% promotion approval & inspection shield.',
      vi: 'Dành cho Sĩ quan cấp Thiếu tá+ & Lãnh đạo · Cộng vĩnh viễn +15% tín nhiệm thăng hàm & giảm thanh tra.',
    },
    questions: [
      {
        id: 'cmd_1',
        question: {
          en: 'In strategic logistics, why does "defense-in-depth" outperform a single forward perimeter line?',
          vi: 'Trong chiến lược tác chiến, vì sao "phòng ngự chiều sâu" vượt trội hơn phòng tuyến đơn lớp?',
        },
        options: [
          { en: 'Layered echelons absorb momentum, protect supply arteries, and enable counter-maneuver', vi: 'Các tuyến lớp lang triệt tiêu đà tiến, bảo vệ hậu cần và tạo thế phản công linh hoạt' },
          { en: 'It leaves command headquarters completely unguarded', vi: 'Bỏ trống sở chỉ huy trung tâm' },
          { en: 'It relies on zero communication radios', vi: 'Không sử dụng hệ thống thông tin liên lạc' },
          { en: 'It doubles fuel consumption intentionally', vi: 'Cố tình tiêu tốn gấp đôi nhiên liệu' },
        ],
        correctIndex: 0,
      },
      {
        id: 'cmd_2',
        question: {
          en: 'Under international humanitarian law, military commanders must adhere to the principle of proportionality, which requires:',
          vi: 'Theo luật nhân đạo quốc tế, nguyên tắc tương xứng trong chỉ huy yêu cầu:',
        },
        options: [
          { en: 'Avoiding collateral civilian harm that is excessive relative to the concrete military advantage anticipated', vi: 'Tránh gây tổn thất dân sự vượt quá mức tương xứng so với lợi thế quân sự cụ thể dự kiến' },
          { en: 'Targeting civilian hospitals first', vi: 'Nhắm vào bệnh viện dân sự trước tiên' },
          { en: 'Ignoring rules of engagement during night drills', vi: 'Phớt lờ quy tắc giao chiến khi diễn tập đêm' },
          { en: 'Classifying medical evacuations as contraband', vi: 'Coi vận chuyển y tế là hàng cấm' },
        ],
        correctIndex: 0,
      },
      {
        id: 'cmd_3',
        question: {
          en: 'In joint multi-domain operations, what is the primary function of C4ISR?',
          vi: 'Trong tác chiến hiệp đồng đa miền, vai trò cốt lõi của hệ thống C4ISR là gì?',
        },
        options: [
          { en: 'Integrated Command, Control, Communications, Computers, Intelligence, Surveillance, and Reconnaissance', vi: 'Tích hợp Chỉ huy, Kiểm soát, Thông tin, Máy tính, Tình báo, Giám sát và Trinh sát thời gian thực' },
          { en: 'Automated payroll withholding only', vi: 'Chỉ dùng để tính lương hàng tháng' },
          { en: 'Manual semaphore signaling', vi: 'Ra hiệu bằng cờ tay thủ công' },
          { en: 'Civilian customs tariff billing', vi: 'Thu thuế hải quan thương mại' },
        ],
        correctIndex: 0,
      },
    ],
  },
];
