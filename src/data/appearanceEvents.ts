import type { LocalizedText, MultiStageEventSpec } from '../types';

/**
 * Dedicated Appearance-Reactive Event Pack (16 Complete 2-Stage Trees):
 * - 8 Harsh Lookism, Bullying & Social Rejection trees for Low Looks (< 30, extra harsh when < 10)
 * - 8 Admiration, Compliments, Love Letters & Confessions trees for High Looks (> 70, extra viral at >= 85)
 *
 * Wired directly into the Ordinary Event Pool (3x weight boost, 1-year per-ID anti-repeat guard)
 * and NEVER throttled by `lastSpecialEncounterAge`.
 */
export const APPEARANCE_EVENTS: MultiStageEventSpec[] = [
  // ==================== 8 HARSH LOOKISM / BULLYING TREES (Looks < 30) ====================

  // 1. Hallway Name-Calling & Mockery (Ages 7-17)
  {
    id: 'app_hallway_mockery',
    category: 'appearance',
    eventTone: 'danger',
    icon: 'appearanceBullying',
    title: {
      en: 'Cruel Hallway Name-Calling',
      vi: 'Lời Chế Giễu Độc Địa Giữa Hành Lang',
    },
    minAge: 7,
    maxAge: 17,
    maxLooks: 29,
    requiresInSchool: true,
    totalStages: 2,
    entryNodeId: 'stage1',
    nodes: {
      stage1: {
        id: 'stage1',
        stageNumber: 1,
        prompt: {
          en: 'As you walk past the lockers at {school}, a loud clique starts mimicking your face and shouting cruel nicknames until half the hallway turns to laugh.',
          vi: 'Khi bạn đi ngang dãy tủ đồ tại {school}, một nhóm bạn ồn ào nhại theo khuôn mặt bạn và gào lên những biệt danh ác ý khiến cả hành lang quay lại cười cợt.',
        },
        choices: [
          {
            id: 'stand_ground',
            label: {
              en: 'Stop, lock eyes with the ringleader, and confront them loudly',
              vi: 'Dừng lại, nhìn thẳng vào kẻ cầm đầu và chất vấn dứt khoát',
            },
            outcomes: [
              {
                weight: 50,
                modifiers: { healthHigh: 18, martialArtsBonus: 25, smartsHigh: 12 },
                text: {
                  en: 'Your steady voice catches them off guard. Bystanders fall silent, though the ringleader mutters threats as they back away.',
                  vi: 'Giọng nói vững vàng của bạn khiến cả nhóm khựng lại. Mọi người xung quanh im bặt, dù kẻ cầm đầu vẫn lầm bầm đe dọa khi lùi đi.',
                },
                effects: { happiness: 3, stress: 2, karma: 2 },
                nextNodeId: 'stage2_aftermath',
              },
              {
                weight: 50,
                text: {
                  en: 'The ringleader shoves your shoulder hard against the steel locker before a teacher blows a whistle down the corridor.',
                  vi: 'Kẻ cầm đầu xô mạnh vai bạn đập vào dãy tủ sắt trước khi thầy giám thị thổi còi chạy tới từ cuối hành lang.',
                },
                effects: { health: -9, happiness: -6, stress: 7 },
                feedbackCue: 'ouch',
                addSchoolRival: true,
                nextNodeId: 'stage2_aftermath',
              },
            ],
          },
          {
            id: 'report_teacher',
            label: {
              en: 'Walk straight to the homeroom teacher and report the harassment',
              vi: 'Đi thẳng tới phòng giáo viên chủ nhiệm để báo cáo hành vi bắt nạt',
            },
            outcomes: [
              {
                weight: 65,
                modifiers: { smartsHigh: 14, karmaHigh: 12 },
                text: {
                  en: 'The teacher pulls the clique into the office immediately and writes formal conduct warnings on their files.',
                  vi: 'Giáo viên lập tức gọi cả nhóm vào phòng hội đồng và ghi biên bản kỷ luật hạnh kiểm.',
                },
                effects: { happiness: 2, stress: -2, karma: 3 },
                nextNodeId: 'stage2_aftermath',
              },
              {
                weight: 35,
                text: {
                  en: 'The teacher merely tells everyone to get along, leaving the bullies smirking behind your back.',
                  vi: 'Giáo viên chỉ nhắc nhở qua loa bảo cả lớp hòa thuận, khiến đám bắt nạt cười khẩy sau lưng bạn.',
                },
                effects: { happiness: -5, stress: 5 },
                nextNodeId: 'stage2_aftermath',
              },
            ],
          },
          {
            id: 'head_down',
            label: {
              en: 'Keep your head down and slip into the empty stairwell alone',
              vi: 'Cúi gằm mặt bước nhanh vào góc cầu thang vắng người một mình',
            },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'You avoid a physical clash, yet the stinging laughter echoes in your chest for the rest of the afternoon.',
                  vi: 'Bạn tránh được xô xát, nhưng những tràng cười nhạo vẫn cứa sâu vào lòng suốt cả buổi chiều.',
                },
                effects: { happiness: -7, stress: 6 },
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
          en: 'After dismissal, a quiet classmate catches up beside you near the school gate and asks if you are alright after what happened.',
          vi: 'Sau giờ tan học, một người bạn ít nói chạy theo bên cạnh gần cổng trường và khẽ hỏi thăm bạn có ổn không sau chuyện vừa rồi.',
        },
        choices: [
          {
            id: 'accept_kindness',
            label: {
              en: 'Thank them honestly and walk home together',
              vi: 'Chân thành cảm ơn và rủ họ cùng đi bộ về nhà',
            },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'Sharing an honest conversation eases the weight on your chest and sparks a genuine friendship.',
                  vi: 'Cuộc trò chuyện chân thành làm dịu đi nỗi tủi thân và mở ra một tình bạn đáng quý.',
                },
                effects: { happiness: 6, stress: -5, karma: 2 },
                addBestFriend: true,
                tone: 'positive',
              },
            ],
          },
          {
            id: 'channel_into_study',
            label: {
              en: 'Brush it off and vow to outshine everyone through grades and grit',
              vi: 'Gạt qua một bên và thầm quyết tâm vượt mặt tất cả bằng học lực cùng bản lĩnh',
            },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'You pour the sting into late-night focus, turning bitterness into sharp academic progress.',
                  vi: 'Bạn biến nỗi ấm ức thành động lực miệt mài học tập, tạo ra bước tiến rõ rệt về thành tích.',
                },
                effects: { smarts: 4, stress: 2 },
                gpaDelta: 0.15,
                tone: 'neutral',
              },
            ],
          },
        ],
      },
    },
  },

  // 2. Cruel Prank Confession on a Dare (Ages 12-18)
  {
    id: 'app_prank_confession',
    category: 'appearance',
    eventTone: 'danger',
    icon: 'appearanceBullying',
    title: {
      en: 'A Suspiciously Loud Confession',
      vi: 'Lời Tỏ Tình Đáng Ngờ Giữa Sân Trường',
    },
    minAge: 12,
    maxAge: 18,
    maxLooks: 29,
    requiresInSchool: true,
    totalStages: 2,
    entryNodeId: 'stage1',
    nodes: {
      stage1: {
        id: 'stage1',
        stageNumber: 1,
        prompt: {
          en: 'During lunch break at {school}, a popular upperclassman suddenly walks up asking you out—while three of their friends hide behind a pillar smothering giggles with phone cameras raised.',
          vi: 'Vào giờ nghỉ trưa tại {school}, một học sinh nổi tiếng bất ngờ tiến tới ngỏ lời hẹn hò với bạn—trong khi ba người bạn của họ nấp sau cột trường khúc khích giơ điện thoại quay lén.',
        },
        choices: [
          {
            id: 'believe_it',
            label: {
              en: 'Smile nervously and say you would love to go out with them',
              vi: 'Mỉm cười hồi hộp và gật đầu đồng ý đi chơi cùng họ',
            },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'The entire group bursts out laughing and shouts that it was a dare. Your face burns with humiliation as the video spreads through class chats.',
                  vi: 'Cả nhóm lập tức phá lên cười và hét to rằng đó chỉ là trò cá cược. Mặt bạn nóng bừng vì nhục nhã khi đoạn clip nhanh chóng lan khắp nhóm lớp.',
                },
                effects: { happiness: -12, stress: 10 },
                popularityDelta: -8,
                addSchoolRival: true,
                nextNodeId: 'stage2_recover',
              },
            ],
          },
          {
            id: 'call_out_cameras',
            label: {
              en: 'Point straight at the hidden phones and expose the dare calmly',
              vi: 'Chỉ thẳng về phía những chiếc điện thoại quay lén và vạch trần trò đùa một cách bình tĩnh',
            },
            outcomes: [
              {
                weight: 70,
                modifiers: { smartsHigh: 20, karmaHigh: 10 },
                text: {
                  en: 'Their smug smiles evaporate on the spot. Several nearby students shake their heads at how pathetic the prank looks.',
                  vi: 'Nụ cười đắc ý của họ tắt ngấm ngay tại chỗ. Nhiều học sinh xung quanh lắc đầu ngao ngán trước trò đùa ác ý ấy.',
                },
                effects: { happiness: 3, smarts: 2, karma: 3 },
                popularityDelta: 4,
                nextNodeId: 'stage2_recover',
              },
              {
                weight: 30,
                text: {
                  en: 'They sneer loudly to save face and mock your looks anyway before strolling off.',
                  vi: 'Họ cố cười nhạo ngoại hình bạn thêm vài câu để chữa ngượng rồi mới bỏ đi.',
                },
                effects: { happiness: -5, stress: 4 },
                addSchoolRival: true,
                nextNodeId: 'stage2_recover',
              },
            ],
          },
          {
            id: 'walk_away_silent',
            label: {
              en: 'Say nothing at all and walk past them without slowing down',
              vi: 'Không nói một lời và lạnh lùng bước thẳng qua mặt họ',
            },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'You starve them of the reaction they wanted, though the cruelty of the setup still leaves a bitter ache.',
                  vi: 'Bạn không cho họ phản ứng như mong đợi, nhưng sự ác ý của trò đùa vẫn để lại cảm giác đắng cay.',
                },
                effects: { happiness: -4, stress: 3 },
                nextNodeId: 'stage2_recover',
              },
            ],
          },
        ],
      },
      stage2_recover: {
        id: 'stage2_recover',
        stageNumber: 2,
        prompt: {
          en: 'Later that week, the school counselor invites you in after hearing whispers about the prank video.',
          vi: 'Cuối tuần đó, giáo viên tư vấn tâm lý học đường mời bạn trò chuyện sau khi nghe tin đồn về đoạn clip ác ý.',
        },
        choices: [
          {
            id: 'file_formal_complaint',
            label: {
              en: 'Hand over the details so the pranksters face disciplinary action',
              vi: 'Cung cấp rõ sự việc để nhóm bày trò phải chịu hình thức kỷ luật thích đáng',
            },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'The administration forces the videos deleted and suspends the ringleader for three days. Quiet justice steadies your nerves.',
                  vi: 'Nhà trường buộc xóa sạch clip và đình chỉ kẻ cầm đầu ba ngày. Sự công bằng giúp tinh thần bạn vững vàng hơn.',
                },
                effects: { happiness: 4, stress: -5, karma: 3 },
                tone: 'positive',
              },
            ],
          },
          {
            id: 'focus_on_self_growth',
            label: {
              en: 'Decline the drama and invest {usd:80} into a new haircut and fitness routine',
              vi: 'Bỏ qua chuyện ồn ào và đầu tư {usd:80} để cắt tóc, tập luyện chăm chút bản thân',
            },
            costUsd: 80,
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'Taking charge of your own posture, skincare, and stamina lifts your confidence noticeably.',
                  vi: 'Chủ động rèn luyện vóc dáng, chăm sóc da và thể lực giúp bạn tự tin hơn hẳn.',
                },
                effects: { cash: -80, looks: 3, health: 3, happiness: 5, stress: -4 },
                tone: 'positive',
              },
            ],
          },
        ],
      },
    },
  },

  // 3. Excluded From Class Photos & Social Cliques (Ages 10-21)
  {
    id: 'app_excluded_class_photo',
    category: 'appearance',
    eventTone: 'danger',
    icon: 'appearanceBullying',
    title: {
      en: 'Cropped Out of the Group Photo',
      vi: 'Bị Cắt Khỏi Bức Ảnh Kỷ Yếu Nhóm',
    },
    minAge: 10,
    maxAge: 21,
    maxLooks: 29,
    requiresInSchool: true,
    totalStages: 2,
    entryNodeId: 'stage1',
    nodes: {
      stage1: {
        id: 'stage1',
        stageNumber: 1,
        prompt: {
          en: 'On class photo day at {school}, the student organizers quietly shuffle you to the very edge—and later upload a cropped version online with you cut out because it looked "more aesthetic."',
          vi: 'Trong buổi chụp ảnh tập thể tại {school}, nhóm tổ chức khéo léo đẩy bạn ra sát rìa—và tối đó đăng phiên bản đã cắt mất bạn lên mạng vì lý do "cho đẹp đội hình".',
        },
        choices: [
          {
            id: 'confront_publicly',
            label: {
              en: 'Comment directly under the post asking why you were cropped out',
              vi: 'Bình luận thẳng dưới bài đăng hỏi lý do vì sao bạn bị cắt khỏi ảnh',
            },
            outcomes: [
              {
                weight: 60,
                modifiers: { karmaHigh: 15, smartsHigh: 10 },
                text: {
                  en: 'Other classmates notice immediately and call the organizer out. The full uncropped photo replaces the post within an hour.',
                  vi: 'Các bạn khác lập tức phát hiện và lên tiếng bênh vực. Bức ảnh đầy đủ được đăng lại chỉ sau một giờ.',
                },
                effects: { happiness: 3, stress: -2, karma: 2 },
                popularityDelta: 3,
                nextNodeId: 'stage2_circle',
              },
              {
                weight: 40,
                text: {
                  en: 'The organizer deletes your comment and insists it was just an automatic frame ratio crop.',
                  vi: 'Người đăng âm thầm xóa bình luận của bạn và chống chế rằng đó chỉ là lỗi khung hình tự động.',
                },
                effects: { happiness: -7, stress: 6 },
                nextNodeId: 'stage2_circle',
              },
            ],
          },
          {
            id: 'find_real_club',
            label: {
              en: 'Leave the shallow clique behind and join a hobby club that values skill',
              vi: 'Rời khỏi nhóm bạn hời hợt và tham gia câu lạc bộ nơi mọi người coi trọng năng lực',
            },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'The debate and robotics crowd welcomes your ideas warmly without caring how you look on camera.',
                  vi: 'Nhóm câu lạc bộ học thuật đón nhận ý tưởng của bạn nồng nhiệt mà chẳng bận tâm đến vẻ bề ngoài.',
                },
                effects: { smarts: 3, happiness: 3, stress: -2 },
                extracurricularDelta: 10,
                nextNodeId: 'stage2_circle',
              },
            ],
          },
          {
            id: 'isolate_quietly',
            label: {
              en: 'Mute the class chat and keep to yourself for the rest of the term',
              vi: 'Tắt thông báo nhóm lớp và thu mình lại suốt phần còn lại của học kỳ',
            },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'Solitude shields you from new slights, yet loneliness quietly chips away at your spirits.',
                  vi: 'Sự cô độc giúp bạn tránh thêm tổn thương, nhưng nỗi trống trải lặng lẽ bào mòn tinh thần.',
                },
                effects: { happiness: -8, stress: 5 },
                popularityDelta: -5,
                nextNodeId: 'stage2_circle',
              },
            ],
          },
        ],
      },
      stage2_circle: {
        id: 'stage2_circle',
        stageNumber: 2,
        prompt: {
          en: 'Weeks later, a group project pairing leaves you choosing between working with the same shallow organizers or pairing up with two quiet misfits.',
          vi: 'Vài tuần sau, bài tập nhóm buộc bạn chọn giữa việc ghép đội với nhóm tổ chức cũ hoặc hợp tác cùng hai người bạn trầm lặng khác.',
        },
        choices: [
          {
            id: 'pair_with_misfits',
            label: {
              en: 'Team up with the quiet classmates who actually respect your work',
              vi: 'Ghép nhóm với những người bạn trầm tính luôn tôn trọng đóng góp của bạn',
            },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'Together you deliver the sharpest presentation in class and celebrate over street snacks afterward.',
                  vi: 'Cả nhóm cùng tạo nên bài thuyết trình ấn tượng nhất lớp và vui vẻ đi ăn vặt ăn mừng sau giờ học.',
                },
                effects: { smarts: 3, happiness: 7, stress: -4 },
                gpaDelta: 0.2,
                addBestFriend: true,
                tone: 'positive',
              },
            ],
          },
          {
            id: 'carry_solo',
            label: {
              en: 'Work independently so nobody can take credit or push you aside',
              vi: 'Xin tự làm độc lập để không ai có thể chèn ép hay hưởng ké công sức',
            },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'The extra workload is exhausting, yet earning top marks single-handedly proves your resilience.',
                  vi: 'Khối lượng công việc khá nặng nề, nhưng điểm số cao đạt được bằng chính sức mình chứng minh bản lĩnh của bạn.',
                },
                effects: { smarts: 4, stress: 4, happiness: 2 },
                gpaDelta: 0.15,
                tone: 'neutral',
              },
            ],
          },
        ],
      },
    },
  },

  // 4. Anonymous Confession Page Body-Shaming (Ages 13-22)
  {
    id: 'app_cyberbully_confession_page',
    category: 'appearance',
    eventTone: 'danger',
    icon: 'appearanceCyberbully',
    title: {
      en: 'Anonymous Campus Confession Post',
      vi: 'Bài Bóc Phốt Ngoại Hình Trên Trang Confession',
    },
    minAge: 13,
    maxAge: 22,
    maxLooks: 29,
    requiresInSchool: true,
    totalStages: 2,
    entryNodeId: 'stage1',
    nodes: {
      stage1: {
        id: 'stage1',
        stageNumber: 1,
        prompt: {
          en: 'Your phone buzzes nonstop at night: an anonymous post on the {school} confession page mocks an unflattering candid photo of you, racking up dozens of laughing reactions and cruel comments.',
          vi: 'Điện thoại rung liên hồi giữa đêm: một bài ẩn danh trên trang confession của {school} đăng ảnh chụp lén kém góc của bạn kèm hàng chục biểu cảm cười cợt và bình luận cay nghiệt.',
        },
        choices: [
          {
            id: 'document_and_report',
            label: {
              en: 'Screenshot everything and demand the page admins and school take it down',
              vi: 'Chụp màn hình toàn bộ bằng chứng và yêu cầu quản trị viên cùng nhà trường gỡ bài ngay lập tức',
            },
            outcomes: [
              {
                weight: 70,
                modifiers: { smartsHigh: 15, karmaHigh: 10 },
                text: {
                  en: 'Threatened with formal cyberbullying sanctions, the admins delete the post overnight and publish a strict anti-harassment warning.',
                  vi: 'Trước yêu cầu xử lý kỷ luật bắt nạt qua mạng, quản trị viên gỡ bài ngay trong đêm và đăng cảnh báo nghiêm cấm miệt thị.',
                },
                effects: { happiness: 2, stress: -2, smarts: 2 },
                nextNodeId: 'stage2_fallout',
              },
              {
                weight: 30,
                text: {
                  en: 'The post stays up for two agonizing days before finally disappearing, leaving whispers in every corridor.',
                  vi: 'Bài đăng tồn tại suốt hai ngày nặng nề trước khi biến mất, để lại những lời xì xào khắp hành lang.',
                },
                effects: { happiness: -8, stress: 8 },
                popularityDelta: -6,
                nextNodeId: 'stage2_fallout',
              },
            ],
          },
          {
            id: 'clap_back_online',
            label: {
              en: 'Reply publicly with sharp wit calling out the coward hiding behind anonymity',
              vi: 'Bình luận đáp trả sắc bén vạch mặt kẻ hèn nhát chỉ dám núp bóng ẩn danh',
            },
            outcomes: [
              {
                weight: 55,
                modifiers: { smartsHigh: 22 },
                text: {
                  en: 'Your poised comeback wins hundreds of likes and flips the comment section solidly onto your side.',
                  vi: 'Câu đáp trả điềm tĩnh và sắc sảo của bạn nhận hàng trăm lượt ủng hộ, xoay chuyển hoàn toàn luồng dư luận.',
                },
                effects: { happiness: 5, stress: -3, smarts: 2 },
                popularityDelta: 6,
                nextNodeId: 'stage2_fallout',
              },
              {
                weight: 45,
                text: {
                  en: 'Trolls pile on with even harsher memes, keeping you awake staring at the screen until dawn.',
                  vi: 'Đám tài khoản ảo tiếp tục chế ảnh miệt thị nặng nề hơn, khiến bạn thức trắng nhìn màn hình tới sáng.',
                },
                effects: { happiness: -10, health: -3, stress: 10 },
                popularityDelta: -8,
                nextNodeId: 'stage2_fallout',
              },
            ],
          },
          {
            id: 'log_off_completely',
            label: {
              en: 'Deactivate your social feeds for a month and protect your peace',
              vi: 'Tạm khóa mạng xã hội một tháng để bảo vệ sự bình yên tinh thần',
            },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'Stepping away from the screen stops the doomscrolling, though walking into class the next morning still feels heavy.',
                  vi: 'Rời xa màn hình giúp bạn ngừng đọc những lời độc hại, dù bước vào lớp sáng hôm sau vẫn đầy áp lực.',
                },
                effects: { happiness: -5, stress: 2 },
                nextNodeId: 'stage2_fallout',
              },
            ],
          },
        ],
      },
      stage2_fallout: {
        id: 'stage2_fallout',
        stageNumber: 2,
        prompt: {
          en: 'A week later, someone slips a message revealing which classmate secretly submitted the photo to the confession page.',
          vi: 'Một tuần sau, có người nhắn tin tiết lộ chính xác người bạn cùng lớp đã lén gửi bức ảnh đó lên trang confession.',
        },
        choices: [
          {
            id: 'expose_to_dean',
            label: {
              en: 'Turn the evidence over to school authorities',
              vi: 'Gửi toàn bộ bằng chứng lên ban giám hiệu xử lý',
            },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'The culprit receives a formal suspension and apologizes awkwardly in front of their parents. Closure feels deeply relieving.',
                  vi: 'Thủ phạm bị kỷ luật chính thức và phải cúi đầu xin lỗi trước mặt phụ huynh. Nút thắt trong lòng bạn dần được tháo gỡ.',
                },
                effects: { happiness: 6, stress: -6, karma: 3 },
                tone: 'positive',
              },
            ],
          },
          {
            id: 'rise_above_it',
            label: {
              en: 'Let it go—refuse to let bitter people live rent-free in your mind',
              vi: 'Bỏ qua không chấp nhặt—không để những kẻ nhỏ nhen chiếm giữ tâm trí mình',
            },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'Your quiet dignity earns unexpected admiration from classmates who saw how calmly you weathered the storm.',
                  vi: 'Sự điềm đạm và bao dung giúp bạn nhận được sự nể phục từ những người chứng kiến cách bạn vượt qua sóng gió.',
                },
                effects: { happiness: 4, karma: 6, stress: -5 },
                tone: 'positive',
              },
            ],
          },
        ],
      },
    },
  },

  // 5. Hostile Campus & Dorm Stares (Ages 18-24, University)
  {
    id: 'app_campus_dorm_stares',
    category: 'appearance',
    eventTone: 'danger',
    icon: 'appearanceBullying',
    title: {
      en: 'Cold Shoulder at the University Dorm',
      vi: 'Ánh Nhìn Xa Lánh Tại Ký Túc Xá Đại Học',
    },
    minAge: 18,
    maxAge: 24,
    maxLooks: 29,
    requiredSchoolBand: 'university',
    totalStages: 2,
    entryNodeId: 'stage1',
    nodes: {
      stage1: {
        id: 'stage1',
        stageNumber: 1,
        prompt: {
          en: 'At the {school} orientation mixer, people repeatedly cut conversations short after glancing at your face, and you overhear two dormmates whispering about requesting a room transfer.',
          vi: 'Trong buổi giao lưu đầu khóa tại {school}, nhiều người liên tục kết thúc cuộc trò chuyện sớm sau khi liếc nhìn mặt bạn, và bạn vô tình nghe hai bạn cùng ký túc xá bàn chuyện xin đổi phòng.',
        },
        choices: [
          {
            id: 'address_roommates',
            label: {
              en: 'Talk to your roommates directly and break the awkward ice',
              vi: 'Chủ động trò chuyện thẳng thắn với bạn cùng phòng để phá tan sự ngượng ngùng',
            },
            outcomes: [
              {
                weight: 60,
                modifiers: { karmaHigh: 15, smartsHigh: 12 },
                text: {
                  en: 'Your calm humor catches them ashamed of judging prematurely. They apologize and invite you to split late-night noodles.',
                  vi: 'Sự hài hước điềm tĩnh của bạn khiến họ áy náy vì đã đánh giá vội vàng. Cả phòng xin lỗi và rủ bạn ăn mì đêm chung.',
                },
                effects: { happiness: 6, stress: -4, karma: 3 },
                addBestFriend: true,
                nextNodeId: 'stage2_campus',
              },
              {
                weight: 40,
                text: {
                  en: 'They mumble stiff excuses and still move to another wing by Friday, leaving your dorm room starkly quiet.',
                  vi: 'Họ ấp úng tìm cớ rồi vẫn chuyển sang dãy phòng khác vào cuối tuần, để lại căn phòng trống trải.',
                },
                effects: { happiness: -7, stress: 6 },
                nextNodeId: 'stage2_campus',
              },
            ],
          },
          {
            id: 'join_research_lab',
            label: {
              en: 'Skip campus parties and spend your evenings in the faculty research lab',
              vi: 'Bỏ qua các buổi tiệc ồn ào và dành buổi tối làm việc tại phòng nghiên cứu khoa',
            },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'Your professor notices your discipline immediately and invites you onto a prestigious undergraduate paper.',
                  vi: 'Giảng viên lập tức chú ý đến sự nghiêm túc của bạn và mời bạn tham gia nhóm nghiên cứu khoa học.',
                },
                effects: { smarts: 5, stress: 2, happiness: 2 },
                gpaDelta: 0.25,
                nextNodeId: 'stage2_campus',
              },
            ],
          },
        ],
      },
      stage2_campus: {
        id: 'stage2_campus',
        stageNumber: 2,
        prompt: {
          en: 'Midway through the semester, a campus student association opens applications for a backstage logistics coordinator role—and a separate styling clinic offers a {usd:250} grooming makeover package.',
          vi: 'Giữa học kỳ, hội sinh viên mở tuyển điều phối viên hậu cần—đồng thời một phòng chăm sóc ngoại hình gợi ý gói cải thiện diện mạo với chi phí {usd:250}.',
        },
        choices: [
          {
            id: 'take_grooming_package',
            label: {
              en: 'Invest {usd:250} in dermatology care, tailoring, and a sharp haircut',
              vi: 'Đầu tư {usd:250} vào chăm sóc da liễu, trang phục vừa vặn và kiểu tóc gọn gàng',
            },
            costUsd: 250,
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'The polished presentation noticeably softens first impressions across campus and boosts your self-assurance.',
                  vi: 'Diện mạo chỉn chu hơn hẳn giúp thiện cảm ban đầu tại giảng đường cải thiện rõ rệt và tăng sự tự tin của bạn.',
                },
                effects: { cash: -250, looks: 4, happiness: 6, stress: -4 },
                tone: 'positive',
              },
            ],
          },
          {
            id: 'lead_backstage_logistics',
            label: {
              en: 'Take the logistics role and earn respect through sheer competence',
              vi: 'Nhận vị trí điều phối hậu cần và chinh phục sự tôn trọng bằng năng lực thực sự',
            },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'You run the entire festival schedule without a hitch, earning warm applause and valuable alumni contacts.',
                  vi: 'Bạn điều hành trọn vẹn sự kiện không một sai sót, nhận được sự kính trọng và nhiều mối quan hệ chất lượng.',
                },
                effects: { smarts: 3, happiness: 5, stress: -2 },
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

  // 6. Passed Over for Client Presentation for Looks (Ages 18-65, Employed)
  {
    id: 'app_workplace_presentation_snub',
    category: 'appearance',
    eventTone: 'danger',
    icon: 'appearanceBullying',
    title: {
      en: 'Sidelined Before the Big Client Pitch',
      vi: 'Bị Gạt Khỏi Buổi Thuyết Trình Khách Hàng Lớn',
    },
    minAge: 18,
    maxAge: 65,
    maxLooks: 29,
    requiresCareer: true,
    totalStages: 2,
    entryNodeId: 'stage1',
    nodes: {
      stage1: {
        id: 'stage1',
        stageNumber: 1,
        prompt: {
          en: 'You spent three weeks building the winning proposal deck, yet the morning of the pitch your manager hands the mic to a far less prepared, photogenic colleague—muttering that clients respond better to a "polished front face."',
          vi: 'Bạn mất ba tuần xây dựng bộ hồ sơ dự thầu xuất sắc, nhưng sáng hôm thuyết trình quản lý lại trao micro cho một đồng nghiệp ưa nhìn nhưng chuẩn bị sơ sài—lầm bầm rằng khách hàng thích "gương mặt đại diện sáng sân khấu hơn".',
        },
        choices: [
          {
            id: 'demand_co_present',
            label: {
              en: 'Push back firmly and insist on presenting the technical numbers yourself',
              vi: 'Phản đối thẳng thắn và yêu cầu được trực tiếp trình bày phần số liệu chuyên môn',
            },
            outcomes: [
              {
                weight: 60,
                modifiers: { smartsHigh: 22, karmaHigh: 8 },
                text: {
                  en: 'When the client asks tough technical questions, your colleague freezes and you step in seamlessly—winning the entire room over.',
                  vi: 'Khi khách hàng đặt loạt câu hỏi chuyên sâu, đồng nghiệp kia lúng túng còn bạn trả lời sắc bén—chinh phục trọn vẹn cả phòng họp.',
                },
                effects: { cash: 1200, happiness: 7, smarts: 3, stress: -2 },
                nextNodeId: 'stage2_review',
              },
              {
                weight: 40,
                text: {
                  en: 'Your manager cuts you off coldly as "not being a team player," leaving you fuming at the back of the boardroom.',
                  vi: 'Quản lý gắt gỏng cho rằng bạn "thiếu tinh thần đồng đội", khiến bạn ấm ức ngồi lặng ở cuối phòng họp.',
                },
                effects: { happiness: -8, stress: 8 },
                nextNodeId: 'stage2_review',
              },
            ],
          },
          {
            id: 'document_credit',
            label: {
              en: 'Put your name clearly on every slide footer and email the executive summary directly',
              vi: 'Ghi rõ tên tác giả trên từng trang tài liệu và gửi thẳng bản tóm tắt tới ban giám đốc',
            },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'The client director reads the deck closely and emails you directly afterward praising your analysis.',
                  vi: 'Giám đốc phía khách hàng đọc kỹ hồ sơ và gửi email trực tiếp khen ngợi năng lực phân tích của bạn.',
                },
                effects: { smarts: 2, happiness: 4, stress: -2 },
                nextNodeId: 'stage2_review',
              },
            ],
          },
          {
            id: 'swallow_the_slight',
            label: {
              en: 'Stay silent to avoid rocking the boat before annual reviews',
              vi: 'Im lặng nhẫn nhịn để tránh làm mất lòng sếp trước kỳ đánh giá cuối năm',
            },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'Your colleague collects the champagne toast for your weeks of overtime while you quietly clear the conference table.',
                  vi: 'Đồng nghiệp kia nhận tràng pháo tay cho công sức tăng ca nhiều tuần của bạn, còn bạn lặng lẽ thu dọn phòng họp.',
                },
                effects: { happiness: -9, stress: 7 },
                nextNodeId: 'stage2_review',
              },
            ],
          },
        ],
      },
      stage2_review: {
        id: 'stage2_review',
        stageNumber: 2,
        prompt: {
          en: 'At the quarterly review, HR asks for candid feedback on team fairness and career progression.',
          vi: 'Tại buổi đánh giá quý, bộ phận nhân sự đề nghị bạn góp ý thẳng thắn về tính công bằng và cơ hội thăng tiến trong nhóm.',
        },
        choices: [
          {
            id: 'file_hr_bias_note',
            label: {
              en: 'Submit clear documentation of the lookism bias to HR',
              vi: 'Gửi hồ sơ phản ánh rõ ràng về sự thiên vị ngoại hình lên bộ phận nhân sự',
            },
            outcomes: [
              {
                weight: 65,
                modifiers: { smartsHigh: 15 },
                text: {
                  en: 'HR restructures pitch assignments around authorship, awarding you a {usd:1500} retention bonus and formal lead credit.',
                  vi: 'Nhân sự điều chỉnh quy chế phân công thuyết trình theo người phụ trách chính, đồng thời thưởng giữ chân {usd:1500} cho bạn.',
                },
                effects: { cash: 1500, happiness: 7, stress: -5, karma: 3 },
                tone: 'positive',
              },
              {
                weight: 35,
                text: {
                  en: 'HR files the note politely without reprimanding your manager, leaving the office atmosphere chilly.',
                  vi: 'Nhân sự chỉ tiếp nhận mang tính hình thức mà không nhắc nhở quản lý, khiến không khí công sở thêm lạnh nhạt.',
                },
                effects: { happiness: -4, stress: 4 },
                tone: 'negative',
              },
            ],
          },
          {
            id: 'upgrade_executive_presence',
            label: {
              en: 'Spend {usd:350} on bespoke business attire and executive vocal coaching',
              vi: 'Đầu tư {usd:350} vào trang phục công sở may đo và khóa rèn luyện phong thái thuyết trình',
            },
            costUsd: 350,
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'Your sharper wardrobe and commanding delivery earn genuine respect in the very next board meeting.',
                  vi: 'Trang phục tinh tế cùng phong thái đĩnh đạc giúp bạn chiếm trọn sự tôn trọng ngay trong cuộc họp kế tiếp.',
                },
                effects: { cash: -350, looks: 4, smarts: 2, happiness: 5, stress: -3 },
                tone: 'positive',
              },
            ],
          },
        ],
      },
    },
  },

  // 7. Breakroom Gossip & Backhanded Remarks (Ages 18-65, Employed)
  {
    id: 'app_breakroom_gossip',
    category: 'appearance',
    eventTone: 'danger',
    icon: 'appearanceCyberbully',
    title: {
      en: 'Cruel Breakroom Whispers',
      vi: 'Lời Xì Xào Cay Nghiệt Ở Phòng Pantry',
    },
    minAge: 18,
    maxAge: 65,
    maxLooks: 29,
    requiresCareer: true,
    totalStages: 2,
    entryNodeId: 'stage1',
    nodes: {
      stage1: {
        id: 'stage1',
        stageNumber: 1,
        prompt: {
          en: 'Stepping toward the office coffee machine, you overhear two coworkers snickering about your appearance and joking that HR only hired you to keep the back office empty.',
          vi: 'Bước tới máy pha cà phê văn phòng, bạn vô tình nghe hai đồng nghiệp cười cợt về ngoại hình của mình và đùa rằng công ty chỉ tuyển bạn để ngồi khuất trong góc.',
        },
        choices: [
          {
            id: 'walk_in_calmly',
            label: {
              en: 'Step right into the pantry, pour your coffee, and greet them with icy politeness',
              vi: 'Bước thẳng vào phòng pantry, bình thản rót cà phê và chào họ với vẻ lịch sự lạnh lùng',
            },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'Both coworkers freeze mid-sentence, stammer awkward apologies, and scramble out of the room red-faced.',
                  vi: 'Cả hai sững người giữa câu, lắp bắp xin lỗi đầy ngượng ngùng rồi vội vã chuồn khỏi phòng.',
                },
                effects: { happiness: 3, stress: -2, karma: 2 },
                nextNodeId: 'stage2_office',
              },
            ],
          },
          {
            id: 'snap_back_angrily',
            label: {
              en: 'Confront them sharply on the spot in front of the hallway',
              vi: 'Lớn tiếng chất vấn thẳng mặt họ ngay trước cửa hành lang',
            },
            outcomes: [
              {
                weight: 50,
                text: {
                  en: 'You let out every ounce of frustration, stopping their gossip cold—though your hands tremble for an hour afterward.',
                  vi: 'Bạn xả hết nỗi bức xúc khiến họ câm nín không dám bàn tán nữa—dù tay bạn vẫn run lên hồi lâu sau đó.',
                },
                effects: { happiness: 1, stress: 5 },
                nextNodeId: 'stage2_office',
              },
              {
                weight: 50,
                text: {
                  en: 'A passing supervisor only catches the tail end of your raised voice and lectures you on office decorum.',
                  vi: 'Một quản lý đi ngang chỉ nghe thấy đoạn bạn lớn tiếng và quay sang nhắc nhở bạn về tác phong công sở.',
                },
                effects: { happiness: -7, stress: 8 },
                nextNodeId: 'stage2_office',
              },
            ],
          },
          {
            id: 'turn_back_quietly',
            label: {
              en: 'Turn back to your desk quietly before they see you',
              vi: 'Lặng lẽ quay về bàn làm việc trước khi họ kịp nhìn thấy',
            },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'You dodge an awkward clash, yet every glance across the office feels hostile for the rest of the week.',
                  vi: 'Bạn tránh được màn chạm mặt khó xử, nhưng mọi ánh nhìn trong văn phòng suốt tuần đều trở nên nặng nề.',
                },
                effects: { happiness: -7, stress: 6 },
                nextNodeId: 'stage2_office',
              },
            ],
          },
        ],
      },
      stage2_office: {
        id: 'stage2_office',
        stageNumber: 2,
        prompt: {
          en: 'Two weeks later, one of those same coworkers runs into a critical spreadsheet deadline crisis and nervously asks if you can bail them out.',
          vi: 'Hai tuần sau, chính một trong hai đồng nghiệp đó gặp sự cố gấp về báo cáo số liệu và rụt rè nhờ bạn cứu nguy.',
        },
        choices: [
          {
            id: 'help_professionally',
            label: {
              en: 'Fix their formula cleanly with quiet professionalism',
              vi: 'Hỗ trợ xử lý gọn gàng bằng sự chuyên nghiệp và điềm đạm',
            },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'Humbled deeply, they apologize sincerely for their past behavior and become one of your loudest defenders in the office.',
                  vi: 'Thực sự hổ thẹn, họ chân thành xin lỗi về thái độ trước đây và trở thành người luôn lên tiếng bảo vệ bạn tại công ty.',
                },
                effects: { happiness: 6, karma: 6, stress: -4 },
                tone: 'positive',
              },
            ],
          },
          {
            id: 'decline_politely',
            label: {
              en: 'Politely decline—your own deliverables come first',
              vi: 'Lịch sự từ chối—bạn cần ưu tiên hoàn thành phần việc của chính mình',
            },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'You protect your boundaries cleanly and finish your own project ahead of schedule.',
                  vi: 'Bạn giữ vững ranh giới cá nhân một cách văn minh và hoàn thành xuất sắc phần việc của mình trước hạn.',
                },
                effects: { smarts: 2, happiness: 3, stress: -3 },
                tone: 'neutral',
              },
            ],
          },
        ],
      },
    },
  },

  // 8. Harsh Public Rejection & Cold Stares (Ages 18-65, Any Adult)
  {
    id: 'app_public_cold_rejection',
    category: 'appearance',
    eventTone: 'danger',
    icon: 'appearanceBullying',
    title: {
      en: 'Harsh Public Rejection in {city}',
      vi: 'Cái Nhìn Lạnh Lùng Nơi Đông Người Tại {city}',
    },
    minAge: 18,
    maxAge: 65,
    maxLooks: 29,
    totalStages: 2,
    entryNodeId: 'stage1',
    nodes: {
      stage1: {
        id: 'stage1',
        stageNumber: 1,
        prompt: {
          en: 'At a bustling weekend lounge in {city}, you strike up a friendly conversation—only for the stranger to recoil visibly, scoff at your face, and tell the host they want to move tables.',
          vi: 'Tại một quán nước đông đúc cuối tuần ở {city}, bạn mở lời bắt chuyện thân thiện—nhưng người đối diện lộ rõ vẻ khó chịu, buông lời chê bai ngoại hình bạn và yêu cầu nhân viên đổi bàn.',
        },
        choices: [
          {
            id: 'leave_with_dignity',
            label: {
              en: 'Finish your drink calmly and walk out with your chin held high',
              vi: 'Bình thản uống nốt ly nước rồi ngẩng cao đầu bước ra ngoài',
            },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'Your composure denies them any satisfaction, though the stinging memory lingers on the ride home.',
                  vi: 'Sự điềm tĩnh của bạn khiến đối phương chẳng còn gì để chế giễu, dù nỗi chạnh lòng vẫn theo bạn trên đường về.',
                },
                effects: { happiness: -6, stress: 4, karma: 2 },
                nextNodeId: 'stage2_rebound',
              },
            ],
          },
          {
            id: 'buy_grooming_reset',
            label: {
              en: 'Book a {usd:120} personal styling & grooming refresh the very next morning',
              vi: 'Đặt ngay gói chăm sóc diện mạo và cắt tóc chỉnh trang {usd:120} vào sáng hôm sau',
            },
            costUsd: 120,
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'A fresh haircut, crisp outfit, and clean skincare routine lift your spirits and sharpen your presence.',
                  vi: 'Kiểu tóc mới, trang phục tinh tươm và làn da được chăm sóc giúp tinh thần bạn phấn chấn hơn hẳn.',
                },
                effects: { cash: -120, looks: 3, happiness: 5, stress: -3 },
                nextNodeId: 'stage2_rebound',
              },
            ],
          },
          {
            id: 'vent_in_anger',
            label: {
              en: 'Tell them off loudly in front of the entire lounge',
              vi: 'Lớn tiếng đáp trả gay gắt ngay giữa không gian đông người',
            },
            outcomes: [
              {
                weight: 55,
                text: {
                  en: 'Several patrons glare at the rude stranger until they leave early, though security asks you to cool down outside.',
                  vi: 'Nhiều thực khách quay sang lườm kẻ vô duyên khiến họ phải rời đi sớm, nhưng bảo vệ cũng mời bạn ra ngoài cho dịu lại.',
                },
                effects: { happiness: -2, stress: 5 },
                nextNodeId: 'stage2_rebound',
              },
              {
                weight: 45,
                text: {
                  en: 'A rowdy friend of theirs shoves you near the doorway, bruising your shoulder before staff intervene.',
                  vi: 'Một người bạn hung hăng của họ xô mạnh bạn gần cửa ra vào làm bầm vai trước khi nhân viên can ngăn.',
                },
                effects: { health: -8, happiness: -7, stress: 7 },
                feedbackCue: 'ouch',
                nextNodeId: 'stage2_rebound',
              },
            ],
          },
        ],
      },
      stage2_rebound: {
        id: 'stage2_rebound',
        stageNumber: 2,
        prompt: {
          en: 'On your walk home through {city}, you pass a neighborhood community gym and a quiet indie bookstore hosting a meetup.',
          vi: 'Trên đường dạo bộ về nhà qua {city}, bạn đi ngang một phòng tập thể hình địa phương và một tiệm sách nhỏ đang tổ chức buổi giao lưu ấm cúng.',
        },
        choices: [
          {
            id: 'sweat_it_out',
            label: {
              en: 'Channel the frustration into a heavy workout session',
              vi: 'Giải tỏa mọi ấm ức bằng một buổi tập luyện đổ mồ hôi thật đã',
            },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'Endorphins clear the gloom completely, leaving you stronger and calmer.',
                  vi: 'Năng lượng từ buổi tập xua tan hoàn toàn cảm giác nặng nề, giúp cơ thể khỏe khoắn và đầu óc nhẹ nhõm.',
                },
                effects: { health: 4, looks: 1, happiness: 5, stress: -6 },
                tone: 'positive',
              },
            ],
          },
          {
            id: 'join_book_meetup',
            label: {
              en: 'Step inside the bookstore meetup where people listen before judging',
              vi: 'Ghé vào buổi giao lưu sách nơi mọi người lắng nghe nhau thay vì phán xét vẻ ngoài',
            },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'You spend two warm hours talking stories and ideas with thoughtful locals who genuinely enjoy your company.',
                  vi: 'Bạn trải qua hai giờ trò chuyện ấm áp đầy đồng cảm với những người bạn mới thực sự trân trọng tâm hồn bạn.',
                },
                effects: { smarts: 2, happiness: 7, stress: -5 },
                tone: 'positive',
              },
            ],
          },
        ],
      },
    },
  },

  // ==================== 8 COMPLIMENT, ADMIRATION & CONFESSION TREES (Looks > 70) ====================

  // 9. Locker/Desk Love Letter & Secret Admirer (Ages 12-21, School)
  {
    id: 'app_locker_love_letter',
    category: 'appearance',
    eventTone: 'good',
    icon: 'appearanceLoveLetter',
    title: {
      en: 'Scented Love Letter Inside Your Desk',
      vi: 'Bức Thư Tình Giấu Trong Ngăn Bàn',
    },
    minAge: 12,
    maxAge: 21,
    minLooks: 71,
    requiresInSchool: true,
    totalStages: 2,
    entryNodeId: 'stage1',
    nodes: {
      stage1: {
        id: 'stage1',
        stageNumber: 1,
        prompt: {
          en: 'Opening your desk at {school}, a neatly folded pastel envelope tumbles out. Inside is a heartfelt handwritten love letter praising your radiant smile and asking to meet beneath the courtyard trees after class.',
          vi: 'Mở ngăn bàn tại {school}, một phong thư gấp gọn tinh tế rơi ra. Bên trong là bức thư tay chân thành khen ngợi nụ cười rạng rỡ của bạn và hẹn gặp dưới hàng cây sân trường sau giờ tan học.',
        },
        choices: [
          {
            id: 'meet_admirer',
            label: {
              en: 'Go to the courtyard after class to meet your secret admirer',
              vi: 'Ra sân trường sau giờ học để gặp người thầm thương trộm nhớ',
            },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'A blushing classmate is waiting with two iced drinks, nervously admitting they have admired you from across the hall all semester.',
                  vi: 'Một người bạn cùng khối đang đỏ mặt chờ sẵn với hai ly nước mát, bối rối thú nhận đã thầm mến bạn suốt cả học kỳ.',
                },
                effects: { happiness: 6, stress: -3 },
                popularityDelta: 4,
                nextNodeId: 'stage2_confession',
              },
            ],
          },
          {
            id: 'leave_kind_note',
            label: {
              en: 'Skip the meetup politely—focus on classes right now',
              vi: 'Khéo léo từ chối buổi hẹn để tập trung vào việc học lúc này',
            },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'Even though you stay focused on your studies, knowing someone admires you secretly puts a bright spring in your step.',
                  vi: 'Dù chọn tập trung học hành, cảm giác được ai đó âm thầm mến mộ vẫn khiến cả ngày của bạn rạng rỡ hơn.',
                },
                effects: { happiness: 4, smarts: 2, karma: 2 },
                tone: 'positive',
              },
            ],
          },
        ],
      },
      stage2_confession: {
        id: 'stage2_confession',
        stageNumber: 2,
        prompt: {
          en: 'Under the golden afternoon light, they look up hopefully and ask if you would like to start dating.',
          vi: 'Dưới ánh nắng chiều dịu nhẹ, họ ngước nhìn đầy hy vọng và hỏi liệu bạn có muốn bắt đầu hẹn hò cùng họ không.',
        },
        choices: [
          {
            id: 'accept_admirer',
            label: {
              en: 'Smile warmly and accept their confession',
              vi: 'Mỉm cười ấm áp và nhận lời tỏ tình của họ',
            },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'Their face lights up with pure joy as you walk out of the school gates hand in hand.',
                  vi: 'Khuôn mặt họ bừng sáng niềm hạnh phúc khi cả hai cùng nắm tay bước ra khỏi cổng trường.',
                },
                effects: { happiness: 9, stress: -5 },
                acceptConfession: true,
                tone: 'milestone',
              },
            ],
          },
          {
            id: 'stay_friends',
            label: {
              en: 'Thank them gently and offer to stay good friends instead',
              vi: 'Cảm ơn chân thành và ngỏ ý giữ mối quan hệ bạn bè tốt đẹp',
            },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'They appreciate your kindness and honesty, leaving no awkwardness between you in class.',
                  vi: 'Họ trân trọng sự tử tế và chân thành của bạn, giúp cả hai vẫn giữ được sự thoải mái mỗi khi gặp nhau.',
                },
                effects: { happiness: 4, karma: 4 },
                addBestFriend: true,
                tone: 'positive',
              },
            ],
          },
        ],
      },
    },
  },

  // 10. Public School Courtyard Confession (Ages 13-22, School)
  {
    id: 'app_courtyard_confession',
    category: 'appearance',
    eventTone: 'good',
    icon: 'appearanceLoveLetter',
    title: {
      en: 'Public Courtyard Confession',
      vi: 'Màn Tỏ Tình Công Khai Giữa Sân Trường',
    },
    minAge: 13,
    maxAge: 22,
    minLooks: 71,
    requiresInSchool: true,
    totalStages: 2,
    entryNodeId: 'stage1',
    nodes: {
      stage1: {
        id: 'stage1',
        stageNumber: 1,
        prompt: {
          en: 'Right after the final bell at {school}, a charming classmate steps forward holding a bouquet of fresh flowers as a crowd of cheering students gathers around you both.',
          vi: 'Ngay khi tiếng chuông tan học tại {school} vang lên, một người bạn khôi ngô bước tới với bó hoa tươi trên tay giữa vòng vây reo hò cổ vũ của đông đảo học sinh.',
        },
        choices: [
          {
            id: 'step_forward_listen',
            label: {
              en: 'Smile graciously and listen to their confession in front of everyone',
              vi: 'Mỉm cười duyên dáng và lắng nghe lời tỏ tình trước sự chứng kiến của mọi người',
            },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'They praise your effortless charm and kindness, making the whole courtyard erupt in warm applause.',
                  vi: 'Họ bày tỏ sự ngưỡng mộ trước nét cuốn hút và sự tử tế của bạn khiến cả sân trường vỗ tay rần rần.',
                },
                effects: { happiness: 6, stress: -2 },
                popularityDelta: 8,
                nextNodeId: 'stage2_answer',
              },
            ],
          },
          {
            id: 'pull_aside_privately',
            label: {
              en: 'Gently motion them aside to talk away from the cheering crowd',
              vi: 'Khẽ ra hiệu mời họ sang một góc yên tĩnh để trò chuyện riêng tư hơn',
            },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'They exhale in relief, grateful for your tact as they tell you sincerely how much you mean to them.',
                  vi: 'Họ thở phào nhẹ nhõm vì sự tinh tế của bạn và chân thành thổ lộ tình cảm thật lòng.',
                },
                effects: { happiness: 5, karma: 3, stress: -3 },
                popularityDelta: 4,
                nextNodeId: 'stage2_answer',
              },
            ],
          },
        ],
      },
      stage2_answer: {
        id: 'stage2_answer',
        stageNumber: 2,
        prompt: {
          en: 'They hold out the bouquet, waiting with bright eyes for your answer.',
          vi: 'Họ trao bó hoa về phía bạn, ánh mắt lấp lánh chờ đợi câu trả lời.',
        },
        choices: [
          {
            id: 'accept_public_confession',
            label: {
              en: 'Accept the flowers and agree to be their partner',
              vi: 'Đón lấy bó hoa và đồng ý hẹn hò cùng họ',
            },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'Cheers echo across the courtyard as campus romance blooms overnight!',
                  vi: 'Tiếng reo hò vang lên khắp sân trường đánh dấu một chuyện tình học đường rực rỡ!',
                },
                effects: { happiness: 10, stress: -5 },
                popularityDelta: 6,
                acceptConfession: true,
                tone: 'milestone',
              },
            ],
          },
          {
            id: 'decline_gracefully',
            label: {
              en: 'Decline kindly so they can walk away with their pride intact',
              vi: 'Từ chối thật nhẹ nhàng để giữ trọn thể diện cho đối phương',
            },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'Your grace wins admiration from everyone watching—even your suitor smiles warmly and thanks you for being kind.',
                  vi: 'Cách ứng xử khéo léo giúp bạn ghi điểm tuyệt đối trong mắt mọi người—ngay cả người tỏ tình cũng mỉm cười cảm ơn sự tử tế của bạn.',
                },
                effects: { happiness: 4, karma: 5 },
                popularityDelta: 5,
                tone: 'positive',
              },
            ],
          },
        ],
      },
    },
  },

  // 11. Constant Hallway Compliments & Special Favors (Ages 11-22, School)
  {
    id: 'app_hallway_compliments',
    category: 'appearance',
    eventTone: 'good',
    icon: 'appearanceAdmiration',
    title: {
      en: 'Hallway Compliments & Special Favors',
      vi: 'Cơn Mưa Lời Khen & Đặc Quyền Học Đường',
    },
    minAge: 11,
    maxAge: 22,
    minLooks: 71,
    requiresInSchool: true,
    totalStages: 2,
    entryNodeId: 'stage1',
    nodes: {
      stage1: {
        id: 'stage1',
        stageNumber: 1,
        prompt: {
          en: 'All week at {school}, heads turn whenever you pass. Classmates compliment your features nonstop, offer to carry your books, and even offer to share neatly typed exam notes.',
          vi: 'Suốt tuần tại {school}, ánh mắt mọi người luôn dõi theo mỗi khi bạn đi qua. Bạn bè không ngớt khen ngợi ngoại hình của bạn, sẵn sàng cầm đồ giúp và còn ngỏ ý tặng bộ tài liệu ôn thi soạn sẵn.',
        },
        choices: [
          {
            id: 'stay_warm_humble',
            label: {
              en: 'Thank everyone warmly and invite them into a genuine study group',
              vi: 'Cảm ơn chân thành và rủ mọi người lập nhóm ôn bài cùng nhau tiến bộ',
            },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'Your warmth pairs effortlessly with your looks, turning casual admirers into loyal friends.',
                  vi: 'Sự thân thiện đi cùng vẻ ngoài nổi bật biến những người hâm mộ thoáng qua thành bạn bè chân thành.',
                },
                effects: { happiness: 7, smarts: 3, karma: 4, stress: -3 },
                gpaDelta: 0.15,
                popularityDelta: 8,
                nextNodeId: 'stage2_spotlight',
              },
            ],
          },
          {
            id: 'enjoy_perks_coolly',
            label: {
              en: 'Soak up the free snacks, favors, and effortless VIP treatment',
              vi: 'Thoải mái tận hưởng đồ ăn vặt miễn phí và những sự ưu ái đặc biệt',
            },
            outcomes: [
              {
                weight: 70,
                text: {
                  en: 'You sail through the week feeling like campus royalty without spending a dime.',
                  vi: 'Bạn tận hưởng cả tuần như nhân vật tâm điểm của trường mà chẳng tốn một đồng nào.',
                },
                effects: { happiness: 6, cash: 40, karma: -2 },
                popularityDelta: 5,
                nextNodeId: 'stage2_spotlight',
              },
              {
                weight: 30,
                text: {
                  en: 'A few classmates quietly whisper that you are letting the attention go to your head.',
                  vi: 'Một vài người bắt đầu xì xào rằng bạn hơi kiêu kỳ vì được quá nhiều người săn đón.',
                },
                effects: { happiness: 2, karma: -4, stress: 2 },
                nextNodeId: 'stage2_spotlight',
              },
            ],
          },
        ],
      },
      stage2_spotlight: {
        id: 'stage2_spotlight',
        stageNumber: 2,
        prompt: {
          en: 'The student council asks you to star on the cover of the {school} annual brochure and open the cultural festival.',
          vi: 'Hội học sinh mời bạn làm gương mặt trang bìa ấn phẩm thường niên của {school} và dẫn mở màn lễ hội văn hóa.',
        },
        choices: [
          {
            id: 'accept_brochure_feature',
            label: {
              en: 'Accept the feature and shine on stage for the school',
              vi: 'Nhận lời làm gương mặt đại diện và tỏa sáng trên sân khấu trường',
            },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'Your cover photo becomes an instant campus classic, boosting your extracurricular profile and reputation across town.',
                  vi: 'Bức ảnh bìa của bạn nhanh chóng gây sốt khắp trường, nâng tầm hồ sơ ngoại khóa lẫn danh tiếng cá nhân.',
                },
                effects: { happiness: 8, looks: 1, stress: -3 },
                extracurricularDelta: 12,
                popularityDelta: 10,
                tone: 'milestone',
              },
            ],
          },
          {
            id: 'share_spotlight',
            label: {
              en: 'Suggest turning it into an ensemble shoot with your whole friend circle',
              vi: 'Đề xuất chụp ảnh tập thể cùng cả nhóm bạn để ai cũng được tỏa sáng',
            },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'Your generosity makes everyone love you even more, cementing an unforgettable school memory.',
                  vi: 'Sự hào phóng khiến mọi người càng thêm quý mến bạn, tạo nên kỷ niệm học đường khó quên.',
                },
                effects: { happiness: 7, karma: 6, stress: -4 },
                popularityDelta: 8,
                tone: 'positive',
              },
            ],
          },
        ],
      },
    },
  },

  // 12. Viral Campus Candid & Multiple Suitors (Ages 15-22, School; extra weight at Looks >= 85)
  {
    id: 'app_viral_campus_candid',
    category: 'appearance',
    eventTone: 'good',
    icon: 'appearanceAdmiration',
    title: {
      en: 'Viral Campus Candid & Flood of Suitors',
      vi: 'Ảnh Chụp Lén Gây Bão Mạng & Hàng Loạt Người Theo Đuổi',
    },
    minAge: 15,
    maxAge: 22,
    minLooks: 71,
    requiresInSchool: true,
    totalStages: 2,
    entryNodeId: 'stage1',
    nodes: {
      stage1: {
        id: 'stage1',
        stageNumber: 1,
        prompt: {
          en: 'A candid sunlit photo of you walking across the {school} courtyard goes viral overnight on local youth feeds! By morning, your inbox is flooded with glowing compliments, local brand DMs, and multiple admirers asking you out.',
          vi: 'Một bức ảnh chụp trộm góc nghiêng dưới nắng của bạn tại sân {school} bất ngờ gây bão mạng chỉ sau một đêm! Sáng hôm sau, hộp thư ngập tràn lời khen ngợi, lời mời hợp tác nhãn hàng địa phương và hàng loạt người ngỏ ý làm quen.',
        },
        choices: [
          {
            id: 'accept_local_shoot',
            label: {
              en: 'Accept a paid weekend lookbook shoot with a local boutique ({usd:450})',
              vi: 'Nhận lời chụp bộ ảnh thời trang cuối tuần cho thương hiệu địa phương ({usd:450})',
            },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'The lookbook shoots smoothly and pays {usd:450} right on the spot, putting your name on local stylists’ radar.',
                  vi: 'Buổi chụp diễn ra suôn sẻ và mang về {usd:450} ngay lập tức, giúp tên tuổi bạn lọt vào mắt xanh giới thời trang địa phương.',
                },
                effects: { cash: 450, happiness: 8, looks: 1 },
                popularityDelta: 12,
                nextNodeId: 'stage2_suitors',
              },
            ],
          },
          {
            id: 'stay_lowkey_viral',
            label: {
              en: 'Thank commenters politely and keep your profile private and grounded',
              vi: 'Cảm ơn mọi người lịch sự nhưng giữ trang cá nhân riêng tư và kín tiếng',
            },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'Your mysterious, down-to-earth vibe somehow makes people admire you even more.',
                  vi: 'Vẻ kín đáo và chừng mực lại càng khiến mọi người thêm tò mò và ngưỡng mộ bạn.',
                },
                effects: { happiness: 6, karma: 3, stress: -3 },
                popularityDelta: 7,
                nextNodeId: 'stage2_suitors',
              },
            ],
          },
        ],
      },
      stage2_suitors: {
        id: 'stage2_suitors',
        stageNumber: 2,
        prompt: {
          en: 'Among the messages, one thoughtful student from another faculty writes a genuinely warm note asking to grab coffee away from all the hype.',
          vi: 'Giữa hàng tá tin nhắn, một sinh viên tinh tế ở khoa khác gửi lời nhắn rất chân thành mời bạn đi cà phê trò chuyện tránh xa ồn ào.',
        },
        choices: [
          {
            id: 'go_on_coffee_date',
            label: {
              en: 'Say yes to the coffee date and see where the spark leads',
              vi: 'Nhận lời đi cà phê hẹn hò và xem rung động này sẽ đưa cả hai tới đâu',
            },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'The conversation flows effortlessly for hours—you click immediately and start seeing each other.',
                  vi: 'Cuộc trò chuyện trôi chảy hàng giờ liền đầy ăn ý—cả hai nhanh chóng nảy sinh tình cảm và bắt đầu hẹn hò.',
                },
                effects: { happiness: 9, stress: -4 },
                acceptConfession: true,
                tone: 'milestone',
              },
            ],
          },
          {
            id: 'focus_on_momentum',
            label: {
              en: 'Pass on dating for now and ride your rising popularity independently',
              vi: 'Tạm gác chuyện hẹn hò để tự do tận hưởng sức hút đang lên của bản thân',
            },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'You stay focused, confident, and unattached as doors keep opening around campus.',
                  vi: 'Bạn giữ sự tự do, tự tin và tập trung khi hàng loạt cơ hội mới liên tiếp tìm tới.',
                },
                effects: { happiness: 6, smarts: 2, stress: -3 },
                popularityDelta: 5,
                tone: 'positive',
              },
            ],
          },
        ],
      },
    },
  },

  // 13. Coworker's Nervous Coffee Confession (Ages 18-60, Employed)
  {
    id: 'app_coworker_coffee_confession',
    category: 'appearance',
    eventTone: 'good',
    icon: 'appearanceWorkplaceRomance',
    title: {
      en: 'Coworker’s Nervous Coffee Confession',
      vi: 'Lời Tỏ Tình Bối Rối Của Đồng Nghiệp Bên Ly Cà Phê',
    },
    minAge: 18,
    maxAge: 60,
    minLooks: 71,
    requiresCareer: true,
    totalStages: 2,
    entryNodeId: 'stage1',
    nodes: {
      stage1: {
        id: 'stage1',
        stageNumber: 1,
        prompt: {
          en: 'A thoughtful colleague from the next department brings you your exact favorite latte during a quiet afternoon break, confessing shyly that your stunning presence brightens their entire workday.',
          vi: 'Một đồng nghiệp tinh tế ở phòng ban kế bên mang tới đúng ly cà phê bạn yêu thích vào giờ nghỉ chiều, ngập ngừng thú nhận rằng sự rạng rỡ của bạn khiến mỗi ngày đi làm của họ trở nên thật đặc biệt.',
        },
        choices: [
          {
            id: 'invite_after_work',
            label: {
              en: 'Smile warmly and suggest talking more over dinner after work',
              vi: 'Mỉm cười dịu dàng và gợi ý cùng ăn tối trò chuyện sau giờ tan làm',
            },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'Their eyes brighten immediately. Dinner at a cozy bistro in {city} turns lively and deeply charming.',
                  vi: 'Ánh mắt họ sáng bừng lên ngay lập tức. Bữa tối tại quán nhỏ ấm cúng ở {city} diễn ra vô cùng ngọt ngào và cuốn hút.',
                },
                effects: { happiness: 6, stress: -4 },
                nextNodeId: 'stage2_work_romance',
              },
            ],
          },
          {
            id: 'keep_strict_boundary',
            label: {
              en: 'Thank them kindly while keeping workplace relationships strictly professional',
              vi: 'Cảm ơn lịch sự nhưng giữ nguyên tắc không hẹn hò nơi công sở',
            },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'They respect your professionalism gracefully, and your thoughtful compliment still leaves you smiling all afternoon.',
                  vi: 'Họ tôn trọng sự chuyên nghiệp của bạn, còn lời khen chân thành vẫn khiến bạn vui vẻ suốt cả buổi chiều.',
                },
                effects: { happiness: 4, karma: 3, stress: -2 },
                tone: 'positive',
              },
            ],
          },
        ],
      },
      stage2_work_romance: {
        id: 'stage2_work_romance',
        stageNumber: 2,
        prompt: {
          en: 'Walking along the evening street after dinner, they pause and ask candidly if you would like to make things official between you two.',
          vi: 'Dạo bước trên con phố tối sau bữa ăn, họ dừng lại và chân thành hỏi liệu bạn có muốn chính thức hẹn hò cùng nhau không.',
        },
        choices: [
          {
            id: 'start_office_romance',
            label: {
              en: 'Say yes and let romance blossom',
              vi: 'Gật đầu đồng ý và để tình yêu nảy nở',
            },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'You share a warm evening stroll together as a new chapter of romance begins.',
                  vi: 'Hai người cùng dạo phố trong không khí ngọt ngào mở ra một chương tình cảm mới đầy hứa hẹn.',
                },
                effects: { happiness: 9, stress: -5 },
                acceptConfession: true,
                tone: 'milestone',
              },
            ],
          },
          {
            id: 'stay_close_allies',
            label: {
              en: 'Tell them honestly you prefer staying close friends and work allies',
              vi: 'Thành thật chia sẻ rằng bạn muốn giữ tình bạn và sự đồng hành tốt đẹp tại công ty',
            },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'They smile appreciatively at your honesty, and you gain a steadfast ally across departments.',
                  vi: 'Họ mỉm cười trân trọng sự thẳng thắn của bạn, và bạn có thêm một người bạn đồng hành đáng tin cậy nơi công sở.',
                },
                effects: { happiness: 4, karma: 4, stress: -2 },
                addBestFriend: true,
                tone: 'positive',
              },
            ],
          },
        ],
      },
    },
  },

  // 14. Office Pretty Privilege & Constant Compliments (Ages 18-60, Employed)
  {
    id: 'app_office_admiration',
    category: 'appearance',
    eventTone: 'good',
    icon: 'appearanceAdmiration',
    title: {
      en: 'Magnetic Presence Around the Office',
      vi: 'Sức Hút Khó Cưỡng Nơi Công Sở',
    },
    minAge: 18,
    maxAge: 60,
    minLooks: 71,
    requiresCareer: true,
    totalStages: 2,
    entryNodeId: 'stage1',
    nodes: {
      stage1: {
        id: 'stage1',
        stageNumber: 1,
        prompt: {
          en: 'From reception to the executive floor, colleagues greet you with beaming smiles, ask for your style tips, and eagerly volunteer to help whenever your workload piles up.',
          vi: 'Từ quầy lễ tân tới tầng lãnh đạo, đồng nghiệp luôn đón bạn bằng nụ cười rạng rỡ, hỏi bí quyết giữ phong thái và sẵn sàng hỗ trợ mỗi khi khối lượng công việc của bạn tăng cao.',
        },
        choices: [
          {
            id: 'turn_goodwill_into_teamwork',
            label: {
              en: 'Reciprocate their kindness and build genuine cross-team camaraderie',
              vi: 'Đáp lại thiện chí ấy bằng sự nhiệt tình và xây dựng tình đồng nghiệp gắn kết',
            },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'People adore both your charisma and your work ethic—your department sails smoothly past every quarterly target.',
                  vi: 'Mọi người yêu mến cả sức hút lẫn thái độ làm việc nghiêm túc của bạn—phòng ban dễ dàng vượt mọi chỉ tiêu quý.',
                },
                effects: { happiness: 7, karma: 4, stress: -4 },
                popularityDelta: 6,
                nextNodeId: 'stage2_perks',
              },
            ],
          },
          {
            id: 'leverage_charisma',
            label: {
              en: 'Lean into your effortless charm to glide through busy afternoons',
              vi: 'Tận dụng sự ưu ái sẵn có để xử lý mọi việc nhẹ nhàng hơn',
            },
            outcomes: [
              {
                weight: 75,
                text: {
                  en: 'Colleagues happily cover minor errands and treat you to lunch all week without a complaint.',
                  vi: 'Đồng nghiệp vui vẻ gánh bớt việc vặt và mời bạn đi ăn trưa suốt tuần mà chẳng một lời than phiền.',
                },
                effects: { happiness: 6, stress: -5, cash: 120 },
                nextNodeId: 'stage2_perks',
              },
              {
                weight: 25,
                text: {
                  en: 'One veteran teammate rolls their eyes quietly at how easily favors flow your way.',
                  vi: 'Một nhân sự kỳ cựu khẽ tỏ vẻ không hài lòng khi thấy bạn được ưu ái quá dễ dàng.',
                },
                effects: { happiness: 2, karma: -2, stress: 2 },
                nextNodeId: 'stage2_perks',
              },
            ],
          },
        ],
      },
      stage2_perks: {
        id: 'stage2_perks',
        stageNumber: 2,
        prompt: {
          en: 'The communications director stops by your desk asking if you would represent the company in its upcoming recruitment campaign video.',
          vi: 'Giám đốc truyền thông ghé bàn làm việc mời bạn làm gương mặt đại diện trong video tuyển dụng mới của công ty.',
        },
        choices: [
          {
            id: 'star_in_company_spot',
            label: {
              en: 'Accept the spotlight and film the corporate feature ({usd:500} stipend)',
              vi: 'Nhận lời lên hình và quay video đại diện cho công ty (thù lao {usd:500})',
            },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'The video wins rave feedback across industry circles and earns you {usd:500} plus strong executive visibility.',
                  vi: 'Video nhận hàng loạt lời khen trong ngành, mang về {usd:500} cùng ấn tượng mạnh mẽ với ban lãnh đạo.',
                },
                effects: { cash: 500, happiness: 7, looks: 1, stress: -2 },
                popularityDelta: 8,
                tone: 'positive',
              },
            ],
          },
          {
            id: 'feature_whole_team',
            label: {
              en: 'Suggest showcasing the whole team together so everyone shares the recognition',
              vi: 'Đề xuất quay cùng cả nhóm để mọi đồng nghiệp đều được ghi nhận',
            },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'Your team spirit wins standing praise from leadership and deepens loyalty across the office.',
                  vi: 'Tinh thần tập thể của bạn nhận được lời khen từ lãnh đạo và củng cố sự gắn bó khắp công ty.',
                },
                effects: { happiness: 6, karma: 5, stress: -4 },
                popularityDelta: 5,
                tone: 'positive',
              },
            ],
          },
        ],
      },
    },
  },

  // 15. Charmed Client & Executive Spotlight (Ages 18-60, Employed)
  {
    id: 'app_charmed_client_spotlight',
    category: 'appearance',
    eventTone: 'good',
    icon: 'appearanceAdmiration',
    title: {
      en: 'Charmed Client & Executive Spotlight',
      vi: 'Chinh Phục Đối Tác & Tỏa Sáng Trước Ban Lãnh Đạo',
    },
    minAge: 18,
    maxAge: 60,
    minLooks: 71,
    requiresCareer: true,
    totalStages: 2,
    entryNodeId: 'stage1',
    nodes: {
      stage1: {
        id: 'stage1',
        stageNumber: 1,
        prompt: {
          en: 'During a high-stakes negotiation dinner in {city}, the visiting client delegation is visibly captivated by your poise and striking looks, directing almost every key question straight to you.',
          vi: 'Trong bữa tiệc đàm phán quan trọng tại {city}, đoàn đối tác khách hàng bị thu hút rõ rệt bởi phong thái và diện mạo nổi bật của bạn, liên tục hướng mọi câu hỏi then chốt về phía bạn.',
        },
        choices: [
          {
            id: 'close_deal_with_substance',
            label: {
              en: 'Pair your natural charisma with crisp numbers to seal the contract',
              vi: 'Kết hợp sức hút tự nhiên cùng số liệu sắc bén để chốt trọn hợp đồng',
            },
            outcomes: [
              {
                weight: 85,
                modifiers: { smartsHigh: 20 },
                text: {
                  en: 'The visiting VP signs the agreement on the spot and praises your effortless command of the room.',
                  vi: 'Phó tổng giám đốc phía đối tác ký ngay thỏa thuận tại chỗ và hết lời khen ngợi bản lĩnh làm chủ cuộc họp của bạn.',
                },
                effects: { cash: 600, happiness: 8, smarts: 2, stress: -3 },
                popularityDelta: 6,
                nextNodeId: 'stage2_executive',
              },
              {
                weight: 15,
                text: {
                  en: 'The client loves your presentation energy, though legal teams still need one more week to finalize terms.',
                  vi: 'Đối tác rất ấn tượng với phong thái của bạn, nhưng bộ phận pháp chế vẫn cần thêm một tuần để hoàn tất điều khoản.',
                },
                effects: { happiness: 4, stress: 1 },
                nextNodeId: 'stage2_executive',
              },
            ],
          },
          {
            id: 'keep_it_light_charm',
            label: {
              en: 'Keep the dinner warm, witty, and relaxed while letting senior directors handle fine print',
              vi: 'Giữ không khí bữa tiệc thật ấm áp, duyên dáng và để lãnh đạo cấp cao xử lý điều khoản chi tiết',
            },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'Your effortless warmth melts away negotiation tension and lands your firm a coveted renewal.',
                  vi: 'Sự duyên dáng tự nhiên của bạn xóa tan căng thẳng đàm phán và mang về bản gia hạn hợp đồng giá trị.',
                },
                effects: { cash: 600, happiness: 6, stress: -4 },
                nextNodeId: 'stage2_executive',
              },
            ],
          },
        ],
      },
      stage2_executive: {
        id: 'stage2_executive',
        stageNumber: 2,
        prompt: {
          en: 'The next morning, the client’s charming regional lead sends a bouquet to reception along with a note asking you out for weekend drinks.',
          vi: 'Sáng hôm sau, trưởng đại diện lịch lãm của phía đối tác gửi tặng một bó hoa tới quầy lễ tân kèm tấm thiệp mời bạn đi uống nước cuối tuần.',
        },
        choices: [
          {
            id: 'accept_client_date',
            label: {
              en: 'Accept the weekend invitation and enjoy a glamorous evening out',
              vi: 'Nhận lời mời cuối tuần và tận hưởng một buổi tối sang trọng đầy thú vị',
            },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'Over skyline cocktails in {city}, the chemistry is undeniable and sparks fly immediately.',
                  vi: 'Bên ly đồ uống ngắm toàn cảnh thành phố {city}, sự đồng điệu giữa hai người nảy nở nhanh chóng.',
                },
                effects: { happiness: 8, stress: -4 },
                acceptConfession: true,
                tone: 'milestone',
              },
            ],
          },
          {
            id: 'keep_client_professional',
            label: {
              en: 'Thank them gracefully while keeping business and personal life separate',
              vi: 'Cảm ơn khéo léo nhưng giữ ranh giới rõ ràng giữa công việc và đời tư',
            },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'Your poise earns even deeper respect from both the client and your own management.',
                  vi: 'Sự chừng mực và bản lĩnh giúp bạn nhận được sự nể trọng sâu sắc hơn từ cả đối tác lẫn ban giám đốc.',
                },
                effects: { happiness: 5, karma: 4, smarts: 2, stress: -3 },
                tone: 'positive',
              },
            ],
          },
        ],
      },
    },
  },

  // 16. Workplace Jealousy & Rival Whispers (Ages 18-60, Employed, Looks >= 80)
  {
    id: 'app_workplace_jealousy_whispers',
    category: 'appearance',
    eventTone: 'ordinary',
    icon: 'appearanceWorkplaceRomance',
    title: {
      en: 'Envious Whispers on the Office Floor',
      vi: 'Lời Đàm Tiếu Ghen Tị Nơi Công Sở',
    },
    minAge: 18,
    maxAge: 60,
    minLooks: 80,
    requiresCareer: true,
    totalStages: 2,
    entryNodeId: 'stage1',
    nodes: {
      stage1: {
        id: 'stage1',
        stageNumber: 1,
        prompt: {
          en: 'Your rapid popularity around the office triggers a sharp wave of envy: an ambitious coworker starts whispering that you only get great assignments because of your stunning face.',
          vi: 'Sức hút nổi bật của bạn tại công ty vô tình châm ngòi cho sự đố kỵ: một đồng nghiệp nhiều tham vọng bắt đầu rỉ tai rằng bạn chỉ được giao dự án tốt nhờ vẻ ngoài bắt mắt.',
        },
        choices: [
          {
            id: 'prove_with_results',
            label: {
              en: 'Ignore the petty gossip and let your spotless deliverables speak for themselves',
              vi: 'Phớt lờ lời đàm tiếu nhỏ nhen và dùng kết quả công việc xuất sắc để chứng minh năng lực',
            },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'Your next quarterly report hits every benchmark ahead of schedule, leaving doubters with nothing left to say.',
                  vi: 'Báo cáo quý kế tiếp của bạn vượt mọi chỉ tiêu trước hạn, khiến những kẻ nghi ngờ hoàn toàn tâm phục khẩu phục.',
                },
                effects: { smarts: 3, happiness: 5, karma: 3, stress: -2 },
                nextNodeId: 'stage2_resolution',
              },
            ],
          },
          {
            id: 'invite_rival_coffee',
            label: {
              en: 'Invite the envious coworker for coffee and win them over with genuine grace',
              vi: 'Chủ động mời người đồng nghiệp đó đi cà phê trò chuyện cởi mở để hóa giải hiềm khích',
            },
            outcomes: [
              {
                weight: 65,
                modifiers: { karmaHigh: 15, smartsHigh: 12 },
                text: {
                  en: 'Disarmed by your sincerity, they admit they felt overshadowed and apologize warmly.',
                  vi: 'Cảm phục trước sự chân thành của bạn, họ thừa nhận từng cảm thấy tự ti và chân thành xin lỗi.',
                },
                effects: { happiness: 6, karma: 5, stress: -4 },
                nextNodeId: 'stage2_resolution',
              },
              {
                weight: 35,
                text: {
                  en: 'They sip their drink stiffly and remain frosty, clearly determined to view you as competition.',
                  vi: 'Họ giữ thái độ lạnh nhạt suốt buổi và rõ ràng vẫn coi bạn là đối thủ cạnh tranh.',
                },
                effects: { happiness: -2, stress: 4 },
                nextNodeId: 'stage2_resolution',
              },
            ],
          },
        ],
      },
      stage2_resolution: {
        id: 'stage2_resolution',
        stageNumber: 2,
        prompt: {
          en: 'At the company town hall, the director highlights top contributors and calls you up to share lessons from your recent win.',
          vi: 'Tại buổi họp toàn công ty, giám đốc tuyên dương những cá nhân xuất sắc và mời bạn lên chia sẻ kinh nghiệm thành công gần đây.',
        },
        choices: [
          {
            id: 'credit_entire_team',
            label: {
              en: 'Give generous credit to the entire floor—including your toughest critics',
              vi: 'Rộng lượng ghi nhận công sức của cả tập thể—kể cả những người từng hoài nghi mình',
            },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'The entire room erupts into genuine applause. Even your rival nods respectfully—proving your substance matches your striking looks.',
                  vi: 'Cả khán phòng vỗ tay nồng nhiệt. Ngay cả đối thủ cũng khẽ gật đầu nể phục—chứng minh thực lực của bạn hoàn toàn xứng tầm với vẻ ngoài rạng rỡ.',
                },
                effects: { cash: 400, happiness: 8, karma: 6, stress: -5 },
                popularityDelta: 8,
                tone: 'milestone',
              },
            ],
          },
          {
            id: 'own_the_stage',
            label: {
              en: 'Deliver a poised solo speech showcasing your strategy and vision',
              vi: 'Tự tin phát biểu nêu bật chiến lược sắc sảo và dấu ấn cá nhân của mình',
            },
            outcomes: [
              {
                weight: 100,
                text: {
                  en: 'Your sharp articulation and commanding stage presence put you squarely on the leadership fast track.',
                  vi: 'Lối diễn đạt sắc bén cùng phong thái làm chủ sân khấu đưa bạn vào danh sách quy hoạch lãnh đạo kế cận.',
                },
                effects: { cash: 500, smarts: 2, happiness: 7, stress: -2 },
                popularityDelta: 6,
                tone: 'positive',
              },
            ],
          },
        ],
      },
    },
  },
];

// ==================== AMBIENT ANNUAL FEED REACTIONS ====================

export const LOW_LOOKS_AMBIENT_LOGS: LocalizedText[] = [
  {
    en: 'A couple of strangers whispered and snickered as you walked past the cafe window, openly mocking how ugly you look.',
    vi: 'Vài người lạ khẽ xì xào và cười mỉa khi bạn đi ngang qua khung cửa quán cà phê, công khai chê ngoại hình xấu xí của bạn.',
  },
  {
    en: 'People avoided taking the empty seat beside you on the crowded morning commute simply because they found your face too ugly to sit next to.',
    vi: 'Mọi người né tránh ngồi vào chiếc ghế trống bên cạnh bạn trên chuyến xe đông đúc buổi sáng chỉ vì họ thấy khuôn mặt bạn quá xấu xí.',
  },
  {
    en: 'Someone handed out event flyers to everyone in line ahead of you—and skipped right past you because you looked too ugly for their crowd.',
    vi: 'Nhân viên phát tờ rơi sự kiện cho tất cả mọi người xếp hàng phía trước—rồi lướt thẳng qua bạn vì chê bạn quá xấu để xuất hiện ở buổi tiệc.',
  },
  {
    en: 'You overheard someone in the elevator mutter under their breath about how painfully ugly you are, ruining your mood for the rest of the day.',
    vi: 'Bạn nghe loáng thoáng có người trong thang máy lẩm bẩm rằng bạn xấu xí đến khó coi, khiến tâm trạng cả ngày tụt dốc.',
  },
];

export const SEVERE_LOW_LOOKS_AMBIENT_LOGS: LocalizedText[] = [
  {
    en: 'A small child stared at your face in the grocery aisle and blurted out how ugly you are before their parent hurried them away.',
    vi: 'Một đứa trẻ nhìn chằm chằm vào khuôn mặt bạn ở siêu thị rồi buột miệng chê bạn quá xấu trước khi phụ huynh vội kéo đi.',
  },
  {
    en: 'Even casual errands felt crushing today as passersby recoiled with blunt double-takes and whispered about how unbearably ugly you are.',
    vi: 'Ngay cả những việc đi lại thường ngày hôm nay cũng trở nên nặng nề khi người qua đường giật mình ngoái lại và xì xào rằng bạn quá xấu xí.',
  },
  {
    en: 'A photographer shooting street portraits lowered their lens the moment you stepped into frame because of how strikingly ugly you are.',
    vi: 'Một nhiếp ảnh gia đường phố lập tức hạ máy ảnh xuống ngay khoảnh khắc bạn bước vào khung hình vì khuôn mặt bạn quá xấu xí.',
  },
  {
    en: 'A store clerk flinched when you reached the counter and barely hid their discomfort because of how shockingly ugly you look.',
    vi: 'Nhân viên thu ngân khẽ giật mình khi bạn bước tới quầy và chẳng buồn giấu vẻ khó xử vì ngoại hình xấu xí đến ngỡ ngàng của bạn.',
  },
];

export const HIGH_LOOKS_SCHOOL_AMBIENT_LOGS: LocalizedText[] = [
  {
    en: 'Classmates complimented your looks in the hallway and asked to take selfies after class.',
    vi: 'Bạn bè trong trường không ngớt khen ngợi ngoại hình của bạn và xin chụp ảnh chung sau giờ học.',
  },
  {
    en: 'Someone anonymously left a fresh iced coffee and a sweet compliment note on your desk.',
    vi: 'Ai đó bí mật đặt một ly cà phê mát lạnh cùng mảnh giấy khen dễ thương ngay trên bàn học của bạn.',
  },
  {
    en: 'Students from another class kept glancing through the corridor window just to catch a glimpse of you.',
    vi: 'Nhiều bạn lớp bên liên tục ngoái nhìn qua hành lang chỉ để ngắm bạn.',
  },
  {
    en: 'The campus photography club asked if you would pose for their upcoming autumn gallery.',
    vi: 'Câu lạc bộ nhiếp ảnh của trường ngỏ lời mời bạn làm mẫu cho bộ ảnh triển lãm mùa thu.',
  },
];

export const HIGH_LOOKS_WORK_AMBIENT_LOGS: LocalizedText[] = [
  {
    en: 'A barista upgraded your morning coffee with a shy smile and called you effortlessly striking.',
    vi: 'Nhân viên pha chế mỉm cười ngại ngùng tặng thêm phần đồ uống sáng và khen bạn quá nổi bật.',
  },
  {
    en: 'Colleagues across the floor complimented your sharp presence during the weekly standup.',
    vi: 'Đồng nghiệp khắp phòng ban khen ngợi phong thái cuốn hút của bạn trong buổi họp đầu tuần.',
  },
  {
    en: 'A stranger at the lunch spot slipped you a polite note saying you brightened up the whole room.',
    vi: 'Một người lạ ở quán ăn trưa gửi mảnh giấy lịch sự khen rằng bạn làm bừng sáng cả không gian.',
  },
  {
    en: 'The building concierge greeted you by name with extra warmth and held the express elevator.',
    vi: 'Nhân viên sảnh tòa nhà chào đón bạn đầy niềm nở và chủ động giữ sẵn thang máy riêng.',
  },
];
