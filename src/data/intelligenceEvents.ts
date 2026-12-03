import type { LocalizedText, MultiStageEventSpec } from '../types';

export const LOW_SMARTS_AMBIENT_LOGS: LocalizedText[] = [
  {
    en: 'You struggled to follow a fast-paced conversation and nodded along hoping nobody would quiz you.',
    vi: 'Bạn chật vật bắt nhịp một cuộc trò chuyện nhanh và chỉ biết gật đầu cho qua chuyện.',
  },
  {
    en: 'You misread a simple schedule notice and showed up two hours late to an important appointment.',
    vi: 'Bạn đọc nhầm thông báo lịch hẹn đơn giản và đến muộn tận hai tiếng đồng hồ.',
  },
  {
    en: 'People around you sighed impatiently after explaining the same basic instructions three times.',
    vi: 'Mọi người xung quanh thở dài thiếu kiên nhẫn sau khi phải giải thích cùng một hướng dẫn cơ bản đến lần thứ ba.',
  },
  {
    en: 'You bought a "miracle productivity gadget" from a flashy ad before realizing it was useless plastic.',
    vi: 'Bạn mua một "thiết bị thông minh thần kỳ" từ quảng cáo hào nhoáng rồi mới nhận ra đó chỉ là món đồ nhựa vô dụng.',
  },
  {
    en: 'You got confused calculating change at the checkout counter and walked away shortchanged.',
    vi: 'Bạn lúng túng khi tính tiềnทối lại ở quầy thu ngân và rời đi mà không biết mình bị trả thiếu.',
  },
];

export const SEVERE_LOW_SMARTS_AMBIENT_LOGS: LocalizedText[] = [
  {
    en: 'You clicked three obvious pop-up ads in a row and spent all afternoon wondering why your phone froze.',
    vi: 'Bạn bấm liên tiếp vào ba quảng cáo lừa đảo rõ mồn một và mất cả buổi chiều tự hỏi vì sao điện thoại bị treo.',
  },
  {
    en: 'Acquaintances openly talked down to you in slow, exaggerated sentences during group discussions.',
    vi: 'Người quen công khai nói chuyện với bạn bằng giọng chậm rãi, coi thường ngay giữa buổi thảo luận nhóm.',
  },
  {
    en: 'You mixed up basic directions in your own neighborhood and wandered for an hour before finding your street.',
    vi: 'Bạn nhầm lẫn đường đi ngay trong khu phố quen thuộc và đi lạc cả tiếng đồng hồ mới tìm được lối về.',
  },
  {
    en: 'You almost handed your ID and PIN code to a stranger claiming to be a "wallet inspector."',
    vi: 'Bạn suýt nữa đưa cả giấy tờ tùy thân lẫn mã PIN cho một người lạ tự xưng là "nhân viên kiểm tra ví tiền".',
  },
];

export const HIGH_SMARTS_AMBIENT_LOGS: LocalizedText[] = [
  {
    en: 'You spotted a subtle logical flaw in a complex plan within seconds, earning quiet respect from peers.',
    vi: 'Bạn phát hiện ra lỗ hổng logic tinh vi trong một kế hoạch phức tạp chỉ sau vài giây, khiến mọi người nể phục.',
  },
  {
    en: 'Friends and colleagues kept coming to you first whenever they needed a difficult problem untangled.',
    vi: 'Bạn bè và đồng nghiệp luôn tìm đến bạn đầu tiên mỗi khi cần tháo gỡ một vấn đề hóc búa.',
  },
  {
    en: 'You breezed through a dense technical manual in one evening and mastered the entire workflow.',
    vi: 'Bạn đọc thông thạo một tài liệu chuyên sâu chỉ trong một buổi tối và nắm trọn quy trình vận hành.',
  },
  {
    en: 'You immediately recognized the red flags in a slick investment pitch and warned others before they lost money.',
    vi: 'Bạn lập tức nhận ra các dấu hiệu bất thường trong một lời mời đầu tư bóng bẩy và kịp thời cảnh báo mọi người.',
  },
  {
    en: 'Your sharp analytical instincts turned a chaotic schedule into a smooth, effortless routine.',
    vi: 'Tư duy phân tích sắc bén giúp bạn biến một lịch trình hỗn độn thành quy trình gọn gàng, hiệu quả.',
  },
];

export const GENIUS_SMARTS_AMBIENT_LOGS: LocalizedText[] = [
  {
    en: 'Mentors and senior specialists remarked that your pattern-recognition speed feels generational.',
    vi: 'Các bậc tiền bối và chuyên gia kỳ cựu nhận xét khả năng nhận diện quy luật của bạn thuộc hàng hiếm có.',
  },
  {
    en: 'You solved a months-old bottleneck during a ten-minute coffee break, leaving the room stunned.',
    vi: 'Bạn hóa giải một nút thắt tồn đọng suốt nhiều tháng chỉ trong mười phút nghỉ giải lao khiến cả phòng kinh ngạc.',
  },
  {
    en: 'Your mind raced three steps ahead of every debate, though overthinking minor details kept you up late.',
    vi: 'Đầu óc bạn luôn đi trước mọi cuộc tranh luận ba bước, dù thói quen suy nghĩ quá kỹ đôi lúc khiến bạn khó ngủ.',
  },
  {
    en: 'People half-jokingly asked if you have a photographic memory after you recalled pages of data verbatim.',
    vi: 'Mọi người nửa đùa nửa thật hỏi liệu bạn có trí nhớ siêu phàm không sau khi bạn đọc vanh vách hàng trang dữ liệu.',
  },
];

export interface EverydayBlunderTemplate {
  costUsd: number;
  text: LocalizedText;
}

export const LOW_SMARTS_EVERYDAY_BLUNDER_LOGS: EverydayBlunderTemplate[] = [
  {
    costUsd: 140,
    text: {
      en: 'You forgot to cancel three "free trial" app subscriptions for a full year and got billed {usd:140} in non-refundable renewals.',
      vi: 'Bạn quên hủy ba gói đăng ký "dùng thử miễn phí" suốt cả năm và bị trừ {usd:140} phí gia hạn không thể hoàn lại.',
    },
  },
  {
    costUsd: 220,
    text: {
      en: 'You misread the fine print on a utility bill and paid {usd:220} in avoidable late penalties and expediting fees.',
      vi: 'Bạn đọc sót phần chữ nhỏ trên hóa đơn dịch vụ và phải trả {usd:220} tiền phạt chậm nộp cùng phí xử lý gấp.',
    },
  },
  {
    costUsd: 180,
    text: {
      en: 'You ticked every optional "premium protection" checkbox on a routine checkout form, losing {usd:180} to predatory add-on fees.',
      vi: 'Bạn đánh dấu chọn toàn bộ các ô "bảo hiểm cao cấp" tự nguyện trên tờ đơn mua hàng, mất oan {usd:180} phí dịch vụ kèm theo.',
    },
  },
  {
    costUsd: 260,
    text: {
      en: 'You wired {usd:260} to a fake "parcel customs release" SMS link before realizing you never ordered anything abroad.',
      vi: 'Bạn chuyển khoản {usd:260} vào đường dẫn tin nhắn giả mạo "phí thông quan bưu kiện" trước khi nhớ ra mình chẳng hề đặt món hàng quốc tế nào.',
    },
  },
];

export const INTELLIGENCE_MULTI_STAGE_EVENTS: MultiStageEventSpec[] = [
  // ============================================================================
  // A. 6 LOW-INTELLIGENCE MULTI-STAGE EVENTS (Smarts < 30 -> maxSmarts: 29)
  // ============================================================================
  {
    id: 'int_mocked_class_dunce',
    category: 'intelligence',
    icon: 'everydayBlunder',
    eventTone: 'ordinary',
    title: {
      en: 'Mocked as the "Class Dunce"',
      vi: 'Bị Chế Giễu Là "Đầu Óc Chậm Chạp"',
    },
    minAge: 8,
    maxAge: 17,
    maxSmarts: 29,
    requiresInSchool: true,
    totalStages: 2,
    entryNodeId: 'stage_1',
    nodes: {
      stage_1: {
        id: 'stage_1',
        stageNumber: 1,
        prompt: {
          en: 'Your teacher calls you to the front chalkboard to solve a foundational homework problem. You stare blankly at the numbers as your mind freezes up, and a wave of giggles and whispered insults ("class dunce!") ripples across the rows behind you.',
          vi: 'Giáo viên gọi bạn lên bảng giải một bài tập cơ bản. Bạn đứng đờ người nhìn những con số khi đầu óc trống rỗng, còn phía dưới lớp bắt đầu rộ lên tiếng cười khúc khích và những lời xì xào chế giễu.',
        },
        choices: [
          {
            id: 'stay_after_class',
            label: {
              en: 'Admit you are lost and ask the teacher for after-school help',
              vi: 'Thẳng thắn nhận mình chưa hiểu và xin thầy cô phụ đạo thêm sau giờ học',
            },
            outcomes: [
              {
                weight: 100,
                nextNodeId: 'stage_2_practice',
                smartsDelta: 3,
                gpaDelta: 4,
                stressDelta: 1,
                text: {
                  en: 'The teacher appreciates your honesty, quiets the class, and invites you to stay thirty minutes after the bell.',
                  vi: 'Giáo viên ghi nhận sự cầu thị của bạn, nhắc cả lớp giữ trật tự và hẹn bạn ở lại ba mươi phút sau giờ tan học.',
                },
                tone: 'positive',
              },
            ],
          },
          {
            id: 'play_class_clown',
            label: {
              en: 'Draw a funny doodle on the board and laugh along as the class clown',
              vi: 'Vẽ nguệch ngoạc hình hài hước lên bảng rồi cười xòa làm trò vui cho cả lớp',
            },
            outcomes: [
              {
                weight: 100,
                nextNodeId: 'stage_2_clown',
                happinessDelta: 2,
                popularityDelta: 4,
                gpaDelta: -4,
                text: {
                  en: 'The class bursts out laughing, though the teacher shakes their head and docks your participation grade.',
                  vi: 'Cả lớp bật cười rần rần, nhưng giáo viên lắc đầu ngao ngán và trừ điểm chuyên cần của bạn.',
                },
                tone: 'neutral',
              },
            ],
          },
          {
            id: 'snap_angrily',
            label: {
              en: 'Throw the chalk down and snap angrily at the kids laughing',
              vi: 'Ném viên phấn xuống bục và lớn tiếng cãi lại những kẻ đang cười nhạo',
            },
            outcomes: [
              {
                weight: 100,
                nextNodeId: 'stage_2_detention',
                happinessDelta: -6,
                stressDelta: 6,
                popularityDelta: -4,
                text: {
                  en: 'The room goes dead silent before the teacher orders you to the hallway with a disciplinary slip.',
                  vi: 'Cả phòng học im bặt trước khi giáo viên yêu cầu bạn ra hành lang cùng biên bản kỷ luật.',
                },
                tone: 'negative',
              },
            ],
          },
        ],
      },
      stage_2_practice: {
        id: 'stage_2_practice',
        stageNumber: 2,
        prompt: {
          en: 'After the final bell, the teacher patiently breaks the concepts down using simple visual steps and offers you an extra practice workbook for the semester.',
          vi: 'Sau tiếng chuông tan trường, giáo viên kiên nhẫn giảng lại từng bước bằng sơ đồ trực quan và tặng bạn một cuốn bài tập rèn luyện thêm cho học kỳ này.',
        },
        choices: [
          {
            id: 'complete_workbook',
            label: {
              en: 'Work through every practice page step by step',
              vi: 'Chăm chỉ làm hết từng trang bài tập rèn luyện',
            },
            outcomes: [
              {
                weight: 100,
                smartsDelta: 4,
                gpaDelta: 5,
                happinessDelta: 3,
                text: {
                  en: 'Slow, steady practice paid off—you answered the next quiz cleanly and felt your confidence grow.',
                  vi: 'Sự cần cù bù thông minh đã phát huy tác dụng—bạn vượt qua bài kiểm tra tiếp theo trơn tru và tự tin hơn hẳn.',
                },
                tone: 'positive',
              },
            ],
          },
          {
            id: 'skim_basics',
            label: {
              en: 'Review just enough to pass tomorrow’s homework check',
              vi: 'Chỉ xem lướt qua vừa đủ để đối phó bài tập ngày mai',
            },
            outcomes: [
              {
                weight: 100,
                smartsDelta: 1,
                gpaDelta: 2,
                text: {
                  en: 'You scraped by on the next assignment without embarrassment.',
                  vi: 'Bạn qua được đợt kiểm tra bài cũ hôm sau mà không còn bị bẽ mặt.',
                },
                tone: 'neutral',
              },
            ],
          },
        ],
      },
      stage_2_clown: {
        id: 'stage_2_clown',
        stageNumber: 2,
        prompt: {
          en: 'At lunch, kids clap you on the back for the stunt, but when the graded test papers are handed back, a big red "D-" sits at the top of your sheet.',
          vi: 'Giờ nghỉ trưa, đám bạn vỗ vai khen màn pha trò của bạn, nhưng khi phát bài kiểm tra, con điểm kém đỏ chót nằm ngay đầu trang giấy.',
        },
        choices: [
          {
            id: 'borrow_notes',
            label: {
              en: 'Quietly ask a kind classmate to explain what you missed',
              vi: 'Kín đáo nhờ một người bạn tốt bụng giảng lại những câu làm sai',
            },
            outcomes: [
              {
                weight: 100,
                smartsDelta: 2,
                gpaDelta: 2,
                text: {
                  en: 'Your classmate walked you through the basics over lunch, helping you salvage the next quiz.',
                  vi: 'Người bạn kiên nhẫn chỉ lại kiến thức căn bản trong giờ nghỉ, giúp bạn gỡ điểm ở bài kiểm tra sau.',
                },
                tone: 'positive',
              },
            ],
          },
          {
            id: 'hide_test_paper',
            label: {
              en: 'Stuff the test paper into the bottom of your backpack and forget it',
              vi: 'Nhét vội bài kiểm tra xuống đáy cặp rồi mặc kệ',
            },
            outcomes: [
              {
                weight: 100,
                gpaDelta: -4,
                happinessDelta: -4,
                feedbackCue: 'disappointed',
                outcomeSfx: 'disappointed',
                text: {
                  en: 'Ignoring the material left you even further behind by the end of the term.',
                  vi: 'Việc trốn tránh kiến thức khiến bạn càng tụt hậu sâu hơn vào cuối học kỳ.',
                },
                tone: 'negative',
              },
            ],
          },
        ],
      },
      stage_2_detention: {
        id: 'stage_2_detention',
        stageNumber: 2,
        prompt: {
          en: 'In afternoon detention, the supervising counselor asks why you lost your temper instead of asking for academic support.',
          vi: 'Trong buổi phạt留 trường buổi chiều, giáo viên giám thị hỏi vì sao bạn lại nổi nóng thay vì nhờ thầy cô hỗ trợ học tập.',
        },
        choices: [
          {
            id: 'apologize_and_study',
            label: {
              en: 'Apologize and spend detention finishing your study worksheet',
              vi: 'Xin lỗi thầy cô và tận dụng giờ phạt để hoàn thành phiếu bài tập',
            },
            outcomes: [
              {
                weight: 100,
                smartsDelta: 2,
                gpaDelta: 2,
                stressDelta: -2,
                text: {
                  en: 'You cooled off and used the quiet hour to finally understand the lesson.',
                  vi: 'Bạn bình tĩnh lại và tận dụng một giờ yên tĩnh để hiểu được bài học.',
                },
                tone: 'neutral',
              },
            ],
          },
          {
            id: 'sulk_in_silence',
            label: {
              en: 'Cross your arms and stare at the clock until the bell rings',
              vi: 'Khoanh tay nhìn đồng hồ chằm chằm chờ hết giờ phạt',
            },
            outcomes: [
              {
                weight: 100,
                happinessDelta: -5,
                gpaDelta: -3,
                feedbackCue: 'disappointed',
                outcomeSfx: 'disappointed',
                text: {
                  en: 'You walked home frustrated and learned nothing from the lost afternoon.',
                  vi: 'Bạn lê bước về nhà trong tâm trạng bực bội và chẳng thu nạp thêm được chữ nào.',
                },
                tone: 'negative',
              },
            ],
          },
        ],
      },
    },
  },

  {
    id: 'int_tricked_taking_blame',
    category: 'intelligence',
    icon: 'scamTrap',
    eventTone: 'ordinary',
    title: {
      en: 'Tricked Into Taking the Blame',
      vi: 'Bị Dụ Gánh Tội Hộ Bạn Bè',
    },
    minAge: 11,
    maxAge: 18,
    maxSmarts: 29,
    requiresInSchool: true,
    totalStages: 2,
    entryNodeId: 'stage_1',
    nodes: {
      stage_1: {
        id: 'stage_1',
        stageNumber: 1,
        prompt: {
          en: 'Two smooth-talking older students corner you near the lockers with big smiles. They hand you a zipped pouch stuffed with stolen answer keys and banned fireworks, promising you will be part of their "inner circle" if you stash it in your backpack for one period.',
          vi: 'Hai học sinh khóa trên dẻo miệng chặn bạn gần dãy tủ đồ với nụ cười thân thiện. Họ dúi vào tay bạn một chiếc túi kéo khóa nhét đầy đáp án thi trộm được và pháo cấm, hứa sẽ cho bạn gia nhập "nhóm đàn anh" nếu bạn cất hộ vào cặp trong một tiết học.',
        },
        choices: [
          {
            id: 'gullibly_hold_bag',
            label: {
              en: 'Believe their promise and tuck the pouch into your backpack',
              vi: 'Tin lời hứa hẹn và cất chiếc túi vào cặp sách của mình',
            },
            outcomes: [
              {
                weight: 100,
                nextNodeId: 'stage_2_busted',
                stressDelta: 8,
                text: {
                  en: 'Ten minutes later, the vice principal and hall monitors march into your classroom for a surprise bag inspection.',
                  vi: 'Mười phút sau, hiệu phó cùng ban giám thị bước thẳng vào lớp bạn để kiểm tra cặp sách đột xuất.',
                },
                tone: 'negative',
              },
            ],
          },
          {
            id: 'question_story',
            label: {
              en: 'Ask why they cannot keep it in their own lockers if it is harmless',
              vi: 'Hỏi vặn lại vì sao họ không tự cất trong tủ của mình nếu thứ đó vô hại',
            },
            outcomes: [
              {
                weight: 100,
                nextNodeId: 'stage_2_pushback',
                smartsDelta: 2,
                text: {
                  en: 'Their friendly grins vanish and they try to guilt-trip you into staying quiet as footsteps echo down the hall.',
                  vi: 'Nụ cười thân thiện của họ tắt ngấm, cả hai quay sang gây sức ép buộc bạn giữ im lặng khi có tiếng bước chân giám thị vọng lại.',
                },
                tone: 'neutral',
              },
            ],
          },
          {
            id: 'walk_away_fast',
            label: {
              en: 'Shake your head and walk straight into your classroom',
              vi: 'Lắc đầu từ chối rồi đi thẳng vào lớp học',
            },
            outcomes: [
              {
                weight: 100,
                nextNodeId: 'stage_2_safe',
                karmaDelta: 2,
                text: {
                  en: 'They mutter insults behind your back and hurry toward the stairwell just before the bell rings.',
                  vi: 'Họ lầm bầm chửi đổng sau lưng bạn rồi vội vã chuồn về phía cầu thang ngay trước khi chuông reo.',
                },
                tone: 'positive',
              },
            ],
          },
        ],
      },
      stage_2_busted: {
        id: 'stage_2_busted',
        stageNumber: 2,
        prompt: {
          en: 'The vice principal unzips the pouch on your desk in front of everyone. The two older students watching from the hallway window pretend they have never seen you before in their lives.',
          vi: 'Thầy hiệu phó kéo khóa chiếc túi ngay trên bàn học của bạn trước mặt cả lớp. Hai kẻ khóa trên đứng nhìn qua cửa sổ hành lang lập tức ngoảnh mặt làm ngơ như chưa từng quen biết bạn.',
        },
        choices: [
          {
            id: 'take_the_fall',
            label: {
              en: 'Stammer helplessly and end up taking the full suspension yourself',
              vi: 'Ấp úng không biết giải thích sao và đành chịu toàn bộ án kỷ luật',
            },
            outcomes: [
              {
                weight: 100,
                gpaDelta: -8,
                happinessDelta: -10,
                stressDelta: 10,
                feedbackCue: 'disappointed',
                outcomeSfx: 'disappointed',
                text: {
                  en: 'You were played for a gullible scapegoat—your academic record took a heavy hit while the real culprits walked free.',
                  vi: 'Bạn đã bị biến thành con tốt thí mạng—học bạ bị ghi kỷ luật nặng trong khi thủ phạm thực sự nhởn nhơ ngoài vòng.',
                },
                tone: 'negative',
              },
            ],
          },
          {
            id: 'name_the_culprits',
            label: {
              en: 'Tell the vice principal exactly who handed you the pouch in the hall',
              vi: 'Khai rõ với thầy hiệu phó ai đã đưa chiếc túi cho bạn ngoài hành lang',
            },
            outcomes: [
              {
                weight: 100,
                gpaDelta: -3,
                happinessDelta: -5,
                smartsDelta: 2,
                feedbackCue: 'disappointed',
                outcomeSfx: 'disappointed',
                text: {
                  en: 'Security cameras confirmed your story, reducing your penalty to a warning—a bitter lesson against blind trust.',
                  vi: 'Camera hành lang xác nhận lời bạn nói nên hình phạt giảm xuống mức cảnh cáo—một bài học đắt giá về sự cả tin.',
                },
                tone: 'negative',
              },
            ],
          },
        ],
      },
      stage_2_pushback: {
        id: 'stage_2_pushback',
        stageNumber: 2,
        prompt: {
          en: 'A hall monitor rounds the corner and spots the three of you arguing over the half-open pouch.',
          vi: 'Giám thị vừa rẽ qua góc hành lang và bắt gặp cả ba đang giằng co bên chiếc túi mở hé.',
        },
        choices: [
          {
            id: 'step_back_hands_up',
            label: {
              en: 'Step back immediately with your hands empty',
              vi: 'Lùi lại ngay lập tức với hai bàn tay không',
            },
            outcomes: [
              {
                weight: 100,
                smartsDelta: 2,
                happinessDelta: 3,
                text: {
                  en: 'The pouch dropped at their feet, and the monitor marched the two older students straight to the office.',
                  vi: 'Chiếc túi rơi ngay dưới chân hai kẻ khóa trên và giám thị lập tức áp giải cả hai lên văn phòng.',
                },
                tone: 'positive',
              },
            ],
          },
          {
            id: 'panic_and_run',
            label: {
              en: 'Panic and bolt down the corridor',
              vi: 'Hoảng hốt bỏ chạy dọc hành lang',
            },
            outcomes: [
              {
                weight: 100,
                stressDelta: 5,
                gpaDelta: -2,
                feedbackCue: 'disappointed',
                outcomeSfx: 'disappointed',
                text: {
                  en: 'Running made you look suspicious, earning you a lecture and a hallway detention slip.',
                  vi: 'Hành động bỏ chạy khiến bạn bị nghi ngờ oan và phải nhận một phiếu phạt trực nhật hành lang.',
                },
                tone: 'negative',
              },
            ],
          },
        ],
      },
      stage_2_safe: {
        id: 'stage_2_safe',
        stageNumber: 2,
        prompt: {
          en: 'Midway through first period, an announcement echoes over the PA system after the two older students were caught red-handed during a locker sweep.',
          vi: 'Giữa tiết học đầu tiên, loa phát thanh nhà trường thông báo hai học sinh khóa trên vừa bị bắt quả tang trong đợt kiểm tra tủ đồ.',
        },
        choices: [
          {
            id: 'focus_on_lesson',
            label: {
              en: 'Breathe a sigh of relief and focus on your notebook',
              vi: 'Thở phào nhẹ nhõm và tập trung ghi chép bài giảng',
            },
            outcomes: [
              {
                weight: 100,
                smartsDelta: 2,
                happinessDelta: 4,
                gpaDelta: 2,
                text: {
                  en: 'Refusing to be a gullible pawn saved your record and boosted your self-respect.',
                  vi: 'Từ chối làm con rối cả tin đã cứu học bạ của bạn và giúp bạn thêm vững vàng.',
                },
                tone: 'positive',
              },
            ],
          },
        ],
      },
    },
  },

  {
    id: 'int_group_project_meltdown',
    category: 'intelligence',
    icon: 'everydayBlunder',
    eventTone: 'ordinary',
    title: {
      en: 'Failing Group Project Meltdown',
      vi: 'Lạc Lõng Trong Đồ Án Nhóm',
    },
    minAge: 14,
    maxAge: 22,
    maxSmarts: 29,
    requiresInSchool: true,
    totalStages: 2,
    entryNodeId: 'stage_1',
    nodes: {
      stage_1: {
        id: 'stage_1',
        stageNumber: 1,
        prompt: {
          en: 'The night before the major term presentation, your group opens your shared slides and groans in horror—you misunderstood the prompt completely and wrote three pages on the wrong topic. The group leader threatens to remove your name from the cover slide.',
          vi: 'Đêm trước buổi thuyết trình cuối kỳ quan trọng, cả nhóm mở phần bài làm chung và kêu trời—bạn đã hiểu sai hoàn toàn đề bài và viết ba trang lệch hẳn chủ đề. Nhóm trưởng dọa sẽ xóa tên bạn khỏi trang bìa đồ án.',
        },
        choices: [
          {
            id: 'all_nighter_rebuild',
            label: {
              en: 'Stay up all night rebuilding the charts and formatting under their outline',
              vi: 'Thức trắng đêm làm lại biểu đồ và dàn trang theo đúng dàn ý của nhóm',
            },
            outcomes: [
              {
                weight: 100,
                nextNodeId: 'stage_2_rebuilt',
                smartsDelta: 3,
                stressDelta: 8,
                healthDelta: -2,
                text: {
                  en: 'With three cups of coffee and step-by-step checklists, you painstakingly rewrote every slide by dawn.',
                  vi: 'Với ba cốc cà phê và bảng hướng dẫn chi tiết, bạn cặm cụi sửa lại từng trang trình chiếu cho tới lúc bình minh.',
                },
                tone: 'positive',
              },
            ],
          },
          {
            id: 'pay_teammate_cover',
            label: {
              en: 'Offer a teammate {usd:60} to rewrite your section overnight',
              vi: 'Trả cho một thành viên {usd:60} để họ viết lại phần của bạn trong đêm',
            },
            costUsd: 60,
            outcomes: [
              {
                weight: 100,
                nextNodeId: 'stage_2_paid',
                cashDelta: -60,
                text: {
                  en: 'Your teammate pockets the {usd:60} and patches the slides together before morning class.',
                  vi: 'Người bạn cùng nhóm nhận {usd:60} và kịp vá lại bộ trang chiếu trước giờ lên lớp sáng hôm sau.',
                },
                tone: 'neutral',
              },
            ],
          },
          {
            id: 'give_up_zero',
            label: {
              en: 'Throw your hands up and tell them to take your name off',
              vi: 'Buông xuôi tất cả và bảo họ cứ xóa tên bạn đi',
            },
            outcomes: [
              {
                weight: 100,
                nextNodeId: 'stage_2_dropped',
                gpaDelta: -8,
                happinessDelta: -7,
                feedbackCue: 'disappointed',
                outcomeSfx: 'disappointed',
                text: {
                  en: 'They deleted your name immediately and submitted the deck without you.',
                  vi: 'Họ xóa tên bạn ngay lập tức và nộp bài thuyết trình mà không có bạn.',
                },
                tone: 'negative',
              },
            ],
          },
        ],
      },
      stage_2_rebuilt: {
        id: 'stage_2_rebuilt',
        stageNumber: 2,
        prompt: {
          en: 'During the morning presentation, the instructor points directly to your rebuilt charts and asks you to explain the takeaway.',
          vi: 'Trong buổi thuyết trình sáng hôm sau, giảng viên chỉ thẳng vào phần biểu đồ bạn vừa làm lại và yêu cầu bạn giải thích kết luận chính.',
        },
        choices: [
          {
            id: 'explain_carefully',
            label: {
              en: 'Read from your cue cards slowly and clearly',
              vi: 'Đọc chậm rãi và rõ ràng theo tấm thẻ ghi chú đã chuẩn bị',
            },
            outcomes: [
              {
                weight: 100,
                smartsDelta: 2,
                gpaDelta: 4,
                happinessDelta: 4,
                text: {
                  en: 'Your preparation held up—the group earned a solid B+ and your teammates respected your grit.',
                  vi: 'Sự chuẩn bị kỹ lưỡng đã cứu nguy—cả nhóm đạt điểm khá giỏi và các thành viên đều ghi nhận nỗ lực của bạn.',
                },
                tone: 'positive',
              },
            ],
          },
        ],
      },
      stage_2_paid: {
        id: 'stage_2_paid',
        stageNumber: 2,
        prompt: {
          en: 'Your name stays on the slide deck, though during Q&A you have no idea what your section actually says.',
          vi: 'Tên bạn vẫn được giữ trên bài thuyết trình, nhưng đến phần hỏi đáp bạn hoàn toàn mù tịt về nội dung mục của mình.',
        },
        choices: [
          {
            id: 'let_leader_answer',
            label: {
              en: 'Nod silently and let the group leader answer every question',
              vi: 'Gật đầu im lặng và để nhóm trưởng trả lời toàn bộ câu hỏi',
            },
            outcomes: [
              {
                weight: 100,
                gpaDelta: 1,
                happinessDelta: -2,
                feedbackCue: 'disappointed',
                outcomeSfx: 'disappointed',
                text: {
                  en: 'You passed the project on paper, but paying {usd:60} to hide your confusion left a hollow feeling.',
                  vi: 'Bạn qua môn trên giấy tờ, nhưng việc phải tốn {usd:60} để che giấu sự lúng túng khiến bạn chẳng mấy vui vẻ.',
                },
                tone: 'neutral',
              },
            ],
          },
        ],
      },
      stage_2_dropped: {
        id: 'stage_2_dropped',
        stageNumber: 2,
        prompt: {
          en: 'While your former teammates present to applause, the instructor marks a zero next to your name in the gradebook.',
          vi: 'Trong khi nhóm cũ thuyết trình nhận tràng pháo tay, giảng viên ghi thẳng điểm 0 bên cạnh tên bạn trong sổ điểm.',
        },
        choices: [
          {
            id: 'beg_makeup_paper',
            label: {
              en: 'Ask the instructor if you can submit a remedial solo report for partial credit',
              vi: 'Xin giảng viên cho nộp bài tiểu luận cá nhân gỡ lại một phần điểm',
            },
            outcomes: [
              {
                weight: 100,
                smartsDelta: 1,
                gpaDelta: -2,
                stressDelta: 5,
                feedbackCue: 'disappointed',
                outcomeSfx: 'disappointed',
                text: {
                  en: 'You salvaged a bare D- after a exhausting weekend of remedial writing.',
                  vi: 'Bạn chỉ gỡ lại được mức điểm vớt sau một cuối tuần chật vật viết bài bù.',
                },
                tone: 'negative',
              },
            ],
          },
        ],
      },
    },
  },

  {
    id: 'int_double_money_dm_scam',
    category: 'intelligence',
    icon: 'scamTrap',
    eventTone: 'ordinary',
    title: {
      en: 'The "Guaranteed Double-Your-Money" DM',
      vi: 'Bẫy Đầu Tư "Nhân Đôi Tài Khoản" Qua Tin Nhắn',
    },
    minAge: 18,
    maxAge: 75,
    maxSmarts: 29,
    totalStages: 2,
    entryNodeId: 'stage_1',
    nodes: {
      stage_1: {
        id: 'stage_1',
        stageNumber: 1,
        prompt: {
          en: 'A verified-looking social media account filled with rented supercar photos sends you a private message: "VIP Arbitrage Pool closing in 15 minutes! Deposit {usd:450} today and receive a guaranteed {usd:900} payout by tomorrow noon—zero risk!"',
          vi: 'Một tài khoản mạng xã hội có tích xanh giả tạo ngập tràn ảnh siêu xe nhắn riêng cho bạn: "Quỹ Đầu Tư VIP sắp đóng sau 15 phút! Nạp {usd:450} hôm nay để nhận ngay {usd:900} cam kết vào trưa mai—không rủi ro!"',
        },
        choices: [
          {
            id: 'wire_initial_deposit',
            label: {
              en: 'Wire {usd:450} immediately before the VIP timer runs out',
              vi: 'Chuyển khoản ngay {usd:450} kẻo hết suất VIP',
            },
            outcomes: [
              {
                weight: 100,
                nextNodeId: 'stage_2_unlock_fee',
                cashDelta: -450,
                feedbackCue: 'disappointed',
                outcomeSfx: 'disappointed',
                text: {
                  en: 'You sent {usd:450} and watched a flashy fake dashboard animate your balance up to "{usd:1100}."',
                  vi: 'Bạn chuyển {usd:450} và nhìn bảng điện tử giả mạo nhảy số dư ảo lên "{usd:1100}".',
                },
                tone: 'negative',
              },
            ],
          },
          {
            id: 'ask_trusted_friend',
            label: {
              en: 'Send a screenshot to a sharper friend or family member before touching your wallet',
              vi: 'Chụp màn hình gửi hỏi ý kiến người thân hoặc bạn bè hiểu biết trước khi chuyển tiền',
            },
            outcomes: [
              {
                weight: 100,
                nextNodeId: 'stage_2_friend_warns',
                smartsDelta: 2,
                text: {
                  en: 'Your friend calls you back within thirty seconds telling you not to touch that link.',
                  vi: 'Bạn của bạn gọi lại ngay sau ba mươi giây và dặn tuyệt đối không được bấm vào đường dẫn đó.',
                },
                tone: 'positive',
              },
            ],
          },
          {
            id: 'block_and_delete',
            label: {
              en: 'Delete the message and close the app',
              vi: 'Xóa tin nhắn và đóng ứng dụng',
            },
            outcomes: [
              {
                weight: 100,
                nextNodeId: 'stage_2_blocked',
                smartsDelta: 1,
                text: {
                  en: 'You resisted the flashy countdown timer and kept your wallet closed.',
                  vi: 'Bạn cưỡng lại được đồng hồ đếm ngược hào nhoáng và giữ chặt ví tiền.',
                },
                tone: 'neutral',
              },
            ],
          },
        ],
      },
      stage_2_unlock_fee: {
        id: 'stage_2_unlock_fee',
        stageNumber: 2,
        prompt: {
          en: 'The next morning, when you tap "Withdraw," an alert pops up: "Account Frozen! Wire an additional {usd:750} tax-verification fee within 1 hour to release your funds."',
          vi: 'Sáng hôm sau, khi bạn bấm nút "Rút tiền", hệ thống báo: "Tài khoản tạm khóa! Vui lòng nạp thêm {usd:750} phí xác minh thuế trong vòng 1 giờ để giải ngân."',
        },
        choices: [
          {
            id: 'wire_more_money',
            label: {
              en: 'Send the extra {usd:750} hoping to rescue your deposit',
              vi: 'Chuyển thêm {usd:750} với hy vọng rút được cả gốc lẫn lãi',
            },
            outcomes: [
              {
                weight: 100,
                cashDelta: -750,
                happinessDelta: -14,
                stressDelta: 12,
                feedbackCue: 'disappointed',
                outcomeSfx: 'disappointed',
                text: {
                  en: 'The instant your second transfer cleared, the website vanished and the account blocked you—total scam loss: {usd:1200}!',
                  vi: 'Ngay khi lệnh chuyển tiền thứ hai hoàn tất, trang web biến mất và tài khoản kia chặn bạn—tổng cộng bạn bị lừa mất {usd:1200}!',
                },
                tone: 'negative',
              },
            ],
          },
          {
            id: 'accept_initial_loss',
            label: {
              en: 'Stop sending money and realize you were scammed out of {usd:450}',
              vi: 'Dừng lại ngay và chấp nhận sự thật rằng mình đã bị lừa mất {usd:450}',
            },
            outcomes: [
              {
                weight: 100,
                happinessDelta: -8,
                smartsDelta: 2,
                feedbackCue: 'disappointed',
                outcomeSfx: 'disappointed',
                text: {
                  en: 'The scammer deleted their profile ten minutes later. Losing {usd:450} stung, but stopping saved you from an even deeper hole.',
                  vi: 'Kẻ lừa đảo xóa tài khoản mười phút sau đó. Mất {usd:450} rất xót xa, nhưng dừng lại kịp lúc đã giúp bạn không mất thêm.',
                },
                tone: 'negative',
              },
            ],
          },
        ],
      },
      stage_2_friend_warns: {
        id: 'stage_2_friend_warns',
        stageNumber: 2,
        prompt: {
          en: 'Your friend shows you a consumer warning bulletin exposing that exact "VIP Arbitrage" template as a notorious advance-fee scam.',
          vi: 'Người bạn gửi cho bạn bản tin cảnh báo an ninh mạng vạch trần chiêu trò "Quỹ Đầu Tư VIP" đó chính là bẫy lừa đảo nạp tiền quen thuộc.',
        },
        choices: [
          {
            id: 'report_profile',
            label: {
              en: 'Report the scammer profile and thank your friend',
              vi: 'Báo cáo tài khoản lừa đảo và cảm ơn người bạn của mình',
            },
            outcomes: [
              {
                weight: 100,
                smartsDelta: 2,
                happinessDelta: 4,
                karmaDelta: 2,
                text: {
                  en: 'Asking for a second opinion saved you hundreds of dollars and taught you what phishing red flags look like.',
                  vi: 'Việc tham khảo ý kiến người có kinh nghiệm đã cứu bạn khỏi mất tiền oan và giúp bạn nhận diện dấu hiệu lừa đảo.',
                },
                tone: 'positive',
              },
            ],
          },
        ],
      },
      stage_2_blocked: {
        id: 'stage_2_blocked',
        stageNumber: 2,
        prompt: {
          en: 'Two days later, local news reports that dozens of victims lost their savings to that exact social media investment ring.',
          vi: 'Hai ngày sau, bản tin thời sự đưa tin hàng chục nạn nhân vừa mất sạch tiền tiết kiệm vì đường dây đầu tư ảo trên mạng xã hội đó.',
        },
        choices: [
          {
            id: 'stay_cautious',
            label: {
              en: 'Turn off DMs from strangers to stay safe',
              vi: 'Tắt tính năng nhận tin nhắn từ người lạ để phòng ngừa',
            },
            outcomes: [
              {
                weight: 100,
                smartsDelta: 2,
                happinessDelta: 3,
                text: {
                  en: 'You dodged a costly trap by keeping strangers out of your inbox.',
                  vi: 'Bạn đã tránh được một cái bẫy tốn kém nhờ cảnh giác với tin nhắn người lạ.',
                },
                tone: 'positive',
              },
            ],
          },
        ],
      },
    },
  },

  {
    id: 'int_predatory_contract_fees',
    category: 'intelligence',
    icon: 'everydayBlunder',
    eventTone: 'ordinary',
    title: {
      en: 'Predatory Contract & Hidden Fees',
      vi: 'Hợp Đồng Gài Bẫy & Phí Ẩn',
    },
    minAge: 18,
    maxAge: 70,
    maxSmarts: 29,
    totalStages: 2,
    entryNodeId: 'stage_1',
    nodes: {
      stage_1: {
        id: 'stage_1',
        stageNumber: 1,
        prompt: {
          en: 'A fast-talking booth salesperson hands you a tablet and a "free VIP home & mobile upgrade" contract filled with tiny eight-point legal text. "Just tap Sign on the three yellow boxes right now—today is the final day for zero upfront cost!"',
          vi: 'Một nhân viên tư vấn hoạt ngôn đưa cho bạn máy tính bảng cùng bản hợp đồng "nâng cấp gói tiện ích VIP miễn phí" dày đặc chữ nhỏ li ti. "Anh/chị chỉ cần ký nhanh vào ba ô màu vàng ngay bây giờ—hôm nay là ngày cuối được miễn phí lắp đặt!"',
        },
        choices: [
          {
            id: 'sign_blindly',
            label: {
              en: 'Sign all three boxes right away without reading the fine print',
              vi: 'Ký nhanh cả ba ô ngay lập tức mà không đọc phần chữ nhỏ',
            },
            outcomes: [
              {
                weight: 100,
                nextNodeId: 'stage_2_penalty_bill',
                feedbackCue: 'disappointed',
                outcomeSfx: 'disappointed',
                text: {
                  en: 'The salesperson grins, hands you a cheap promotional keychain, and locks in your banking authorization.',
                  vi: 'Nhân viên tư vấn cười tươi, tặng bạn chiếc móc khóa khuyến mãi rẻ tiền rồi khóa luôn ủy quyền trích nợ tự động.',
                },
                tone: 'negative',
              },
            ],
          },
          {
            id: 'take_contract_home',
            label: {
              en: 'Insist on taking a printed copy home to read every line slowly',
              vi: 'Yêu cầu lấy bản in mang về nhà đọc kỹ từng dòng trước khi ký',
            },
            outcomes: [
              {
                weight: 100,
                nextNodeId: 'stage_2_read_home',
                smartsDelta: 2,
                text: {
                  en: 'The salesperson suddenly looks annoyed and tries to claim the offer expires if you step away.',
                  vi: 'Nhân viên tư vấn bỗng đổi sắc mặt khó chịu và viện cớ ưu đãi sẽ hết hiệu lực nếu bạn bước ra khỏi quầy.',
                },
                tone: 'neutral',
              },
            ],
          },
          {
            id: 'walk_away_booth',
            label: {
              en: 'Hand the tablet back and walk away',
              vi: 'Trả lại máy tính bảng và bước đi thẳng',
            },
            outcomes: [
              {
                weight: 100,
                nextNodeId: 'stage_2_walked_out',
                smartsDelta: 1,
                text: {
                  en: 'You left the high-pressure sales booth behind without signing a thing.',
                  vi: 'Bạn rời khỏi quầy tư vấn chèo kéo mà không đặt bút ký bất kỳ giấy tờ nào.',
                },
                tone: 'positive',
              },
            ],
          },
        ],
      },
      stage_2_penalty_bill: {
        id: 'stage_2_penalty_bill',
        stageNumber: 2,
        prompt: {
          en: 'Thirty days later, your bank account is auto-debited {usd:520} for "Mandatory Annual Maintenance, Insurance & Early Cancellation Lock-In." Customer service points to Clause 14B right above your signature.',
          vi: 'Ba mươi ngày sau, tài khoản ngân hàng của bạn bị tự động trừ {usd:520} cho "Phí Duy Trì Thường Niên, Bảo Hiểm Bắt Buộc & Cam Kết Không Hủy Ngang". Tổng đài chỉ thẳng vào Điều khoản 14B nằm ngay phía trên chữ ký của bạn.',
        },
        choices: [
          {
            id: 'pay_buyout_cancel',
            label: {
              en: 'Swallow the {usd:520} loss and cancel the contract immediately',
              vi: 'Ngậm ngùi mất {usd:520} và làm thủ tục chấm dứt hợp đồng ngay lập tức',
            },
            outcomes: [
              {
                weight: 100,
                cashDelta: -520,
                happinessDelta: -9,
                stressDelta: 7,
                smartsDelta: 1,
                feedbackCue: 'disappointed',
                outcomeSfx: 'disappointed',
                text: {
                  en: 'Signing without reading cost you {usd:520} in predatory fine-print fees.',
                  vi: 'Thói quen ký tên không đọc kỹ đã khiến bạn mất oan {usd:520} vì những điều khoản gài bẫy.',
                },
                tone: 'negative',
              },
            ],
          },
          {
            id: 'argue_and_pay_more',
            label: {
              en: 'Ignore the notice and try to block the debit without cancelling properly',
              vi: 'Phớt lờ thông báo và tự ý khóa thẻ mà không làm thủ tục thanh lý hợp đồng',
            },
            outcomes: [
              {
                weight: 100,
                cashDelta: -820,
                happinessDelta: -12,
                stressDelta: 10,
                feedbackCue: 'disappointed',
                outcomeSfx: 'disappointed',
                text: {
                  en: 'Collection fees and late penalties ballooned the bill to {usd:820} before you finally settled it.',
                  vi: 'Phí phạt trả chậm và phí thu hồi nợ khiến tổng số tiền đội lên tới {usd:820} trước khi bạn buộc phải tất toán.',
                },
                tone: 'negative',
              },
            ],
          },
        ],
      },
      stage_2_read_home: {
        id: 'stage_2_read_home',
        stageNumber: 2,
        prompt: {
          en: 'At your kitchen table with a highlighter, you discover hidden monthly surcharges and a {usd:520} annual lock-in clause buried on page four.',
          vi: 'Ngồi đọc chậm rãi tại bàn ăn với cây bút dạ quang, bạn phát hiện hàng loạt phụ phí hàng tháng và điều khoản khóa hợp đồng {usd:520}/năm nằm ẩn ở trang thứ tư.',
        },
        choices: [
          {
            id: 'shred_contract',
            label: {
              en: 'Toss the predatory contract into the recycling bin',
              vi: 'Bỏ ngay bản hợp đồng gài bẫy vào thùng rác tái chế',
            },
            outcomes: [
              {
                weight: 100,
                smartsDelta: 3,
                happinessDelta: 4,
                text: {
                  en: 'Taking the time to read slowly saved you {usd:520} and sharpened your eye for fine print.',
                  vi: 'Dành thời gian đọc chậm rãi đã giúp bạn giữ lại {usd:520} và rèn thói quen soi kỹ điều khoản.',
                },
                tone: 'positive',
              },
            ],
          },
        ],
      },
      stage_2_walked_out: {
        id: 'stage_2_walked_out',
        stageNumber: 2,
        prompt: {
          en: 'As you pass the mall customer service desk later that week, you see a line of angry shoppers complaining about surprise {usd:520} charges from that exact kiosk.',
          vi: 'Khi đi ngang quầy chăm sóc khách hàng vào cuối tuần, bạn thấy cả hàng dài người mua đang bức xúc khiếu nại về khoản phí ẩn {usd:520} từ chính gian hàng đó.',
        },
        choices: [
          {
            id: 'keep_walking_gladly',
            label: {
              en: 'Smile quietly and keep your wallet in your pocket',
              vi: 'Mỉm cười nhẹ nhõm vì ví tiền của mình vẫn an toàn',
            },
            outcomes: [
              {
                weight: 100,
                happinessDelta: 3,
                smartsDelta: 1,
                text: {
                  en: 'Walking away from high-pressure sales tactics spared you a costly headache.',
                  vi: 'Bước đi dứt khoát trước những lời chèo kéo gấp gáp đã giúp bạn tránh được rắc rối tốn tiền.',
                },
                tone: 'positive',
              },
            ],
          },
        ],
      },
    },
  },

  {
    id: 'int_office_grunt_work',
    category: 'intelligence',
    icon: 'everydayBlunder',
    eventTone: 'ordinary',
    title: {
      en: "Dumped With Everyone's Office Grunt Work",
      vi: 'Bị Đùn Đẩy Hết Việc Chân Tay Ở Công Ty',
    },
    minAge: 18,
    maxAge: 62,
    maxSmarts: 29,
    requiresEmployed: true,
    totalStages: 2,
    entryNodeId: 'stage_1',
    nodes: {
      stage_1: {
        id: 'stage_1',
        stageNumber: 1,
        prompt: {
          en: 'Two slick coworkers flatter you as "the backbone of the team" while piling their tedious data-entry binders, coffee runs, and weekend filing onto your desk—leaving themselves free to pitch the high-visibility project to management.',
          vi: 'Hai đồng nghiệp khéo miệng tâng bốc bạn là "trụ cột thầm lặng của phòng" rồi chất cả chồng hồ sơ nhập liệu nhàm chán, việc sai vặt và trực cuối tuần lên bàn bạn—còn họ thì rảnh tay đi báo cáo dự án nổi bật với cấp trên.',
        },
        choices: [
          {
            id: 'accept_all_grunt_work',
            label: {
              en: 'Believe their praise and stay late doing all their manual filing',
              vi: 'Tin lời khen xã giao và ở lại tăng ca làm hết phần việc chân tay cho họ',
            },
            outcomes: [
              {
                weight: 100,
                nextNodeId: 'stage_2_credit_stolen',
                stressDelta: 9,
                happinessDelta: -6,
                feedbackCue: 'disappointed',
                outcomeSfx: 'disappointed',
                text: {
                  en: 'You spent the entire weekend sorting boxes while your coworkers polished their executive slides.',
                  vi: 'Bạn mất cả kỳ nghỉ cuối tuần lụi cụi phân loại thùng hồ sơ trong khi đồng nghiệp trau chuốt bài báo cáo trước sếp.',
                },
                tone: 'negative',
              },
            ],
          },
          {
            id: 'stick_to_own_checklist',
            label: {
              en: 'Politely return their binders and stick strictly to your assigned checklist',
              vi: 'Lịch sự trả lại chồng hồ sơ và chỉ tập trung làm đúng danh sách công việc được giao',
            },
            outcomes: [
              {
                weight: 100,
                nextNodeId: 'stage_2_own_work',
                smartsDelta: 2,
                text: {
                  en: 'They huff in annoyance when you place their binders back on their desks.',
                  vi: 'Họ tỏ vẻ khó chịu ra mặt khi thấy bạn đặt trả chồng hồ sơ về lại bàn làm việc của họ.',
                },
                tone: 'neutral',
              },
            ],
          },
          {
            id: 'ask_manager_clarity',
            label: {
              en: 'Ask your supervisor in the morning huddle how task duties should be split',
              vi: 'Hỏi thẳng quản lý trong buổi họp sáng về phân công nhiệm vụ rõ ràng',
            },
            outcomes: [
              {
                weight: 100,
                nextNodeId: 'stage_2_manager_split',
                smartsDelta: 2,
                karmaDelta: 2,
                text: {
                  en: 'Your supervisor looks over the task board and realizes your coworkers offloaded their queue onto you.',
                  vi: 'Quản lý kiểm tra bảng phân công và nhận ra các đồng nghiệp kia đã đùn đẩy phần việc của họ sang cho bạn.',
                },
                tone: 'positive',
              },
            ],
          },
        ],
      },
      stage_2_credit_stolen: {
        id: 'stage_2_credit_stolen',
        stageNumber: 2,
        prompt: {
          en: 'At Monday’s department review, your coworkers receive a bonus for "their" spotless preparation while the manager asks why your own core assignments were submitted late.',
          vi: 'Tại buổi họp tổng kết sáng thứ Hai, hai đồng nghiệp kia được thưởng nóng nhờ khâu chuẩn bị "của họ", trong khi quản lý phê bình vì sao nhiệm vụ chính của bạn lại nộp trễ.',
        },
        choices: [
          {
            id: 'take_reprimand_quietly',
            label: {
              en: 'Hang your head and vow to stop doing other people’s chores',
              vi: 'Cúi đầu nhận lỗi và tự nhủ từ nay không làm việc thay người khác nữa',
            },
            outcomes: [
              {
                weight: 100,
                happinessDelta: -7,
                stressDelta: 6,
                smartsDelta: 1,
                feedbackCue: 'disappointed',
                outcomeSfx: 'disappointed',
                text: {
                  en: 'Being used as the office pack mule hurt your review, teaching you a hard lesson about workplace boundaries.',
                  vi: 'Làm kẻ gánh việc vặt khiến đánh giá hiệu suất của bạn bị ảnh hưởng, để lại bài học thấm thía về ranh giới nơi công sở.',
                },
                tone: 'negative',
              },
            ],
          },
        ],
      },
      stage_2_own_work: {
        id: 'stage_2_own_work',
        stageNumber: 2,
        prompt: {
          en: 'Because you focused on your own queue, your weekly deliverables are finished on time while your coworkers scramble to explain their unfiled records.',
          vi: 'Nhờ tập trung vào phần việc chính của mình, bạn hoàn thành đúng hạn trong khi hai đồng nghiệp kia cuống cuồng giải trình đống hồ sơ chưa xử lý.',
        },
        choices: [
          {
            id: 'submit_clean_report',
            label: {
              en: 'Submit your completed work log directly to your supervisor',
              vi: 'Nộp báo cáo hoàn thành công việc trực tiếp cho quản lý',
            },
            outcomes: [
              {
                weight: 100,
                smartsDelta: 2,
                happinessDelta: 4,
                cashDelta: 150,
                text: {
                  en: 'Your supervisor praised your reliability and awarded a {usd:150} punctuality bonus.',
                  vi: 'Quản lý khen ngợi sự đúng hạn của bạn và thưởng nóng {usd:150} tiền chuyên cần.',
                },
                tone: 'positive',
              },
            ],
          },
        ],
      },
      stage_2_manager_split: {
        id: 'stage_2_manager_split',
        stageNumber: 2,
        prompt: {
          en: 'The supervisor reassigns the filing backlog evenly across the department and gives you a clear written checklist for the quarter.',
          vi: 'Quản lý chia đều lại khối lượng hồ sơ tồn đọng cho cả phòng và giao cho bạn bảng danh mục công việc rõ ràng trong quý.',
        },
        choices: [
          {
            id: 'follow_written_plan',
            label: {
              en: 'Follow the written checklist methodically',
              vi: 'Thực hiện tuần tự theo đúng bảng kế hoạch bằng văn bản',
            },
            outcomes: [
              {
                weight: 100,
                smartsDelta: 3,
                happinessDelta: 4,
                stressDelta: -3,
                text: {
                  en: 'Clear structure kept you productive and protected you from office manipulation.',
                  vi: 'Quy trình rõ ràng giúp bạn làm việc hiệu quả và không còn bị đồng nghiệp lợi dụng.',
                },
                tone: 'positive',
              },
            ],
          },
        ],
      },
    },
  },

  // ============================================================================
  // B. 6 HIGH-INTELLIGENCE MULTI-STAGE EVENTS (Smarts > 70 -> minSmarts: 71+)
  // ============================================================================
  {
    id: 'int_school_tutoring_hustle',
    category: 'intelligence',
    icon: 'tutoringHustle',
    eventTone: 'good',
    title: {
      en: 'School Tutoring & Notes Side-Hustle',
      vi: 'Kiếm Tiền Từ Dạy Kèm & Bán Tài Liệu Ôn Thi',
    },
    minAge: 13,
    maxAge: 22,
    minSmarts: 71,
    requiresInSchool: true,
    totalStages: 2,
    entryNodeId: 'stage_1',
    nodes: {
      stage_1: {
        id: 'stage_1',
        stageNumber: 1,
        prompt: {
          en: 'With midterms approaching, word spreads across campus that your color-coded summary sheets turn the hardest chapters into effortless diagrams. Dozens of classmates offer to pay for copies and weekend tutoring sessions.',
          vi: 'Khi kỳ thi giữa kỳ đến gần, cả trường truyền tay nhau tin đồn bộ đề cương tóm tắt của bạn biến những chương khó nhất thành sơ đồ cực kỳ dễ hiểu. Hàng chục bạn học ngỏ ý muốn mua bản sao và đăng ký học kèm cuối tuần.',
        },
        choices: [
          {
            id: 'launch_paid_tutoring',
            label: {
              en: 'Organize paid weekend review workshops and sell printed study packs',
              vi: 'Mở lớp ôn tập có thu phí dịp cuối tuần và phát hành bộ tài liệu ôn thi',
            },
            outcomes: [
              {
                weight: 100,
                nextNodeId: 'stage_2_paid_hustle',
                cashDelta: 240,
                smartsDelta: 2,
                text: {
                  en: 'Your first weekend session sold out immediately, netting {usd:240} in upfront study pack orders.',
                  vi: 'Buổi ôn tập cuối tuần đầu tiên kín chỗ ngay lập tức, mang về {usd:240} tiền đặt mua tài liệu.',
                },
                tone: 'positive',
              },
            ],
          },
          {
            id: 'tutor_friends_free',
            label: {
              en: 'Host an open library study circle for free to help everyone pass',
              vi: 'Tổ chức nhóm học chung miễn phí tại thư viện để giúp đỡ bạn bè cùng qua môn',
            },
            outcomes: [
              {
                weight: 100,
                nextNodeId: 'stage_2_free_circle',
                karmaDelta: 6,
                popularityDelta: 7,
                happinessDelta: 5,
                text: {
                  en: 'Twenty grateful classmates crowded around your library table as you walked them through every sample problem.',
                  vi: 'Hai mươi người bạn vây quanh bàn thư viện chăm chú lắng nghe bạn hướng dẫn giải từng dạng đề mẫu.',
                },
                tone: 'positive',
              },
            ],
          },
          {
            id: 'focus_solo_research',
            label: {
              en: 'Politely decline and use the weekend for your own advanced projects',
              vi: 'Lịch sự từ chối để dành trọn cuối tuần nghiên cứu chuyên đề nâng cao',
            },
            outcomes: [
              {
                weight: 100,
                nextNodeId: 'stage_2_solo_edge',
                smartsDelta: 4,
                gpaDelta: 5,
                text: {
                  en: 'You spent the quiet weekend mastering advanced problem sets far ahead of the syllabus.',
                  vi: 'Bạn dành trọn những ngày nghỉ yên tĩnh để chinh phục các chuyên đề vượt xa chương trình chính khóa.',
                },
                tone: 'positive',
              },
            ],
          },
        ],
      },
      stage_2_paid_hustle: {
        id: 'stage_2_paid_hustle',
        stageNumber: 2,
        prompt: {
          en: 'Right before finals week, wealthy parents and upperclassmen message you offering premium rates for one-on-one cram sessions.',
          vi: 'Ngay trước tuần thi cuối kỳ, nhiều phụ huynh có điều kiện và học sinh khóa trên liên hệ trả thù lao cao để mời bạn dạy kèm riêng.',
        },
        choices: [
          {
            id: 'expand_vip_sessions',
            label: {
              en: 'Take on the private finals-week tutoring bookings',
              vi: 'Nhận lời dạy kèm các ca ôn thi cấp tốc',
            },
            outcomes: [
              {
                weight: 100,
                cashDelta: 410,
                smartsDelta: 2,
                gpaDelta: 4,
                stressDelta: 4,
                text: {
                  en: 'Teaching the material sharpened your own mastery while earning an extra {usd:410} (total hustle earnings: {usd:650})!',
                  vi: 'Việc giảng bài giúp bạn nắm kiến thức càng chắc chắn hơn và kiếm thêm được {usd:410} (tổng thu nhập dạy kèm đạt {usd:650})!',
                },
                tone: 'positive',
              },
            ],
          },
          {
            id: 'cap_hours_balance',
            label: {
              en: 'Cap bookings at a modest schedule so you stay well-rested for exams',
              vi: 'Giới hạn số buổi vừa phải để giữ sức khỏe tốt nhất cho kỳ thi của chính mình',
            },
            outcomes: [
              {
                weight: 100,
                cashDelta: 180,
                gpaDelta: 5,
                happinessDelta: 4,
                text: {
                  en: 'You earned another {usd:180} and walked into finals fresh, acing every paper.',
                  vi: 'Bạn kiếm thêm {usd:180} và bước vào phòng thi với tinh thần sảng khoái, đạt điểm tối đa ở mọi môn.',
                },
                tone: 'positive',
              },
            ],
          },
        ],
      },
      stage_2_free_circle: {
        id: 'stage_2_free_circle',
        stageNumber: 2,
        prompt: {
          en: 'After exam scores are posted, the classmates you tutored surprise you with a thank-you banner and nominate you for the campus academic leadership award.',
          vi: 'Sau khi bảng điểm được công bố, những người bạn được bạn kèm cặp bất ngờ tặng quà tri ân và đề cử bạn nhận giải thưởng gương mặt học thuật tiêu biểu.',
        },
        choices: [
          {
            id: 'accept_campus_honor',
            label: {
              en: 'Accept the recognition warmly and celebrate with your study group',
              vi: 'Đón nhận vinh dự và cùng cả nhóm liên hoan ăn mừng',
            },
            outcomes: [
              {
                weight: 100,
                gpaDelta: 5,
                popularityDelta: 6,
                karmaDelta: 4,
                happinessDelta: 6,
                text: {
                  en: 'Your generosity made you one of the most respected students on campus.',
                  vi: 'Sự nhiệt tình chia sẻ kiến thức đã giúp bạn trở thành một trong những gương mặt được yêu quý nhất trường.',
                },
                tone: 'milestone',
              },
            ],
          },
        ],
      },
      stage_2_solo_edge: {
        id: 'stage_2_solo_edge',
        stageNumber: 2,
        prompt: {
          en: 'Your instructor notices the advanced proofs on your exam paper and invites you to co-author a departmental showcase poster.',
          vi: 'Giáo viên ấn tượng mạnh với lời giải nâng cao trong bài thi của bạn và mời bạn tham gia báo cáo chuyên đề học thuật của trường.',
        },
        choices: [
          {
            id: 'present_showcase',
            label: {
              en: 'Present the showcase paper at the end-of-term symposium',
              vi: 'Trình bày báo cáo chuyên đề tại hội nghị tổng kết học kỳ',
            },
            outcomes: [
              {
                weight: 100,
                smartsDelta: 3,
                gpaDelta: 5,
                happinessDelta: 4,
                text: {
                  en: 'Your presentation earned top academic marks and a commendation in your school file.',
                  vi: 'Bài báo cáo xuất sắc mang về điểm số tuyệt đối cùng giấy khen ghi nhận trong hồ sơ học tập.',
                },
                tone: 'positive',
              },
            ],
          },
        ],
      },
    },
  },

  {
    id: 'int_national_olympiad_spotlight',
    category: 'intelligence',
    icon: 'academicProdigy',
    eventTone: 'good',
    title: {
      en: 'National Olympiad & Prodigy Spotlight',
      vi: 'Tỏa Sáng Tại Kỳ Thi Học Sinh Giỏi Quốc Gia',
    },
    minAge: 11,
    maxAge: 18,
    minSmarts: 71,
    requiresInSchool: true,
    totalStages: 2,
    entryNodeId: 'stage_1',
    nodes: {
      stage_1: {
        id: 'stage_1',
        stageNumber: 1,
        prompt: {
          en: 'After you posted a perfect score on the regional qualifier, the faculty dean nominates you to lead the school team at the National Academic Olympiad, where university admissions scouts and cash grants await the medalists.',
          vi: 'Sau khi bạn đạt điểm tuyệt đối ở vòng loại khu vực, ban giám hiệu chọn bạn làm đội trưởng đại diện trường dự Kỳ thi Học sinh giỏi Quốc gia, nơi các tuyển trạch viên học bổng đại học và giải thưởng tiền mặt đang chờ đón.',
        },
        choices: [
          {
            id: 'train_for_gold',
            label: {
              en: 'Commit to the intensive problem-solving camp to aim for the gold medal',
              vi: 'Tham gia trại huấn luyện chuyên sâu để quyết tâm giành huy chương vàng',
            },
            outcomes: [
              {
                weight: 100,
                nextNodeId: 'stage_2_finals_stage',
                smartsDelta: 3,
                gpaDelta: 4,
                stressDelta: 4,
                text: {
                  en: 'You breezed through the opening rounds and advanced to the live championship tie-breaker.',
                  vi: 'Bạn vượt qua các vòng thi đầu tiên một cách thuyết phục và tiến thẳng vào vòng chung kết xếp hạng.',
                },
                tone: 'positive',
              },
            ],
          },
          {
            id: 'compete_relaxed',
            label: {
              en: 'Enter the competition at a balanced pace without over-cramming',
              vi: 'Tham dự kỳ thi với tâm thế thoải mái, không tạo áp lực quá mức',
            },
            outcomes: [
              {
                weight: 100,
                nextNodeId: 'stage_2_finals_stage',
                smartsDelta: 2,
                happinessDelta: 3,
                text: {
                  en: 'Your calm poise carried you cleanly into the final medal round.',
                  vi: 'Tâm lý vững vàng giúp bạn nhẹ nhàng góp mặt ở vòng tranh huy chương cuối cùng.',
                },
                tone: 'positive',
              },
            ],
          },
          {
            id: 'skip_olympiad',
            label: {
              en: 'Decline the nomination so you can enjoy a quiet semester',
              vi: 'Từ chối suất đề cử để tận hưởng một học kỳ nhẹ nhàng',
            },
            outcomes: [
              {
                weight: 100,
                nextNodeId: 'stage_2_skipped',
                happinessDelta: 2,
                disappointmentKind: 'missed_chance',
                feedbackCue: 'disappointed',
                outcomeSfx: 'disappointed',
                text: {
                  en: 'An alternate student took your spot on the bus to the national finals.',
                  vi: 'Một học sinh dự bị đã thay thế vị trí của bạn lên xe đi dự vòng chung kết quốc gia.',
                },
                tone: 'neutral',
              },
            ],
          },
        ],
      },
      stage_2_finals_stage: {
        id: 'stage_2_finals_stage',
        stageNumber: 2,
        prompt: {
          en: 'On the national auditorium stage, the final tie-breaker problem appears on the giant screen. Two minutes remain on the clock, and you spot both a safe standard proof and a bold elegant shortcut.',
          vi: 'Trên sân khấu hội trường quốc gia, câu hỏi phụ quyết định ngôi vô địch hiện lên màn hình lớn. Đồng hồ chỉ còn hai phút, và bạn nhận ra cả cách giải tiêu chuẩn an toàn lẫn một phương pháp rút gọn đột phá.',
        },
        choices: [
          {
            id: 'submit_elegant_proof',
            label: {
              en: 'Write out the elegant three-line proof and ring the buzzer early',
              vi: 'Trình bày lời giải đột phá ngắn gọn trong ba dòng và bấm chuông sớm',
            },
            outcomes: [
              {
                weight: 85,
                 modifiers: { smartsHigh: 0.35 },
                cashDelta: 500,
                smartsDelta: 4,
                gpaDelta: 6,
                happinessDelta: 8,
                popularityDelta: 6,
                text: {
                  en: 'The judges burst into applause! You won the National Gold Medal, a {usd:500} academic grant, and national scholarship recognition!',
                  vi: 'Hội đồng giám khảo vỗ tay tán thưởng! Bạn giành Huy chương Vàng Quốc gia, nhận học bổng {usd:500} cùng chứng nhận tài năng học thuật!',
                },
                tone: 'milestone',
              },
              {
                weight: 15,
                cashDelta: 250,
                smartsDelta: 3,
                gpaDelta: 4,
                happinessDelta: 5,
                text: {
                  en: 'A minor notation slip cost one point, earning you the National Silver Medal and a {usd:250} prize grant!',
                  vi: 'Một chút sơ suất ký hiệu khiến bạn hụt một điểm lẻ, giành Huy chương Bạc Quốc gia cùng phần thưởng {usd:250}!',
                },
                tone: 'positive',
              },
            ],
          },
          {
            id: 'submit_standard_proof',
            label: {
              en: 'Double-check every step of the standard method to lock in a medal',
              vi: 'Kiểm tra kỹ từng bước theo phương pháp tiêu chuẩn để chắc chắn có huy chương',
            },
            outcomes: [
              {
                weight: 100,
                cashDelta: 300,
                smartsDelta: 3,
                gpaDelta: 5,
                happinessDelta: 6,
                text: {
                  en: 'Your flawless verification secured a podium medal and a {usd:300} academic excellence award!',
                  vi: 'Bài làm chặt chẽ không một lỗi nhỏ giúp bạn đứng trên bục nhận huy chương cùng phần thưởng {usd:300}!',
                },
                tone: 'positive',
              },
            ],
          },
        ],
      },
      stage_2_skipped: {
        id: 'stage_2_skipped',
        stageNumber: 2,
        prompt: {
          en: 'When the team returns from the capital with medals and scholarship certificates, your teacher sighs wistfully that the gold trophy could have been yours.',
          vi: 'Khi đội tuyển trở về từ thủ đô với huy chương và giấy chứng nhận học bổng, giáo viên tiếc nuối nói rằng chiếc cúp vàng lẽ ra đã thuộc về bạn.',
        },
        choices: [
          {
            id: 'congratulate_team',
            label: {
              en: 'Congratulate your classmates and return to your routine',
              vi: 'Chúc mừng các bạn cùng lớp và quay lại nhịp học tập thường ngày',
            },
            outcomes: [
              {
                weight: 100,
                happinessDelta: 1,
                disappointmentKind: 'missed_chance',
                feedbackCue: 'disappointed',
                outcomeSfx: 'disappointed',
                text: {
                  en: 'You clapped for the winners, though you knew you let a prestigious academic showcase pass by.',
                  vi: 'Bạn vỗ tay chúc mừng đội tuyển dù biết mình vừa bỏ qua một sân khấu học thuật danh giá.',
                },
                tone: 'neutral',
              },
            ],
          },
        ],
      },
    },
  },

  {
    id: 'int_accelerated_grade_skip',
    category: 'intelligence',
    icon: 'academicProdigy',
    eventTone: 'good',
    title: {
      en: 'Accelerated Grade-Skip Offer',
      vi: 'Đề Nghị Học Vượt Lớp',
    },
    minAge: 8,
    maxAge: 16,
    minSmarts: 90,
    requiresInSchool: true,
    totalStages: 2,
    entryNodeId: 'stage_1',
    nodes: {
      stage_1: {
        id: 'stage_1',
        stageNumber: 1,
        prompt: {
          en: 'After reviewing your near-perfect test scores and seeing you finish next year’s textbooks out of boredom, the principal and academic board invite you to a formal meeting: they offer a one-time accelerated grade skip into the upper division.',
          vi: 'Sau khi xem xét bảng điểm gần như tuyệt đối và thấy bạn đã tự đọc xong giáo trình năm sau vì quá nhàn, hiệu trưởng cùng hội đồng sư phạm mời bạn lên họp riêng: nhà trường đề nghị cho bạn học vượt lớp đặc cách.',
        },
        choices: [
          {
            id: 'accept_grade_skip',
            label: {
              en: 'Accept the accelerated promotion and move up a grade immediately',
              vi: 'Chấp nhận đề nghị đặc cách và chuyển lên học lớp trên ngay lập tức',
            },
            outcomes: [
              {
                weight: 100,
                nextNodeId: 'stage_2_skipped_ahead',
                smartsDelta: 3,
                gpaDelta: 5,
                text: {
                  en: 'You packed your books and stepped into the advanced classroom a full grade ahead of schedule!',
                  vi: 'Bạn thu dọn sách vở và bước vào lớp học nâng cao, vượt trước lộ trình một năm!',
                },
                tone: 'milestone',
              },
            ],
          },
          {
            id: 'request_honors_grant',
            label: {
              en: 'Stay in your current grade cohort but request an independent research lab grant',
              vi: 'Ở lại cùng lứa tuổi hiện tại nhưng xin cấp kinh phí tự nghiên cứu tại phòng thí nghiệm',
            },
            outcomes: [
              {
                weight: 100,
                nextNodeId: 'stage_2_honors_lab',
                cashDelta: 300,
                smartsDelta: 4,
                gpaDelta: 4,
                text: {
                  en: 'The board approved a {usd:300} gifted-student lab stipend and exempted you from basic drills.',
                  vi: 'Hội đồng phê duyệt gói hỗ trợ nghiên cứu tài năng trẻ {usd:300} và miễn cho bạn các bài tập cơ bản.',
                },
                tone: 'positive',
              },
            ],
          },
          {
            id: 'stay_with_friends',
            label: {
              en: 'Decline the jump so you can grow up alongside your current friends',
              vi: 'Từ chối học vượt để tiếp tục gắn bó cùng nhóm bạn thân cùng trang lứa',
            },
            outcomes: [
              {
                weight: 100,
                nextNodeId: 'stage_2_stayed_cohort',
                happinessDelta: 6,
                popularityDelta: 5,
                text: {
                  en: 'Your friends cheered when they heard you were staying in their homeroom.',
                  vi: 'Nhóm bạn thân reo hò mừng rỡ khi biết bạn quyết định ở lại cùng lớp.',
                },
                tone: 'positive',
              },
            ],
          },
        ],
      },
      stage_2_skipped_ahead: {
        id: 'stage_2_skipped_ahead',
        stageNumber: 2,
        prompt: {
          en: 'On your first day in the older class, the teacher challenges the room with an honors placement problem while curious older students turn to see if the younger prodigy can keep up.',
          vi: 'Ngay ngày đầu tiên ở lớp mới cùng các anh chị lớn tuổi hơn, giáo viên đưa ra một bài toán phân loại hóc búa trong khi cả lớp ngoái nhìn xem "thần đồng nhỏ tuổi" sẽ xoay xở ra sao.',
        },
        choices: [
          {
            id: 'solve_and_help_peers',
            label: {
              en: 'Solve it cleanly and share your study method with your new deskmates',
              vi: 'Giải gọn gàng rồi vui vẻ chia sẻ phương pháp tư duy với các bạn cùng bàn mới',
            },
            outcomes: [
              {
                weight: 100,
                skipGrade: true,
                smartsDelta: 4,
                gpaDelta: 6,
                happinessDelta: 6,
                popularityDelta: 5,
                text: {
                  en: 'You officially skipped a grade, won over your older classmates, and earned a permanent prodigy distinction on your transcript!',
                  vi: 'Bạn chính thức hoàn tất bước học vượt lớp, chinh phục sự quý mến của tập thể lớp mới và được ghi nhận danh hiệu thần đồng trong học bạ!',
                },
                tone: 'milestone',
              },
            ],
          },
        ],
      },
      stage_2_honors_lab: {
        id: 'stage_2_honors_lab',
        stageNumber: 2,
        prompt: {
          en: 'With free periods in the honors lab, you build a working prototype that wins the district science exhibition.',
          vi: 'Nhờ những tiết tự nghiên cứu tại phòng thí nghiệm, bạn chế tạo thành công mô hình thực nghiệm và giành giải nhất triển lãm khoa học cấp quận.',
        },
        choices: [
          {
            id: 'accept_science_commendation',
            label: {
              en: 'Log the exhibition award into your university scholarship portfolio',
              vi: 'Bổ sung chứng nhận giải thưởng khoa học vào hồ sơ xét học bổng đại học',
            },
            outcomes: [
              {
                weight: 100,
                smartsDelta: 3,
                gpaDelta: 5,
                happinessDelta: 5,
                text: {
                  en: 'Your independent lab research boosted your GPA and academic prestige.',
                  vi: 'Công trình nghiên cứu độc lập giúp GPA và uy tín học thuật của bạn tăng vọt.',
                },
                tone: 'positive',
              },
            ],
          },
        ],
      },
      stage_2_stayed_cohort: {
        id: 'stage_2_stayed_cohort',
        stageNumber: 2,
        prompt: {
          en: 'Staying in your grade makes coursework effortless, giving you plenty of free afternoons to lead clubs and enjoy school life.',
          vi: 'Việc ở lại đúng lớp giúp bài vở trên trường nhẹ tựa lông hồng, cho bạn dư dả thời gian tham gia câu lạc bộ và tận hưởng tuổi học trò.',
        },
        choices: [
          {
            id: 'enjoy_top_rank',
            label: {
              en: 'Cruise at the top of your class with zero academic stress',
              vi: 'Ung dung giữ vững vị trí thủ khoa của khối mà không chút áp lực',
            },
            outcomes: [
              {
                weight: 100,
                gpaDelta: 4,
                happinessDelta: 5,
                stressDelta: -4,
                text: {
                  en: 'You remained #1 in your grade while enjoying a carefree, balanced school year.',
                  vi: 'Bạn giữ vững ngôi đầu bảng trong khi tận hưởng một năm học cân bằng và tràn ngập niềm vui.',
                },
                tone: 'positive',
              },
            ],
          },
        ],
      },
    },
  },

  {
    id: 'int_outsmart_scam_ring',
    category: 'intelligence',
    icon: 'scamTrap',
    eventTone: 'good',
    title: {
      en: 'Outsmarting a High-Stakes Scam Ring',
      vi: 'Lật Tẩy Đường Dây Lừa Đảo Tinh Vi',
    },
    minAge: 18,
    maxAge: 75,
    minSmarts: 71,
    totalStages: 2,
    entryNodeId: 'stage_1',
    nodes: {
      stage_1: {
        id: 'stage_1',
        stageNumber: 1,
        prompt: {
          en: 'A caller using a spoofed bank hotline number claims your account is under an emergency money-laundering freeze and demands you transfer funds to a "safe clearing vault." Within ten seconds, you spot three glaring procedural contradictions in their script.',
          vi: 'Một kẻ giả mạo số tổng đài ngân hàng gọi đến thông báo tài khoản của bạn bị phong tỏa khẩn cấp để điều tra rửa tiền và yêu cầu chuyển tiền sang "tài khoản tạm giữ an toàn". Chỉ sau mười giây, bạn lập tức nhận ra ba điểm mâu thuẫn nghiệp vụ sơ đẳng trong kịch bản của chúng.',
        },
        choices: [
          {
            id: 'trace_and_report_bounty',
            label: {
              en: 'Play along calmly to log their mule account details for the fraud task force',
              vi: 'Bình tĩnh giả vờ hợp tác để ghi lại thông tin tài khoản nhận tiền rồi báo cho cơ quan chức năng',
            },
            outcomes: [
              {
                weight: 100,
                nextNodeId: 'stage_2_bounty_reward',
                smartsDelta: 3,
                karmaDelta: 5,
                text: {
                  en: 'Thinking they hooked a victim, the syndicate operator handed over their active receiving account and routing metadata.',
                  vi: 'Tưởng đã câu được con mồi béo bở, kẻ cầm đầu đường dây lộ toàn bộ số tài khoản trung gian và dữ liệu truy vết.',
                },
                tone: 'positive',
              },
            ],
          },
          {
            id: 'expose_script_online',
            label: {
              en: 'Record yourself dismantling their script line by line and post a public PSA',
              vi: 'Ghi âm màn đối chất bóc mẽ từng câu kịch bản của chúng rồi đăng bài cảnh báo cộng đồng',
            },
            outcomes: [
              {
                weight: 100,
                nextNodeId: 'stage_2_viral_psa',
                karmaDelta: 6,
                popularityDelta: 7,
                happinessDelta: 5,
                text: {
                  en: 'The scammer panicked and slammed the phone down after you recited the actual banking compliance statute.',
                  vi: 'Kẻ lừa đảo cứng họng và dập máy vội vàng sau khi bạn đọc vanh vách quy định bảo mật chính thức của ngân hàng.',
                },
                tone: 'positive',
              },
            ],
          },
          {
            id: 'hang_up_clean',
            label: {
              en: 'Hang up immediately and flag the number in your banking app',
              vi: 'Cúp máy ngay lập tức và báo cáo số điện thoại giả mạo trên ứng dụng ngân hàng',
            },
            outcomes: [
              {
                weight: 100,
                nextNodeId: 'stage_2_flagged',
                smartsDelta: 1,
                karmaDelta: 2,
                text: {
                  en: 'You flagged the spoofed caller ID in thirty seconds flat.',
                  vi: 'Bạn đánh dấu số điện thoại giả mạo lên hệ thống cảnh báo chỉ trong ba mươi giây.',
                },
                tone: 'positive',
              },
            ],
          },
        ],
      },
      stage_2_bounty_reward: {
        id: 'stage_2_bounty_reward',
        stageNumber: 2,
        prompt: {
          en: 'Your packet of routing logs allows the bank’s anti-fraud unit to freeze a mule account holding stolen deposits before it could be drained offshore.',
          vi: 'Tập dữ liệu truy vết của bạn giúp bộ phận phòng chống gian lận của ngân hàng kịp thời phong tỏa tài khoản trung gian chứa tiền chiếm đoạt trước khi chúng tẩu tán ra nước ngoài.',
        },
        choices: [
          {
            id: 'collect_whistleblower_bounty',
            label: {
              en: 'Accept the bank’s official fraud-prevention whistleblower reward',
              vi: 'Nhận khoản tiền thưởng nóng của ngân hàng dành cho công dân tố giác tội phạm',
            },
            outcomes: [
              {
                weight: 100,
                cashDelta: 1100,
                smartsDelta: 2,
                karmaDelta: 6,
                happinessDelta: 7,
                text: {
                  en: 'The bank awarded you a {usd:1100} fraud-prevention bounty and commended your sharp analytical instincts!',
                  vi: 'Ngân hàng trao tặng bạn {usd:1100} tiền thưởng phòng chống tội phạm công nghệ cao cùng thư khen ngợi sự nhạy bén!',
                },
                tone: 'milestone',
              },
            ],
          },
        ],
      },
      stage_2_viral_psa: {
        id: 'stage_2_viral_psa',
        stageNumber: 2,
        prompt: {
          en: 'Your breakdown clip goes viral across neighborhood groups, and a local consumer-protection column offers an honorarium to syndicate your safety checklist.',
          vi: 'Đoạn ghi âm cảnh báo của bạn lan truyền rộng rãi khắp các hội nhóm, và chuyên mục bảo vệ người tiêu dùng ngỏ ý trả nhuận bút để đăng lại cẩm nang nhận diện lừa đảo của bạn.',
        },
        choices: [
          {
            id: 'publish_safety_guide',
            label: {
              en: 'Publish the guide and accept the column honorarium',
              vi: 'Đồng ý đăng tải cẩm nang và nhận khoản nhuận bút',
            },
            outcomes: [
              {
                weight: 100,
                cashDelta: 600,
                karmaDelta: 5,
                popularityDelta: 6,
                happinessDelta: 5,
                text: {
                  en: 'Your anti-scam guide earned {usd:600} and protected hundreds of elderly residents from the same trap.',
                  vi: 'Bài viết cảnh báo mang về cho bạn {usd:600} nhuận bút và giúp hàng trăm người lớn tuổi tránh được bẫy lừa đảo.',
                },
                tone: 'positive',
              },
            ],
          },
        ],
      },
      stage_2_flagged: {
        id: 'stage_2_flagged',
        stageNumber: 2,
        prompt: {
          en: 'Your banking app sends a confirmation badge noting your early report blocked the spoofed number across the network.',
          vi: 'Ứng dụng ngân hàng gửi thông báo xác nhận báo cáo sớm của bạn đã giúp chặn đứng đầu số giả mạo trên toàn hệ thống.',
        },
        choices: [
          {
            id: 'continue_day',
            label: {
              en: 'Carry on with your day knowing your accounts are airtight',
              vi: 'Tiếp tục công việc trong ngày với sự an tâm tuyệt đối',
            },
            outcomes: [
              {
                weight: 100,
                happinessDelta: 3,
                smartsDelta: 1,
                text: {
                  en: 'Sharp skepticism kept your finances completely untouchable.',
                  vi: 'Sự tỉnh táo sắc bén giúp tài chính của bạn luôn an toàn tuyệt đối.',
                },
                tone: 'positive',
              },
            ],
          },
        ],
      },
    },
  },

  {
    id: 'int_rival_headhunter_poach',
    category: 'intelligence',
    icon: 'headhunterPoach',
    eventTone: 'good',
    title: {
      en: 'Rival Headhunter Poaching Offer',
      vi: 'Thợ Săn Đầu Người Đề Nghị Lương Khủng',
    },
    minAge: 22,
    maxAge: 60,
    minSmarts: 85,
    requiresEmployed: true,
    totalStages: 2,
    entryNodeId: 'stage_1',
    nodes: {
      stage_1: {
        id: 'stage_1',
        stageNumber: 1,
        prompt: {
          en: 'An executive headhunter representing a premier industry rival invites you to a private espresso meeting. They reveal that your analytical problem-solving reputation has reached their board, and put a poaching term sheet on the table: a {usd:3000} signing bonus plus a 20% permanent salary jump.',
          vi: 'Một chuyên gia săn đầu người đại diện cho tập đoàn đối thủ hàng đầu mời bạn dùng cà phê riêng. Họ tiết lộ năng lực giải quyết bài toán chiến lược của bạn đã lọt vào mắt xanh của ban lãnh đạo bên đó, đồng thời đặt lên bàn bản đề nghị: {usd:3000} thưởng ký hợp đồng cùng mức tăng lương 20%.',
        },
        choices: [
          {
            id: 'accept_poach_offer',
            label: {
              en: 'Sign the rival term sheet for the {usd:3000} bonus and 20% salary jump',
              vi: 'Chấp nhận lời mời để nhận ngay {usd:3000} thưởng ký kết và mức lương tăng 20%',
            },
            outcomes: [
              {
                weight: 100,
                nextNodeId: 'stage_2_poach_signed',
                cashDelta: 3000,
                happinessDelta: 6,
                text: {
                  en: 'The headhunter wires your {usd:3000} signing retainer on the spot and prepares your upgraded compensation package.',
                  vi: 'Nhà tuyển dụng giải ngân ngay {usd:3000} tiền thưởng ký kết và hoàn tất gói đãi ngộ nâng cấp cho bạn.',
                },
                tone: 'positive',
              },
            ],
          },
          {
            id: 'leverage_counter_offer',
            label: {
              en: 'Bring the written offer to your current director to negotiate an immediate 20% retention raise',
              vi: 'Mang thư mời này gặp giám đốc hiện tại để đàm phán tăng 20% lương giữ chân nhân tài',
            },
            outcomes: [
              {
                weight: 100,
                nextNodeId: 'stage_2_counter_offer',
                smartsDelta: 2,
                text: {
                  en: 'Your director pales when they see the rival term sheet and immediately calls HR into the room.',
                  vi: 'Giám đốc của bạn biến sắc khi nhìn thấy bản đề nghị từ đối thủ và lập tức gọi trưởng phòng nhân sự vào họp khẩn.',
                },
                tone: 'positive',
              },
            ],
          },
          {
            id: 'decline_stay_loyal',
            label: {
              en: 'Politely decline the headhunter and reaffirm loyalty to your current team',
              vi: 'Lịch sự từ chối lời mời và khẳng định sự gắn bó với đội ngũ hiện tại',
            },
            outcomes: [
              {
                weight: 100,
                nextNodeId: 'stage_2_stayed_loyal',
                karmaDelta: 6,
                happinessDelta: 3,
                disappointmentKind: 'missed_chance',
                feedbackCue: 'disappointed',
                outcomeSfx: 'disappointed',
                text: {
                  en: 'The headhunter leaves their business card with deep respect for your integrity.',
                  vi: 'Chuyên gia săn đầu người để lại danh thiếp với sự nể trọng dành cho chữ tín của bạn.',
                },
                tone: 'positive',
              },
            ],
          },
        ],
      },
      stage_2_poach_signed: {
        id: 'stage_2_poach_signed',
        stageNumber: 2,
        prompt: {
          en: 'Your new compensation tier takes effect immediately as you step into a senior analytical lead role.',
          vi: 'Bậc lương mới chính thức có hiệu lực ngay khi bạn tiếp nhận vị trí chuyên gia chủ chốt.',
        },
        choices: [
          {
            id: 'lock_in_new_salary',
            label: {
              en: 'Hit the ground running in your higher-paying seat',
              vi: 'Bắt tay ngay vào công việc ở mức đãi ngộ cao mới',
            },
            outcomes: [
              {
                weight: 100,
                salaryRaisePct: 20,
                smartsDelta: 2,
                happinessDelta: 5,
                text: {
                  en: 'Your annual salary permanently increased by 20% on top of the {usd:3000} signing bonus!',
                  vi: 'Mức lương hàng năm của bạn chính thức tăng thêm 20% bên cạnh khoản thưởng {usd:3000} ban đầu!',
                },
                tone: 'milestone',
              },
            ],
          },
        ],
      },
      stage_2_counter_offer: {
        id: 'stage_2_counter_offer',
        stageNumber: 2,
        prompt: {
          en: 'Unwilling to lose their sharpest problem-solver to a direct competitor, HR matches the 20% permanent salary raise and adds a {usd:1500} retention bonus.',
          vi: 'Không muốn mất nhân sự sắc bén nhất vào tay đối thủ cạnh tranh trực tiếp, phòng nhân sự đồng ý tăng 20% lương cơ bản và cộng thêm {usd:1500} thưởng giữ chân.',
        },
        choices: [
          {
            id: 'sign_retention_deal',
            label: {
              en: 'Sign the retention agreement and stay with upgraded pay',
              vi: 'Ký thỏa thuận giữ chân nhân tài với mức lương thưởng mới',
            },
            outcomes: [
              {
                weight: 100,
                cashDelta: 1500,
                salaryRaisePct: 20,
                happinessDelta: 6,
                text: {
                  en: 'You secured a 20% permanent salary raise and a {usd:1500} retention bonus without even changing desks!',
                  vi: 'Bạn giành được mức tăng 20% lương chính thức cùng {usd:1500} tiền thưởng giữ chân ngay tại công ty hiện tại!',
                },
                tone: 'milestone',
              },
            ],
          },
        ],
      },
      stage_2_stayed_loyal: {
        id: 'stage_2_stayed_loyal',
        stageNumber: 2,
        prompt: {
          en: 'When word reaches your department head that you turned down a rival poaching attempt, they award you an discretionary excellence bonus.',
          vi: 'Khi giám đốc bộ phận biết tin bạn vừa từ chối lời chèo kéo từ đối thủ lớn, họ quyết định trao cho bạn khoản thưởng ghi nhận cống hiến.',
        },
        choices: [
          {
            id: 'accept_loyalty_bonus',
            label: {
              en: 'Accept the commendation and bonus warmly',
              vi: 'Vui vẻ nhận lời khen và khoản thưởng tri ân',
            },
            outcomes: [
              {
                weight: 100,
                cashDelta: 1200,
                karmaDelta: 4,
                happinessDelta: 5,
                disappointmentKind: 'missed_chance',
                feedbackCue: 'disappointed',
                outcomeSfx: 'disappointed',
                text: {
                  en: 'Your loyalty earned deep executive trust and a {usd:1200} recognition bonus.',
                  vi: 'Sự trung thành của bạn được ban lãnh đạo tin tưởng tuyệt đối cùng khoản thưởng {usd:1200}.',
                },
                tone: 'positive',
              },
            ],
          },
        ],
      },
    },
  },

  {
    id: 'int_tall_poppy_office_envy',
    category: 'intelligence',
    icon: 'headhunterPoach',
    eventTone: 'ordinary',
    title: {
      en: 'Tall-Poppy Syndrome & Office Envy',
      vi: 'Bị Đồng Nghiệp Ghen Tị Vì Quá Xuất Sắc',
    },
    minAge: 20,
    maxAge: 62,
    minSmarts: 85,
    requiresEmployed: true,
    totalStages: 2,
    entryNodeId: 'stage_1',
    nodes: {
      stage_1: {
        id: 'stage_1',
        stageNumber: 1,
        prompt: {
          en: 'You quietly built an automated analysis template in two hours that solves a monthly reporting bottleneck the rest of the department takes two weeks to finish by hand. Instead of thanking you, insecure coworkers start excluding you from lunch and whispering that you are trying to make them look obsolete.',
          vi: 'Bạn tự thiết kế một công cụ tự động hóa chỉ trong hai giờ, giải quyết gọn khâu báo cáo hàng tháng mà cả phòng vốn phải làm thủ công suốt hai tuần. Thay vì cảm ơn, một số đồng nghiệp bất an bắt đầu cô lập bạn trong giờ ăn trưa và xì xào rằng bạn cố tình làm họ mất mặt.',
        },
        choices: [
          {
            id: 'mentor_and_share_credit',
            label: {
              en: 'Host a friendly workshop teaching the team how to use the tool to save their own hours',
              vi: 'Mở buổi hướng dẫn thân thiện giúp cả phòng dùng công cụ để giảm tải việc cho chính họ',
            },
            outcomes: [
              {
                weight: 100,
                nextNodeId: 'stage_2_team_won_over',
                karmaDelta: 5,
                popularityDelta: 6,
                stressDelta: -2,
                text: {
                  en: 'Once your coworkers realized the tool let them leave on time every Friday, the icy atmosphere melted fast.',
                  vi: 'Ngay khi đồng nghiệp nhận ra công cụ này giúp họ được tan làm đúng giờ mỗi chiều thứ Sáu, bầu không khí căng thẳng lập tức tan biến.',
                },
                tone: 'positive',
              },
            ],
          },
          {
            id: 'pitch_executives_directly',
            label: {
              en: 'Bypass the grumbling and present the efficiency gains directly to upper management',
              vi: 'Bỏ qua lời đàm tiếu và trình bày trực tiếp hiệu quả tiết kiệm chi phí lên ban giám đốc',
            },
            outcomes: [
              {
                weight: 100,
                nextNodeId: 'stage_2_exec_bonus',
                smartsDelta: 2,
                stressDelta: 4,
                text: {
                  en: 'The VP of Operations is blown away by the productivity numbers, though your peers glare from across the floor.',
                  vi: 'Phó giám đốc vận hành vô cùng ấn tượng trước con số tối ưu năng suất, dù vài đồng nghiệp nhìn bạn với ánh mắt ghen tị.',
                },
                tone: 'positive',
              },
            ],
          },
          {
            id: 'keep_tool_private',
            label: {
              en: 'Keep the automation quietly on your own machine and stay out of office politics',
              vi: 'Chỉ giữ công cụ đó dùng riêng trên máy của mình và đứng ngoài chuyện thị phi công sở',
            },
            outcomes: [
              {
                weight: 100,
                nextNodeId: 'stage_2_quiet_cruise',
                stressDelta: -4,
                happinessDelta: 3,
                text: {
                  en: 'You finished your monthly workload in half a day and spent the rest of the week stress-free.',
                  vi: 'Bạn giải quyết xong khối lượng việc cả tháng chỉ trong nửa ngày và ung dung làm việc không chút áp lực.',
                },
                tone: 'neutral',
              },
            ],
          },
        ],
      },
      stage_2_team_won_over: {
        id: 'stage_2_team_won_over',
        stageNumber: 2,
        prompt: {
          en: 'At the quarterly review, the entire team credits your mentorship for the department’s record turnaround time.',
          vi: 'Trong buổi họp tổng kết quý, cả tập thể đồng loạt ghi nhận công lao hướng dẫn của bạn giúp phòng đạt tốc độ xử lý kỷ lục.',
        },
        choices: [
          {
            id: 'accept_team_praise',
            label: {
              en: 'Share the spotlight and collect the department innovation award',
              vi: 'Chia sẻ niềm vui cùng tập thể và nhận giải thưởng sáng kiến của phòng',
            },
            outcomes: [
              {
                weight: 100,
                cashDelta: 800,
                happinessDelta: 6,
                popularityDelta: 6,
                karmaDelta: 4,
                text: {
                  en: 'Turning office envy into collaboration earned you a {usd:800} innovation bonus and lasting workplace allies.',
                  vi: 'Hóa giải sự đố kỵ thành tinh thần hợp tác mang về cho bạn {usd:800} tiền thưởng sáng kiến cùng sự ủng hộ của cả phòng.',
                },
                tone: 'positive',
              },
            ],
          },
        ],
      },
      stage_2_exec_bonus: {
        id: 'stage_2_exec_bonus',
        stageNumber: 2,
        prompt: {
          en: 'Upper management rolls your automation out company-wide and approves a direct performance award.',
          vi: 'Ban giám đốc triển khai công cụ tự động hóa của bạn trên toàn công ty và phê duyệt khoản thưởng hiệu suất trực tiếp.',
        },
        choices: [
          {
            id: 'collect_innovation_award',
            label: {
              en: 'Accept the {usd:1200} executive bonus and raise',
              vi: 'Nhận khoản thưởng nóng {usd:1200} cùng quyết định nâng lương từ ban giám đốc',
            },
            outcomes: [
              {
                weight: 100,
                cashDelta: 1200,
                salaryRaisePct: 8,
                smartsDelta: 2,
                happinessDelta: 5,
                stressDelta: 3,
                text: {
                  en: 'You received a {usd:1200} innovation bonus and an 8% salary raise, even if a few jealous coworkers kept their distance.',
                  vi: 'Bạn nhận được {usd:1200} thưởng sáng kiến và tăng 8% lương, dù vài đồng nghiệp đố kỵ vẫn giữ khoảng cách.',
                },
                tone: 'positive',
              },
            ],
          },
        ],
      },
      stage_2_quiet_cruise: {
        id: 'stage_2_quiet_cruise',
        stageNumber: 2,
        prompt: {
          en: 'With hours of extra free time every week, you use your quiet desk time to master new industry skills.',
          vi: 'Có thêm hàng chục giờ rảnh rỗi mỗi tuần, bạn tận dụng thời gian yên tĩnh tại bàn làm việc để trau dồi thêm kỹ năng chuyên môn mới.',
        },
        choices: [
          {
            id: 'upskill_quietly',
            label: {
              en: 'Invest the saved hours into your own professional mastery',
              vi: 'Đầu tư thời gian tiết kiệm được để nâng tầm năng lực bản thân',
            },
            outcomes: [
              {
                weight: 100,
                smartsDelta: 3,
                happinessDelta: 4,
                stressDelta: -3,
                text: {
                  en: 'Working smarter—not harder—kept your stress low and your skills razor-sharp.',
                  vi: 'Làm việc thông minh thay vì vất vả giúp bạn vừa thảnh thơi vừa nâng cao trình độ chuyên môn.',
                },
                tone: 'positive',
              },
            ],
          },
        ],
      },
    },
  },
];

export const INTELLIGENCE_EVENTS = INTELLIGENCE_MULTI_STAGE_EVENTS;
