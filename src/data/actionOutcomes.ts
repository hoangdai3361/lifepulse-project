import type { LocalizedText, LogEntry, StatDelta } from '../types';

export interface RandomActionOutcome {
  id: string;
  weight: number;
  tone: LogEntry['tone'];
  text: LocalizedText;
  delta: StatDelta;
  payoutMultiplier?: number; // For side gigs & mutant side gigs
  performanceDelta?: number; // For job actions
  approvalDelta?: number; // For job actions
  gpaDelta?: number; // For school actions (0-100 scale)
  popularityDelta?: number; // For school actions
  extraScoreDelta?: number; // For extracurriculars
}

export const ACTION_OUTCOME_POOLS: Record<string, RandomActionOutcome[]> = {
  // ===================== JOB ACTIONS =====================
  workHarder: [
    {
      id: 'wh_1',
      weight: 30,
      tone: 'positive',
      text: {
        en: 'You automated a tedious reporting bottleneck and earned glowing praise during the quarterly review.',
        vi: 'Bạn tự động hóa khâu báo cáo phức tạp và nhận được lời khen ngợi đặc biệt trong kỳ đánh giá quý.',
      },
      delta: { smarts: 2, health: -2, happiness: 3 },
      performanceDelta: 12,
      approvalDelta: 6,
    },
    {
      id: 'wh_2',
      weight: 25,
      tone: 'positive',
      text: {
        en: 'You stayed late to rescue a major client deliverable right before deadline—management took note.',
        vi: 'Bạn tăng ca giải cứu kịp thời dự án khách hàng trọng điểm trước hạn chót—ban lãnh đạo đánh giá rất cao.',
      },
      delta: { health: -2, happiness: 2, smarts: 1 },
      performanceDelta: 14,
      approvalDelta: 8,
    },
    {
      id: 'wh_3',
      weight: 20,
      tone: 'neutral',
      text: {
        en: 'You put in solid extra hours clearing the backlog, keeping operations steady without major fanfare.',
        vi: 'Bạn chăm chỉ xử lý hết tồn đọng hồ sơ, giữ tiến độ ổn định dù không quá nổi bật.',
      },
      delta: { health: -2, happiness: -1 },
      performanceDelta: 8,
      approvalDelta: 3,
    },
    {
      id: 'wh_4',
      weight: 15,
      tone: 'positive',
      text: {
        en: 'Your presentation won over an executive sponsor, accelerating your internal visibility.',
        vi: 'Bài thuyết trình sắc sảo của bạn chinh phục giám đốc cấp cao, mở rộng uy tín nội bộ.',
      },
      delta: { smarts: 3, happiness: 5, health: -1 },
      performanceDelta: 11,
      approvalDelta: 10,
    },
    {
      id: 'wh_5',
      weight: 10,
      tone: 'negative',
      text: {
        en: 'Overworking on back-to-back sprints left you exhausted with a minor burnout headache.',
        vi: 'Làm việc quá sức liên tục khiến bạn kiệt sức và đau đầu căng thẳng, hiệu suất chỉ nhích nhẹ.',
      },
      delta: { health: -4, happiness: -5 },
      performanceDelta: 5,
      approvalDelta: 2,
    },
  ],
  slackOff: [
    {
      id: 'so_1',
      weight: 28,
      tone: 'positive',
      text: {
        en: 'You sneaked out for a long afternoon coffee break and recharged without anyone noticing.',
        vi: 'Bạn tranh thủ ra ngoài uống cà phê nghỉ ngơi buổi chiều mà không ai hay biết.',
      },
      delta: { happiness: 8, health: 2 },
      performanceDelta: -6,
      approvalDelta: -4,
    },
    {
      id: 'so_2',
      weight: 22,
      tone: 'neutral',
      text: {
        en: 'You scrolled investment charts behind spreadsheets all week; productivity dipped slightly.',
        vi: 'Bạn mải xem bảng điện tử sau màn hình bảng tính cả tuần; năng suất giảm nhẹ.',
      },
      delta: { happiness: 5 },
      performanceDelta: -10,
      approvalDelta: -6,
    },
    {
      id: 'so_3',
      weight: 20,
      tone: 'negative',
      text: {
        en: 'Your manager walked past while you were watching videos and logged a formal verbal warning.',
        vi: 'Sếp đi ngang bắt gặp bạn đang xem giải trí trong giờ làm và lập biên bản nhắc nhở.',
      },
      delta: { happiness: -4 },
      performanceDelta: -16,
      approvalDelta: -14,
    },
    {
      id: 'so_4',
      weight: 18,
      tone: 'positive',
      text: {
        en: 'Taking a shameless mental-health day off work cleared your mind completely.',
        vi: 'Bạn lấy cớ làm việc từ xa để nghỉ xả hơi trọn ngày, tinh thần thoải mái hẳn lên.',
      },
      delta: { happiness: 10, health: 4 },
      performanceDelta: -8,
      approvalDelta: -5,
    },
    {
      id: 'so_5',
      weight: 12,
      tone: 'negative',
      text: {
        en: 'A missed email during your nap delayed a team handoff and frustrated your coworkers.',
        vi: 'Một email bị bỏ sót lúc bạn ngủ gật làm trễ tiến độ cả nhóm khiến đồng nghiệp khó chịu.',
      },
      delta: { happiness: -2, karma: -2 },
      performanceDelta: -14,
      approvalDelta: -10,
    },
  ],

  // ===================== SCHOOL ACTIONS =====================
  studyHarder: [
    {
      id: 'sh_1',
      weight: 28,
      tone: 'positive',
      text: {
        en: 'You mastered difficult practice sets and scored at the top of the midterm curve.',
        vi: 'Bạn làm chủ toàn bộ bộ đề nâng cao và đứng đầu bảng điểm giữa kỳ.',
      },
      delta: { smarts: 5, happiness: 2 },
      gpaDelta: 10,
    },
    {
      id: 'sh_2',
      weight: 24,
      tone: 'positive',
      text: {
        en: 'Your structured study notes impressed the faculty and raised your class standing.',
        vi: 'Hệ thống ghi chép khoa học của bạn gây ấn tượng với giảng viên và nâng điểm trung bình.',
      },
      delta: { smarts: 4, happiness: -1 },
      gpaDelta: 8,
    },
    {
      id: 'sh_3',
      weight: 20,
      tone: 'neutral',
      text: {
        en: 'Steady late-night revision kept your grades climbing at the cost of a little sleep.',
        vi: 'Ôn bài đều đặn mỗi tối giúp điểm số tăng ổn định dù hơi thiếu ngủ.',
      },
      delta: { smarts: 3, health: -2, happiness: -2 },
      gpaDelta: 7,
    },
    {
      id: 'sh_4',
      weight: 16,
      tone: 'positive',
      text: {
        en: 'A breakthrough during a tough lecture suddenly made the entire semester click.',
        vi: 'Một khoảnh khắc thông suốt trong giờ giảng giúp bạn hiểu trọn vẹn kiến thức cả học kỳ.',
      },
      delta: { smarts: 6, happiness: 4 },
      gpaDelta: 12,
    },
    {
      id: 'sh_5',
      weight: 12,
      tone: 'negative',
      text: {
        en: 'Cramming too many chapters in one night triggered eye strain and study fatigue.',
        vi: 'Nhồi nhét quá nhiều chương trong một đêm khiến bạn mỏi mắt và căng thẳng đầu óc.',
      },
      delta: { smarts: 2, health: -3, happiness: -4 },
      gpaDelta: 4,
    },
  ],
  libraryCram: [
    {
      id: 'lc_1',
      weight: 26,
      tone: 'positive',
      text: {
        en: 'Deep quiet focus in the archive wing unlocked high-yield exam insights.',
        vi: 'Tập trung cao độ tại phòng đọc yên tĩnh giúp bạn nắm trọn trọng tâm đề thi.',
      },
      delta: { smarts: 6, health: -2 },
      gpaDelta: 12,
    },
    {
      id: 'lc_2',
      weight: 24,
      tone: 'positive',
      text: {
        en: 'You formed an elite exam-prep table in the library and solved past papers together.',
        vi: 'Bạn lập nhóm ôn thi xuất sắc tại thư viện và giải trọn bộ đề các năm trước.',
      },
      delta: { smarts: 5, happiness: 2 },
      gpaDelta: 10,
      popularityDelta: 4,
    },
    {
      id: 'lc_3',
      weight: 20,
      tone: 'neutral',
      text: {
        en: 'Hours of textbook drills sharpened your recall, though your neck felt stiff afterward.',
        vi: 'Nhiều giờ luyện bài tập giúp trí nhớ sắc bén hơn dù hơi mỏi vai gáy.',
      },
      delta: { smarts: 4, health: -3, happiness: -2 },
      gpaDelta: 8,
    },
    {
      id: 'lc_4',
      weight: 18,
      tone: 'positive',
      text: {
        en: 'A senior researcher shared rare annotated reference sheets that boosted your GPA.',
        vi: 'Một nghiên cứu sinh khóa trên chia sẻ bộ tài liệu quý giúp GPA của bạn vọt tăng.',
      },
      delta: { smarts: 7, happiness: 3 },
      gpaDelta: 13,
    },
    {
      id: 'lc_5',
      weight: 12,
      tone: 'negative',
      text: {
        en: 'You nodded off over a thick textbook until closing chime, retaining only half the notes.',
        vi: 'Bạn ngủ gục trên chồng giáo trình đến tận giờ đóng cửa thư viện, chỉ nhớ được một nửa.',
      },
      delta: { smarts: 2, health: -1, happiness: -2 },
      gpaDelta: 4,
    },
  ],
  joinClub: [
    {
      id: 'jc_1',
      weight: 28,
      tone: 'positive',
      text: {
        en: 'You led a campus showcase event and became one of the most recognizable students.',
        vi: 'Bạn dẫn dắt sự kiện câu lạc bộ cực kỳ thành công và trở thành gương mặt nổi bật toàn trường.',
      },
      delta: { happiness: 8, looks: 2 },
      popularityDelta: 16,
      gpaDelta: 1,
    },
    {
      id: 'jc_2',
      weight: 24,
      tone: 'positive',
      text: {
        en: 'Weekly club workshops introduced you to loyal friends and sharp mentors.',
        vi: 'Các buổi sinh hoạt câu lạc bộ mang lại nhiều người bạn thân thiết và cố vấn giỏi.',
      },
      delta: { happiness: 6, smarts: 2 },
      popularityDelta: 12,
    },
    {
      id: 'jc_3',
      weight: 20,
      tone: 'positive',
      text: {
        en: 'You organized an inter-school competition that earned faculty commendation.',
        vi: 'Bạn tổ chức giải giao lưu liên trường và nhận được giấy khen của nhà trường.',
      },
      delta: { happiness: 5, smarts: 3 },
      popularityDelta: 14,
      gpaDelta: 2,
    },
    {
      id: 'jc_4',
      weight: 16,
      tone: 'neutral',
      text: {
        en: 'Club rehearsals ran late, eating into homework time but lifting your mood.',
        vi: 'Lịch tập luyện câu lạc bộ kéo dài hơi ảnh hưởng bài tập nhưng khiến bạn rất vui.',
      },
      delta: { happiness: 6, health: -1 },
      popularityDelta: 9,
      gpaDelta: -2,
    },
    {
      id: 'jc_5',
      weight: 12,
      tone: 'negative',
      text: {
        en: 'Minor club budget politics created awkward tension among committee members.',
        vi: 'Bất đồng nhỏ về quỹ hoạt động khiến không khí trong ban điều hành câu lạc bộ hơi căng thẳng.',
      },
      delta: { happiness: -2 },
      popularityDelta: 4,
    },
  ],
  skipClass: [
    {
      id: 'sc_1',
      weight: 28,
      tone: 'positive',
      text: {
        en: 'You slipped out to an arcade and cinema with friends completely undetected.',
        vi: 'Bạn trốn tiết đi chơi game và xem phim cùng hội bạn mà không bị phát hiện.',
      },
      delta: { happiness: 11 },
      gpaDelta: -7,
      popularityDelta: 5,
    },
    {
      id: 'sc_2',
      weight: 22,
      tone: 'negative',
      text: {
        en: 'A surprise pop quiz hit right during the period you skipped—your GPA took a sharp blow.',
        vi: 'Đúng tiết bạn trốn học lại có bài kiểm tra đột xuất—điểm trung bình tụt mạnh.',
      },
      delta: { happiness: -4 },
      gpaDelta: -14,
    },
    {
      id: 'sc_3',
      weight: 20,
      tone: 'negative',
      text: {
        en: 'The vice principal caught you by the campus gate and called your parents.',
        vi: 'Thầy giám thị bắt gặp bạn ngay cổng trường và gọi điện báo về cho gia đình.',
      },
      delta: { happiness: -8, karma: -3 },
      gpaDelta: -10,
      popularityDelta: -4,
    },
    {
      id: 'sc_4',
      weight: 18,
      tone: 'positive',
      text: {
        en: 'You spent the afternoon relaxing at a quiet lakeside cafe, melting away exam stress.',
        vi: 'Bạn dành cả buổi chiều thư giãn ở quán cà phê ven hồ, xua tan mọi áp lực thi cử.',
      },
      delta: { happiness: 9, health: 2 },
      gpaDelta: -6,
    },
    {
      id: 'sc_5',
      weight: 12,
      tone: 'neutral',
      text: {
        en: 'You skipped lecture to nap in the empty bleachers; classmates covered your attendance.',
        vi: 'Bạn trốn tiết ra khán đài ngủ bù và được bạn cùng lớp điểm danh hộ trót lọt.',
      },
      delta: { happiness: 5, health: 3 },
      gpaDelta: -5,
      popularityDelta: 2,
    },
  ],

  // ===================== SELF-IMPROVEMENT ACTIVITIES =====================
  gym: [
    {
      id: 'gym_1',
      weight: 28,
      tone: 'positive',
      text: {
        en: 'You hit a new personal strength record and felt electric energy all week.',
        vi: 'Bạn phá kỷ lục mức tạ cá nhân mới và cảm thấy tràn đầy sinh lực suốt cả tuần.',
      },
      delta: { health: 9, looks: 4, happiness: 5 },
    },
    {
      id: 'gym_2',
      weight: 24,
      tone: 'positive',
      text: {
        en: 'Consistent cardio and hypertrophy circuits noticeably sculpted your physique.',
        vi: 'Chuỗi bài tập cardio và tăng cơ đều đặn giúp vóc dáng của bạn săn chắc rõ rệt.',
      },
      delta: { health: 7, looks: 5, happiness: 4 },
    },
    {
      id: 'gym_3',
      weight: 20,
      tone: 'positive',
      text: {
        en: 'A veteran coach corrected your lifting posture, doubling your workout efficiency.',
        vi: 'Huấn luyện viên kỳ cựu chỉnh lại tư thế tập giúp hiệu quả buổi tập tăng gấp đôi.',
      },
      delta: { health: 8, looks: 3, smarts: 1, happiness: 3 },
    },
    {
      id: 'gym_4',
      weight: 16,
      tone: 'neutral',
      text: {
        en: 'The gym was packed at peak hour, so you finished a brisk bodyweight conditioning set.',
        vi: 'Phòng tập quá đông giờ cao điểm nên bạn chuyển sang bài tập thể lực nhanh.',
      },
      delta: { health: 5, looks: 2, happiness: 2 },
    },
    {
      id: 'gym_5',
      weight: 12,
      tone: 'negative',
      text: {
        en: 'You pushed too heavy on deadlifts and tweaked a shoulder muscle, needing ice and rest.',
        vi: 'Bạn nâng mức tạ quá sức khiến cơ vai bị căng nhẹ, phải chườm đá nghỉ ngơi.',
      },
      delta: { health: -3, happiness: -2 },
    },
  ],
  meditate: [
    {
      id: 'med_1',
      weight: 28,
      tone: 'positive',
      text: {
        en: 'Deep breathwork brought crystalline stillness and wiped away weeks of tension.',
        vi: 'Buổi thiền định hơi thở sâu mang lại sự tĩnh tại tuyệt đối và tan biến mọi âu lo.',
      },
      delta: { happiness: 8, health: 4, sanity: 14, karma: 3 },
    },
    {
      id: 'med_2',
      weight: 24,
      tone: 'positive',
      text: {
        en: 'Mindfulness reflection clarified your long-term goals and sharpened focus.',
        vi: 'Suy ngẫm chánh niệm giúp bạn định hình rõ mục tiêu dài hạn và tăng sự tập trung.',
      },
      delta: { happiness: 6, smarts: 2, health: 3, sanity: 12, karma: 2 },
    },
    {
      id: 'med_3',
      weight: 20,
      tone: 'positive',
      text: {
        en: 'A quiet morning temple meditation session left you grounded and compassionate.',
        vi: 'Buổi ngồi thiền sáng sớm mang lại cảm giác bình an và lòng bao dung sâu sắc.',
      },
      delta: { happiness: 7, health: 3, sanity: 16, karma: 5 },
    },
    {
      id: 'med_4',
      weight: 16,
      tone: 'neutral',
      text: {
        en: 'Restless thoughts wandered at first, but the final ten minutes felt genuinely calming.',
        vi: 'Tâm trí ban đầu hơi xao động nhưng mười phút cuối mang lại sự thư thái nhẹ nhàng.',
      },
      delta: { happiness: 4, health: 2, sanity: 8 },
    },
    {
      id: 'med_5',
      weight: 12,
      tone: 'negative',
      text: {
        en: 'Your mind raced over unresolved anxieties, yielding only a modest sense of relief.',
        vi: 'Những lo âu chưa giải quyết liên tục hiện về khiến buổi thiền chỉ giúp dịu nhẹ đôi chút.',
      },
      delta: { happiness: 1, sanity: 4 },
    },
  ],
  readBook: [
    {
      id: 'rb_1',
      weight: 28,
      tone: 'positive',
      text: {
        en: 'You devoured a landmark book on economics and strategy—your analytical sharpness surged.',
        vi: 'Bạn đọc trọn tác phẩm kinh điển về kinh tế và chiến lược—tư duy phân tích sắc bén hẳn lên.',
      },
      delta: { smarts: 7, happiness: 4 },
    },
    {
      id: 'rb_2',
      weight: 24,
      tone: 'positive',
      text: {
        en: 'A gripping biography of a scientific pioneer inspired fresh curiosity and discipline.',
        vi: 'Cuốn tiểu sử nhà khoa học tiên phong khơi dậy niềm say mê tri thức và tính kỷ luật.',
      },
      delta: { smarts: 5, happiness: 5, sanity: 4 },
    },
    {
      id: 'rb_3',
      weight: 20,
      tone: 'positive',
      text: {
        en: 'Browsing rare essays at the municipal library expanded your vocabulary and worldview.',
        vi: 'Khám phá tuyển tập khảo cứu tại thư viện thành phố mở rộng sâu sắc tầm nhìn của bạn.',
      },
      delta: { smarts: 6, happiness: 3, karma: 2 },
    },
    {
      id: 'rb_4',
      weight: 16,
      tone: 'neutral',
      text: {
        en: 'The dense technical treatise was slow reading, yet you still absorbed useful concepts.',
        vi: 'Cuốn chuyên khảo học thuật khá khô khan nhưng bạn vẫn rút ra được nhiều kiến thức hữu ích.',
      },
      delta: { smarts: 4, happiness: 1 },
    },
    {
      id: 'rb_5',
      weight: 12,
      tone: 'negative',
      text: {
        en: 'The hyped bestseller turned out to be repetitive fluff, leaving you mildly underwhelmed.',
        vi: 'Cuốn sách bán chạy hóa ra nội dung khá sáo rỗng, khiến bạn hơi hụt hẫng.',
      },
      delta: { smarts: 1, happiness: -2 },
    },
  ],
  martialTrain: [
    {
      id: 'mt_1',
      weight: 28,
      tone: 'positive',
      text: {
        en: 'Flawless sparring drills impressed the grandmaster and forged steel-hard reflexes.',
        vi: 'Màn đối kháng chuẩn mực gây ấn tượng mạnh với võ sư, rèn luyện phản xạ sắc bén.',
      },
      delta: { health: 9, happiness: 5, looks: 2 },
    },
    {
      id: 'mt_2',
      weight: 24,
      tone: 'positive',
      text: {
        en: 'Hours of kata and footwork discipline dramatically sharpened your combat defense.',
        vi: 'Nhiều giờ luyện quyền pháp và bộ pháp nâng tầm rõ rệt khả năng phòng vệ thực chiến.',
      },
      delta: { health: 8, happiness: 4, smarts: 1 },
    },
    {
      id: 'mt_3',
      weight: 20,
      tone: 'positive',
      text: {
        en: 'You won three consecutive dojo sparring bouts, earning the respect of senior belts.',
        vi: 'Bạn thắng liên tiếp 3 trận đấu tập tại võ đường, nhận được sự nể trọng từ các đàn anh.',
      },
      delta: { health: 7, happiness: 7, looks: 2 },
    },
    {
      id: 'mt_4',
      weight: 16,
      tone: 'neutral',
      text: {
        en: 'Grueling conditioning drills left your knuckles bruised, yet your endurance grew stronger.',
        vi: 'Bài tập thể lực khắc nghiệt khiến khớp tay hơi bầm nhưng sức bền tăng lên rõ rệt.',
      },
      delta: { health: 6, happiness: 2 },
    },
    {
      id: 'mt_5',
      weight: 12,
      tone: 'negative',
      text: {
        en: 'You mistimed a sweeping kick during sparring and took a hard mat fall—still advanced rank.',
        vi: 'Bạn ra đòn quét trụ hơi chậm nên bị quật ngã khá đau xuống thảm—vẫn hoàn thành kỳ thi đai.',
      },
      delta: { health: 2, happiness: -2 },
    },
  ],

  // ===================== 6 EXTRACURRICULAR ACTIVITIES (5 OUTCOMES EACH) =====================
  extra_olympiad: [
    {
      id: 'eo_1',
      weight: 28,
      tone: 'positive',
      text: {
        en: 'You won First Prize at the regional Olympiad qualifier, impressing admissions scouts!',
        vi: 'Bạn giành Giải Nhất vòng loại Học sinh Giỏi cấp thành phố, ghi điểm tuyệt đối hồ sơ!',
      },
      delta: { smarts: 5, happiness: 4 },
      extraScoreDelta: 22,
    },
    {
      id: 'eo_2',
      weight: 24,
      tone: 'positive',
      text: {
        en: 'Your rebuttal speech swept the inter-school debate finals with unanimous judge votes.',
        vi: 'Bài phản biện sắc bén của bạn thắng áp đảo chung kết tranh biện liên trường.',
      },
      delta: { smarts: 4, happiness: 3 },
      extraScoreDelta: 19,
    },
    {
      id: 'eo_3',
      weight: 20,
      tone: 'positive',
      text: {
        en: 'Rigorous Olympiad mock proofs sharpened your problem-solving speed dramatically.',
        vi: 'Các buổi luyện đề đội tuyển giúp tốc độ giải bài khó của bạn tiến bộ vượt bậc.',
      },
      delta: { smarts: 3, happiness: -1 },
      extraScoreDelta: 18,
    },
    {
      id: 'eo_4',
      weight: 16,
      tone: 'neutral',
      text: {
        en: 'You placed Honorable Mention in a fiercely competitive national round.',
        vi: 'Bạn đạt giải Khuyến khích trong vòng thi quốc gia đầy cạnh tranh.',
      },
      delta: { smarts: 3, happiness: 1 },
      extraScoreDelta: 15,
    },
    {
      id: 'eo_5',
      weight: 12,
      tone: 'negative',
      text: {
        en: 'Intense prep pressure caused mild burnout, though your portfolio still gained credit.',
        vi: 'Áp lực luyện thi đội tuyển khá nặng khiến bạn hơi mệt, nhưng hồ sơ ngoại khóa vẫn tăng điểm.',
      },
      delta: { smarts: 2, happiness: -3, health: -2 },
      extraScoreDelta: 12,
    },
  ],
  extra_council: [
    {
      id: 'ec_1',
      weight: 28,
      tone: 'positive',
      text: {
        en: 'You chaired the annual school festival with record attendance and praise from the principal.',
        vi: 'Bạn điều hành ngày hội học sinh với lượng tham gia kỷ lục và được Hiệu trưởng tuyên dương.',
      },
      delta: { smarts: 3, happiness: 5 },
      extraScoreDelta: 20,
      popularityDelta: 10,
    },
    {
      id: 'ec_2',
      weight: 24,
      tone: 'positive',
      text: {
        en: 'Your campus sustainability proposal passed unanimously in the student senate.',
        vi: 'Đề án trường học xanh của bạn được Hội đồng học sinh thông qua tuyệt đối.',
      },
      delta: { smarts: 2, happiness: 4, karma: 3 },
      extraScoreDelta: 17,
      popularityDelta: 7,
    },
    {
      id: 'ec_3',
      weight: 20,
      tone: 'positive',
      text: {
        en: 'Coordinating charity fundraisers built strong leadership credentials for university apps.',
        vi: 'Điều phối chiến dịch gây quỹ thiện nguyện giúp hồ sơ lãnh đạo của bạn nổi bật hẳn.',
      },
      delta: { smarts: 2, happiness: 3, karma: 4 },
      extraScoreDelta: 16,
      popularityDelta: 6,
    },
    {
      id: 'ec_4',
      weight: 16,
      tone: 'neutral',
      text: {
        en: 'Long committee meetings tested your patience, yet you delivered the budget on schedule.',
        vi: 'Các cuộc họp ban chấp hành kéo dài nhưng bạn vẫn hoàn thành kế hoạch đúng hạn.',
      },
      delta: { smarts: 2, happiness: 0 },
      extraScoreDelta: 14,
      popularityDelta: 4,
    },
    {
      id: 'ec_5',
      weight: 12,
      tone: 'negative',
      text: {
        en: 'A heated clash over event funding split the council before a compromise was reached.',
        vi: 'Tranh cãi về phân bổ kinh phí sự kiện làm mất thời gian trước khi đạt được thỏa hiệp.',
      },
      delta: { smarts: 1, happiness: -2 },
      extraScoreDelta: 11,
      popularityDelta: 2,
    },
  ],
  extra_sports: [
    {
      id: 'es_1',
      weight: 28,
      tone: 'positive',
      text: {
        en: 'You scored the decisive play in the regional varsity finals to thunderous cheers!',
        vi: 'Bạn ghi điểm quyết định ở trận chung kết giải thể thao liên trường trong tiếng reo hò!',
      },
      delta: { health: 6, happiness: 6, looks: 2 },
      extraScoreDelta: 19,
      popularityDelta: 10,
    },
    {
      id: 'es_2',
      weight: 24,
      tone: 'positive',
      text: {
        en: 'Named team captain after a season of relentless conditioning and sportsmanship.',
        vi: 'Được bầu làm đội trưởng sau một mùa giải tập luyện bền bỉ và thi đấu fair-play.',
      },
      delta: { health: 5, happiness: 4, looks: 2 },
      extraScoreDelta: 17,
      popularityDelta: 8,
    },
    {
      id: 'es_3',
      weight: 20,
      tone: 'positive',
      text: {
        en: 'Daily varsity track drills pushed your stamina to an all-time peak.',
        vi: 'Các buổi tập thể lực đội tuyển mỗi ngày đưa sức bền của bạn lên đỉnh cao mới.',
      },
      delta: { health: 5, happiness: 3 },
      extraScoreDelta: 15,
      popularityDelta: 5,
    },
    {
      id: 'es_4',
      weight: 16,
      tone: 'neutral',
      text: {
        en: 'Your squad placed third in the district cup after an intense overtime match.',
        vi: 'Đội tuyển giành hạng ba giải cấp quận sau trận hiệp phụ căng thẳng.',
      },
      delta: { health: 3, happiness: 2 },
      extraScoreDelta: 13,
      popularityDelta: 4,
    },
    {
      id: 'es_5',
      weight: 12,
      tone: 'negative',
      text: {
        en: 'A mild ankle sprain sidelined you for two weeks, though you stayed on the varsity roster.',
        vi: 'Bong gân nhẹ khiến bạn phải nghỉ hai tuần nhưng vẫn được ghi nhận thành tích đội tuyển.',
      },
      delta: { health: -2, happiness: -2 },
      extraScoreDelta: 10,
      popularityDelta: 2,
    },
  ],
  extra_volunteer: [
    {
      id: 'ev_1',
      weight: 28,
      tone: 'positive',
      text: {
        en: 'You organized a citywide literacy and food drive praised by local newspapers.',
        vi: 'Bạn tổ chức chiến dịch tủ sách và thiện nguyện cộng đồng được báo địa phương biểu dương.',
      },
      delta: { happiness: 7, karma: 8 },
      extraScoreDelta: 20,
      popularityDelta: 6,
    },
    {
      id: 'ev_2',
      weight: 24,
      tone: 'positive',
      text: {
        en: 'Tutoring underprivileged kids on weekends gave you deep perspective and joy.',
        vi: 'Dạy học miễn phí cho trẻ em vùng khó cuối tuần mang lại niềm vui và sự trưởng thành.',
      },
      delta: { happiness: 6, smarts: 2, karma: 6 },
      extraScoreDelta: 17,
    },
    {
      id: 'ev_3',
      weight: 20,
      tone: 'positive',
      text: {
        en: 'Your coastal cleanup crew collected over a ton of plastic waste.',
        vi: 'Đội tình nguyện dọn sạch bờ biển của bạn thu gom hơn một tấn rác thải nhựa.',
      },
      delta: { happiness: 5, health: 2, karma: 5 },
      extraScoreDelta: 16,
    },
    {
      id: 'ev_4',
      weight: 16,
      tone: 'neutral',
      text: {
        en: 'A rainy Saturday shift at the community shelter was exhausting but deeply meaningful.',
        vi: 'Ca trực tình nguyện ngày mưa khá vất vả nhưng vô cùng ý nghĩa.',
      },
      delta: { happiness: 3, health: -1, karma: 4 },
      extraScoreDelta: 14,
    },
    {
      id: 'ev_5',
      weight: 12,
      tone: 'negative',
      text: {
        en: 'Low turnout forced your small volunteer team to double-shift all weekend.',
        vi: 'Thiếu tình nguyện viên khiến nhóm nhỏ của bạn phải gánh việc gấp đôi cả cuối tuần.',
      },
      delta: { happiness: 1, health: -2, karma: 3 },
      extraScoreDelta: 11,
    },
  ],
  extra_robotics: [
    {
      id: 'er_1',
      weight: 28,
      tone: 'positive',
      text: {
        en: 'Your autonomous rover won Best Engineering Design at the national STEM expo!',
        vi: 'Robot tự hành của nhóm bạn đoạt giải Thiết kế Kỹ thuật Xuất sắc nhất tại hội chợ STEM!',
      },
      delta: { smarts: 6, happiness: 5 },
      extraScoreDelta: 22,
    },
    {
      id: 'er_2',
      weight: 24,
      tone: 'positive',
      text: {
        en: 'You shipped a clean open-source web tool used by hundreds of students across the city.',
        vi: 'Bạn phát hành ứng dụng học tập mã nguồn mở được hàng trăm học sinh trong thành phố sử dụng.',
      },
      delta: { smarts: 5, happiness: 4 },
      extraScoreDelta: 19,
      popularityDelta: 5,
    },
    {
      id: 'er_3',
      weight: 20,
      tone: 'positive',
      text: {
        en: 'Debugging microcontroller firmware late into the evening honed your engineering instincts.',
        vi: 'Gỡ lỗi mạch vi điều khiển đến tối muộn giúp tư duy kỹ thuật của bạn tiến bộ rõ rệt.',
      },
      delta: { smarts: 4, happiness: 2 },
      extraScoreDelta: 18,
    },
    {
      id: 'er_4',
      weight: 16,
      tone: 'neutral',
      text: {
        en: 'A burned servo motor cost a round at the hackathon, but judges loved your clean code.',
        vi: 'Cháy mô-tơ làm lỡ một vòng thi hackathon nhưng ban giám khảo rất khen mã nguồn sạch.',
      },
      delta: { smarts: 3, happiness: 1 },
      extraScoreDelta: 15,
    },
    {
      id: 'er_5',
      weight: 12,
      tone: 'negative',
      text: {
        en: 'A stubborn compiler bug ate most of the weekend before the prototype finally booted.',
        vi: 'Lỗi trình biên dịch hóc búa ngốn gần hết cuối tuần trước khi robot chịu khởi động.',
      },
      delta: { smarts: 2, happiness: -2 },
      extraScoreDelta: 12,
    },
  ],
  extra_arts_music: [
    {
      id: 'ea_1',
      weight: 28,
      tone: 'positive',
      text: {
        en: 'Your solo performance earned a standing ovation at the city youth cultural showcase!',
        vi: 'Màn trình diễn độc tấu của bạn nhận được tràng pháo tay vang dội tại liên hoan nghệ thuật!',
      },
      delta: { happiness: 8, looks: 2 },
      extraScoreDelta: 18,
      popularityDelta: 9,
    },
    {
      id: 'ea_2',
      weight: 24,
      tone: 'positive',
      text: {
        en: 'Your oil painting was selected for the annual municipal gallery exhibition.',
        vi: 'Bức tranh của bạn được tuyển chọn trưng bày tại triển lãm mỹ thuật thành phố.',
      },
      delta: { happiness: 6, smarts: 1 },
      extraScoreDelta: 16,
      popularityDelta: 6,
    },
    {
      id: 'ea_3',
      weight: 20,
      tone: 'positive',
      text: {
        en: 'Ensemble rehearsals forged strong creative chemistry and lifted your mood all semester.',
        vi: 'Các buổi hòa tấu cùng nhóm nghệ thuật mang lại cảm hứng dồi dào suốt học kỳ.',
      },
      delta: { happiness: 6 },
      extraScoreDelta: 14,
      popularityDelta: 4,
    },
    {
      id: 'ea_4',
      weight: 16,
      tone: 'neutral',
      text: {
        en: 'A minor stage lighting hiccup occurred during the recital, yet you finished gracefully.',
        vi: 'Sự cố ánh sáng nhỏ trên sân khấu nhưng bạn vẫn giữ bình tĩnh hoàn thành trọn vẹn tiết mục.',
      },
      delta: { happiness: 3 },
      extraScoreDelta: 12,
    },
    {
      id: 'ea_5',
      weight: 12,
      tone: 'negative',
      text: {
        en: 'Pre-concert nerves tripped up a tricky passage, though the audience applauded kindly.',
        vi: 'Hơi hồi hộp trước giờ diễn khiến bạn vấp nhẹ một đoạn khó, nhưng khán giả vẫn cổ vũ nồng nhiệt.',
      },
      delta: { happiness: -1 },
      extraScoreDelta: 10,
    },
  ],

  // ===================== 12 SIDE GIGS (5 OUTCOMES EACH) =====================
  gig_delivery: [
    {
      id: 'gd_1',
      weight: 26,
      tone: 'positive',
      text: {
        en: 'Surge pricing during a rainy dinner rush earned generous tips and a 5-star streak!',
        vi: 'Đơn hàng tăng giá cao điểm tối mưa mang lại tiền thưởng và đánh giá 5 sao liên tiếp!',
      },
      delta: { happiness: 4, health: -2 },
      payoutMultiplier: 1.45,
    },
    {
      id: 'gd_2',
      weight: 24,
      tone: 'positive',
      text: {
        en: 'A corporate catering drop-off tipped generously for lightning-fast delivery.',
        vi: 'Đơn giao tiệc văn phòng thưởng thêm hậu hĩnh vì bạn giao siêu đúng giờ.',
      },
      delta: { happiness: 3, health: -1 },
      payoutMultiplier: 1.25,
    },
    {
      id: 'gd_3',
      weight: 22,
      tone: 'neutral',
      text: {
        en: 'Steady back-to-back orders across downtown brought in reliable shift pay.',
        vi: 'Các chuyến giao hàng liên tục quanh trung tâm mang về khoản thu nhập ổn định.',
      },
      delta: { health: -2 },
      payoutMultiplier: 1.0,
    },
    {
      id: 'gd_4',
      weight: 16,
      tone: 'negative',
      text: {
        en: 'Gridlock traffic slowed down deliveries and cut into your hourly surge bonuses.',
        vi: 'Kẹt xe giờ tan tầm làm giảm số cuốc xe và tiền thưởng hoàn thành chỉ tiêu.',
      },
      delta: { happiness: -3, health: -2 },
      payoutMultiplier: 0.72,
    },
    {
      id: 'gd_5',
      weight: 12,
      tone: 'negative',
      text: {
        en: 'A flat tire mid-route ate into your profit after paying for quick roadside patching.',
        vi: 'Thủng lốp giữa đường khiến bạn mất một phần tiền công để vá xe khẩn cấp.',
      },
      delta: { happiness: -4, health: -2 },
      payoutMultiplier: 0.55,
    },
  ],
  gig_barista: [
    {
      id: 'gb_1',
      weight: 26,
      tone: 'positive',
      text: {
        en: 'Your signature latte art went mini-viral among morning regulars and filled the tip jar!',
        vi: 'Nghệ thuật vẽ latte của bạn được khách quen chụp ảnh khen nức nở, tiền tip đầy ắp!',
      },
      delta: { happiness: 5, looks: 1 },
      payoutMultiplier: 1.4,
    },
    {
      id: 'gb_2',
      weight: 24,
      tone: 'positive',
      text: {
        en: 'Smooth espresso pull after pull kept the morning rush smiling and efficient.',
        vi: 'Thao tác pha chế chuyên nghiệp giúp quầy chạy mượt suốt giờ cao điểm sáng.',
      },
      delta: { happiness: 3, health: -1 },
      payoutMultiplier: 1.15,
    },
    {
      id: 'gb_3',
      weight: 22,
      tone: 'neutral',
      text: {
        en: 'A calm afternoon cafe shift let you earn steady cash while chatting with regulars.',
        vi: 'Ca trực chiều êm ả giúp bạn kiếm thu nhập đều tay và trò chuyện vui vẻ.',
      },
      delta: { happiness: 2 },
      payoutMultiplier: 1.0,
    },
    {
      id: 'gb_4',
      weight: 16,
      tone: 'negative',
      text: {
        en: 'A demanding customer complained about oat-milk foam temperature during peak rush.',
        vi: 'Một vị khách khó tính phàn nàn về nhiệt độ bọt sữa giữa lúc quán đông nghẹt.',
      },
      delta: { happiness: -3, health: -1 },
      payoutMultiplier: 0.85,
    },
    {
      id: 'gb_5',
      weight: 12,
      tone: 'negative',
      text: {
        en: 'The espresso grinder jammed mid-shift, cutting sales volume and tip pool.',
        vi: 'Máy xay cà phê trục trặc giữa ca làm giảm doanh số và tiền thưởng ca.',
      },
      delta: { happiness: -2, health: -2 },
      payoutMultiplier: 0.65,
    },
  ],
  gig_retail_cashier: [
    {
      id: 'grc_1',
      weight: 26,
      tone: 'positive',
      text: {
        en: 'Zero register discrepancies during holiday rush earned an instant manager shift bonus!',
        vi: 'Kiểm quỹ khớp tuyệt đối suốt ngày khuyến mãi lớn giúp bạn nhận thưởng nóng từ quản lý!',
      },
      delta: { happiness: 4, smarts: 1 },
      payoutMultiplier: 1.35,
    },
    {
      id: 'grc_2',
      weight: 24,
      tone: 'positive',
      text: {
        en: 'You upsold loyalty memberships smoothly and earned commission on top of wages.',
        vi: 'Bạn tư vấn thẻ thành viên khéo léo và nhận thêm hoa hồng bên cạnh lương ca.',
      },
      delta: { happiness: 3 },
      payoutMultiplier: 1.2,
    },
    {
      id: 'grc_3',
      weight: 22,
      tone: 'neutral',
      text: {
        en: 'Routine barcode scanning and restocking delivered an honest day’s wage.',
        vi: 'Ca trực quét mã hàng và sắp xếp kệ diễn ra suôn sẻ, nhận đủ lương ca.',
      },
      delta: { health: -1 },
      payoutMultiplier: 1.0,
    },
    {
      id: 'grc_4',
      weight: 16,
      tone: 'negative',
      text: {
        en: 'Standing at the register for eight straight hours left your feet aching.',
        vi: 'Đứng trực quầy liên tục tám tiếng khiến đôi chân bạn mỏi rã rời.',
      },
      delta: { health: -3, happiness: -2 },
      payoutMultiplier: 0.9,
    },
    {
      id: 'grc_5',
      weight: 12,
      tone: 'negative',
      text: {
        en: 'A barcode scanner glitch caused long checkout queues and a small till deduction.',
        vi: 'Lỗi máy quét khiến hàng khách chờ kéo dài và bị trừ nhẹ do nhầm tiền thối.',
      },
      delta: { happiness: -4 },
      payoutMultiplier: 0.7,
    },
  ],
  gig_pet_sitter: [
    {
      id: 'gp_1',
      weight: 26,
      tone: 'positive',
      text: {
        en: 'A wealthy penthouse owner tipped extra for pampering their championship corgis!',
        vi: 'Chủ căn hộ hạng sang thưởng thêm hậu hĩnh vì bạn chăm sóc đàn chó Corgi cực chu đáo!',
      },
      delta: { happiness: 7, health: 2 },
      payoutMultiplier: 1.45,
    },
    {
      id: 'gp_2',
      weight: 24,
      tone: 'positive',
      text: {
        en: 'A brisk park walk with three playful golden retrievers boosted your mood and cardio.',
        vi: 'Dắt ba chú chó Golden dạo công viên giúp tinh thần phơi phới và rèn sức khỏe.',
      },
      delta: { happiness: 6, health: 2 },
      payoutMultiplier: 1.15,
    },
    {
      id: 'gp_3',
      weight: 22,
      tone: 'neutral',
      text: {
        en: 'Peaceful weekend cat-sitting gave you easy income and quiet reading time.',
        vi: 'Trông mèo cuối tuần nhẹ nhàng giúp bạn vừa có tiền vừa thư giãn đọc sách.',
      },
      delta: { happiness: 4 },
      payoutMultiplier: 1.0,
    },
    {
      id: 'gp_4',
      weight: 16,
      tone: 'negative',
      text: {
        en: 'An energetic husky sprinted through a mud puddle, requiring an emergency bath.',
        vi: 'Chú chó Husky nghịch ngợm lao thẳng vào vũng bùn khiến bạn phải tắm rửa lại vất vả.',
      },
      delta: { happiness: -1, health: -1 },
      payoutMultiplier: 0.85,
    },
    {
      id: 'gp_5',
      weight: 12,
      tone: 'negative',
      text: {
        en: 'A last-minute client cancellation trimmed your scheduled bookings for the week.',
        vi: 'Khách hủy lịch sát giờ khiến doanh thu tuần của bạn giảm nhẹ.',
      },
      delta: { happiness: -2 },
      payoutMultiplier: 0.65,
    },
  ],
  gig_event_staff: [
    {
      id: 'ge_1',
      weight: 26,
      tone: 'positive',
      text: {
        en: 'You handled VIP backstage logistics at a sold-out gala and received an overtime bonus!',
        vi: 'Bạn điều phối hậu trường VIP cực mượt tại đêm gala cháy vé và nhận thưởng tăng ca!',
      },
      delta: { happiness: 5, looks: 2 },
      payoutMultiplier: 1.45,
    },
    {
      id: 'ge_2',
      weight: 24,
      tone: 'positive',
      text: {
        en: 'Networking with organizers at a tech conference unlocked lucrative repeat bookings.',
        vi: 'Làm tốt tại hội nghị công nghệ giúp bạn kết nối với ban tổ chức và nhận thêm phụ cấp.',
      },
      delta: { happiness: 4, smarts: 1 },
      payoutMultiplier: 1.2,
    },
    {
      id: 'ge_3',
      weight: 22,
      tone: 'neutral',
      text: {
        en: 'Guest check-in and badge verification ran smoothly across the weekend expo.',
        vi: 'Khâu check-in và phát thẻ khách mời tại triển lãm cuối tuần diễn ra đúng tiến độ.',
      },
      delta: { health: -2 },
      payoutMultiplier: 1.0,
    },
    {
      id: 'ge_4',
      weight: 16,
      tone: 'negative',
      text: {
        en: 'Teardown after midnight left you drained from hauling stage lighting trusses.',
        vi: 'Thu dọn sân khấu sau nửa đêm khiến bạn khá mệt mỏi nhưng vẫn nhận đủ công.',
      },
      delta: { health: -4, happiness: -2 },
      payoutMultiplier: 0.9,
    },
    {
      id: 'ge_5',
      weight: 12,
      tone: 'negative',
      text: {
        en: 'Heavy rain cut an outdoor concert short, reducing your paid hours.',
        vi: 'Mưa lớn làm đêm nhạc ngoài trời kết thúc sớm, giảm bớt số giờ tính lương.',
      },
      delta: { happiness: -3, health: -1 },
      payoutMultiplier: 0.65,
    },
  ],
  gig_tutor: [
    {
      id: 'gt_1',
      weight: 26,
      tone: 'positive',
      text: {
        en: 'Your student jumped two full letter grades—their parents paid a generous bonus!',
        vi: 'Học sinh bạn kèm nhảy vọt hai bậc điểm—phụ huynh thưởng nóng hậu hĩnh!',
      },
      delta: { smarts: 3, happiness: 6 },
      payoutMultiplier: 1.45,
    },
    {
      id: 'gt_2',
      weight: 24,
      tone: 'positive',
      text: {
        en: 'Teaching advanced exam techniques sharpened your own mastery while earning crisp cash.',
        vi: 'Giảng dạy phương pháp giải đề nâng cao giúp bạn vừa củng cố trí tuệ vừa có thu nhập tốt.',
      },
      delta: { smarts: 3, happiness: 3 },
      payoutMultiplier: 1.2,
    },
    {
      id: 'gt_3',
      weight: 22,
      tone: 'neutral',
      text: {
        en: 'Steady evening math and language coaching sessions paid reliably.',
        vi: 'Các buổi kèm Toán và Ngoại ngữ buổi tối diễn ra đều đặn, thu nhập chắc chắn.',
      },
      delta: { smarts: 2 },
      payoutMultiplier: 1.0,
    },
    {
      id: 'gt_4',
      weight: 16,
      tone: 'negative',
      text: {
        en: 'A distracted student tested your patience for two hours straight.',
        vi: 'Học sinh thiếu tập trung khiến bạn tốn rất nhiều công sức giảng lại nhiều lần.',
      },
      delta: { happiness: -2, smarts: 1 },
      payoutMultiplier: 0.85,
    },
    {
      id: 'gt_5',
      weight: 12,
      tone: 'negative',
      text: {
        en: 'Rescheduled exam dates led two families to pause lessons this month.',
        vi: 'Lịch thi thay đổi khiến hai gia đình tạm hoãn buổi học trong đợt này.',
      },
      delta: { happiness: -2 },
      payoutMultiplier: 0.65,
    },
  ],
  gig_freelance_dev: [
    {
      id: 'gfd_1',
      weight: 26,
      tone: 'positive',
      text: {
        en: 'You shipped a high-speed e-commerce checkout ahead of schedule and landed a retainer bonus!',
        vi: 'Bạn bàn giao hệ thống thanh toán tốc độ cao sớm tiến độ và nhận thưởng giữ chân khách hàng!',
      },
      delta: { smarts: 4, happiness: 6, health: -2 },
      payoutMultiplier: 1.55,
    },
    {
      id: 'gfd_2',
      weight: 24,
      tone: 'positive',
      text: {
        en: 'An overseas startup paid premium rates for your full-stack API architecture fix.',
        vi: 'Một startup nước ngoài trả thù lao cao cho giải pháp tối ưu API của bạn.',
      },
      delta: { smarts: 3, happiness: 4, health: -1 },
      payoutMultiplier: 1.3,
    },
    {
      id: 'gfd_3',
      weight: 22,
      tone: 'neutral',
      text: {
        en: 'Clean React component delivery closed the freelance milestone smoothly.',
        vi: 'Hoàn thành gọn gàng các module giao diện và nghiệm thu hợp đồng đúng hạn.',
      },
      delta: { smarts: 2, health: -1 },
      payoutMultiplier: 1.0,
    },
    {
      id: 'gfd_4',
      weight: 16,
      tone: 'negative',
      text: {
        en: 'Endless client scope creep forced late-night revisions before final sign-off.',
        vi: 'Khách hàng liên tục thay đổi yêu cầu khiến bạn phải thức khuya sửa mã nguồn.',
      },
      delta: { health: -4, happiness: -3, smarts: 1 },
      payoutMultiplier: 0.8,
    },
    {
      id: 'gfd_5',
      weight: 12,
      tone: 'negative',
      text: {
        en: 'A legacy database migration hit a nasty bug, slashing your effective hourly rate.',
        vi: 'Sự cố chuyển đổi cơ sở dữ liệu cũ ngốn thêm nhiều ngày xử lý, giảm biên lợi nhuận.',
      },
      delta: { health: -3, happiness: -4 },
      payoutMultiplier: 0.6,
    },
  ],
  gig_freelance_design: [
    {
      id: 'gfds_1',
      weight: 26,
      tone: 'positive',
      text: {
        en: 'Your motion-graphics ad reel hit 2 million views—the brand doubled your editing fee!',
        vi: 'Video dựng quảng cáo của bạn đạt 2 triệu lượt xem—nhãn hàng thưởng gấp đôi phí dựng!',
      },
      delta: { happiness: 7, smarts: 2, looks: 1 },
      payoutMultiplier: 1.5,
    },
    {
      id: 'gfds_2',
      weight: 24,
      tone: 'positive',
      text: {
        en: 'A sleek corporate rebrand kit won five-star referrals across design networks.',
        vi: 'Bộ nhận diện thương hiệu tinh tế giúp bạn nhận đánh giá 5 sao và nhiều khách mới.',
      },
      delta: { happiness: 5, smarts: 2 },
      payoutMultiplier: 1.25,
    },
    {
      id: 'gfds_3',
      weight: 22,
      tone: 'neutral',
      text: {
        en: 'Delivered crisp social media graphics and video cuts right on budget.',
        vi: 'Bàn giao đầy đủ bộ ấn phẩm truyền thông và video cắt dựng đúng tiến độ.',
      },
      delta: { happiness: 2 },
      payoutMultiplier: 1.0,
    },
    {
      id: 'gfds_4',
      weight: 16,
      tone: 'negative',
      text: {
        en: 'Seven rounds of "make the logo pop more" drained your creative energy.',
        vi: 'Bảy vòng chỉnh sửa màu sắc theo cảm tính của khách khiến bạn hơi đuối sức sáng tạo.',
      },
      delta: { happiness: -3, health: -1 },
      payoutMultiplier: 0.82,
    },
    {
      id: 'gfds_5',
      weight: 12,
      tone: 'negative',
      text: {
        en: 'A corrupted render cache forced you to rebuild half a timeline overnight.',
        vi: 'Lỗi file dự án dựng phim buộc bạn phải làm lại nửa đoạn video xuyên đêm.',
      },
      delta: { happiness: -4, health: -2 },
      payoutMultiplier: 0.65,
    },
  ],
  gig_livestream_host: [
    {
      id: 'gls_1',
      weight: 26,
      tone: 'positive',
      text: {
        en: 'Flash-sale checkout exploded live on air—you broke the studio sales record and earned huge commission!',
        vi: 'Phiên livestream săn sale bùng nổ đơn hàng—bạn phá kỷ lục doanh số và nhận hoa hồng cực đậm!',
      },
      delta: { happiness: 7, looks: 2 },
      payoutMultiplier: 1.6,
    },
    {
      id: 'gls_2',
      weight: 24,
      tone: 'positive',
      text: {
        en: 'Sharp humor and high energy kept thousands glued to your stream all evening.',
        vi: 'Lối dẫn duyên dáng và năng lượng giữ chân hàng nghìn người xem suốt buổi tối.',
      },
      delta: { happiness: 5, looks: 1 },
      payoutMultiplier: 1.25,
    },
    {
      id: 'gls_3',
      weight: 22,
      tone: 'neutral',
      text: {
        en: 'A solid sponsored product showcase met all viewer engagement targets.',
        vi: 'Phiên livestream giới thiệu sản phẩm đạt chuẩn KPI tương tác và nhận đủ thù lao.',
      },
      delta: { happiness: 2, health: -1 },
      payoutMultiplier: 1.0,
    },
    {
      id: 'gls_4',
      weight: 16,
      tone: 'negative',
      text: {
        en: 'Internet lag and studio microphone static cut viewer retention halfway through.',
        vi: 'Mạng chập chờn và lỗi micro khiến lượng người xem giảm giữa phiên phát sóng.',
      },
      delta: { happiness: -3 },
      payoutMultiplier: 0.72,
    },
    {
      id: 'gls_5',
      weight: 12,
      tone: 'negative',
      text: {
        en: 'Hours of high-volume pitching left your voice hoarse for two days.',
        vi: 'Nói liên tục cường độ cao nhiều giờ khiến giọng bạn khàn đặc suốt hai ngày.',
      },
      delta: { health: -3, happiness: -2 },
      payoutMultiplier: 0.62,
    },
  ],
  gig_fitness_trainer: [
    {
      id: 'gft_1',
      weight: 26,
      tone: 'positive',
      text: {
        en: 'An executive client hit their transformation goal and signed a premium 10-session pack!',
        vi: 'Khách hàng doanh nhân đạt mục tiêu hình thể và ký ngay gói tập VIP 10 buổi!',
      },
      delta: { health: 4, looks: 2, happiness: 5 },
      payoutMultiplier: 1.45,
    },
    {
      id: 'gft_2',
      weight: 24,
      tone: 'positive',
      text: {
        en: 'High-intensity group bootcamps filled every slot and sharpened your own stamina.',
        vi: 'Lớp huấn luyện nhóm cường độ cao kín chỗ và giúp thể lực của bạn càng sung mãn.',
      },
      delta: { health: 3, looks: 1, happiness: 4 },
      payoutMultiplier: 1.2,
    },
    {
      id: 'gft_3',
      weight: 22,
      tone: 'neutral',
      text: {
        en: 'Back-to-back strength coaching sessions delivered steady fitness-industry pay.',
        vi: 'Các ca kèm tập 1-1 liên tiếp mang về nguồn thu ổn định.',
      },
      delta: { health: 2 },
      payoutMultiplier: 1.0,
    },
    {
      id: 'gft_4',
      weight: 16,
      tone: 'negative',
      text: {
        en: 'Two morning clients overslept and canceled, trimming your weekly session total.',
        vi: 'Hai khách tập sáng ngủ quên hủy lịch khiến doanh thu tuần giảm nhẹ.',
      },
      delta: { happiness: -2 },
      payoutMultiplier: 0.78,
    },
    {
      id: 'gft_5',
      weight: 12,
      tone: 'negative',
      text: {
        en: 'Spotting heavy lifts all afternoon strained your lower back slightly.',
        vi: 'Hỗ trợ đỡ tạ nặng suốt buổi chiều làm vùng lưng dưới của bạn hơi căng cơ.',
      },
      delta: { health: -3, happiness: -2 },
      payoutMultiplier: 0.75,
    },
  ],
  gig_indie_modder: [
    {
      id: 'gim_1',
      weight: 26,
      tone: 'positive',
      text: {
        en: 'A top gaming streamer showcased your total-conversion mod—Patreon pledges skyrocketed!',
        vi: 'Streamer nổi tiếng trải nghiệm bản mod của bạn—lượt ủng hộ Patreon tăng vọt!',
      },
      delta: { smarts: 3, happiness: 7 },
      payoutMultiplier: 1.65,
    },
    {
      id: 'gim_2',
      weight: 24,
      tone: 'positive',
      text: {
        en: 'Your shader pack topped the community workshop charts all month.',
        vi: 'Gói đồ họa shader của bạn dẫn đầu bảng xếp hạng cộng đồng suốt cả tháng.',
      },
      delta: { smarts: 3, happiness: 5 },
      payoutMultiplier: 1.3,
    },
    {
      id: 'gim_3',
      weight: 22,
      tone: 'neutral',
      text: {
        en: 'Custom quest scripting and asset commissions brought in a solid indie payout.',
        vi: 'Nhận đơn thiết kế nhiệm vụ và tài nguyên game mang về khoản thu khá tốt.',
      },
      delta: { smarts: 2, happiness: 2 },
      payoutMultiplier: 1.0,
    },
    {
      id: 'gim_4',
      weight: 16,
      tone: 'negative',
      text: {
        en: 'An official game patch broke your mod API, forcing a weekend of hotfix coding.',
        vi: 'Bản cập nhật game gốc làm lỗi API mod, buộc bạn thức cuối tuần viết bản vá.',
      },
      delta: { health: -2, happiness: -3, smarts: 1 },
      payoutMultiplier: 0.75,
    },
    {
      id: 'gim_5',
      weight: 12,
      tone: 'negative',
      text: {
        en: 'Forum drama over balance tweaks slowed donations temporarily.',
        vi: 'Tranh cãi trên diễn đàn về cân bằng chỉ số làm lượng ủng hộ chững lại.',
      },
      delta: { happiness: -3 },
      payoutMultiplier: 0.62,
    },
  ],
  gig_quant_analyst: [
    {
      id: 'gqa_1',
      weight: 26,
      tone: 'positive',
      text: {
        en: 'Your mean-reversion signal nailed a volatile market swing—subscribers paid top consulting fees!',
        vi: 'Mô hình định lượng của bạn bắt đúng nhịp đảo chiều thị trường—khách hàng trả phí tư vấn cực cao!',
      },
      delta: { smarts: 4, happiness: 7 },
      payoutMultiplier: 1.65,
    },
    {
      id: 'gqa_2',
      weight: 24,
      tone: 'positive',
      text: {
        en: 'An institutional desk licensed your options-volatility backtest report.',
        vi: 'Một quỹ đầu tư mua bản quyền báo cáo kiểm thử biến động phái sinh của bạn.',
      },
      delta: { smarts: 4, happiness: 4 },
      payoutMultiplier: 1.35,
    },
    {
      id: 'gqa_3',
      weight: 22,
      tone: 'neutral',
      text: {
        en: 'Careful portfolio risk modeling yielded crisp advisory income.',
        vi: 'Xây dựng mô hình quản trị rủi ro danh mục mang lại khoản phí tư vấn ổn định.',
      },
      delta: { smarts: 2, health: -1 },
      payoutMultiplier: 1.0,
    },
    {
      id: 'gqa_4',
      weight: 16,
      tone: 'negative',
      text: {
        en: 'Overnight crypto volatility triggered noisy model alerts and disrupted your sleep.',
        vi: 'Biến động tiền số xuyên đêm khiến cảnh báo mô hình kêu liên tục, làm bạn mất ngủ.',
      },
      delta: { health: -3, happiness: -3, smarts: 1 },
      payoutMultiplier: 0.75,
    },
    {
      id: 'gqa_5',
      weight: 12,
      tone: 'negative',
      text: {
        en: 'A sudden macro headline invalidated your short-term signal, shrinking performance bonuses.',
        vi: 'Tin tức vĩ mô bất ngờ làm lệch tín hiệu ngắn hạn, giảm đáng kể khoản thưởng hiệu suất.',
      },
      delta: { happiness: -4 },
      payoutMultiplier: 0.55,
    },
  ],

  // ===================== 6 SECRET MUTANT SIDE GIGS (5 OUTCOMES EACH) =====================
  mgig_pit_fighter: [
    {
      id: 'mpf_1',
      weight: 26,
      tone: 'positive',
      text: {
        en: 'You shattered a cyber-enhanced brawler in 12 seconds—high-roller bettors showered the ring in cash!',
        vi: 'Bạn hạ gục võ sĩ cơ khí trong 12 giây—giới tài phiệt cá cược tung tiền thưởng ngập sàn đấu!',
      },
      delta: { power: 45000, happiness: 6, threat: 4, sanity: -3 },
      payoutMultiplier: 1.55,
    },
    {
      id: 'mpf_2',
      weight: 24,
      tone: 'positive',
      text: {
        en: 'Dominant bio-kinetic strikes drew thunderous roars in the black-market arena.',
        vi: 'Những đòn năng lượng dị nhân áp đảo khiến đấu trường ngầm dậy sóng phấn khích.',
      },
      delta: { power: 28000, health: -3, threat: 3, sanity: -2 },
      payoutMultiplier: 1.25,
    },
    {
      id: 'mpf_3',
      weight: 22,
      tone: 'neutral',
      text: {
        en: 'A grueling three-round cage duel ended in your favor with solid underground winnings.',
        vi: 'Trận đấu lồng sắt 3 hiệp căng thẳng khép lại bằng chiến thắng cùng khoản tiền cược vững chắc.',
      },
      delta: { power: 18000, health: -6, threat: 2 },
      payoutMultiplier: 1.0,
    },
    {
      id: 'mpf_4',
      weight: 16,
      tone: 'negative',
      text: {
        en: 'An opponent’s shock baton scorched your ribs before you finished the bout.',
        vi: 'Đối thủ dùng dùi cui điện cao thế gây thương tích nhẹ trước khi bạn kết liễu trận đấu.',
      },
      delta: { power: 12000, health: -12, threat: 4, sanity: -4 },
      payoutMultiplier: 0.78,
    },
    {
      id: 'mpf_5',
      weight: 12,
      tone: 'crime',
      text: {
        en: 'Security drones raided the basement arena mid-bout—you tore through the cordon with half the pot!',
        vi: 'Drone an ninh tập kích đấu trường ngầm giữa trận—bạn phá vòng vây mang theo một nửa tiền thưởng!',
      },
      delta: { power: 22000, threat: 10, sanity: -5, karma: -6 },
      payoutMultiplier: 0.6,
    },
  ],
  mgig_shadow_enforcer: [
    {
      id: 'mse_1',
      weight: 26,
      tone: 'crime',
      text: {
        en: 'Rival cartels surrendered their vault keys the instant your dark aura shattered the steel doors.',
        vi: 'Băng đảng đối thủ lập tức giao nộp chìa khóa két sắt ngay khi hào quang dị nhân xé toạc cửa thép.',
      },
      delta: { power: 60000, threat: 5, karma: -8, sanity: -4 },
      payoutMultiplier: 1.5,
    },
    {
      id: 'mse_2',
      weight: 24,
      tone: 'crime',
      text: {
        en: 'You escorted a black-market shipment cleanly past mercenary roadblocks.',
        vi: 'Bạn hộ tống lô hàng ngầm vượt qua chốt chặn lính đánh thuê không một vết xước.',
      },
      delta: { power: 32000, threat: 4, karma: -5 },
      payoutMultiplier: 1.25,
    },
    {
      id: 'mse_3',
      weight: 22,
      tone: 'neutral',
      text: {
        en: 'Your mere presence settled a syndicate debt dispute within minutes.',
        vi: 'Chỉ riêng sự hiện diện của bạn đã giải quyết gọn vụ đòi nợ thế giới ngầm trong vài phút.',
      },
      delta: { power: 20000, threat: 3, karma: -4 },
      payoutMultiplier: 1.0,
    },
    {
      id: 'mse_4',
      weight: 16,
      tone: 'negative',
      text: {
        en: 'An ambush team fired sonic disruptors, bruising you before you scattered them.',
        vi: 'Đội phục kích bắn sóng âm gây choáng trước khi bạn quét sạch chúng.',
      },
      delta: { power: 15000, health: -10, threat: 7, sanity: -5 },
      payoutMultiplier: 0.8,
    },
    {
      id: 'mse_5',
      weight: 12,
      tone: 'crime',
      text: {
        en: 'Surveillance cameras caught your anomaly signature on the docks, spiking Global Threat!',
        vi: 'Camera an ninh bến cảng ghi lại dấu vết năng lượng dị nhân của bạn, đẩy Mức Truy nã lên cao!',
      },
      delta: { power: 25000, threat: 12, karma: -10, sanity: -6 },
      payoutMultiplier: 0.7,
    },
  ],
  mgig_psychic_espionage: [
    {
      id: 'mpe_1',
      weight: 26,
      tone: 'positive',
      text: {
        en: 'You extracted classified merger blueprints directly from a rival boardroom without leaving a trace!',
        vi: 'Bạn đọc trộm bản thiết kế sáp nhập tối mật ngay trong phòng họp kín mà không để lại dấu vết!',
      },
      delta: { power: 75000, smarts: 3, threat: 3, sanity: -4 },
      payoutMultiplier: 1.6,
    },
    {
      id: 'mpe_2',
      weight: 24,
      tone: 'positive',
      text: {
        en: 'Telepathic decryption unlocked encrypted trading keys for a high-paying shadow broker.',
        vi: 'Ngoại cảm giải mã khóa giao dịch tuyệt mật mang về thù lao hậu hĩnh từ nhà môi giới ngầm.',
      },
      delta: { power: 40000, smarts: 2, threat: 3, sanity: -3 },
      payoutMultiplier: 1.3,
    },
    {
      id: 'mpe_3',
      weight: 22,
      tone: 'neutral',
      text: {
        en: 'Silent mental reconnaissance gathered clean executive intelligence on schedule.',
        vi: 'Trinh sát tâm trí thầm lặng thu thập trọn vẹn hồ sơ mật đúng hạn.',
      },
      delta: { power: 24000, threat: 2, sanity: -2 },
      payoutMultiplier: 1.0,
    },
    {
      id: 'mpe_4',
      weight: 16,
      tone: 'negative',
      text: {
        en: 'A corporate target wore a neural dampener, causing sharp psychic feedback migraines.',
        vi: 'Mục tiêu đeo thiết bị chắn sóng thần kinh gây phản chấn đau đầu dữ dội.',
      },
      delta: { power: 15000, health: -6, sanity: -8, threat: 5 },
      payoutMultiplier: 0.72,
    },
    {
      id: 'mpe_5',
      weight: 12,
      tone: 'crime',
      text: {
        en: 'Counter-intelligence sensors flagged your psychic ping—escaping cost half your fee.',
        vi: 'Cảm biến phản gián phát hiện xung ngoại cảm—bạn phải rút gấp và mất nửa thù lao.',
      },
      delta: { power: 18000, threat: 9, sanity: -7 },
      payoutMultiplier: 0.55,
    },
  ],
  mgig_lab_extraction: [
    {
      id: 'mle_1',
      weight: 26,
      tone: 'milestone',
      text: {
        en: 'You freed two captive mutants from a black-site vault and absorbed a stray energy canister!',
        vi: 'Bạn giải cứu hai dị nhân bị giam cầm khỏi phòng thí nghiệm mật và hấp thụ lõi năng lượng!',
      },
      delta: { power: 160000, threat: 8, karma: 4, sanity: 4 },
      payoutMultiplier: 1.5,
    },
    {
      id: 'mle_2',
      weight: 24,
      tone: 'positive',
      text: {
        en: 'Surgical breach of a private biolab yielded clean extraction pay and rare serum vials.',
        vi: 'Đột nhập chớp nhoáng phòng thí nghiệm sinh học mang về tiền công cao và ống huyết thanh quý.',
      },
      delta: { power: 95000, health: 4, threat: 6 },
      payoutMultiplier: 1.25,
    },
    {
      id: 'mle_3',
      weight: 22,
      tone: 'neutral',
      text: {
        en: 'You smuggled a rogue geneticist out of lockdown through the subterranean tunnels.',
        vi: 'Bạn đưa nhà di truyền học đào thoát an toàn qua hệ thống đường hầm ngầm.',
      },
      delta: { power: 55000, threat: 5 },
      payoutMultiplier: 1.0,
    },
    {
      id: 'mle_4',
      weight: 16,
      tone: 'negative',
      text: {
        en: 'Automated laser turrets scorched your escape route during the lab breakout.',
        vi: 'Tháp pháo laser tự động bắn xối xả dọc hành lang khiến bạn bị thương nhẹ khi thoát thân.',
      },
      delta: { power: 40000, health: -12, threat: 10, sanity: -5 },
      payoutMultiplier: 0.8,
    },
    {
      id: 'mle_5',
      weight: 12,
      tone: 'crime',
      text: {
        en: 'Containment alarms locked down the sector—you blasted through reinforced concrete, drawing military attention!',
        vi: 'Báo động phong tỏa kích hoạt—bạn phá tung tường bê tông cốt thép thoát ra, làm quân đội chú ý mạnh!',
      },
      delta: { power: 85000, health: -8, threat: 14, sanity: -6 },
      payoutMultiplier: 0.65,
    },
  ],
  mgig_relic_hunter: [
    {
      id: 'mrh_1',
      weight: 26,
      tone: 'milestone',
      text: {
        en: 'You unearthed a meteorite anomaly shard pulsing with pure resonance—massive Power surge!',
        vi: 'Bạn khai quật mảnh thiên thạch dị thường rực sáng năng lượng—Sức mạnh tăng vọt!',
      },
      delta: { power: 260000, happiness: 6, threat: 4, sanity: -3 },
      payoutMultiplier: 1.6,
    },
    {
      id: 'mrh_2',
      weight: 24,
      tone: 'positive',
      text: {
        en: 'An underground collector paid millions for an inert crystalline artifact you recovered.',
        vi: 'Nhà sưu tập ngầm chi đậm mua lại cổ vật tinh thể dị thường bạn vừa thu hồi.',
      },
      delta: { power: 120000, smarts: 2, threat: 3 },
      payoutMultiplier: 1.35,
    },
    {
      id: 'mrh_3',
      weight: 22,
      tone: 'neutral',
      text: {
        en: 'Scouring an abandoned reactor zone turned up minor anomaly alloys.',
        vi: 'Thăm dò khu lò phản ứng bỏ hoang thu về một số hợp kim dị thường giá trị.',
      },
      delta: { power: 70000, threat: 2 },
      payoutMultiplier: 1.0,
    },
    {
      id: 'mrh_4',
      weight: 16,
      tone: 'negative',
      text: {
        en: 'Unstable radiation from the relic burned your nerves and rattled your sanity.',
        vi: 'Bức xạ bất ổn từ cổ vật thiêu đốt thần kinh và làm rung chuyển sự tỉnh táo.',
      },
      delta: { power: 90000, health: -10, sanity: -10, threat: 4 },
      payoutMultiplier: 0.85,
    },
    {
      id: 'mrh_5',
      weight: 12,
      tone: 'crime',
      text: {
        en: 'Rival mercenaries ambushed the dig site—you seized the shard but triggered satellite tracking.',
        vi: 'Lính đánh thuê phục kích bãi khai quật—bạn cướp mảnh dị vật nhưng bị vệ tinh khóa vị trí.',
      },
      delta: { power: 110000, health: -6, threat: 11, sanity: -5 },
      payoutMultiplier: 0.7,
    },
  ],
  mgig_cult_leader: [
    {
      id: 'mcl_1',
      weight: 26,
      tone: 'milestone',
      text: {
        en: 'Thousands of devoted zealots tithed their fortunes and channeled radiant soul devotion to you!',
        vi: 'Hàng nghìn tín đồ cuồng tín dâng hiến tài sản và truyền năng lượng linh hồn mạnh mẽ cho bạn!',
      },
      delta: { power: 420000, happiness: 8, threat: 9, sanity: -8, karma: -12 },
      payoutMultiplier: 1.7,
    },
    {
      id: 'mcl_2',
      weight: 24,
      tone: 'crime',
      text: {
        en: 'Your midnight sermon hypnotized wealthy donors into funding your subterranean sanctuary.',
        vi: 'Bài thuyết giảng lúc nửa đêm thôi miên giới thượng lưu rót vốn xây thánh địa ngầm.',
      },
      delta: { power: 220000, threat: 7, sanity: -6, karma: -10 },
      payoutMultiplier: 1.35,
    },
    {
      id: 'mcl_3',
      weight: 22,
      tone: 'neutral',
      text: {
        en: 'Quiet nocturnal rituals expanded your secret following and brought steady offerings.',
        vi: 'Các nghi thức kín đáo giúp mở rộng giáo phái và mang về lễ vật đều đặn.',
      },
      delta: { power: 130000, threat: 5, sanity: -4, karma: -6 },
      payoutMultiplier: 1.0,
    },
    {
      id: 'mcl_4',
      weight: 16,
      tone: 'negative',
      text: {
        en: 'A whistleblower leaked ritual footage online, causing intelligence agencies to escalate alerts.',
        vi: 'Một kẻ phản bội tung video nghi thức lên mạng khiến cơ quan tình báo nâng mức báo động.',
      },
      delta: { power: 90000, threat: 14, sanity: -7, karma: -8 },
      payoutMultiplier: 0.75,
    },
    {
      id: 'mcl_5',
      weight: 12,
      tone: 'crime',
      text: {
        en: 'Zealous whispers echoed endlessly inside your skull—Power surged while Sanity cracked.',
        vi: 'Tiếng cầu nguyện cuồng loạn vang vọng không dứt trong tâm trí—Sức mạnh tăng vọt nhưng Tỉnh táo rạn nứt.',
      },
      delta: { power: 310000, threat: 11, sanity: -14, karma: -12 },
      payoutMultiplier: 0.9,
    },
  ],
};

export function pickWeightedOutcome(
  poolKey: string,
  rng = Math.random
): RandomActionOutcome {
  const pool = ACTION_OUTCOME_POOLS[poolKey];
  if (!pool || pool.length === 0) {
    return {
      id: 'fallback',
      weight: 1,
      tone: 'neutral',
      text: { en: 'Action completed.', vi: 'Hoàn thành hành động.' },
      delta: {},
    };
  }
  const total = pool.reduce((sum, o) => sum + o.weight, 0);
  let r = rng() * total;
  for (const item of pool) {
    r -= item.weight;
    if (r <= 0) return item;
  }
  return pool[pool.length - 1];
}
