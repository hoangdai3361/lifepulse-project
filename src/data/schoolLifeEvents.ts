import type { MultiStageEventSpec } from '../types';

/**
 * Student & School Life Multi-Stage Branching Event Pack (13 Complete Core Trees + 1 Delayed Arc).
 * Covers Primary School (6-10), Secondary School (11-14), High School (15-17), and University (18+).
 * All currency amounts are stored strictly as base USD values or {usd:AMOUNT} tokens
 * so Vietnamese mode automatically formats them in VND (1 USD = 25,000 VND).
 */
export const SCHOOL_GYM_BULLY_EVENT_ID = 'school_gym_bully_event';

export const SCHOOL_LIFE_EVENTS: MultiStageEventSpec[] = [
  // ==================== PRIMARY SCHOOL (AGES 6-10) — 3 TREES ====================
  {
    id: 'school_primary_report_card',
    category: 'school_life',
    icon: 'classroomReportCard',
    title: {
      en: 'Forgotten Homework & Report Card',
      vi: 'Sổ Liên Lạc & Quên Bài Tập',
    },
    minAge: 6,
    maxAge: 10,
    totalStages: 2,
    entryNodeId: 'stage1',
    requiredSchoolBand: 'primary',
    requiresLivingParent: true,
    nodes: {
      stage1: {
        id: 'stage1',
        stageNumber: 1,
        prompt: {
          en: 'Your homeroom teacher at {school} hands back your midterm report card with a red note about two unfinished workbooks. A parent signature is required by tomorrow morning.',
          vi: 'Giáo viên chủ nhiệm tại {school} trả lại sổ liên lạc giữa kỳ kèm lời phê mực đỏ vì hai lần quên làm bài tập về nhà. Sáng mai bạn phải nộp lại có chữ ký của phụ huynh.',
        },
        choices: [
          {
            id: 'confess_parents',
            label: {
              en: 'Show the report card honestly to {parent} tonight',
              vi: 'Thẳng thắn đưa sổ liên lạc cho {parent} ký vào tối nay',
            },
            qualificationTag: 'high_karma',
            outcomes: [
              {
                weight: 70,
                modifiers: { karmaHigh: 20 },
                text: {
                  en: '{parent} looks stern at first, then appreciates your honesty and sits down to help you review the missed exercises.',
                  vi: '{parent} ban đầu tỏ ra nghiêm khắc, nhưng sau đó trân trọng sự trung thực của bạn và ngồi kèm bạn làm lại các bài tập còn thiếu.',
                },
                effects: { smarts: 3, karma: 4, happiness: 2 },
                parentRelDelta: 6,
                nextNodeId: 'stage2_honest',
              },
              {
                weight: 30,
                text: {
                  en: '{parent} delivers a strict lecture and cuts your weekend screen time in half until the workbook is complete.',
                  vi: '{parent} nghiêm khắc nhắc nhở và cắt giảm một nửa thời gian giải trí cuối tuần cho đến khi bạn hoàn thành toàn bộ bài tập.',
                },
                effects: { happiness: -3, smarts: 2, karma: 2 },
                parentRelDelta: -2,
                nextNodeId: 'stage2_honest',
              },
            ],
          },
          {
            id: 'finish_first_then_tell',
            label: {
              en: 'Complete every missed page neatly before showing {parent}',
              vi: 'Hoàn thành sạch đẹp toàn bộ bài còn thiếu trước khi trình {parent}',
            },
            qualificationTag: 'high_smarts',
            outcomes: [
              {
                weight: 80,
                modifiers: { smartsHigh: 25 },
                text: {
                  en: 'You stay focused after school and finish every worksheet carefully before placing both the workbook and report card on the dining table.',
                  vi: 'Bạn tập trung làm xong toàn bộ bài tập ngay sau giờ học rồi đặt cả vở lẫn sổ liên lạc ngay ngắn lên bàn ăn.',
                },
                effects: { smarts: 4, karma: 3, stress: 3 },
                parentRelDelta: 8,
                nextNodeId: 'stage2_honest',
              },
              {
                weight: 20,
                text: {
                  en: 'You rush through the pages and make several careless errors, though {parent} acknowledges the effort.',
                  vi: 'Bạn làm hơi vội nên còn vài lỗi nhỏ, nhưng {parent} vẫn ghi nhận tinh thần tự giác của bạn.',
                },
                effects: { smarts: 2, stress: 4 },
                parentRelDelta: 3,
                nextNodeId: 'stage2_honest',
              },
            ],
          },
          {
            id: 'forge_signature',
            label: {
              en: 'Attempt to imitate {parent}’s signature in the back of the bus',
              vi: 'Tự tập bắt chước chữ ký của {parent} để khỏi bị mắng',
            },
            outcomes: [
              {
                weight: 35,
                text: {
                  en: 'The teacher barely glances at the signature line, though the knot in your stomach lasts all week.',
                  vi: 'Cô giáo chỉ lướt qua dòng chữ ký mà không nghi ngờ, nhưng bạn mang cảm giác bất an suốt cả tuần.',
                },
                effects: { karma: -5, stress: 6 },
                nextNodeId: 'stage2_forged',
              },
              {
                weight: 65,
                text: {
                  en: 'Your homeroom teacher immediately notices the shaky handwriting and phones {parent} before recess.',
                  vi: 'Giáo viên chủ nhiệm nhận ra ngay nét chữ run rẩy bất thường và gọi điện trao đổi thẳng với {parent} trước giờ ra chơi.',
                },
                effects: { karma: -8, happiness: -6, stress: 8 },
                parentRelDelta: -10,
                gpaDelta: -0.2,
                nextNodeId: 'stage2_forged',
              },
            ],
          },
        ],
      },
      stage2_honest: {
        id: 'stage2_honest',
        stageNumber: 2,
        prompt: {
          en: 'The following morning, your teacher checks your signed report card and asks whether you want to join the after-school study table for the next two weeks.',
          vi: 'Sáng hôm sau, cô giáo kiểm tra sổ liên lạc đã ký và hỏi bạn có muốn tham gia nhóm ôn tập sau giờ học trong hai tuần tới không.',
        },
        choices: [
          {
            id: 'join_study_table',
            label: {
              en: 'Join the after-school study table consistently',
              vi: 'Tham gia đầy đủ nhóm ôn tập sau giờ học',
            },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'Two weeks of structured review sharpen your fundamentals and raise your standing in class.',
                  vi: 'Hai tuần ôn tập bài bản giúp bạn củng cố kiến thức nền tảng và cải thiện rõ rệt kết quả học tập.',
                },
                effects: { smarts: 4, happiness: 3, karma: 2 },
                gpaDelta: 0.25,
                tone: 'positive',
              },
            ],
          },
          {
            id: 'study_home_checklist',
            label: {
              en: 'Keep a daily homework checklist at home instead',
              vi: 'Tự lập bảng kiểm tra bài tập hằng ngày tại nhà',
            },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'Your daily checklist keeps every assignment on schedule for the rest of the semester.',
                  vi: 'Bảng theo dõi bài tập hằng ngày giúp bạn hoàn thành đúng hạn mọi môn học trong phần còn lại của học kỳ.',
                },
                effects: { smarts: 2, happiness: 4 },
                gpaDelta: 0.15,
                tone: 'positive',
              },
            ],
          },
        ],
      },
      stage2_forged: {
        id: 'stage2_forged',
        stageNumber: 2,
        prompt: {
          en: 'A quiet classroom reflection period is assigned after class. You have a chance to reset your attitude before final marks are locked in.',
          vi: 'Sau giờ học, bạn phải ở lại lớp viết bản tự kiểm điểm. Đây là cơ hội để bạn chấn chỉnh thái độ trước khi chốt điểm cuối kỳ.',
        },
        choices: [
          {
            id: 'apologize_sincerely',
            label: {
              en: 'Write a sincere apology and submit extra practice sheets',
              vi: 'Viết bản kiểm điểm chân thành và làm thêm bài tập bổ sung',
            },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'Your teacher notes your genuine turnaround and restores your conduct standing before term end.',
                  vi: 'Giáo viên ghi nhận sự sửa sai nghiêm túc của bạn và khôi phục đánh giá hạnh kiểm trước khi kết thúc học kỳ.',
                },
                effects: { karma: 4, smarts: 2, stress: -4 },
                parentRelDelta: 4,
                gpaDelta: 0.1,
                tone: 'neutral',
              },
            ],
          },
          {
            id: 'brush_it_off',
            label: {
              en: 'Finish the minimum required lines and hurry home',
              vi: 'Viết cho đủ dòng quy định rồi nhanh chóng ra về',
            },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'The incident fades, though your teacher remains cautious about your classroom discipline.',
                  vi: 'Sự việc dần lắng xuống, nhưng giáo viên vẫn giữ thái độ dè dặt với tính kỷ luật của bạn.',
                },
                effects: { happiness: -2, karma: -2 },
                gpaDelta: -0.1,
                tone: 'negative',
              },
            ],
          },
        ],
      },
    },
  },

  {
    id: 'school_primary_talent_day',
    category: 'school_life',
    icon: 'academicOlympiad',
    title: {
      en: 'School Sports Day & Talent Contest',
      vi: 'Hội Khỏe & Cuộc Thi Năng Khiếu',
    },
    minAge: 6,
    maxAge: 10,
    totalStages: 2,
    entryNodeId: 'stage1',
    requiredSchoolBand: 'primary',
    requiresLivingParent: true,
    nodes: {
      stage1: {
        id: 'stage1',
        stageNumber: 1,
        prompt: {
          en: '{school} is hosting its annual Sports Day and Student Talent Showcase. Your class still needs a representative, and {parent} offered to attend the finals.',
          vi: '{school} tổ chức Hội khỏe Phù Đổng và Cuộc thi Năng khiếu thường niên. Lớp bạn vẫn thiếu đại diện thi đấu và {parent} hứa sẽ đến cổ vũ vòng chung kết.',
        },
        choices: [
          {
            id: 'enter_track_relay',
            label: {
              en: 'Train for the 100-meter sprint and relay race',
              vi: 'Đăng ký luyện tập cho nội dung chạy tiếp sức',
            },
            qualificationTag: 'high_health',
            outcomes: [
              {
                weight: 70,
                modifiers: { healthHigh: 30, martialArtsBonus: 20 },
                text: {
                  en: 'Your steady morning warm-ups pay off—you qualify cleanly for the schoolwide championship heat.',
                  vi: 'Những buổi khởi động nghiêm túc mỗi sáng mang lại kết quả: bạn xuất sắc vượt qua vòng loại để vào chung kết toàn trường.',
                },
                effects: { health: 4, happiness: 5 },
                nextNodeId: 'stage2_finals',
              },
              {
                weight: 30,
                text: {
                  en: 'You stumble briefly during practice but recover quickly enough to earn a reserve spot in the final race.',
                  vi: 'Bạn hơi vấp nhịp lúc chạy thử nhưng kịp giữ thăng bằng để giành suất thi đấu ở vòng chung kết.',
                },
                effects: { health: 2, stress: 2 },
                nextNodeId: 'stage2_finals',
              },
            ],
          },
          {
            id: 'enter_art_music',
            label: {
              en: 'Prepare a drawing and recitation piece for the talent stage',
              vi: 'Chuẩn bị tiết mục vẽ tranh và kể chuyện năng khiếu',
            },
            qualificationTag: 'high_smarts',
            outcomes: [
              {
                weight: 75,
                modifiers: { smartsHigh: 25 },
                text: {
                  en: 'The judges admire your composure and clear storytelling during auditions, advancing you to the main assembly hall.',
                  vi: 'Ban giám khảo đánh giá cao sự tự tin và bố cục mạch lạc của bạn ở vòng sơ loại, chọn bạn vào biểu diễn tại hội trường chính.',
                },
                effects: { smarts: 3, happiness: 5 },
                nextNodeId: 'stage2_finals',
              },
              {
                weight: 25,
                text: {
                  en: 'Stage nerves make your voice tremble at first, yet your teacher encourages you into the showcase lineup.',
                  vi: 'Hơi hồi hộp nên giọng bạn ban đầu còn nhỏ, nhưng giáo viên động viên và vẫn xếp bạn vào danh sách trình diễn.',
                },
                effects: { smarts: 2, stress: 3 },
                nextNodeId: 'stage2_finals',
              },
            ],
          },
          {
            id: 'cheer_sidelines',
            label: {
              en: 'Volunteer as the class logistics and banner coordinator',
              vi: 'Nhận nhiệm vụ hậu cần và chuẩn bị cổ vũ cho lớp',
            },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'You organize water bottles and handmade class banners, earning warm thanks from classmates and teachers alike.',
                  vi: 'Bạn chuẩn bị nước uống và băng rôn cổ vũ chu đáo, nhận được nhiều lời cảm ơn từ bạn bè và thầy cô.',
                },
                effects: { happiness: 4, karma: 4 },
                extracurricularDelta: 6,
                popularityDelta: 4,
                tone: 'positive',
              },
            ],
          },
        ],
      },
      stage2_finals: {
        id: 'stage2_finals',
        stageNumber: 2,
        prompt: {
          en: 'The assembly courtyard is packed with students and families. Right before your turn, a nervous teammate asks to switch order because they forgot part of their preparation.',
          vi: 'Sân trường chật kín học sinh và phụ huynh. Ngay trước lượt thi, một người bạn cùng đội quá lo lắng nên xin đổi thứ tự vì chưa sẵn sàng.',
        },
        choices: [
          {
            id: 'step_up_first',
            label: {
              en: 'Calm your teammate and take the opening slot yourself',
              vi: 'Trấn an bạn và chủ động nhận thi mở màn trước',
            },
            outcomes: [
              {
                weight: 75,
                modifiers: { healthHigh: 15, smartsHigh: 15, karmaHigh: 15 },
                text: {
                  en: 'Your steady opening performance sets the tone for the entire team and wins the Primary Honor Ribbon along with a {usd:40} merit book voucher.',
                  vi: 'Màn mở đầu vững vàng của bạn tạo đà cho cả đội, giành giải thưởng Danh dự Tiểu học cùng phiếu sách khuyến học trị giá {usd:40}.',
                },
                effects: { happiness: 8, karma: 5, cash: 40 },
                gpaDelta: 0.15,
                extracurricularDelta: 10,
                popularityDelta: 7,
                setPrimaryHonorRoll: true,
                parentRelDelta: 6,
                tone: 'milestone',
              },
              {
                weight: 25,
                text: {
                  en: 'You finish just shy of the podium, yet your sportsmanship draws sustained applause from the faculty.',
                  vi: 'Bạn chỉ thiếu một chút để bước lên bục cao nhất, nhưng tinh thần đồng đội của bạn nhận được tràng pháo tay nồng nhiệt từ thầy cô.',
                },
                effects: { happiness: 5, karma: 4 },
                extracurricularDelta: 6,
                parentRelDelta: 4,
                tone: 'positive',
              },
            ],
          },
          {
            id: 'stick_to_plan',
            label: {
              en: 'Keep the original order to protect your own focus',
              vi: 'Giữ nguyên thứ tự ban đầu để đảm bảo sự tập trung của mình',
            },
            outcomes: [
              {
                weight: 70,
                modifiers: { smartsHigh: 15, healthHigh: 15 },
                text: {
                  en: 'You deliver a disciplined, well-paced performance and bring home a second-place certificate.',
                  vi: 'Bạn hoàn thành phần thi đúng chiến thuật đã tập và mang về giấy khen giải Nhì.',
                },
                effects: { happiness: 6, smarts: 2 },
                gpaDelta: 0.1,
                extracurricularDelta: 8,
                parentRelDelta: 4,
                tone: 'positive',
              },
              {
                weight: 30,
                text: {
                  en: 'Your teammate falters under pressure, leaving the class slightly behind in the overall tally.',
                  vi: 'Bạn cùng đội bị áp lực nên làm chưa trọn vẹn, khiến điểm tổng của lớp tụt lại đôi chút.',
                },
                effects: { happiness: -2, stress: 2 },
                tone: 'neutral',
              },
            ],
          },
        ],
      },
    },
  },

  {
    id: 'school_primary_deskmate',
    category: 'school_life',
    icon: 'schoolDrama',
    title: {
      en: 'Classroom Deskmate Squabble',
      vi: 'Xích Mích Với Bạn Cùng Bàn',
    },
    minAge: 6,
    maxAge: 10,
    totalStages: 2,
    entryNodeId: 'stage1',
    requiredSchoolBand: 'primary',
    nodes: {
      stage1: {
        id: 'stage1',
        stageNumber: 1,
        prompt: {
          en: 'Your deskmate accidentally spills ink across your neat notebook margin during class and insists your elbow crossed the desk divider line first.',
          vi: 'Bạn cùng bàn vô tình làm đổ mực lem sang trang vở viết nắn nót của bạn trong giờ học rồi lại cho rằng khuỷu tay bạn lấn sang phần bàn của họ trước.',
        },
        choices: [
          {
            id: 'share_blotting_paper',
            label: {
              en: 'Stay calm, blot the ink together, and split the desk neatly',
              vi: 'Giữ bình tĩnh, cùng thấm vết mực và thống nhất lại chỗ ngồi gọn gàng',
            },
            qualificationTag: 'high_karma',
            outcomes: [
              {
                weight: 80,
                modifiers: { karmaHigh: 20 },
                text: {
                  en: 'Your calm reaction disarms the tension immediately. Your deskmate apologizes and offers a fresh spare notebook from their satchel.',
                  vi: 'Cách ứng xử điềm tĩnh của bạn lập tức xoa dịu căng thẳng. Bạn cùng bàn xin lỗi và lấy tặng bạn một quyển vở mới dự phòng trong cặp.',
                },
                effects: { happiness: 4, karma: 5 },
                nextNodeId: 'stage2_bond',
              },
              {
                weight: 20,
                text: {
                  en: 'Your deskmate mutters an awkward apology while wiping the desk before the bell rings.',
                  vi: 'Bạn cùng bàn lúng túng xin lỗi và cùng lau sạch mặt bàn trước khi trống báo hết tiết.',
                },
                effects: { karma: 3 },
                nextNodeId: 'stage2_bond',
              },
            ],
          },
          {
            id: 'argue_loudly',
            label: {
              en: 'Draw a firm chalk line and argue until the teacher intervenes',
              vi: 'Kẻ ranh giới rõ ràng và tranh luận gay gắt đến khi cô giáo nhắc nhở',
            },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'The teacher separates both of you for the afternoon, and a chilly rivalry settles between your desks.',
                  vi: 'Giáo viên phải tách chỗ ngồi cả hai suốt buổi chiều, và bầu không khí đối đầu âm ỉ hình thành giữa hai người.',
                },
                effects: { happiness: -4, karma: -3, stress: 4 },
                nextNodeId: 'stage2_rival',
              },
            ],
          },
          {
            id: 'report_quietly',
            label: {
              en: 'Raise your hand quietly and ask the teacher for a spare sheet',
              vi: 'Giơ tay nhẹ nhàng xin giáo viên tờ giấy mới để chép lại bài',
            },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'The teacher praises your composure and seats you beside the window where you can focus cleanly.',
                  vi: 'Giáo viên khen ngợi sự điềm đạm của bạn và chuyển bạn sang bàn gần cửa sổ để dễ tập trung.',
                },
                effects: { smarts: 2, karma: 2 },
                gpaDelta: 0.1,
                tone: 'positive',
              },
            ],
          },
        ],
      },
      stage2_bond: {
        id: 'stage2_bond',
        stageNumber: 2,
        prompt: {
          en: 'At lunch, your deskmate invites you to trade snacks and walk home along the same neighborhood street together.',
          vi: 'Đến giờ nghỉ trưa, bạn cùng bàn rủ bạn chia sẻ đồ ăn nhẹ và cùng đi bộ về nhà trên cùng con đường.',
        },
        choices: [
          {
            id: 'become_best_friends',
            label: {
              en: 'Accept warmly and become dependable study partners',
              vi: 'Vui vẻ đồng ý và trở thành đôi bạn thân cùng tiến',
            },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'A small classroom mishap turns into a lasting childhood best friendship that brightens every school year.',
                  vi: 'Một sự cố nhỏ trên bàn học lại khởi đầu cho tình bạn thân thiết gắn bó suốt những năm tháng tuổi thơ.',
                },
                effects: { happiness: 8, smarts: 2, karma: 3 },
                addBestFriend: true,
                tone: 'milestone',
              },
            ],
          },
          {
            id: 'stay_polite_acquaintance',
            label: {
              en: 'Keep things polite and focus on reading during lunch',
              vi: 'Giữ mối quan hệ lịch sự và dành giờ nghỉ để đọc sách',
            },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'You maintain a peaceful classroom partnership without distractions.',
                  vi: 'Bạn duy trì sự hòa nhã cần thiết trong lớp mà vẫn giữ nhịp học ổn định.',
                },
                effects: { smarts: 3, happiness: 2 },
                tone: 'positive',
              },
            ],
          },
        ],
      },
      stage2_rival: {
        id: 'stage2_rival',
        stageNumber: 2,
        prompt: {
          en: 'Before the weekly spelling quiz, your former deskmate boasts they will outscore you on every test this term.',
          vi: 'Trước giờ kiểm tra chính tả cuối tuần, bạn cùng bàn cũ tuyên bố sẽ đạt điểm cao hơn bạn trong mọi bài kiểm tra học kỳ này.',
        },
        choices: [
          {
            id: 'accept_academic_rivalry',
            label: {
              en: 'Accept the challenge and outstudy them cleanly',
              vi: 'Chấp nhận lời thách đấu và vượt qua họ bằng điểm số thực lực',
            },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'A sharp academic rivalry takes root, pushing your test preparation to a higher level.',
                  vi: 'Một cuộc cạnh tranh học tập rõ rệt hình thành, thúc đẩy bạn ôn bài nghiêm túc hơn trước rất nhiều.',
                },
                effects: { smarts: 4, stress: 3 },
                gpaDelta: 0.15,
                addSchoolRival: true,
                tone: 'neutral',
              },
            ],
          },
          {
            id: 'offer_peace_treaty',
            label: {
              en: 'Extend a handshake and call a truce before the quiz',
              vi: 'Chủ động bắt tay giảng hòa trước khi bắt đầu giờ kiểm tra',
            },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'The tension eases, leaving both of you focused on the exam sheet instead of each other.',
                  vi: 'Căng thẳng lắng dịu, cả hai tập trung hoàn toàn vào bài kiểm tra thay vì tranh cãi.',
                },
                effects: { karma: 3, happiness: 3, stress: -3 },
                tone: 'positive',
              },
            ],
          },
        ],
      },
    },
  },

  // ==================== SECONDARY / MIDDLE SCHOOL (AGES 11-14) — 3 TREES ====================
  {
    id: 'school_secondary_olympiad',
    category: 'school_life',
    icon: 'academicOlympiad',
    title: {
      en: 'Honors & Academic Olympiad Squad',
      vi: 'Tuyển Chọn Đội Tuyển Học Sinh Giỏi',
    },
    minAge: 11,
    maxAge: 14,
    totalStages: 3,
    entryNodeId: 'stage1',
    requiredSchoolBand: 'secondary',
    nodes: {
      stage1: {
        id: 'stage1',
        stageNumber: 1,
        prompt: {
          en: 'The academic department at {school} invites top students to try out for the regional Olympiad squad. Training runs four evenings a week and requires specialized prep workbooks costing {usd:60}.',
          vi: 'Tổ chuyên môn tại {school} mời các học sinh khá giỏi dự tuyển vào đội tuyển Học sinh Giỏi cấp quận. Lịch bồi dưỡng kéo dài bốn buổi tối mỗi tuần và cần bộ tài liệu ôn luyện trị giá {usd:60}.',
        },
        choices: [
          {
            id: 'commit_full_prep',
            label: {
              en: 'Purchase the prep workbooks and commit to evening training',
              vi: 'Mua trọn bộ tài liệu ôn luyện và tham gia bồi dưỡng đầy đủ',
            },
            costUsd: 60,
            qualificationTag: 'high_smarts',
            outcomes: [
              {
                weight: 80,
                modifiers: { smartsHigh: 25 },
                text: {
                  en: 'Your problem-solving speed climbs noticeably, securing a starting seat on the school Olympiad roster.',
                  vi: 'Tốc độ tư duy giải đề của bạn tiến bộ rõ rệt, giành được suất chính thức trong đội tuyển của trường.',
                },
                effects: { cash: -60, smarts: 5, stress: 5 },
                nextNodeId: 'stage2_training',
              },
              {
                weight: 20,
                text: {
                  en: 'The diagnostic test is grueling, yet your structured solutions earn you the final seat on the roster.',
                  vi: 'Đề tuyển chọn khá hóc búa, nhưng cách trình bày chặt chẽ giúp bạn giành suất cuối cùng vào đội tuyển.',
                },
                effects: { cash: -60, smarts: 3, stress: 7 },
                nextNodeId: 'stage2_training',
              },
            ],
          },
          {
            id: 'borrow_library_notes',
            label: {
              en: 'Self-study with borrowed senior notebooks from the school library',
              vi: 'Tự ôn tập bằng tài liệu mượn của các anh chị khóa trước ở thư viện',
            },
            outcomes: [
              {
                weight: 65,
                modifiers: { smartsHigh: 25 },
                text: {
                  en: 'Studying past competition papers at the library works—you pass the screening round without extra spending.',
                  vi: 'Việc tự nghiên cứu bộ đề các năm trước ở thư viện phát huy hiệu quả: bạn vượt qua vòng loại mà không tốn thêm chi phí.',
                },
                effects: { smarts: 4, stress: 4 },
                nextNodeId: 'stage2_training',
              },
              {
                weight: 35,
                text: {
                  en: 'You narrowly miss the main squad cutoff, though the preparation still sharpens your regular coursework.',
                  vi: 'Bạn chỉ thiếu nửa điểm để vào đội chính thức, nhưng quá trình ôn tập vẫn giúp điểm môn chính tăng đáng kể.',
                },
                effects: { smarts: 3, happiness: -2 },
                gpaDelta: 0.15,
                tone: 'neutral',
              },
            ],
          },
          {
            id: 'decline_olympiad',
            label: {
              en: 'Decline to preserve balanced sleep and regular class grades',
              vi: 'Từ chối để giữ nhịp sinh hoạt cân bằng và tập trung môn học chính',
            },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'You protect your health and keep steady grades across every subject without burning out.',
                  vi: 'Bạn giữ gìn tốt sức khỏe và duy trì điểm số đồng đều ở tất cả các môn mà không bị quá tải.',
                },
                effects: { health: 3, happiness: 3, stress: -4 },
                gpaDelta: 0.1,
                tone: 'positive',
              },
            ],
          },
        ],
      },
      stage2_training: {
        id: 'stage2_training',
        stageNumber: 2,
        prompt: {
          en: 'One week before the regional Olympiad, fatigue sets in while your other class quizzes pile up. Your coach offers an intensive mock-exam weekend.',
          vi: 'Một tuần trước kỳ thi Học sinh Giỏi cấp khu vực, áp lực bài vở các môn khác dồn lên khiến bạn khá mệt mỏi. Giáo viên bồi dưỡng mở thêm buổi thi thử cường độ cao cuối tuần.',
        },
        choices: [
          {
            id: 'attend_mock_exam',
            label: {
              en: 'Complete the full mock exam and dissect every mistake',
              vi: 'Tham gia đầy đủ kỳ thi thử và phân tích kỹ từng lỗi sai',
            },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'The mock paper uncovers two subtle theorem traps you would have missed on exam day.',
                  vi: 'Đề thi thử giúp bạn phát hiện hai dạng bẫy lập luận tinh vi mà nếu không thử trước bạn rất dễ mắc phải.',
                },
                effects: { smarts: 4, stress: 5, health: -2 },
                nextNodeId: 'stage3_exam',
              },
            ],
          },
          {
            id: 'rest_and_consolidate',
            label: {
              en: 'Prioritize eight hours of sleep and light formula review',
              vi: 'Ưu tiên ngủ đủ giấc và chỉ hệ thống lại các công thức cốt lõi',
            },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'You arrive at the examination hall clear-headed and calm, ready to think methodically.',
                  vi: 'Bạn bước vào phòng thi với tinh thần tỉnh táo, bình tĩnh và sẵn sàng phân tích đề bài mạch lạc.',
                },
                effects: { health: 3, stress: -4, smarts: 2 },
                nextNodeId: 'stage3_exam',
              },
            ],
          },
        ],
      },
      stage3_exam: {
        id: 'stage3_exam',
        stageNumber: 3,
        prompt: {
          en: 'Thirty minutes remain in the Olympiad exam. The final high-value problem requires either a daring original proof or double-checking your earlier four answers.',
          vi: 'Chỉ còn ba mươi phút làm bài thi Học sinh Giỏi. Câu cuối chiếm điểm cao nhất đòi hỏi bạn chọn giữa việc theo đuổi một hướng chứng minh mới hoặc rà soát kỹ bốn câu đầu.',
        },
        choices: [
          {
            id: 'attempt_original_proof',
            label: {
              en: 'Tackle the final bonus problem with a structured proof',
              vi: 'Tập trung chinh phục câu khó cuối cùng bằng lập luận chặt chẽ',
            },
            qualificationTag: 'high_smarts',
            outcomes: [
              {
                weight: 65,
                modifiers: { smartsHigh: 30 },
                text: {
                  en: 'Your proof holds completely! You earn First Prize at the regional Olympiad along with a {usd:180} academic merit award.',
                  vi: 'Lời giải của bạn hoàn toàn chính xác! Bạn xuất sắc giành Giải Nhất kỳ thi Học sinh Giỏi cùng phần thưởng khuyến học {usd:180}.',
                },
                effects: { smarts: 6, happiness: 10, cash: 180, stress: -5 },
                gpaDelta: 0.35,
                extracurricularDelta: 15,
                parentRelDelta: 8,
                popularityDelta: 8,
                tone: 'milestone',
              },
              {
                weight: 35,
                text: {
                  en: 'Time expires midway through the last proof, yet your partial credit still secures Third Prize and a {usd:75} commendation.',
                  vi: 'Hết giờ ngay giữa bước chứng minh cuối, nhưng điểm thành phần vẫn giúp bạn đoạt Giải Ba cùng phần thưởng {usd:75}.',
                },
                effects: { smarts: 4, happiness: 5, cash: 75 },
                gpaDelta: 0.2,
                extracurricularDelta: 10,
                parentRelDelta: 4,
                tone: 'positive',
              },
            ],
          },
          {
            id: 'verify_earlier_answers',
            label: {
              en: 'Audit your first four solutions to guarantee zero careless errors',
              vi: 'Rà soát toàn bộ bốn câu đầu để đảm bảo không mất điểm đáng tiếc',
            },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'You catch a sign error in Question 2 and secure a solid Second Prize with a {usd:120} scholastic stipend.',
                  vi: 'Bạn kịp sửa một lỗi dấu ở Câu 2 và vững vàng đoạt Giải Nhì kèm học bổng khuyến khích {usd:120}.',
                },
                effects: { smarts: 4, happiness: 7, cash: 120, stress: -4 },
                gpaDelta: 0.25,
                extracurricularDelta: 12,
                parentRelDelta: 6,
                tone: 'positive',
              },
            ],
          },
        ],
      },
    },
  },

  {
    id: 'school_secondary_false_accusation',
    category: 'school_life',
    icon: 'classroomReportCard',
    title: {
      en: 'Falsely Accused of Classroom Theft',
      vi: 'Bị Đổ Oan Mất Đồ Trong Lớp',
    },
    minAge: 11,
    maxAge: 14,
    totalStages: 2,
    entryNodeId: 'stage1',
    requiredSchoolBand: 'secondary',
    requiresLivingParent: true,
    nodes: {
      stage1: {
        id: 'stage1',
        stageNumber: 1,
        prompt: {
          en: 'After physical education period at {school}, a classmate reports a missing graphing calculator worth {usd:90}. Because you returned to the classroom early for water, two students point at your desk.',
          vi: 'Sau tiết thể dục tại {school}, một bạn cùng lớp báo mất chiếc máy tính khoa học trị giá {usd:90}. Vì bạn quay lại lớp sớm hơn để lấy bình nước, hai bạn khác lập tức nghi ngờ hướng về phía bạn.',
        },
        choices: [
          {
            id: 'open_bag_calmly',
            label: {
              en: 'Stay composed, empty your backpack in front of the teacher, and request a corridor check',
              vi: 'Giữ bình tĩnh, chủ động mở cặp trước mặt giáo viên và đề nghị kiểm tra lại hành lang',
            },
            qualificationTag: 'high_smarts',
            outcomes: [
              {
                weight: 80,
                modifiers: { smartsHigh: 25, karmaHigh: 15 },
                text: {
                  en: 'Your backpack is spotless, and you calmly note that the neighboring study room was still unlocked during gym class.',
                  vi: 'Cặp sách của bạn hoàn toàn trong sạch, đồng thời bạn chỉ ra phòng học kế bên vẫn mở cửa trong suốt tiết thể dục.',
                },
                effects: { karma: 4, stress: -2 },
                nextNodeId: 'stage2_inquiry',
              },
              {
                weight: 20,
                text: {
                  en: 'Nothing is in your bag, yet whispered doubts linger while the discipline supervisor investigates.',
                  vi: 'Không có gì trong cặp của bạn, nhưng những lời xì xào vẫn kéo dài trong lúc giám thị xác minh sự việc.',
                },
                effects: { stress: 5, happiness: -3 },
                nextNodeId: 'stage2_inquiry',
              },
            ],
          },
          {
            id: 'confront_accusers',
            label: {
              en: 'Confront the students spreading the accusation immediately',
              vi: 'Lập tức chất vấn thẳng những bạn vừa đưa ra lời vu khống',
            },
            outcomes: [
              {
                weight: 50,
                text: {
                  en: 'Your firm rebuttal forces them to admit they never actually saw you touch anyone else’s desk.',
                  vi: 'Sự phản bác cứng rắn khiến họ phải thừa nhận thực chất chưa hề tận mắt thấy bạn chạm vào bàn của ai.',
                },
                effects: { happiness: 2, stress: 4 },
                nextNodeId: 'stage2_inquiry',
              },
              {
                weight: 50,
                text: {
                  en: 'The heated argument escalates in front of the homeroom teacher, landing both sides in the guidance office.',
                  vi: 'Cuộc tranh cãi gay gắt bùng lên trước mặt giáo viên chủ nhiệm khiến cả hai bên phải lên phòng giám thị làm việc.',
                },
                effects: { happiness: -5, stress: 7, karma: -2 },
                nextNodeId: 'stage2_inquiry',
              },
            ],
          },
          {
            id: 'stay_silent_wait',
            label: {
              en: 'Remain silent and ask for {parent} to be notified before any search',
              vi: 'Giữ im lặng và yêu cầu mời {parent} đến chứng kiến trước khi xác minh',
            },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: '{parent} arrives promptly and ensures the school reviews the hallway camera footage fairly.',
                  vi: '{parent} nhanh chóng có mặt và yêu cầu nhà trường trích xuất camera hành lang một cách minh bạch.',
                },
                effects: { karma: 2, stress: 2 },
                parentRelDelta: 5,
                nextNodeId: 'stage2_inquiry',
              },
            ],
          },
        ],
      },
      stage2_inquiry: {
        id: 'stage2_inquiry',
        stageNumber: 2,
        prompt: {
          en: 'The school custodian finds the calculator tucked under a locker bench near the gym exit—dropped by the owner before warm-ups. Your accuser approaches your desk looking embarrassed.',
          vi: 'Bác bảo vệ tìm thấy chiếc máy tính bị rơi dưới ghế tủ đồ gần cửa nhà thể chất do chính chủ nhân đánh rơi. Người vừa nghi oan cho bạn ngại ngùng tiến lại gần bàn.',
        },
        choices: [
          {
            id: 'accept_public_apology',
            label: {
              en: 'Ask for a clear apology in front of the class so your name is cleared',
              vi: 'Yêu cầu một lời xin lỗi rõ ràng trước lớp để khôi phục danh dự',
            },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'Your accuser apologizes openly before homeroom dismissal. Classmates respect your dignity and composure.',
                  vi: 'Bạn ấy công khai xin lỗi trước giờ tan lớp. Cả lớp thêm nể trọng sự đĩnh đạc và nguyên tắc của bạn.',
                },
                effects: { happiness: 6, karma: 4, stress: -6 },
                popularityDelta: 7,
                tone: 'positive',
              },
            ],
          },
          {
            id: 'forgive_privately',
            label: {
              en: 'Accept the private apology and move on without holding a grudge',
              vi: 'Chấp nhận lời xin lỗi riêng và bỏ qua chuyện cũ',
            },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'Your quiet grace earns deep respect from your homeroom teacher and restores calm to the classroom.',
                  vi: 'Sự bao dung điềm đạm của bạn nhận được sự quý mến sâu sắc từ giáo viên chủ nhiệm và đưa lớp học trở lại yên ổn.',
                },
                effects: { happiness: 5, karma: 7, stress: -5 },
                gpaDelta: 0.1,
                tone: 'positive',
              },
            ],
          },
        ],
      },
    },
  },

  {
    id: 'school_secondary_skip_class',
    category: 'school_life',
    icon: 'schoolDrama',
    title: {
      en: 'Skipping Class Peer Pressure',
      vi: 'Rủ Nhau Trốn Tiết',
    },
    minAge: 11,
    maxAge: 14,
    totalStages: 2,
    entryNodeId: 'stage1',
    requiredSchoolBand: 'secondary',
    requiresLivingParent: true,
    nodes: {
      stage1: {
        id: 'stage1',
        stageNumber: 1,
        prompt: {
          en: 'Before an afternoon review lecture at {school}, a popular group of classmates invites you to slip through the side gate to visit an arcade café nearby. They tease that only teachers’ pets stay inside.',
          vi: 'Trước tiết ôn tập buổi chiều tại {school}, một nhóm bạn khá nổi trong trường rủ bạn lẻn qua cổng phụ ra quán trò chơi gần đó, trêu rằng chỉ có mọt sách mới ngồi lại lớp.',
        },
        choices: [
          {
            id: 'decline_firmly',
            label: {
              en: 'Decline calmly and attend the afternoon review session',
              vi: 'Từ chối dứt khoát và vào lớp nghe tiết ôn tập đầy đủ',
            },
            qualificationTag: 'high_karma',
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'The teacher happens to review three exact questions that appear on next week’s midterm—and conducts a surprise attendance check.',
                  vi: 'Giáo viên đúng hôm đó ôn trọng tâm ba câu hỏi xuất hiện trong bài kiểm tra tuần sau và còn điểm danh đột xuất.',
                },
                effects: { smarts: 4, karma: 4, happiness: 3 },
                gpaDelta: 0.2,
                nextNodeId: 'stage2_stayed',
              },
            ],
          },
          {
            id: 'go_with_group',
            label: {
              en: 'Slip out through the side gate with the group',
              vi: 'Lẻn ra cổng phụ đi cùng nhóm bạn cho vui',
            },
            outcomes: [
              {
                weight: 45,
                text: {
                  en: 'You spend {usd:15} on snacks and arcade tokens and slip back before dismissal without getting caught, though you missed key notes.',
                  vi: 'Bạn chi {usd:15} cho đồ ăn nhẹ và trò chơi rồi kịp quay về trước giờ tan học mà không bị phát hiện, nhưng lỡ mất phần kiến thức quan trọng.',
                },
                effects: { cash: -15, happiness: 4, karma: -4, smarts: -2 },
                gpaDelta: -0.15,
                popularityDelta: 4,
                nextNodeId: 'stage2_skipped',
              },
              {
                weight: 55,
                text: {
                  en: 'The vice principal spots the group outside the corner shop and takes down everyone’s student ID.',
                  vi: 'Thầy hiệu phó tình cờ bắt gặp cả nhóm ở góc phố gần trường và ghi lại sổ đầu bài tên của từng người.',
                },
                effects: { happiness: -6, karma: -6, stress: 7 },
                gpaDelta: -0.25,
                parentRelDelta: -8,
                nextNodeId: 'stage2_skipped',
              },
            ],
          },
        ],
      },
      stage2_stayed: {
        id: 'stage2_stayed',
        stageNumber: 2,
        prompt: {
          en: 'The next morning, one of the classmates who skipped asks to borrow your review notes before the quiz.',
          vi: 'Sáng hôm sau, một người bạn trong nhóm trốn tiết hôm qua nhờ mượn vở ghi chép ôn tập của bạn trước giờ kiểm tra.',
        },
        choices: [
          {
            id: 'share_notes_kindly',
            label: {
              en: 'Share your clean notes and review key formulas together',
              vi: 'Cho mượn vở ghi chép và chỉ lại các công thức trọng tâm',
            },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'Helping explain the material reinforces your own memory and earns genuine respect without compromising your principles.',
                  vi: 'Việc giảng lại bài giúp bạn nhớ kiến thức sâu hơn và nhận được sự tôn trọng thật sự từ bạn bè.',
                },
                effects: { smarts: 3, karma: 4, happiness: 4 },
                popularityDelta: 5,
                tone: 'positive',
              },
            ],
          },
          {
            id: 'decline_lending',
            label: {
              en: 'Keep your notebook for your own final review',
              vi: 'Giữ vở lại để tự ôn kỹ phần của mình',
            },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'You ace the quiz effortlessly and set clear personal boundaries at school.',
                  vi: 'Bạn hoàn thành xuất sắc bài kiểm tra và giữ vững nguyên tắc cá nhân tại trường.',
                },
                effects: { smarts: 3, happiness: 2 },
                gpaDelta: 0.1,
                tone: 'neutral',
              },
            ],
          },
        ],
      },
      stage2_skipped: {
        id: 'stage2_skipped',
        stageNumber: 2,
        prompt: {
          en: 'After the incident, the group invites you to skip again on Friday afternoon while {parent} asks how your week at {school} went.',
          vi: 'Sau sự việc đó, nhóm bạn tiếp tục rủ bạn trốn tiết thêm lần nữa vào chiều thứ Sáu, trong khi {parent} hỏi thăm tình hình học tập tuần qua tại {school}.',
        },
        choices: [
          {
            id: 'cut_off_truancy',
            label: {
              en: 'Distance yourself from truancy and catch up on missed assignments',
              vi: 'Chấm dứt chuyện trốn học và tập trung chép bù bài đầy đủ',
            },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'You rebuild your classroom habits promptly and keep the mistake from becoming a pattern.',
                  vi: 'Bạn nhanh chóng lấy lại nề nếp học tập và không để một lần nông nổi trở thành thói quen xấu.',
                },
                effects: { karma: 4, smarts: 3, stress: -3 },
                parentRelDelta: 4,
                gpaDelta: 0.1,
                tone: 'positive',
              },
            ],
          },
          {
            id: 'keep_skipping',
            label: {
              en: 'Go along once more to protect your social standing in the group',
              vi: 'Đi thêm một lần nữa để giữ thể diện với nhóm bạn',
            },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'Your conduct mark drops and your homeroom teacher schedules a formal warning conference with {parent}.',
                  vi: 'Điểm hạnh kiểm của bạn bị hạ bậc và giáo viên chủ nhiệm mời {parent} lên trường làm việc chính thức.',
                },
                effects: { happiness: -5, karma: -6, stress: 6 },
                gpaDelta: -0.25,
                parentRelDelta: -10,
                tone: 'negative',
              },
            ],
          },
        ],
      },
    },
  },

  // ==================== HIGH SCHOOL (AGES 15-17) — 4 TREES ====================
  {
    id: 'school_hs_first_romance',
    category: 'school_life',
    icon: 'schoolRomance',
    title: {
      en: 'First High School Romance & Exam Pressure',
      vi: 'Tình Đầu Tuổi Học Trò & Áp Lực Thi Cử',
    },
    minAge: 15,
    maxAge: 17,
    totalStages: 3,
    entryNodeId: 'stage1',
    requiredSchoolBand: 'high_school',
    requiresLivingParent: true,
    nodes: {
      stage1: {
        id: 'stage1',
        stageNumber: 1,
        prompt: {
          en: 'After evening cram sessions at {school}, an attentive classmate hands you a handwritten note asking if you would like to study together—and perhaps start seeing each other. University entrance preparation is intensifying.',
          vi: 'Sau buổi ôn thi chiều tại {school}, một người bạn cùng khối gửi bạn mảnh giấy viết tay ngỏ lời muốn cùng ôn bài và bắt đầu tìm hiểu nhau nghiêm túc, đúng lúc áp lực thi đại học đang tăng cao.',
        },
        choices: [
          {
            id: 'accept_study_romance',
            label: {
              en: 'Accept warmly and set a disciplined study-date schedule together',
              vi: 'Nhận lời và cùng nhau đặt lịch học nhóm kỷ luật',
            },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'You begin dating while spending afternoons solving practice exams across the library table.',
                  vi: 'Hai bạn chính thức hẹn hò và dành nhiều buổi chiều cùng nhau giải đề ôn thi tại thư viện trường.',
                },
                effects: { happiness: 8, smarts: 2 },
                addSchoolLover: true,
                nextNodeId: 'stage2_balance',
              },
            ],
          },
          {
            id: 'prioritize_exams_only',
            label: {
              en: 'Explain respectfully that you want to focus strictly on entrance exams',
              vi: 'Từ chối khéo léo để tập trung toàn lực cho kỳ thi đại học',
            },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'Your classmate respects your honesty. With zero emotional distraction, your mock test scores climb steadily.',
                  vi: 'Người bạn ấy tôn trọng sự thẳng thắn của bạn. Không bị phân tâm, điểm thi thử của bạn tăng lên vững chắc.',
                },
                effects: { smarts: 5, happiness: -1, stress: -2 },
                gpaDelta: 0.2,
                tone: 'neutral',
              },
            ],
          },
        ],
      },
      stage2_balance: {
        id: 'stage2_balance',
        stageNumber: 2,
        prompt: {
          en: 'Midterm rankings are posted on the bulletin board, and {parent} notices you staying out later after school. They ask calmly whether your relationship is helping or hurting your academic goals.',
          vi: 'Bảng xếp hạng giữa kỳ vừa được niêm yết và {parent} nhận thấy bạn dạo này về nhà muộn hơn. Gia đình hỏi thẳng liệu chuyện tình cảm có ảnh hưởng tới mục tiêu học tập hay không.',
        },
        choices: [
          {
            id: 'show_joint_study_plan',
            label: {
              en: 'Introduce {partner} transparently and prove your joint GPA progress',
              vi: 'Thẳng thắn giới thiệu {partner} và chứng minh kết quả học tập cùng tiến bộ của cả hai',
            },
            qualificationTag: 'high_smarts',
            outcomes: [
              {
                weight: 80,
                modifiers: { smartsHigh: 25 },
                text: {
                  en: '{parent} is reassured by your maturity and steady scores, giving you room to manage your schedule responsibly.',
                  vi: '{parent} yên tâm trước sự chững chạc cùng bảng điểm ổn định của bạn, cho phép bạn tự chủ thời gian biểu.',
                },
                effects: { happiness: 5, stress: -4 },
                parentRelDelta: 6,
                partnerRelDelta: 8,
                nextNodeId: 'stage3_future',
              },
              {
                weight: 20,
                text: {
                  en: '{parent} still enforces an earlier evening curfew until mock exam marks rise another tier.',
                  vi: '{parent} vẫn quy định giờ về nhà sớm hơn cho tới khi điểm thi thử của bạn tăng thêm một bậc.',
                },
                effects: { stress: 4 },
                parentRelDelta: -2,
                nextNodeId: 'stage3_future',
              },
            ],
          },
          {
            id: 'hide_relationship',
            label: {
              en: 'Keep the relationship secret and sneak out on weekends',
              vi: 'Giấu gia đình và tranh thủ gặp nhau vào cuối tuần',
            },
            outcomes: [
              {
                weight: 50,
                text: {
                  en: 'You manage to keep things quiet for a while, though constant secrecy drains your concentration.',
                  vi: 'Bạn tạm thời giữ kín được chuyện này, nhưng việc phải che giấu liên tục khiến bạn giảm tập trung.',
                },
                effects: { stress: 6, smarts: -2, happiness: 2 },
                gpaDelta: -0.1,
                nextNodeId: 'stage3_future',
              },
              {
                weight: 50,
                text: {
                  en: '{parent} finds out through a family acquaintance, triggering a tense evening conversation at home.',
                  vi: '{parent} vô tình biết chuyện qua người quen, dẫn đến cuộc nói chuyện khá căng thẳng trong gia đình.',
                },
                effects: { happiness: -5, stress: 8 },
                parentRelDelta: -10,
                nextNodeId: 'stage3_future',
              },
            ],
          },
        ],
      },
      stage3_future: {
        id: 'stage3_future',
        stageNumber: 3,
        prompt: {
          en: 'As graduation nears, you and {partner} realize your preferred universities lie in different cities. You sit together on the quiet school courtyard bench to decide what comes next.',
          vi: 'Kỳ tốt nghiệp đến gần, bạn và {partner} nhận ra hai trường đại học mục tiêu của cả hai nằm ở hai thành phố khác nhau. Hai người ngồi lại trên ghế đá sân trường để quyết định bước tiếp theo.',
        },
        choices: [
          {
            id: 'commit_mutual_growth',
            label: {
              en: 'Promise to support each other’s top academic choices and stay committed',
              vi: 'Cam kết ủng hộ lựa chọn học thuật tốt nhất của nhau và tiếp tục đồng hành',
            },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'Mutual encouragement turns pre-exam anxiety into determination, strengthening both your bond and your grades.',
                  vi: 'Sự động viên chân thành biến áp lực thi cử thành động lực, giúp cả tình cảm lẫn thành tích học tập đều vững vàng.',
                },
                effects: { happiness: 7, smarts: 4, stress: -4 },
                gpaDelta: 0.2,
                partnerRelDelta: 10,
                tone: 'milestone',
              },
            ],
          },
          {
            id: 'part_amicably',
            label: {
              en: 'Part amicably as friends to pursue separate paths without pressure',
              vi: 'Chia tay nhẹ nhàng trong sự tôn trọng để mỗi người vững bước riêng',
            },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'It aches at first, yet the respectful farewell leaves you with warm memories and complete focus for final exams.',
                  vi: 'Dù có chút hụt hẫng ban đầu, lời tạm biệt văn minh để lại ký ức đẹp và giúp bạn toàn tâm cho kỳ thi cuối cấp.',
                },
                effects: { happiness: -3, smarts: 5, karma: 3 },
                gpaDelta: 0.25,
                riskPartnerBreakupChance: 1,
                tone: 'neutral',
              },
            ],
          },
        ],
      },
    },
  },

  {
    id: 'school_hs_confession_rumor',
    category: 'school_life',
    icon: 'schoolDrama',
    title: {
      en: 'Anonymous School Confession & Rumor Drama',
      vi: 'Drama Confession & Tin Đồn Trường Học',
    },
    minAge: 15,
    maxAge: 17,
    totalStages: 2,
    entryNodeId: 'stage1',
    requiredSchoolBand: 'high_school',
    nodes: {
      stage1: {
        id: 'stage1',
        stageNumber: 1,
        prompt: {
          en: 'An anonymous post on the {school} student confession page implies you copied a senior’s lab report to earn top marks. Within an hour, the thread has dozens of speculative comments.',
          vi: 'Một bài đăng ẩn danh trên trang confession của {school} bóng gió rằng bạn chép báo cáo thực hành của khóa trên để lấy điểm cao. Chỉ sau một giờ, bài viết đã thu hút hàng chục bình luận suy đoán.',
        },
        choices: [
          {
            id: 'publish_draft_history',
            label: {
              en: 'Share your timestamped draft notes calmly with the teacher and page admins',
              vi: 'Gửi lịch sử bản nháp có dấu thời gian rõ ràng cho giáo viên và quản trị trang',
            },
            qualificationTag: 'high_smarts',
            outcomes: [
              {
                weight: 85,
                modifiers: { smartsHigh: 20 },
                text: {
                  en: 'Your teacher verifies your original lab calculations immediately, and the page administrators remove the defamatory post with a correction notice.',
                  vi: 'Giáo viên lập tức xác nhận toàn bộ số liệu thực nghiệm do bạn tự làm, và quản trị trang gỡ bài sai sự thật kèm thông báo đính chính.',
                },
                effects: { karma: 4, stress: -4, happiness: 4 },
                nextNodeId: 'stage2_aftermath',
              },
              {
                weight: 15,
                text: {
                  en: 'The post is removed by evening, though a handful of gossipers still whisper in the stairwell.',
                  vi: 'Bài đăng bị gỡ vào buổi tối, dù một vài người thích bàn tán vẫn còn xì xào ở hành lang.',
                },
                effects: { stress: 3 },
                nextNodeId: 'stage2_aftermath',
              },
            ],
          },
          {
            id: 'ignore_dignified',
            label: {
              en: 'Refuse to engage online and let your classroom work speak for itself',
              vi: 'Không đôi co trên mạng xã hội và để năng lực thực tế tự chứng minh',
            },
            outcomes: [
              {
                weight: 70,
                text: {
                  en: 'Without fuel, the rumor loses momentum in two days, and your next live lab presentation settles all doubt.',
                  vi: 'Không có tranh cãi tiếp sức, tin đồn nhanh chóng lắng xuống sau hai ngày và buổi thuyết trình trực tiếp kế tiếp xóa tan mọi nghi ngờ.',
                },
                effects: { smarts: 2, karma: 3, stress: 2 },
                nextNodeId: 'stage2_aftermath',
              },
              {
                weight: 30,
                text: {
                  en: 'Silence leaves the rumor circulating longer than expected, dampening your popularity this semester.',
                  vi: 'Sự im lặng khiến tin đồn lan truyền lâu hơn dự kiến, ảnh hưởng đôi chút tới uy tín của bạn trong học kỳ.',
                },
                effects: { happiness: -4, stress: 5 },
                popularityDelta: -6,
                nextNodeId: 'stage2_aftermath',
              },
            ],
          },
          {
            id: 'fire_back_publicly',
            label: {
              en: 'Post a sharp public rebuttal accusing your academic rival',
              vi: 'Đăng bài phản pháo gay gắt và chỉ đích danh đối thủ học tập',
            },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'The online argument escalates into a wider disciplinary inquiry, earning a conduct warning from the student affairs office.',
                  vi: 'Cuộc đấu khẩu trên mạng lan rộng khiến ban nề nếp vào cuộc và gửi nhắc nhở hạnh kiểm cho cả hai bên.',
                },
                effects: { happiness: -5, karma: -5, stress: 8 },
                addSchoolRival: true,
                nextNodeId: 'stage2_aftermath',
              },
            ],
          },
        ],
      },
      stage2_aftermath: {
        id: 'stage2_aftermath',
        stageNumber: 2,
        prompt: {
          en: 'The student newspaper editor asks if you would like to help draft a digital etiquette charter for {school} student pages to prevent anonymous harassment.',
          vi: 'Ban biên tập câu lạc bộ truyền thông hỏi bạn có muốn tham gia soạn thảo bộ quy tắc ứng xử trực tuyến cho các trang cộng đồng của {school} hay không.',
        },
        choices: [
          {
            id: 'coauthor_charter',
            label: {
              en: 'Co-author the student digital ethics guideline',
              vi: 'Đồng soạn thảo bộ quy tắc văn hóa trực tuyến cho học sinh',
            },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'The principal endorses the charter schoolwide, turning a stressful rumor into respected student leadership.',
                  vi: 'Ban giám hiệu thông qua bộ quy tắc áp dụng toàn trường, biến sự cố tin đồn thành dấu ấn lãnh đạo đáng nể của bạn.',
                },
                effects: { happiness: 6, karma: 6, smarts: 2, stress: -5 },
                extracurricularDelta: 10,
                popularityDelta: 8,
                tone: 'positive',
              },
            ],
          },
          {
            id: 'step_back_focus',
            label: {
              en: 'Politely decline and return your energy to coursework',
              vi: 'Lịch sự từ chối để tập trung hoàn toàn vào việc học',
            },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'You leave the drama behind cleanly and finish the term with steady academic poise.',
                  vi: 'Bạn khép lại hoàn toàn mọi ồn ào và hoàn thành học kỳ với kết quả vững vàng.',
                },
                effects: { stress: -4, smarts: 2 },
                gpaDelta: 0.1,
                tone: 'neutral',
              },
            ],
          },
        ],
      },
    },
  },

  {
    id: 'school_hs_class_fund',
    category: 'school_life',
    icon: 'classroomReportCard',
    title: {
      en: 'Class Fund & Yearbook Committee Dispute',
      vi: 'Quỹ Lớp & Lễ Bế Giảng / Kỷ Yếu',
    },
    minAge: 15,
    maxAge: 17,
    totalStages: 2,
    entryNodeId: 'stage1',
    requiredSchoolBand: 'high_school',
    nodes: {
      stage1: {
        id: 'stage1',
        stageNumber: 1,
        prompt: {
          en: 'Your homeroom is planning its yearbook photo session and end-of-year celebration. The committee proposes a premium package costing {usd:85} per student, sparking concern among classmates on tighter budgets.',
          vi: 'Lớp bạn đang lên kế hoạch chụp kỷ yếu và tổ chức lễ bế giảng. Ban đại diện đề xuất gói dịch vụ cao cấp mức đóng {usd:85} mỗi học sinh, khiến nhiều bạn có hoàn cảnh tiết kiệm bày tỏ lo ngại.',
        },
        choices: [
          {
            id: 'propose_transparent_budget',
            label: {
              en: 'Draft a transparent tiered budget that keeps core memories affordable ({usd:35})',
              vi: 'Đề xuất bảng dự toán minh bạch với gói cơ bản tiết kiệm ({usd:35}) để ai cũng tham gia được',
            },
            costUsd: 35,
            qualificationTag: 'high_smarts',
            outcomes: [
              {
                weight: 85,
                modifiers: { smartsHigh: 20, karmaHigh: 15 },
                text: {
                  en: 'Your clear line-by-line spreadsheet wins an overwhelming class vote and eases financial pressure for every family.',
                  vi: 'Bảng dự toán rõ ràng từng hạng mục của bạn nhận được sự đồng thuận áp đảo của cả lớp và giảm gánh nặng cho nhiều gia đình.',
                },
                effects: { cash: -35, karma: 6, happiness: 5 },
                nextNodeId: 'stage2_ceremony',
              },
              {
                weight: 15,
                text: {
                  en: 'A few committee members grumble about scaling back decorations, yet the fair budget passes.',
                  vi: 'Một vài bạn trong ban tổ chức hơi tiếc phần trang trí cầu kỳ, nhưng phương án công bằng vẫn được thông qua.',
                },
                effects: { cash: -35, karma: 4, stress: 2 },
                nextNodeId: 'stage2_ceremony',
              },
            ],
          },
          {
            id: 'pay_premium_plus_sponsor',
            label: {
              en: 'Cover your share and quietly sponsor a classmate’s fee ({usd:170})',
              vi: 'Đóng phần của mình và âm thầm hỗ trợ thêm suất cho một bạn khó khăn ({usd:170})',
            },
            costUsd: 170,
            qualificationTag: 'high_wealth',
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'You arrange the extra payment discreetly through the homeroom teacher so nobody feels embarrassed or left out.',
                  vi: 'Bạn gửi khoản hỗ trợ kín đáo qua giáo viên chủ nhiệm để không bạn nào cảm thấy ngại ngùng hay bị bỏ lại phía sau.',
                },
                effects: { cash: -170, karma: 10, happiness: 7 },
                nextNodeId: 'stage2_ceremony',
              },
            ],
          },
          {
            id: 'support_premium_vote',
            label: {
              en: 'Vote for the premium package ({usd:85}) to get the best studio album',
              vi: 'Ủng hộ gói cao cấp ({usd:85}) để có bộ ảnh kỷ yếu đẹp nhất',
            },
            costUsd: 85,
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'The premium package passes narrowly, though several classmates sit out the group shoot due to the cost.',
                  vi: 'Gói cao cấp được thông qua với tỷ lệ sát nút, nhưng một vài bạn trong lớp đành vắng mặt vì chi phí quá cao.',
                },
                effects: { cash: -85, karma: -3, happiness: 1 },
                nextNodeId: 'stage2_ceremony',
              },
            ],
          },
        ],
      },
      stage2_ceremony: {
        id: 'stage2_ceremony',
        stageNumber: 2,
        prompt: {
          en: 'On the afternoon of the photo shoot, sudden rain threatens the outdoor courtyard setup and the photographer asks whether to reschedule or improvise indoors.',
          vi: 'Đúng chiều chụp ảnh kỷ yếu, cơn mưa bất chợt đổ xuống sân trường và nhiếp ảnh gia hỏi lớp muốn dời lịch hay chuyển vào hành lang lớp học.',
        },
        choices: [
          {
            id: 'improvise_classroom_shoot',
            label: {
              en: 'Organize an intimate classroom and chalkboard portrait session',
              vi: 'Tổ chức chụp ảnh kỷ niệm ấm cúng ngay tại phòng học và bảng đen',
            },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'The candid chalkboard portraits turn out timeless and heartfelt, becoming everyone’s favorite page in the yearbook.',
                  vi: 'Những bức ảnh chân dung tự nhiên bên bảng đen hóa ra lại giàu cảm xúc nhất và trở thành trang kỷ yếu đáng nhớ của cả lớp.',
                },
                effects: { happiness: 7, karma: 3 },
                popularityDelta: 6,
                extracurricularDelta: 6,
                tone: 'positive',
              },
            ],
          },
          {
            id: 'coordinate_reschedule',
            label: {
              en: 'Negotiate a free sunny-day reschedule with the studio',
              vi: 'Thương lượng với studio dời sang một buổi nắng đẹp không phụ phí',
            },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'Your calm negotiation secures a clear-sky reshoot the next weekend without extra fees.',
                  vi: 'Sự thương lượng khéo léo giúp lớp có buổi chụp bù trời trong xanh vào cuối tuần sau mà không phát sinh thêm chi phí.',
                },
                effects: { happiness: 6, smarts: 2 },
                popularityDelta: 5,
                tone: 'positive',
              },
            ],
          },
        ],
      },
    },
  },

  {
    id: 'school_hs_student_council',
    category: 'school_life',
    icon: 'academicOlympiad',
    title: {
      en: 'Student Council & Club Presidency',
      vi: 'Tranh Cử Hội Trưởng / Chủ Nhiệm CLB',
    },
    minAge: 15,
    maxAge: 17,
    totalStages: 3,
    entryNodeId: 'stage1',
    requiredSchoolBand: 'high_school',
    nodes: {
      stage1: {
        id: 'stage1',
        stageNumber: 1,
        prompt: {
          en: 'Nominations have opened for Student Council President and Academic Club Chair at {school}. Holding the office carries strong scholarship weight for university admissions.',
          vi: 'Cuộc bầu cử Chủ tịch Hội Học sinh và Chủ nhiệm Câu lạc bộ Học thuật tại {school} vừa mở đơn ứng cử. Vị trí này mang lại điểm cộng rất lớn cho hồ sơ học bổng đại học.',
        },
        choices: [
          {
            id: 'run_policy_platform',
            label: {
              en: 'Run on a practical platform: better library hours and transparent club funding',
              vi: 'Ứng cử với cương lĩnh thiết thực: mở rộng giờ thư viện và minh bạch quỹ CLB',
            },
            qualificationTag: 'high_smarts',
            outcomes: [
              {
                weight: 80,
                modifiers: { smartsHigh: 25, karmaHigh: 15 },
                text: {
                  en: 'Your grounded manifesto resonates with both teachers and students, earning you a spot in the final assembly debate.',
                  vi: 'Cương lĩnh thực tế của bạn thuyết phục được cả thầy cô lẫn học sinh, đưa bạn vào vòng tranh biện cuối tại hội trường.',
                },
                effects: { smarts: 3, stress: 3 },
                nextNodeId: 'stage2_debate',
              },
              {
                weight: 20,
                text: {
                  en: 'You enter the final debate as an underdog against a charismatic senior.',
                  vi: 'Bạn bước vào vòng tranh biện với vị thế ít được chú ý hơn so với một anh chị khóa trên rất hoạt ngôn.',
                },
                effects: { stress: 4 },
                nextNodeId: 'stage2_debate',
              },
            ],
          },
          {
            id: 'run_posters_event',
            label: {
              en: 'Fund printed flyers and a student feedback booth ({usd:45})',
              vi: 'Tự đầu tư in tờ rơi và lập bàn lắng nghe ý kiến học sinh ({usd:45})',
            },
            costUsd: 45,
            outcomes: [
              {
                weight: 85,
                text: {
                  en: 'Students appreciate being listened to directly; your campaign gathers wide momentum heading into the debate.',
                  vi: 'Học sinh đánh giá cao việc được lắng nghe trực tiếp; chiến dịch của bạn thu hút sự ủng hộ rộng rãi trước vòng tranh biện.',
                },
                effects: { cash: -45, happiness: 3, karma: 2 },
                popularityDelta: 6,
                nextNodeId: 'stage2_debate',
              },
              {
                weight: 15,
                text: {
                  en: 'Turnout at the booth is modest, though your prepared notes still qualify you for the final ballot.',
                  vi: 'Lượng người ghé bàn góp ý ở mức vừa phải, nhưng sự chuẩn bị nghiêm túc vẫn giúp bạn vào danh sách bầu cử chính thức.',
                },
                effects: { cash: -45 },
                nextNodeId: 'stage2_debate',
              },
            ],
          },
          {
            id: 'skip_election',
            label: {
              en: 'Serve quietly as a club member instead of campaigning',
              vi: 'Đóng góp thầm lặng với tư cách thành viên CLB thay vì tranh cử',
            },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'You avoid campaign stress while still logging steady club participation hours.',
                  vi: 'Bạn tránh được áp lực tranh cử mà vẫn tích lũy đều đặn điểm hoạt động ngoại khóa.',
                },
                effects: { stress: -3, happiness: 2 },
                extracurricularDelta: 5,
                tone: 'neutral',
              },
            ],
          },
        ],
      },
      stage2_debate: {
        id: 'stage2_debate',
        stageNumber: 2,
        prompt: {
          en: 'During the assembly Q&A, your rival challenges how you would balance student activities without lowering exam preparation standards.',
          vi: 'Trong phần chất vấn tại hội trường, đối thủ đặt câu hỏi làm sao bạn có thể thúc đẩy phong trào mà không làm giảm chất lượng ôn thi của học sinh.',
        },
        choices: [
          {
            id: 'answer_data_schedule',
            label: {
              en: 'Present a concrete calendar pairing quiet exam weeks with peer tutoring',
              vi: 'Trình bày lịch trình cụ thể kết hợp tuần ôn thi yên tĩnh và nhóm kèm bài',
            },
            outcomes: [
              {
                weight: 80,
                modifiers: { smartsHigh: 25 },
                text: {
                  en: 'Your clear, respectful answer wins applause across the auditorium and puts you ahead in the vote.',
                  vi: 'Câu trả lời rành mạch và tôn trọng của bạn nhận được tràng pháo tay khắp hội trường, giúp bạn bứt lên dẫn đầu.',
                },
                effects: { smarts: 3, happiness: 5 },
                nextNodeId: 'stage3_result',
              },
              {
                weight: 20,
                text: {
                  en: 'The race remains razor-close as ballots are collected after homeroom.',
                  vi: 'Cuộc đua vẫn bám đuổi sát nút khi thùng phiếu được thu về sau giờ sinh hoạt.',
                },
                effects: { stress: 3 },
                nextNodeId: 'stage3_result',
              },
            ],
          },
          {
            id: 'promise_extra_festivals',
            label: {
              en: 'Promise larger school festivals to rally student votes quickly',
              vi: 'Hứa hẹn tổ chức thêm nhiều lễ hội lớn để thu hút phiếu bầu nhanh',
            },
            outcomes: [
              {
                weight: 55,
                text: {
                  en: 'Students cheer enthusiastically, though the faculty advisor looks skeptical about feasibility.',
                  vi: 'Nhiều học sinh hưởng ứng sôi nổi, nhưng cố vấn nhà trường tỏ vẻ băn khoăn về tính khả thi.',
                },
                effects: { happiness: 3, karma: -2 },
                nextNodeId: 'stage3_result',
              },
              {
                weight: 45,
                text: {
                  en: 'Senior students question how the budget would cover extra events, narrowing your margin.',
                  vi: 'Học sinh khối trên đặt nghi vấn về ngân sách cho các sự kiện thêm, khiến tỷ lệ ủng hộ thu hẹp.',
                },
                effects: { stress: 4 },
                nextNodeId: 'stage3_result',
              },
            ],
          },
        ],
      },
      stage3_result: {
        id: 'stage3_result',
        stageNumber: 3,
        prompt: {
          en: 'Election results are announced on Friday morning. The faculty advisor invites you onto the stage to accept your mandate—or to join the cabinet as Vice Chair.',
          vi: 'Kết quả bầu cử được công bố vào sáng thứ Sáu. Cố vấn nhà trường mời bạn lên khán đài nhận nhiệm vụ mới.',
        },
        choices: [
          {
            id: 'accept_leadership_term',
            label: {
              en: 'Accept the mandate and launch your first student service initiative',
              vi: 'Nhận nhiệm vụ và triển khai ngay sáng kiến phục vụ học sinh đầu tiên',
            },
            outcomes: [
              {
                weight: 75,
                modifiers: { smartsHigh: 20, karmaHigh: 15 },
                text: {
                  en: 'Elected Student President! Your structured term earns a formal leadership commendation that strengthens future scholarship applications.',
                  vi: 'Bạn trúng cử Chủ tịch Hội Học sinh! Nhiệm kỳ bài bản mang về bằng khen lãnh đạo nổi bật, nâng tầm hồ sơ xét học bổng đại học.',
                },
                effects: { happiness: 9, smarts: 3, karma: 5 },
                extracurricularDelta: 18,
                popularityDelta: 12,
                gpaDelta: 0.15,
                tone: 'milestone',
              },
              {
                weight: 25,
                text: {
                  en: 'You finish a close runner-up and serve ably as Vice Chair, still earning strong extracurricular recognition.',
                  vi: 'Bạn về nhì sát nút và đảm nhiệm vai trò Phó Chủ nhiệm đầy trách nhiệm, vẫn ghi nhận điểm ngoại khóa rất cao.',
                },
                effects: { happiness: 5, smarts: 2, karma: 4 },
                extracurricularDelta: 12,
                popularityDelta: 6,
                tone: 'positive',
              },
            ],
          },
        ],
      },
    },
  },

  // ==================== UNIVERSITY (AGES 18+) — 3 TREES ====================
  {
    id: 'school_uni_dorm_friction',
    category: 'school_life',
    icon: 'dormRoommates',
    title: {
      en: 'Dormitory & Roommate Friction',
      vi: 'Mâu Thuẫn Bạn Cùng Phòng Ký Túc Xá',
    },
    minAge: 18,
    maxAge: 28,
    totalStages: 2,
    entryNodeId: 'stage1',
    requiredSchoolBand: 'university',
    nodes: {
      stage1: {
        id: 'stage1',
        stageNumber: 1,
        prompt: {
          en: 'During midterm season at {school}, your roommate hosts loud voice-chat gaming sessions past 2:00 AM and repeatedly leaves shared utilities unpaid.',
          vi: 'Giữa mùa thi giữa kỳ tại {school}, bạn cùng phòng thường xuyên mở mic chơi game ồn ào quá 2 giờ sáng và nhiều lần chậm đóng phần chi phí sinh hoạt chung.',
        },
        choices: [
          {
            id: 'hold_room_meeting',
            label: {
              en: 'Propose a written quiet-hours and utility-split agreement calmly',
              vi: 'Bình tĩnh đề xuất quy ước giờ yên tĩnh và chia hóa đơn minh bạch bằng văn bản',
            },
            qualificationTag: 'high_karma',
            outcomes: [
              {
                weight: 70,
                modifiers: { karmaHigh: 20, smartsHigh: 15 },
                text: {
                  en: 'Your roommate admits they lost track of exam week, switches to headphones after 11:00 PM, and settles their utility balance.',
                  vi: 'Bạn cùng phòng thừa nhận đã thiếu để ý tuần thi, chuyển sang dùng tai nghe sau 23 giờ và thanh toán đầy đủ phần hóa đơn chung.',
                },
                effects: { happiness: 5, stress: -5, karma: 3 },
                nextNodeId: 'stage2_resolve',
              },
              {
                weight: 30,
                text: {
                  en: 'Your roommate agrees reluctantly, though the peace holds only for a few nights before noise resumes.',
                  vi: 'Bạn cùng phòng miễn cưỡng gật đầu, nhưng sự yên tĩnh chỉ duy trì được vài đêm rồi tiếng ồn lại tiếp diễn.',
                },
                effects: { stress: 5, happiness: -2 },
                nextNodeId: 'stage2_escalate',
              },
            ],
          },
          {
            id: 'request_dorm_transfer',
            label: {
              en: 'File a formal room-transfer request with housing administration ({usd:120})',
              vi: 'Nộp đơn xin chuyển sang phòng học thuật yên tĩnh qua ban quản lý KTX ({usd:120})',
            },
            costUsd: 120,
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'Housing administration approves your transfer to a quiet upper-floor wing, restoring your sleep and study rhythm immediately.',
                  vi: 'Ban quản lý ký túc xá duyệt chuyển bạn sang khu phòng yên tĩnh hơn, khôi phục ngay giấc ngủ và nhịp học tập.',
                },
                effects: { cash: -120, health: 4, stress: -6, happiness: 4 },
                gpaDelta: 0.15,
                tone: 'positive',
              },
            ],
          },
          {
            id: 'endure_silently',
            label: {
              en: 'Buy earplugs and study late at the 24-hour campus library instead',
              vi: 'Mua nút bịt tai và chuyển sang ôn bài muộn tại thư viện trường',
            },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'You avoid confrontation, though chronic sleep debt weighs on your energy through midterms.',
                  vi: 'Bạn tránh được va chạm trực tiếp, nhưng việc thiếu ngủ kéo dài ảnh hưởng đáng kể tới thể lực mùa thi.',
                },
                effects: { health: -4, stress: 6, smarts: 2 },
                nextNodeId: 'stage2_escalate',
              },
            ],
          },
        ],
      },
      stage2_resolve: {
        id: 'stage2_resolve',
        stageNumber: 2,
        prompt: {
          en: 'With clear ground rules in place, your roommate invites you to split bulk groceries and share lecture summaries before finals.',
          vi: 'Khi nội quy phòng đã đi vào nề nếp, bạn cùng phòng rủ bạn góp chung mua thực phẩm tiết kiệm và trao đổi tài liệu ôn thi cuối kỳ.',
        },
        choices: [
          {
            id: 'team_up_finals',
            label: {
              en: 'Accept—turn a rocky start into a supportive campus friendship',
              vi: 'Đồng ý và biến khởi đầu trắc trở thành tình bạn sinh viên gắn bó',
            },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'Splitting meal prep saves you {usd:140} over the semester and gives you a reliable ally on campus.',
                  vi: 'Việc nấu ăn chung giúp bạn tiết kiệm {usd:140} trong học kỳ và có thêm một người bạn đáng tin cậy nơi giảng đường.',
                },
                effects: { cash: 140, happiness: 6, smarts: 2 },
                gpaDelta: 0.15,
                addBestFriend: true,
                tone: 'positive',
              },
            ],
          },
          {
            id: 'keep_polite_distance',
            label: {
              en: 'Keep schedules separate while maintaining respectful coexistence',
              vi: 'Giữ sinh hoạt riêng tư và duy trì sự tôn trọng lịch sự',
            },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'The remainder of the academic year passes peacefully and predictably.',
                  vi: 'Phần còn lại của năm học trôi qua yên ổn và gọn gàng.',
                },
                effects: { stress: -3, happiness: 3 },
                tone: 'neutral',
              },
            ],
          },
        ],
      },
      stage2_escalate: {
        id: 'stage2_escalate',
        stageNumber: 2,
        prompt: {
          en: 'The dorm resident advisor visits after a neighbor files a noise complaint and asks for your honest account of the situation.',
          vi: 'Quản lý ký túc xá tới kiểm tra sau khi phòng bên phản ánh tiếng ồn và hỏi bạn trình bày trung thực tình hình thực tế.',
        },
        choices: [
          {
            id: 'report_factually',
            label: {
              en: 'Give a factual, unemotional summary so housing reassigns the room fairly',
              vi: 'Trình bày khách quan, đúng sự thật để ban quản lý sắp xếp lại phòng hợp lý',
            },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'The advisor reassigns your roommate at zero fee to you, giving you quiet evenings for the rest of the term.',
                  vi: 'Ban quản lý điều chuyển bạn cùng phòng mà bạn không phải tốn phí, trả lại không gian học tập yên tĩnh suốt kỳ học.',
                },
                effects: { health: 4, stress: -6, happiness: 4 },
                gpaDelta: 0.15,
                tone: 'positive',
              },
            ],
          },
          {
            id: 'cover_for_roommate',
            label: {
              en: 'Downplay the complaint to avoid making an enemy in the dorm',
              vi: 'Nói giảm nhẹ sự việc để tránh căng thẳng trong ký túc xá',
            },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'The advisor leaves with a mild warning, and the disrupted sleep costs you focus during final exams.',
                  vi: 'Quản lý chỉ nhắc nhở nhẹ, và tình trạng mất ngủ tiếp diễn khiến kết quả thi cuối kỳ bị ảnh hưởng.',
                },
                effects: { health: -3, stress: 5 },
                gpaDelta: -0.15,
                tone: 'negative',
              },
            ],
          },
        ],
      },
    },
  },

  {
    id: 'school_uni_capstone_ghosting',
    category: 'school_life',
    icon: 'classroomReportCard',
    title: {
      en: 'Capstone Group Project Ghosting',
      vi: 'Đồng Đội "Bùng" Đồ Án Cuối Kỳ',
    },
    minAge: 18,
    maxAge: 28,
    totalStages: 3,
    entryNodeId: 'stage1',
    requiredSchoolBand: 'university',
    nodes: {
      stage1: {
        id: 'stage1',
        stageNumber: 1,
        prompt: {
          en: 'Forty-eight hours before your weighted capstone presentation at {school}, two of your four teammates stop answering messages and have uploaded zero slides or analysis.',
          vi: 'Chỉ còn 48 giờ trước buổi bảo vệ đồ án môn học có hệ số cao tại {school}, hai trong bốn thành viên nhóm đột ngột mất liên lạc và chưa nộp bất kỳ phần phân tích hay slide nào.',
        },
        choices: [
          {
            id: 'document_and_alert_prof',
            label: {
              en: 'Compile version-history logs and notify the professor immediately',
              vi: 'Tổng hợp lịch sử đóng góp và báo cáo ngay cho giảng viên phụ trách',
            },
            qualificationTag: 'high_smarts',
            outcomes: [
              {
                weight: 85,
                modifiers: { smartsHigh: 20 },
                text: {
                  en: 'The professor appreciates the early notice and authorizes individual contribution grading if the two teammates fail to deliver.',
                  vi: 'Giảng viên ghi nhận việc báo sớm có căn cứ và đồng ý chấm điểm riêng theo mức độ đóng góp thực tế nếu hai thành viên kia tiếp tục vắng mặt.',
                },
                effects: { karma: 3, stress: -2 },
                nextNodeId: 'stage2_sprint',
              },
              {
                weight: 15,
                text: {
                  en: 'The professor reminds you that group management is part of the rubric, insisting the full deliverable must still stand.',
                  vi: 'Giảng viên nhắc rằng quản lý nhóm cũng nằm trong tiêu chí chấm điểm và yêu cầu đồ án vẫn phải hoàn chỉnh đúng hạn.',
                },
                effects: { stress: 6 },
                nextNodeId: 'stage2_sprint',
              },
            ],
          },
          {
            id: 'carry_entire_project',
            label: {
              en: 'Pull two focused all-nighters with your remaining reliable teammate',
              vi: 'Thức trắng hai đêm cùng người bạn có trách nhiệm còn lại để gánh toàn bộ đồ án',
            },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'You divide the missing modules methodically and produce a coherent deck just before dawn.',
                  vi: 'Hai bạn chia lại phần việc bị bỏ trống một cách khoa học và hoàn thiện bài trình bày ngay trước rạng sáng.',
                },
                effects: { smarts: 5, health: -5, stress: 8 },
                nextNodeId: 'stage2_sprint',
              },
            ],
          },
        ],
      },
      stage2_sprint: {
        id: 'stage2_sprint',
        stageNumber: 2,
        prompt: {
          en: 'Ten minutes before the defense begins, the two missing teammates walk into the lecture hall asking to read the introduction slide so their names stay on the cover.',
          vi: 'Mười phút trước giờ bảo vệ, hai thành viên mất liên lạc bất ngờ xuất hiện trong giảng đường, xin đọc phần mở đầu để giữ tên trên trang bìa.',
        },
        choices: [
          {
            id: 'keep_honest_credits',
            label: {
              en: 'Submit the honest contribution breakdown and handle the technical defense yourself',
              vi: 'Nộp bảng phân công thực tế trung thực và tự đảm nhận phần phản biện chuyên môn',
            },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'You command every question from the grading panel with clarity while the free-riders cannot answer basic follow-ups.',
                  vi: 'Bạn trả lời rành mạch mọi câu hỏi từ hội đồng chấm điểm trong khi những người không làm bài hoàn toàn lúng túng.',
                },
                effects: { smarts: 4, karma: 4, stress: -4 },
                nextNodeId: 'stage3_grade',
              },
            ],
          },
          {
            id: 'let_them_read_intro',
            label: {
              en: 'Let them present the opening slide to avoid conflict before the panel',
              vi: 'Để họ đọc phần mở đầu nhằm tránh tranh cãi ngay trước hội đồng',
            },
            outcomes: [
              {
                weight: 60,
                text: {
                  en: 'They stumble slightly on the opening figures, forcing you to step in cleanly during Q&A to rescue the score.',
                  vi: 'Họ đọc hơi vấp ở phần số liệu mở đầu, buộc bạn phải khéo léo đứng ra giải trình toàn bộ ở phần hỏi đáp để cứu điểm.',
                },
                effects: { stress: 4, smarts: 2 },
                nextNodeId: 'stage3_grade',
              },
              {
                weight: 40,
                text: {
                  en: 'Their unprepared opening lowers the panel’s initial impression despite your strong technical chapters.',
                  vi: 'Màn mở đầu thiếu chuẩn bị của họ làm giảm ấn tượng ban đầu của hội đồng dù phần chuyên môn của bạn rất tốt.',
                },
                effects: { happiness: -4, stress: 5 },
                gpaDelta: -0.15,
                nextNodeId: 'stage3_grade',
              },
            ],
          },
        ],
      },
      stage3_grade: {
        id: 'stage3_grade',
        stageNumber: 3,
        prompt: {
          en: 'Grades are posted after the defense. Your professor asks to speak briefly with you in the corridor about the quality of your analytical work.',
          vi: 'Điểm đồ án được công bố ngay sau buổi bảo vệ. Giảng viên gọi bạn lại hành lang trao đổi ngắn về chất lượng phần phân tích của bạn.',
        },
        choices: [
          {
            id: 'receive_commendation',
            label: {
              en: 'Thank the professor and ask for feedback on refining the research paper',
              vi: 'Cảm ơn giảng viên và xin góp ý để hoàn thiện sâu hơn bài nghiên cứu',
            },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'You receive an A-grade distinction and a faculty recommendation note for your academic transcript.',
                  vi: 'Bạn đạt điểm A xuất sắc cùng lời nhận xét đánh giá cao từ giảng viên cho bảng điểm học thuật.',
                },
                effects: { happiness: 8, smarts: 4, stress: -5 },
                gpaDelta: 0.3,
                extracurricularDelta: 8,
                tone: 'milestone',
              },
            ],
          },
        ],
      },
    },
  },

  {
    id: 'school_uni_internship_fork',
    category: 'school_life',
    icon: 'academicOlympiad',
    title: {
      en: 'Prestigious Unpaid Internship vs. Paid Shift',
      vi: 'Thực Tập Danh Tiếng Hay Đi Làm Thêm',
    },
    minAge: 18,
    maxAge: 28,
    totalStages: 2,
    entryNodeId: 'stage1',
    requiredSchoolBand: 'university',
    nodes: {
      stage1: {
        id: 'stage1',
        stageNumber: 1,
        prompt: {
          en: 'Summer recess at {school} brings a difficult career fork: a respected firm in {city} offers an unpaid mentorship internship with senior directors, while a busy commercial outlet offers a paid shift earning {usd:2600} over the term.',
          vi: 'Kỳ nghỉ hè tại {school} đặt bạn trước ngã rẽ quan trọng: một công ty danh tiếng ở {city} mời thực tập không lương dưới sự hướng dẫn trực tiếp của giám đốc chuyên môn, còn công việc làm thêm trả ngay {usd:2600} trong kỳ.',
        },
        choices: [
          {
            id: 'take_prestigious_internship',
            label: {
              en: 'Accept the unpaid prestigious internship and absorb {usd:450} in commuting costs',
              vi: 'Nhận suất thực tập danh tiếng không lương và tự lo {usd:450} chi phí đi lại',
            },
            costUsd: 450,
            qualificationTag: 'high_smarts',
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'Your work ethic stands out during weekly briefings. A senior director personally reviews your portfolio.',
                  vi: 'Tác phong làm việc chuyên nghiệp của bạn nổi bật trong các buổi họp tuần và được giám đốc trực tiếp góp ý hồ sơ năng lực.',
                },
                effects: { cash: -450, smarts: 5, stress: 4 },
                nextNodeId: 'stage2_intern',
              },
            ],
          },
          {
            id: 'take_paid_shift',
            label: {
              en: 'Take the paid summer shift ({usd:2600}) to build immediate savings',
              vi: 'Chọn công việc làm thêm hưởng lương ({usd:2600}) để tích lũy tài chính ngay',
            },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'Long shifts keep your schedule tight, yet depositing {usd:2600} into your bank account brings welcome financial breathing room.',
                  vi: 'Ca làm dày đặc khiến lịch trình khá kín, nhưng khoản thu nhập {usd:2600} mang lại sự chủ động tài chính rõ rệt.',
                },
                effects: { cash: 2600, health: -2, happiness: 4, stress: 3 },
                tone: 'positive',
              },
            ],
          },
          {
            id: 'juggle_both',
            label: {
              en: 'Negotiate part-time hours at the internship plus weekend paid shifts',
              vi: 'Thương lượng thực tập bán thời gian kết hợp đi làm thêm cuối tuần',
            },
            qualificationTag: 'high_health',
            outcomes: [
              {
                weight: 65,
                modifiers: { healthHigh: 25, smartsHigh: 15 },
                text: {
                  en: 'The schedule is demanding, yet you earn {usd:1200} while still impressing your internship supervisor.',
                  vi: 'Lịch trình rất căng nhưng bạn vẫn kiếm được {usd:1200} đồng thời tạo ấn tượng tốt với người hướng dẫn thực tập.',
                },
                effects: { cash: 1200, smarts: 4, health: -4, stress: 7 },
                nextNodeId: 'stage2_intern',
              },
              {
                weight: 35,
                text: {
                  en: 'Exhaustion catches up by August, forcing you to step back from the internship early while keeping {usd:1100} from weekend shifts.',
                  vi: 'Sự kiệt sức đến vào tháng Tám khiến bạn phải dừng thực tập sớm, chỉ giữ lại {usd:1100} tiền công làm thêm cuối tuần.',
                },
                effects: { cash: 1100, health: -6, stress: 8, happiness: -3 },
                tone: 'neutral',
              },
            ],
          },
        ],
      },
      stage2_intern: {
        id: 'stage2_intern',
        stageNumber: 2,
        prompt: {
          en: 'On your final day at the firm, the director asks you to deliver a five-minute summary of your recommendations to the leadership table.',
          vi: 'Ngày thực tập cuối cùng, giám đốc đề nghị bạn trình bày tóm tắt năm phút các đề xuất cải tiến trước ban lãnh đạo.',
        },
        choices: [
          {
            id: 'deliver_sharp_briefing',
            label: {
              en: 'Present concise data-backed insights and stay in touch with your mentor',
              vi: 'Trình bày ngắn gọn có số liệu minh chứng và giữ liên hệ chuyên nghiệp với người hướng dẫn',
            },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'The director commends your clarity and promises to keep your name on file when full-time openings emerge in the next few years.',
                  vi: 'Ban lãnh đạo đánh giá cao sự sắc bén của bạn và hứa sẽ trực tiếp giới thiệu khi có vị trí chính thức trong vài năm tới.',
                },
                effects: { smarts: 4, happiness: 7, stress: -4 },
                gpaDelta: 0.2,
                extracurricularDelta: 12,
                unlockAlumniReferral: true,
                scheduleArc: {
                  arcEventId: 'arc_internship_referral',
                  delayMinYears: 2,
                  delayMaxYears: 3,
                },
                tone: 'milestone',
              },
            ],
          },
        ],
      },
    },
  },

  // ==================== DELAYED SCHOOL FOLLOW-UP ARC ====================
  {
    id: 'arc_internship_referral',
    category: 'arc_followup',
    icon: 'academicOlympiad',
    title: {
      en: 'Former Mentor’s Career Referral',
      vi: 'Lời Giới Thiệu Từ Người Hướng Dẫn Thực Tập',
    },
    minAge: 20,
    maxAge: 38,
    totalStages: 2,
    entryNodeId: 'stage1',
    isFollowUpArc: true,
    nodes: {
      stage1: {
        id: 'stage1',
        stageNumber: 1,
        prompt: {
          en: 'True to their word from your university internship, your former director in {city} reaches out with a private invitation to consult on a high-visibility client launch.',
          vi: 'Giữ đúng lời hứa từ kỳ thực tập đại học năm nào, vị giám đốc hướng dẫn cũ tại {city} bất ngờ liên hệ mời bạn tham gia cố vấn cho một dự án ra mắt quan trọng.',
        },
        choices: [
          {
            id: 'accept_consulting_referral',
            label: {
              en: 'Accept the referral assignment and deliver a thorough report',
              vi: 'Nhận lời mời và hoàn thành bản báo cáo chuyên môn xuất sắc',
            },
            qualificationTag: 'high_smarts',
            outcomes: [
              {
                weight: 85,
                modifiers: { smartsHigh: 25 },
                text: {
                  en: 'Your work impresses the executive board, earning a {usd:4200} consulting honorarium and opening an active referral line for your career.',
                  vi: 'Bản báo cáo của bạn thuyết phục hoàn toàn ban điều hành, mang về khoản thù lao tư vấn {usd:4200} cùng uy tín giới thiệu trực tiếp cho sự nghiệp.',
                },
                effects: { cash: 4200, happiness: 7, smarts: 3 },
                unlockAlumniReferral: true,
                popularityDelta: 6,
                nextNodeId: 'stage2_network',
              },
              {
                weight: 15,
                text: {
                  en: 'Tight deadlines test your endurance, yet you still collect a {usd:2200} stipend and a warm reference letter.',
                  vi: 'Tiến độ gấp rút khá áp lực nhưng bạn vẫn hoàn thành trọn vẹn, nhận thù lao {usd:2200} cùng thư giới thiệu uy tín.',
                },
                effects: { cash: 2200, stress: 4, smarts: 2 },
                unlockAlumniReferral: true,
                nextNodeId: 'stage2_network',
              },
            ],
          },
          {
            id: 'thank_and_reconnect_only',
            label: {
              en: 'Thank them graciously over coffee and stay connected for future roles',
              vi: 'Hẹn gặp cà phê cảm ơn trang trọng và giữ kết nối cho các cơ hội sau',
            },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'The conversation strengthens a valuable professional mentorship without stretching your current schedule.',
                  vi: 'Buổi trò chuyện củng cố mối quan hệ cố vấn nghề nghiệp quý giá mà không làm xáo trộn lịch trình hiện tại của bạn.',
                },
                effects: { happiness: 4, karma: 2 },
                unlockAlumniReferral: true,
                tone: 'positive',
              },
            ],
          },
        ],
      },
      stage2_network: {
        id: 'stage2_network',
        stageNumber: 2,
        prompt: {
          en: 'Your former mentor invites you to speak briefly at a campus career panel at your alma mater.',
          vi: 'Người hướng dẫn cũ mời bạn tham dự chia sẻ ngắn tại tọa đàm hướng nghiệp ở trường đại học cũ.',
        },
        choices: [
          {
            id: 'speak_at_panel',
            label: {
              en: 'Share practical advice with current students',
              vi: 'Chia sẻ kinh nghiệm thực tế cho các sinh viên khóa sau',
            },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'Students and faculty warmly applaud your candid guidance, elevating your professional reputation.',
                  vi: 'Sinh viên và giảng viên đánh giá cao những chia sẻ thực tế của bạn, giúp uy tín cá nhân ngày càng vững vàng.',
                },
                effects: { happiness: 6, karma: 5 },
                popularityDelta: 6,
                tone: 'milestone',
              },
            ],
          },
        ],
      },
    },
  },
  // ==================== MANDATORY ONCE-PER-LIFE SCHOOL EVENT (AGES 7-17) ====================
  {
    id: SCHOOL_GYM_BULLY_EVENT_ID,
    category: 'school_life',
    icon: 'school_gym_bully_badge',
    eventTone: 'danger',
    title: {
      en: 'Screams Behind the School Gym',
      vi: 'Tiếng La Hét Sau Nhà Thể Chất',
    },
    minAge: 7,
    maxAge: 17,
    totalStages: 3,
    entryNodeId: 'stage_1',
    excludeFromRandomPool: true,
    nodes: {
      stage_1: {
        id: 'stage_1',
        stageNumber: 1,
        prompt: {
          en: 'Walking past the back of the school gym after class, you see a group of bullies relentlessly beating someone curled up on the concrete. Bruised and bleeding, he locks eyes with you and screams: "Help me! Don\'t just stand there!"',
          vi: 'Đi ngang phía sau nhà thể chất sau giờ tan học, bạn thấy một nhóm bắt nạt đang đánh đập túi bụi một người nằm cuộn tròn trên nền xi măng. Mặt mũi bầm dập chảy máu, hắn nhìn thẳng vào bạn rồi hét lên: "Cứu tôi với! Đừng đứng trơ ra đó!"',
        },
        choices: [
          {
            id: 'walk_away',
            label: {
              en: 'Walk away and pretend you didn\'t see anything',
              vi: 'Quay đi và giả vờ như không thấy gì',
            },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'You keep your head down, walk briskly toward the school gate, and pretend you saw nothing. The shouting fades behind you, leaving a cold knot of guilt for the rest of the week—you never find out what really happened back there.',
                  vi: 'Bạn cúi gằm mặt, bước nhanh về phía cổng trường và giả vờ như chẳng thấy gì. Tiếng la hét nhỏ dần phía sau, để lại cảm giác áy náy lạnh sống lưng suốt cả tuần—bạn chẳng bao giờ biết chuyện gì thực sự đã xảy ra ở đó.',
                },
                effects: { karma: -6, happiness: -5, stress: 5 },
                tone: 'negative',
                feedbackCue: 'none',
                nextNodeId: null,
              },
            ],
          },
          {
            id: 'call_teacher',
            label: {
              en: 'Call the teacher',
              vi: 'Gọi thầy cô',
            },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'You sprint to the faculty office and drag a teacher back behind the gym. By the time you return, the beaten guy has vanished—only the bullies are still hanging around, and they see you pointing right at them. With no victim and no proof, the teacher tells everyone to go home.',
                  vi: 'Bạn chạy thục mạng tới phòng giáo viên rồi kéo một thầy giáo quay lại phía sau nhà thể chất. Khi trở lại, người bị đánh đã biến mất tăm—chỉ còn đám bắt nạt đang đứng đó, và chúng thấy rõ bạn đang chỉ thẳng vào mình. Không có nạn nhân lẫn bằng chứng, thầy giáo đành bảo tất cả đi về.',
                },
                effects: { stress: 6 },
                tone: 'neutral',
                feedbackCue: 'none',
                nextNodeId: 'node_cornered_by_bullies',
              },
            ],
          },
          {
            id: 'intervene_hero',
            label: {
              en: 'Intervene and fight the bullies like a hero',
              vi: 'Lao vào đánh đám bắt nạt như người hùng',
            },
            outcomes: [
              {
                weight: 100,
                condition: 'low_martial_arts_bully',
                text: {
                  en: 'You rush straight into the fray behind the gym to pull the bullies off him.',
                  vi: 'Bạn lao thẳng vào cuộc ẩu đả phía sau nhà thể chất để kéo đám bắt nạt ra khỏi gã kia.',
                },
                effects: { health: -55, karma: 10, stress: 12 },
                minHealthFloor: 10,
                tone: 'negative',
                feedbackCue: 'ouch',
                nextNodeId: 'node_hospital_beating',
              },
              {
                weight: 100,
                condition: 'high_martial_arts_bully',
                text: {
                  en: 'You step in smoothly, slip the first bully\'s wild swing, drop two bullies with clean counters and a sweep, and send the rest scrambling back toward the gym doors. The bruised guy scrambles up, thanks you profusely, and vaults the fence to safety. You walk away barely scratched, feeling like a campus legend.',
                  vi: 'Bạn bước vào đầy điềm tĩnh, né gọn cú vung tay của tên đầu tiên, hạ gục hai đứa bằng đòn phản công gọn gàng cùng cú quét trụ, khiến cả bọn hốt hoảng chạy tán loạn về phía cửa nhà thể chất. Gã bị đánh bầm dập lồm cồm đứng dậy, rối rít cảm ơn bạn rồi trèo qua hàng rào tẩu thoát. Bạn bước đi chỉ hơi trầy xước nhẹ, cảm thấy mình như huyền thoại cả trường.',
                },
                effects: { health: -5, karma: 10, happiness: 15, stress: -5 },
                popularityDelta: 15,
                minHealthFloor: 10,
                tone: 'positive',
                feedbackCue: 'none',
                nextNodeId: 'node_martial_hero_predator_twist',
              },
            ],
          },
        ],
      },
      node_cornered_by_bullies: {
        id: 'node_cornered_by_bullies',
        stageNumber: 2,
        title: {
          en: 'Cornered After School',
          vi: 'Bị Đám Bắt Nạt Chặn Đường',
        },
        prompt: {
          en: 'The next afternoon, the same bullies corner you in an alley outside school for snitching. They beat you up, trash your backpack ({usd:40}), and spread rumors across campus that you\'re a rat.',
          vi: 'Chiều hôm sau, chính đám bắt nạt đó chặn đầu bạn trong con hẻm ngoài cổng trường vì tội mách lẻo. Chúng đánh bạn một trận tơi bời, phá nát cặp sách ({usd:40}) và tung tin khắp trường rằng bạn là kẻ mách lẻo.',
        },
        choices: [
          {
            id: 'sprint_past_bullies',
            label: {
              en: 'Try to sprint past the bullies',
              vi: 'Cố chạy vọt qua đám bắt nạt',
            },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'You try to bolt through a gap, take a brutal shoulder check and a flurry of kicks on the way out, and limp home with a trashed {usd:40} backpack while campus rumors explode.',
                  vi: 'Bạn cố lách qua khe hở để chạy thoát nhưng dính trọn cú húc vai và loạt đá dữ dội, tập tễnh về nhà với chiếc cặp sách trị giá {usd:40} bị phá nát trong khi tin đồn lan khắp trường.',
                },
                effects: { health: -24, happiness: -18, stress: 16, cash: -40 },
                minHealthFloor: 5,
                popularityDelta: -15,
                tone: 'negative',
                feedbackCue: 'ouch',
              },
            ],
          },
          {
            id: 'protect_head',
            label: {
              en: 'Curl up and protect your head',
              vi: 'Cuộn người che đầu chịu đòn',
            },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'You curl up to shield your face while they stomp your {usd:40} backpack and mock you mercilessly. You avoid the worst blows, but the humiliation and rat rumors follow you down every hallway.',
                  vi: 'Bạn cuộn người che mặt trong lúc chúng giẫm nát chiếc cặp sách trị giá {usd:40} và chế giễu không thương tiếc. Bạn tránh được đòn nặng nhất, nhưng nỗi nhục cùng tin đồn mách lẻo đeo bám bạn dọc mọi hành lang.',
                },
                effects: { health: -18, happiness: -20, stress: 18, cash: -40 },
                minHealthFloor: 5,
                popularityDelta: -22,
                tone: 'negative',
                feedbackCue: 'ouch',
              },
            ],
          },
        ],
      },
      node_hospital_beating: {
        id: 'node_hospital_beating',
        stageNumber: 2,
        title: {
          en: 'One Month in the Hospital',
          vi: 'Một Tháng Nằm Viện',
        },
        prompt: {
          en: 'You charge in swinging like an action hero and shove one of the bullies back long enough for the beaten guy to scramble up and vault the fence. The rest of the bullies immediately swarm you. You land one desperate punch—then they beat you to shit until a school guard finally breaks it up. You spend an entire month in the hospital with bruised ribs, a cast, and a swollen face, missing weeks of classes.',
          vi: 'Bạn lao vào vung tay như người hùng phim hành động và đẩy lùi một tên đủ lâu để người bị đánh lồm cồm đứng dậy trèo qua hàng rào. Cả nhóm bắt nạt lập tức ùa vào hội đồng bạn. Bạn tung được một cú đấm tuyệt vọng—rồi bị chúng đánh cho nhừ tử đến khi bảo vệ trường chạy tới can ngăn. Bạn phải nằm viện tròn một tháng vì dập xương sườn, bó bột và mặt sưng vù, nghỉ học suốt nhiều tuần.',
        },
        choices: [
          {
            id: 'recover_hospital_bed',
            label: {
              en: 'Try to recover in your hospital bed',
              vi: 'Nằm dưỡng thương trên giường bệnh',
            },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'Weeks drag by in the hospital ward while your ribs slowly knit back together.',
                  vi: 'Nhiều tuần lễ trôi qua chậm chạp trong phòng bệnh khi những vết thương của bạn dần hồi phục.',
                },
                tone: 'neutral',
                feedbackCue: 'none',
                nextNodeId: 'node_hospital_predator_twist',
              },
            ],
          },
        ],
      },
      node_hospital_predator_twist: {
        id: 'node_hospital_predator_twist',
        stageNumber: 3,
        title: {
          en: 'The Evening News',
          vi: 'Bản Tin Thời Sự Buổi Tối',
        },
        prompt: {
          en: 'During your final week in bed, the evening news flashes a mugshot on the TV in your room: it\'s the exact guy you bled for. Police just arrested him as a wanted child predator who had been lurking near school grounds targeting kids. Even the bullies had only been beating him because they caught him red-handed—and your heroic tackle gave him a month-long head start.',
          vi: 'Vào tuần cuối nằm trên giường bệnh, bản tin thời sự buổi tối trên TV hiện lên ảnh truy nã của chính gã bạn đã đổ máu cứu giúp. Cảnh sát vừa bắt giữ hắn vì tội xâm hại trẻ em, chuyên rình rập gần cổng trường nhắm vào học sinh. Ngay cả đám bắt nạt kia cũng chỉ đánh hắn vì bắt quả tang tại trận—còn cú lao vào làm anh hùng của bạn đã giúp hắn có thêm một tháng trốn chạy.',
        },
        choices: [
          {
            id: 'stare_hospital_tv',
            label: {
              en: 'Stare at the hospital TV in silence',
              vi: 'Chết lặng nhìn màn hình TV trong phòng bệnh',
            },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'You stare blankly at the mugshot as the hospital discharges you with a {usd:1200} bill and a month of missed schoolwork to catch up on. Every bone still aches for the worst reason imaginable.',
                  vi: 'Bạn chết lặng nhìn bức ảnh truy nã khi bệnh viện làm thủ tục xuất viện kèm hóa đơn {usd:1200} và cả tháng bài vở còn dang dở. Từng khớp xương vẫn ê ẩm vì lý do tệ hại nhất có thể tưởng tượng.',
                },
                effects: { karma: -20, happiness: -25, stress: 20, cash: -1200 },
                gpaDelta: -0.25,
                tone: 'negative',
                feedbackCue: 'disappointed',
                biographyEntry: {
                  en: 'Spent a month in the hospital after fighting off bullies like a hero to save a wanted child predator.',
                  vi: 'Nằm viện một tháng sau khi liều mình đánh đám bắt nạt như người hùng để giải cứu một tên tội phạm xâm hại trẻ em.',
                },
              },
            ],
          },
        ],
      },
      node_martial_hero_predator_twist: {
        id: 'node_martial_hero_predator_twist',
        stageNumber: 2,
        title: {
          en: 'One Month Later: Evening News',
          vi: 'Một Tháng Sau: Bản Tin Thời Sự',
        },
        onEnterSfx: 'disappointed',
        prompt: {
          en: 'A month later, you are sitting at home when the evening news—and your entire school group chat—explodes with a police mugshot: it\'s the exact guy you rescued behind the gym. Police just arrested him as a wanted child predator who had been stalking kids near the school. Worse yet, the report reveals the bullies had caught him red-handed—and you single-handedly put two of them in the ER while giving a predator a month-long head start. The principal suspends you the next morning as your hero reputation collapses overnight.',
          vi: 'Một tháng sau, khi đang ở nhà, bản tin thời sự buổi tối—và cả nhóm chat toàn trường—bùng nổ với ảnh truy nã của chính gã bạn đã cứu sau nhà thể chất. Cảnh sát vừa bắt giữ hắn vì tội xâm hại trẻ em, chuyên rình rập học sinh quanh trường. Tệ hơn nữa, bản tin cho biết đám bắt nạt đã bắt quả tang hắn tại trận—và một mình bạn đã đánh hai đứa nhập viện cấp cứu để mở đường cho tên tội phạm trốn chạy cả tháng trời. Hiệu trưởng đình chỉ học bạn ngay sáng hôm sau khi danh tiếng người hùng sụp đổ chỉ sau một đêm.',
        },
        choices: [
          {
            id: 'mute_phone_ceiling',
            label: {
              en: 'Mute your phone and stare at the ceiling',
              vi: 'Tắt thông báo điện thoại và nhìn trân trân lên trần nhà',
            },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'You silence the endless flood of screenshots and accept the principal\'s disciplinary suspension notice. Your martial arts legend turned into campus infamy overnight.',
                  vi: 'Bạn tắt tiếng hàng loạt tin nhắn kèm ảnh chụp màn hình và lặng lẽ nhận giấy kỷ luật đình chỉ học từ hiệu trưởng. Danh tiếng cao thủ võ thuật của bạn sụp đổ thành vết nhơ khó gột rửa chỉ sau một đêm.',
                },
                effects: { karma: -25, happiness: -20, stress: 22 },
                popularityDelta: -35,
                disciplinaryWarning: true,
                tone: 'negative',
                feedbackCue: 'none',
                biographyEntry: {
                  en: 'Single-handedly beat up a group of bullies behind the gym to rescue a wanted child predator.',
                  vi: 'Một mình hạ gục cả nhóm bắt nạt sau nhà thể chất để giải cứu một tên tội phạm xâm hại trẻ em.',
                },
              },
            ],
          },
        ],
      },
    },
  },
];
