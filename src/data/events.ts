import type { GameEvent } from '../types';

export const LIFE_EVENTS: GameEvent[] = [
  // ===================== CHILDHOOD (1 - 5) =====================
  {
    id: 'child_blocks_tower',
    minAge: 2,
    maxAge: 4,
    category: 'childhood',
    icon: 'education',
    title: { en: 'The Skyscraper Tower', vi: 'Tòa Tháp Khối Gỗ' },
    prompt: {
      en: 'You stacked wooden blocks higher than your own head, and the family cat is eyeing the base.',
      vi: 'Bạn vừa xếp một tòa tháp khối gỗ cao quá đầu, và chú mèo nhà đang rình mò ở chân tháp.',
    },
    choices: [
      {
        id: 'protect',
        label: { en: 'Guard the tower carefully', vi: 'Canh giữ tòa tháp cẩn thận' },
        outcomes: [
          {
            weight: 70,
            text: {
              en: 'You shielded your masterpiece and finished a two-meter spire!',
              vi: 'Bạn bảo vệ thành công tác phẩm và hoàn thành ngọn tháp cao vút!',
            },
            effects: { smarts: 5, happiness: 6 },
          },
          {
            weight: 30,
            text: {
              en: 'The cat nudged your elbow and the blocks tumbled right onto your toes.',
              vi: 'Chú mèo huých nhẹ vào khuỷu tay khiến cả tòa tháp đổ trúng ngón chân bạn.',
            },
            effects: { health: -3, happiness: -4 },
          },
        ],
      },
      {
        id: 'smash',
        label: { en: 'Knock it down yourself for fun', vi: 'Tự tay xô đổ cho vui' },
        outcomes: [
          {
            weight: 100,
            text: {
              en: 'The dramatic crash made you laugh until your cheeks hurt.',
              vi: 'Tiếng đổ rầm rộ khiến bạn cười nắc nẻ đến đau cả má.',
            },
            effects: { happiness: 8 },
          },
        ],
      },
    ],
  },
  {
    id: 'child_veggies',
    minAge: 2,
    maxAge: 5,
    category: 'childhood',
    icon: 'healthMind',
    requiresLivingParent: true,
    title: { en: 'Broccoli Showdown', vi: 'Cuộc Chiến Bông Cải Xanh' },
    prompt: {
      en: 'Dinner has a mountain of steamed greens. Your parents promise dessert only if the bowl is clean.',
      vi: 'Bữa tối có một đĩa rau xanh đầy ụ. Bố mẹ hứa chỉ cho ăn tráng miệng nếu bạn ăn sạch.',
    },
    choices: [
      {
        id: 'eat',
        label: { en: 'Chew bravely and finish it all', vi: 'Cắn răng ăn sạch không chừa miếng nào' },
        outcomes: [
          {
            weight: 100,
            text: {
              en: 'Turns out with a little soy sauce it was pretty good—and you earned ice cream!',
              vi: 'Hóa ra thêm chút nước tương lại khá ngon—và bạn còn được thưởng kem!',
            },
            effects: { health: 6, happiness: 5 },
          },
        ],
      },
      {
        id: 'hide',
        label: { en: 'Slip it into a napkin', vi: 'Lén giấu vào khăn giấy' },
        outcomes: [
          {
            weight: 50,
            text: {
              en: 'You pulled off the heist and enjoyed pudding guilt-free.',
              vi: 'Bạn qua mặt thành công và thưởng thức bánh pudding ngon lành.',
            },
            effects: { happiness: 4, smarts: 2 },
          },
          {
            weight: 50,
            text: {
              en: 'Your mother spotted the green bulge in your pocket. No dessert tonight.',
              vi: 'Mẹ phát hiện bọc rau lùng bùng trong túi áo. Tối nay nhịn tráng miệng.',
            },
            effects: { happiness: -5 },
          },
        ],
      },
    ],
  },
  {
    id: 'child_marker_wall',
    minAge: 3,
    maxAge: 5,
    category: 'childhood',
    icon: 'activities',
    requiresLivingParent: true,
    title: { en: 'Living Room Mural', vi: 'Bức Tranh Tường Phòng Khách' },
    prompt: {
      en: 'You found an unattended pack of permanent markers right next to a spotless white living room wall.',
      vi: 'Bạn tìm thấy một hộp bút dạ không phai ngay cạnh bức tường trắng tinh ở phòng khách.',
    },
    choices: [
      {
        id: 'draw_wall',
        label: { en: 'Paint a giant dragon on the wall', vi: 'Vẽ một con rồng khổng lồ lên tường' },
        outcomes: [
          {
            weight: 40,
            text: {
              en: 'Your parents gasped—then actually framed the corner because the proportions were uncanny.',
              vi: 'Bố mẹ há hốc—rồi quyết định giữ lại góc tường đó vì nét vẽ quá có hồn.',
            },
            effects: { smarts: 4, happiness: 7 },
          },
          {
            weight: 60,
            text: {
              en: 'You spent the whole afternoon scrubbing with a sponge and soapy water.',
              vi: 'Bạn phải dành cả buổi chiều cầm miếng bọt biển cọ tường mỏi nhừ tay.',
            },
            effects: { happiness: -6 },
          },
        ],
      },
      {
        id: 'use_paper',
        label: { en: 'Ask for drawing paper instead', vi: 'Xin giấy vẽ thay vì vẽ lên tường' },
        outcomes: [
          {
            weight: 100,
            text: {
              en: 'Your parents praised your restraint and bought you a proper sketchbook.',
              vi: 'Bố mẹ khen bạn ngoan ngoãn và mua tặng hẳn một tập giấy vẽ xịn.',
            },
            effects: { smarts: 5, happiness: 5 },
          },
        ],
      },
    ],
  },
  {
    id: 'child_stray_kitten',
    minAge: 3,
    maxAge: 6,
    category: 'childhood',
    icon: 'relationships',
    requiresLivingParent: true,
    title: { en: 'Rainy Alley Kitten', vi: 'Chú Mèo Con Dưới Mưa' },
    prompt: {
      en: 'A tiny shivering kitten follows you home from the park.',
      vi: 'Một chú mèo con ướt sũng, run rẩy đi theo bạn từ công viên về tận cửa nhà.',
    },
    choices: [
      {
        id: 'beg_keep',
        label: { en: 'Dry it with a towel and ask to feed it', vi: 'Lau khô cho mèo và xin bố mẹ cho nuôi' },
        outcomes: [
          {
            weight: 80,
            text: {
              en: 'You warmed the kitten with milk and earned a loyal neighborhood companion.',
              vi: 'Bạn ủ ấm và cho mèo uống sữa, có thêm một người bạn nhỏ trung thành.',
            },
            effects: { happiness: 9, health: 2 },
          },
          {
            weight: 20,
            text: {
              en: 'A mild flea bite left you scratching for a few days, though the kitten recovered.',
              vi: 'Chú mèo khỏe lại nhưng bạn bị vài nốt bọ chét cắn ngứa ngáy mất mấy hôm.',
            },
            effects: { health: -3, happiness: 4 },
          },
        ],
      },
      {
        id: 'shelter',
        label: { en: 'Bring it to a kind neighbor who rescues cats', vi: 'Đưa sang nhờ cô hàng xóm hay cứu hộ mèo' },
        outcomes: [
          {
            weight: 100,
            text: {
              en: 'The neighbor adopted the kitten and gave you a warm cookie for your kindness.',
              vi: 'Cô hàng xóm nhận nuôi chú mèo và tặng bạn chiếc bánh quy thơm phức.',
            },
            effects: { happiness: 6, smarts: 2 },
          },
        ],
      },
    ],
  },
  {
    id: 'child_playground_swing',
    minAge: 4,
    maxAge: 7,
    category: 'childhood',
    icon: 'gym',
    title: { en: 'High-Altitude Swings', vi: 'Xích Đu Lên Tận Mây' },
    prompt: {
      en: 'Another kid dares you to jump off the swing at the highest arc.',
      vi: 'Một đứa trẻ khác thách bạn nhảy khỏi chiếc xích đu đúng lúc bay lên cao nhất.',
    },
    choices: [
      {
        id: 'jump',
        label: { en: 'Launch into the air!', vi: 'Lấy đà bay luôn!' },
        outcomes: [
          {
            weight: 45,
            text: {
              en: 'You stuck a superhero landing in the sandpit to cheers from the playground!',
              vi: 'Bạn tiếp đất chuẩn siêu anh hùng trong hố cát trước tiếng reo hò của cả sân chơi!',
            },
            effects: { happiness: 10, looks: 3, health: 2 },
          },
          {
            weight: 55,
            text: {
              en: 'You belly-flopped into the gravel and bruised both knees.',
              vi: 'Bạn đáp mặt xuống nền sỏi và trầy xước cả hai đầu gối.',
            },
            effects: { health: -8, happiness: -6 },
          },
        ],
      },
      {
        id: 'decline',
        label: { en: 'Slow down safely', vi: 'Giảm tốc độ và xuống an toàn' },
        outcomes: [
          {
            weight: 100,
            text: {
              en: 'The daredevil fell five minutes later while you stayed completely unscathed.',
              vi: 'Đứa thách bạn tự nhảy và ngã sấp mặt năm phút sau đó, còn bạn vẫn bình an vô sự.',
            },
            effects: { smarts: 4, health: 2 },
          },
        ],
      },
    ],
  },
  {
    id: 'child_lucky_red_envelope',
    minAge: 3,
    maxAge: 8,
    category: 'childhood',
    icon: 'assets',
    requiresLivingParent: true,
    title: { en: 'Holiday Gift Money', vi: 'Phong Bao Lì Xì Ngày Tết' },
    prompt: {
      en: 'A visiting relative slips a crisp envelope of gift money into your pocket.',
      vi: 'Một người họ hàng đến chúc Tết và dúi vào túi bạn một phong bao lì xì dày cộp.',
    },
    choices: [
      {
        id: 'piggy_bank',
        label: { en: 'Lock it inside your piggy bank', vi: 'Bỏ ngay vào ống heo tiết kiệm' },
        outcomes: [
          {
            weight: 100,
            text: {
              en: 'Your parents matched half of what you saved to encourage good habits!',
              vi: 'Bố mẹ thấy bạn biết tiết kiệm nên thưởng thêm một nửa số tiền vào quỹ riêng!',
            },
            effects: { cash: 180, smarts: 4, happiness: 5 },
          },
        ],
      },
      {
        id: 'toys',
        label: { en: 'Spend it immediately on snacks and toys', vi: 'Mua ngay đồ chơi và bánh kẹo' },
        outcomes: [
          {
            weight: 100,
            text: {
              en: 'You threw an unforgettable afternoon feast for the neighborhood kids.',
              vi: 'Bạn khao cả xóm một bữa bánh kẹo linh đình đáng nhớ.',
            },
            effects: { cash: 40, happiness: 10 },
          },
        ],
      },
    ],
  },
  {
    id: 'child_piano_discovery',
    minAge: 4,
    maxAge: 7,
    category: 'childhood',
    icon: 'library',
    title: { en: 'The Dusty Keyboard', vi: 'Chiếc Đàn Phím Bụi Phủ' },
    prompt: {
      en: 'You discover an old electronic keyboard tucked in the corner and start pressing keys.',
      vi: 'Bạn tìm thấy chiếc đàn organ cũ trong góc nhà và bắt đầu bấm thử từng phím.',
    },
    choices: [
      {
        id: 'practice',
        label: { en: 'Try to copy melodies by ear', vi: 'Tự dò giai điệu bài hát yêu thích' },
        outcomes: [
          {
            weight: 100,
            text: {
              en: 'You picked up a surprising sense of rhythm and pitch.',
              vi: 'Bạn phát hiện mình có khả năng cảm âm và bắt nhịp khá nhạy bén.',
            },
            effects: { smarts: 6, happiness: 5 },
          },
        ],
      },
      {
        id: 'ignore',
        label: { en: 'Run back outside to chase butterflies', vi: 'Chạy ra sân đuổi bướm cho vui' },
        outcomes: [
          {
            weight: 100,
            text: {
              en: 'Fresh sunlight and grass stains made for a joyful afternoon.',
              vi: 'Nắng gió ngoài sân mang lại một buổi chiều chạy nhảy sảng khoái.',
            },
            effects: { health: 4, happiness: 6 },
          },
        ],
      },
    ],
  },
  {
    id: 'child_tooth_fairy',
    minAge: 5,
    maxAge: 7,
    category: 'childhood',
    icon: 'activities',
    title: { en: 'Wobbly Front Tooth', vi: 'Chiếc Răng Sữa Lung Lay' },
    prompt: {
      en: 'Your front tooth is hanging by a thread just before picture day.',
      vi: 'Chiếc răng cửa của bạn lung lay sắp rụng ngay trước ngày chụp ảnh lớp.',
    },
    choices: [
      {
        id: 'apple',
        label: { en: 'Bite into a crisp apple', vi: 'Cắn mạnh một quả táo giòn' },
        outcomes: [
          {
            weight: 100,
            text: {
              en: 'Pop! Out it came cleanly—and you got a shiny gift under your pillow.',
              vi: 'Tách! Răng rụng êm ru—và tối đó dưới gối có ngay một món tiền nhỏ.',
            },
            effects: { cash: 25, happiness: 6, health: 2 },
          },
        ],
      },
      {
        id: 'leave_it',
        label: { en: 'Leave it alone until it falls out', vi: 'Để yên chờ tự rụng' },
        outcomes: [
          {
            weight: 100,
            text: {
              en: 'It fell out gently during breakfast with zero drama.',
              vi: 'Chiếc răng tự rụng nhẹ nhàng vào sáng hôm sau chẳng hề đau đớn.',
            },
            effects: { happiness: 3 },
          },
        ],
      },
    ],
  },

  // ===================== SCHOOL & PRE-TEEN (6 - 12) =====================
  {
    id: 'school_bully_lunch',
    minAge: 7,
    maxAge: 12,
    category: 'school',
    icon: 'gym',
    title: { en: 'Cafeteria Shakedown', vi: 'Bị Bắt Nạt Ở Căng-Tin' },
    prompt: {
      en: 'An older kid corners your classmate in the hallway and demands their lunch money.',
      vi: 'Một học sinh lớp trên dồn bạn cùng lớp vào góc hành lang để trấn lột tiền ăn trưa.',
    },
    choices: [
      {
        id: 'stand_up',
        label: { en: 'Step in and tell the bully to back off', vi: 'Đứng ra bênh vực bạn mình' },
        outcomes: [
          {
            weight: 55,
            text: {
              en: 'Your confidence startled the bully into backing down. You made a lifelong friend!',
              vi: 'Sự dứt khoát của bạn khiến kẻ bắt nạt chùn bước. Bạn có thêm một người bạn thân!',
            },
            effects: { happiness: 8, looks: 3 },
            addFriend: true,
          },
          {
            weight: 45,
            text: {
              en: 'You got shoved into a locker, though a teacher arrived right away.',
              vi: 'Bạn bị xô ngã dúi dụi vào tủ đồ, may sao thầy giáo đi ngang qua kịp lúc.',
            },
            effects: { health: -7, happiness: 2 },
          },
        ],
      },
      {
        id: 'teacher',
        label: { en: 'Sprint to alert the hall monitor teacher', vi: 'Chạy ngay đi báo thầy cô giám thị' },
        outcomes: [
          {
            weight: 100,
            text: {
              en: 'The teacher intervened immediately and commended your quick thinking.',
              vi: 'Thầy giám thị xử lý ngay lập tức và khen bạn biết cách ứng biến thông minh.',
            },
            effects: { smarts: 5, happiness: 4 },
          },
        ],
      },
      {
        id: 'walk_away',
        label: { en: 'Keep your head down and walk away', vi: 'Cúi đầu lặng lẽ bỏ đi' },
        outcomes: [
          {
            weight: 100,
            text: {
              en: 'You stayed safe, though guilt lingered for the rest of the day.',
              vi: 'Bạn bình an vô sự nhưng cứ thấy áy náy suốt cả buổi chiều.',
            },
            effects: { happiness: -6 },
          },
        ],
      },
    ],
  },
  {
    id: 'school_science_fair',
    minAge: 8,
    maxAge: 12,
    category: 'school',
    icon: 'education',
    title: { en: 'Science Fair Finals', vi: 'Chung Kết Hội Chợ Khoa Học' },
    prompt: {
      en: 'Your solar-powered water filter is ready for the regional school fair, but a rival team has flashy neon LEDs.',
      vi: 'Mô hình lọc nước năng lượng mặt trời của bạn đã sẵn sàng dự thi, nhưng đội đối thủ lại có mô hình gắn đèn LED cực bắt mắt.',
    },
    choices: [
      {
        id: 'demonstrate_data',
        label: { en: 'Present real water-clarity test data', vi: 'Thuyết trình bằng số liệu đo đạc thực tế' },
        outcomes: [
          {
            weight: 80,
            text: {
              en: 'The judges loved your rigor and awarded you 1st Place plus a cash prize!',
              vi: 'Ban giám khảo ấn tượng với tính thực tiễn và trao giải Nhất cùng tiền thưởng!',
            },
            effects: { smarts: 9, happiness: 10, cash: 250 },
          },
          {
            weight: 20,
            text: {
              en: 'A hose leaked onto the table, costing you top spot, yet you learned plenty.',
              vi: 'Ống dẫn bị rò nước ra bàn khiến bạn lỡ giải Nhất, nhưng học được nhiều kinh nghiệm.',
            },
            effects: { smarts: 5, happiness: -2 },
          },
        ],
      },
      {
        id: 'add_flash',
        label: { en: 'Stay up late adding glowing effects', vi: 'Thức khuya gắn thêm hiệu ứng ánh sáng' },
        outcomes: [
          {
            weight: 50,
            text: {
              en: 'Both substance and style won over the crowd for an honorable mention.',
              vi: 'Sự kết hợp hài hòa giúp bạn giành giải Khuyến khích trước sự cổ vũ nồng nhiệt.',
            },
            effects: { smarts: 4, happiness: 6, health: -2 },
          },
          {
            weight: 50,
            text: {
              en: 'You short-circuited the battery pack right before judging!',
              vi: 'Bạn đấu nhầm dây làm chập pin ngay trước giờ chấm điểm!',
            },
            effects: { happiness: -7, smarts: 2 },
          },
        ],
      },
    ],
  },
  {
    id: 'school_spelling_bee',
    minAge: 7,
    maxAge: 11,
    category: 'school',
    icon: 'library',
    title: { en: 'Stage Fright at the Mic', vi: 'Đứng Trước Micro Cuộc Thi Chữ' },
    prompt: {
      en: 'In the final round of the school language contest, you draw an unexpectedly tricky word.',
      vi: 'Ở vòng chung kết cuộc thi ngôn ngữ của trường, bạn bốc trúng một từ cực kỳ hóc búa.',
    },
    choices: [
      {
        id: 'root_words',
        label: { en: 'Break down the word roots calmly', vi: 'Bình tĩnh phân tích gốc từ' },
        outcomes: [
          {
            weight: 75,
            text: {
              en: 'Nailed it! The auditorium erupted in applause.',
              vi: 'Chính xác tuyệt đối! Cả hội trường vỡ òa tiếng vỗ tay.',
            },
            effects: { smarts: 8, happiness: 9 },
          },
          {
            weight: 25,
            text: {
              en: 'Off by one vowel, but you walked off proud as runner-up.',
              vi: 'Sai đúng một nguyên âm, nhưng bạn vẫn tự hào với giải Nhì chung cuộc.',
            },
            effects: { smarts: 5, happiness: 3 },
          },
        ],
      },
      {
        id: 'guess_fast',
        label: { en: 'Blurted out your first instinct', vi: 'Đọc bừa ngay theo phản xạ đầu tiên' },
        outcomes: [
          {
            weight: 30,
            text: {
              en: 'Against all odds, your gut instinct was spot-on!',
              vi: 'Thật khó tin, trực giác của bạn lại đúng từng chữ cái!',
            },
            effects: { happiness: 8, smarts: 3 },
          },
          {
            weight: 70,
            text: {
              en: 'The buzzer rang immediately. Lesson learned: slow down.',
              vi: 'Tiếng chuông báo sai vang lên ngay lập tức. Một bài học về sự vội vàng.',
            },
            effects: { happiness: -5 },
          },
        ],
      },
    ],
  },
  {
    id: 'school_coding_club',
    minAge: 9,
    maxAge: 13,
    category: 'school',
    icon: 'education',
    title: { en: 'After-School Coding Lab', vi: 'Câu Lạc Bộ Lập Trình' },
    prompt: {
      en: 'A teacher invites students to stay late and build a tiny browser game from scratch.',
      vi: 'Thầy tin học rủ vài bạn ở lại sau giờ học để tự lập trình một trò chơi nhỏ.',
    },
    choices: [
      {
        id: 'join_lab',
        label: { en: 'Join the lab and build a maze game', vi: 'Tham gia và tự tay viết game mê cung' },
        outcomes: [
          {
            weight: 100,
            text: {
              en: 'Seeing your character move on screen sparked a deep love for problem solving.',
              vi: 'Khoảnh khắc nhân vật tự di chuyển trên màn hình khơi dậy niềm đam mê công nghệ.',
            },
            effects: { smarts: 10, happiness: 6 },
          },
        ],
      },
      {
        id: 'soccer',
        label: { en: 'Head to the field for street soccer instead', vi: 'Ra sân đá bóng với tụi bạn' },
        outcomes: [
          {
            weight: 100,
            text: {
              en: 'You scored a volley at sunset and went home exhausted and happy.',
              vi: 'Bạn ghi một bàn thắng tuyệt đẹp lúc hoàng hôn và về nhà đầy sảng khoái.',
            },
            effects: { health: 7, happiness: 7 },
          },
        ],
      },
    ],
  },
  {
    id: 'school_found_wallet',
    minAge: 8,
    maxAge: 14,
    category: 'dilemma',
    icon: 'assets',
    requiresLivingParent: true,
    title: { en: 'Wallet on the Bus Seat', vi: 'Chiếc Ví Rơi Trên Xe Buýt' },
    prompt: {
      en: 'On your ride home from school, you spot a leather wallet stuffed with cash tucked under the seat.',
      vi: 'Trên chuyến xe buýt tan học, bạn nhặt được một chiếc ví da kẹp đầy tiền rơi dưới gầm ghế.',
    },
    choices: [
      {
        id: 'return_owner',
        label: { en: 'Hand it to the driver and contact the owner', vi: 'Giao cho tài xế và liên hệ trả lại chủ nhân' },
        outcomes: [
          {
            weight: 85,
            text: {
              en: 'The grateful owner rewarded your honesty with cash and heartfelt praise.',
              vi: 'Chủ nhân chiếc ví xúc động cảm ơn và gửi tặng bạn một khoản tiền hậu tạ.',
            },
            effects: { cash: 120, happiness: 10, smarts: 2 },
          },
          {
            weight: 15,
            text: {
              en: 'The owner barely muttered thanks, yet you slept peacefully knowing you did right.',
              vi: 'Người nhận lại ví hơi vội vàng không nói nhiều, nhưng bạn thấy lòng nhẹ nhõm.',
            },
            effects: { happiness: 4 },
          },
        ],
      },
      {
        id: 'pocket_cash',
        label: { en: 'Keep the cash and toss the wallet', vi: 'Lấy toàn bộ tiền rồi bỏ lại ví' },
        outcomes: [
          {
            weight: 70,
            text: {
              en: 'Nobody saw you take it, though your conscience felt weirdly heavy.',
              vi: 'Không ai nhìn thấy cả, nhưng bạn cứ thấy bứt rứt không yên.',
            },
            effects: { cash: 320, happiness: -5 },
          },
          {
            weight: 30,
            text: {
              en: 'The bus security camera caught everything! Your parents had to apologize.',
              vi: 'Camera trên xe buýt quay lại hết! Bố mẹ phải dắt bạn lên xin lỗi tận nơi.',
            },
            effects: { happiness: -12, smarts: -2 },
          },
        ],
      },
    ],
  },
  {
    id: 'school_class_president',
    minAge: 10,
    maxAge: 13,
    category: 'school',
    icon: 'occupation',
    title: { en: 'Class Representative Vote', vi: 'Bầu Cử Lớp Trưởng' },
    prompt: {
      en: 'Your homeroom is electing a new class representative for the year.',
      vi: 'Lớp bạn đang tổ chức bầu lớp trưởng mới cho cả năm học.',
    },
    choices: [
      {
        id: 'run_campaign',
        label: { en: 'Give an honest, funny speech', vi: 'Phát biểu tranh cử chân thành và hài hước' },
        outcomes: [
          {
            weight: 65,
            text: {
              en: 'Landslide victory! You learned how to rally classmates and organize events.',
              vi: 'Thắng áp đảo! Bạn học được kỹ năng lãnh đạo và kết nối cả tập thể.',
            },
            effects: { smarts: 6, happiness: 9, looks: 3 },
          },
          {
            weight: 35,
            text: {
              en: 'You lost by two votes, but earned respect for speaking in front of everyone.',
              vi: 'Bạn thua sát nút 2 phiếu, nhưng nhận được sự tôn trọng từ cả lớp.',
            },
            effects: { smarts: 4, happiness: 2 },
          },
        ],
      },
      {
        id: 'skip_run',
        label: { en: 'Vote for a friend and enjoy free time', vi: 'Bầu cho đứa bạn thân rồi nghỉ cho khỏe' },
        outcomes: [
          {
            weight: 100,
            text: {
              en: 'Zero extra meetings, more afternoons to unwind.',
              vi: 'Không phải họp hành vất vả, có thêm thời gian rảnh rỗi buổi chiều.',
            },
            effects: { happiness: 4 },
          },
        ],
      },
    ],
  },
  {
    id: 'school_summer_camp',
    minAge: 9,
    maxAge: 13,
    category: 'childhood',
    icon: 'vacation',
    title: { en: 'Midnight Campfire Story', vi: 'Trại Hè Đêm Lửa Trại' },
    prompt: {
      en: 'During summer camp in the pine hills, older counselors organize a night treasure hunt.',
      vi: 'Trong chuyến trại hè trên đồi thông, các anh chị phụ trách tổ chức trò chơi tìm kho báu ban đêm.',
    },
    choices: [
      {
        id: 'lead_team',
        label: { en: 'Grab the flashlight and lead your squad', vi: 'Cầm đèn pin dẫn đầu cả đội' },
        outcomes: [
          {
            weight: 80,
            text: {
              en: 'Your team decoded every compass clue and won the golden marshmallow trophy!',
              vi: 'Đội bạn giải mã hết các mật thư và giành giải Nhất rực rỡ!',
            },
            effects: { smarts: 5, health: 4, happiness: 9 },
            addFriend: true,
          },
          {
            weight: 20,
            text: {
              en: 'You tripped over a tree root in the dark and twisted your ankle slightly.',
              vi: 'Bạn vấp rễ cây trong bóng tối và bị trẹo cổ chân nhẹ.',
            },
            effects: { health: -5, happiness: -2 },
          },
        ],
      },
      {
        id: 'stay_campfire',
        label: { en: 'Stay by the fire roasting sweet potatoes', vi: 'Ở lại bên bếp lửa nướng khoai lang' },
        outcomes: [
          {
            weight: 100,
            text: {
              en: 'Warm stories and roasted sweet potatoes made it the coziest night of the year.',
              vi: 'Khoai nướng thơm lừng cùng những câu chuyện vui tạo nên một đêm thật ấm áp.',
            },
            effects: { happiness: 8, health: 2 },
          },
        ],
      },
    ],
  },
  {
    id: 'school_glasses_check',
    minAge: 8,
    maxAge: 14,
    category: 'health',
    icon: 'doctor',
    requiresLivingParent: true,
    title: { en: 'Blurry Chalkboard', vi: 'Bảng Đen Bỗng Mờ Nhòe' },
    prompt: {
      en: 'You have been squinting from the back row for weeks trying to read math equations.',
      vi: 'Mấy tuần nay ngồi bàn cuối bạn phải nheo mắt mới nhìn thấy chữ trên bảng.',
    },
    choices: [
      {
        id: 'get_glasses',
        label: { en: 'Tell your parents and get stylish glasses', vi: 'Nói với bố mẹ đi đo mắt và cắt kính' },
        outcomes: [
          {
            weight: 100,
            text: {
              en: 'The world snapped back into razor-sharp 4K clarity—and the frames suit your face!',
              vi: 'Thế giới bỗng nét căng như 4K—và gọng kính mới trông cực kỳ hợp mặt bạn!',
            },
            effects: { health: 4, smarts: 5, looks: 4, cash: -60 },
          },
        ],
      },
      {
        id: 'squint_on',
        label: { en: 'Keep squinting and sit silently', vi: 'Cố nheo mắt chịu đựng không nói gì' },
        outcomes: [
          {
            weight: 100,
            text: {
              en: 'Constant eye strain gave you headaches and hurt your quiz scores.',
              vi: 'Mỏi mắt kéo dài khiến bạn hay đau đầu và tụt điểm kiểm tra.',
            },
            effects: { health: -6, smarts: -4, happiness: -4 },
          },
        ],
      },
    ],
  },
  {
    id: 'school_stray_dog',
    minAge: 7,
    maxAge: 12,
    category: 'childhood',
    icon: 'pet',
    title: { en: 'The Limping Puppy', vi: 'Chú Cún Con Bị Đau Chân' },
    prompt: {
      en: 'Outside the school gate, a friendly puppy is limping near a busy intersection.',
      vi: 'Ngay cổng trường, một chú cún con thân thiện đang đi khập khiễng gần ngã tư đông xe.',
    },
    choices: [
      {
        id: 'rescue_vet',
        label: { en: 'Carry it to safety and get a bandage', vi: 'Bế chú cún vào lề đường và băng bó giúp' },
        outcomes: [
          {
            weight: 100,
            text: {
              en: 'A local vet clinic treated the paw for free after seeing how caring you were.',
              vi: 'Phòng khám thú y gần đó cảm kích tấm lòng của bạn nên chữa miễn phí cho chú cún.',
            },
            effects: { happiness: 9, smarts: 2 },
          },
        ],
      },
      {
        id: 'alert_guard',
        label: { en: 'Call the school security guard to help', vi: 'Gọi chú bảo vệ trường ra hỗ trợ' },
        outcomes: [
          {
            weight: 100,
            text: {
              en: 'The guard gently scooped up the pup and reunited it with its owner nearby.',
              vi: 'Chú bảo vệ bế chú cún vào phòng và tìm được chủ nhân ngay gần đó.',
            },
            effects: { happiness: 6, smarts: 3 },
          },
        ],
      },
    ],
  },
  {
    id: 'school_music_recital',
    minAge: 8,
    maxAge: 13,
    category: 'school',
    icon: 'activities',
    title: { en: 'Annual Talent Show', vi: 'Hội Diễn Văn Nghệ Trường' },
    prompt: {
      en: 'Your teacher asks if you want a solo spot in the spring talent show.',
      vi: 'Cô giáo hỏi bạn có muốn đăng ký một tiết mục đơn ca hoặc biểu diễn trong hội diễn không.',
    },
    choices: [
      {
        id: 'perform',
        label: { en: 'Rehearse hard and take the spotlight', vi: 'Tập luyện nghiêm túc và bước lên sân khấu' },
        outcomes: [
          {
            weight: 70,
            text: {
              en: 'Standing ovation! Even seniors cheered your confidence.',
              vi: 'Cả khán đài đứng dậy vỗ tay! Ngay cả các anh chị khóa trên cũng trầm trồ.',
            },
            effects: { happiness: 11, looks: 4, smarts: 3 },
          },
          {
            weight: 30,
            text: {
              en: 'Your voice cracked mid-chorus, turning into a funny memory with friends.',
              vi: 'Bạn lỡ vỡ giọng ngay đoạn điệp khúc, nhưng lại thành kỷ niệm cười ra nước mắt.',
            },
            effects: { happiness: -2, smarts: 2 },
          },
        ],
      },
      {
        id: 'backstage',
        label: { en: 'Run the sound & lighting desk backstage', vi: 'Xung phong phụ trách âm thanh ánh sáng' },
        outcomes: [
          {
            weight: 100,
            text: {
              en: 'You nailed every spotlight cue without a single glitch.',
              vi: 'Bạn điều phối từng hiệu ứng ánh sáng mượt mà không một lỗi nhỏ.',
            },
            effects: { smarts: 6, happiness: 5 },
          },
        ],
      },
    ],
  },
  {
    id: 'school_broken_window',
    minAge: 8,
    maxAge: 13,
    category: 'dilemma',
    icon: 'activities',
    title: { en: 'Shattered Classroom Glass', vi: 'Cửa Kính Lớp Học Vỡ Tan' },
    prompt: {
      en: 'An errant kick from your soccer ball shattered a classroom window during recess. No adults saw it.',
      vi: 'Cú sút mạnh tay của bạn làm vỡ toang ô kính cửa sổ lớp học giờ ra chơi. Không thầy cô nào nhìn thấy.',
    },
    choices: [
      {
        id: 'confess',
        label: { en: 'Admit it immediately to the principal', vi: 'Thẳng thắn lên nhận lỗi với ban giám hiệu' },
        outcomes: [
          {
            weight: 100,
            text: {
              en: 'The principal appreciated your honesty and waived punishment if you swept the yard.',
              vi: 'Thầy hiệu trưởng đánh giá cao sự trung thực và chỉ phạt bạn quét sân trường.',
            },
            effects: { smarts: 4, happiness: 3, cash: -40 },
          },
        ],
      },
      {
        id: 'sneak',
        label: { en: 'Hide the ball and blend into the crowd', vi: 'Giấu bóng đi và lẩn vào đám đông' },
        outcomes: [
          {
            weight: 45,
            text: {
              en: 'You got away with it, though everyone had to sit through a lecture.',
              vi: 'Bạn thoát tội trót lọt, dù cả khối phải nghe nhắc nhở suốt buổi chào cờ.',
            },
            effects: { happiness: -3 },
          },
          {
            weight: 55,
            text: {
              en: 'Your name was written right on the ball! Detention for a week.',
              vi: 'Tên bạn ghi to đùng ngay trên quả bóng! Bạn bị ghi sổ đầu bài cả tuần.',
            },
            effects: { happiness: -10, cash: -80 },
          },
        ],
      },
    ],
  },
  {
    id: 'school_comic_business',
    minAge: 10,
    maxAge: 14,
    category: 'wealth',
    icon: 'assets',
    title: { en: 'Recess Sticker Hustle', vi: 'Khởi Nghiệp Bán Sticker' },
    prompt: {
      en: 'Your hand-drawn stickers are suddenly the hottest collectible in class.',
      vi: 'Những miếng dán tự vẽ của bạn bỗng trở thành món đồ sưu tầm hot nhất lớp.',
    },
    choices: [
      {
        id: 'sell_packs',
        label: { en: 'Print packs and sell them at recess', vi: 'In thành bộ và bán vào giờ ra chơi' },
        outcomes: [
          {
            weight: 75,
            text: {
              en: 'You sold out three batches before the school bell even rang!',
              vi: 'Bạn bán sạch ba đợt hàng trước khi hết giờ ra chơi!',
            },
            effects: { cash: 190, smarts: 6, happiness: 8 },
          },
          {
            weight: 25,
            text: {
              en: 'The teacher confiscated your inventory for running a mini-market in class.',
              vi: 'Cô giáo tịch thu hàng vì mở sạp kinh doanh trong giờ học.',
            },
            effects: { happiness: -5, smarts: 3 },
          },
        ],
      },
      {
        id: 'trade_free',
        label: { en: 'Trade them freely to make friends', vi: 'Tặng miễn phí để kết thân bạn bè' },
        outcomes: [
          {
            weight: 100,
            text: {
              en: 'Your locker became the most popular hangout spot at school.',
              vi: 'Bạn trở thành người bạn được yêu mến nhất lớp.',
            },
            effects: { happiness: 9 },
            addFriend: true,
          },
        ],
      },
    ],
  },

  // ===================== TEEN YEARS (13 - 17) =====================
  {
    id: 'teen_first_crush',
    minAge: 13,
    maxAge: 17,
    category: 'romance',
    icon: 'relationships',
    title: { en: 'Rainy Afternoon Umbrella', vi: 'Chiếc Ô Dưới Cơn Mưa Tan Trường' },
    prompt: {
      en: 'A sudden downpour traps your crush under the school awning without an umbrella.',
      vi: 'Cơn mưa rào bất chợt khiến người bạn thầm thương bị kẹt ở cổng trường không có ô.',
    },
    choices: [
      {
        id: 'share_umbrella',
        label: { en: 'Offer to share your umbrella and walk together', vi: 'Ngỏ lời che chung ô và đi bộ cùng nhau' },
        outcomes: [
          {
            weight: 75,
            text: {
              en: 'Sparks flew over warm milk tea at the corner shop. You started dating!',
              vi: 'Hai bạn trò chuyện rôm rả bên quán trà sữa đầu ngõ và chính thức hẹn hò!',
            },
            effects: { happiness: 14, looks: 3 },
            addPartner: true,
          },
          {
            weight: 25,
            text: {
              en: 'Their parent pulled up in a car two seconds later—still a sweet moment.',
              vi: 'Hai giây sau bố mẹ bạn ấy lái xe tới đón—dù sao cũng là một khoảnh khắc đáng yêu.',
            },
            effects: { happiness: 4 },
          },
        ],
      },
      {
        id: 'give_umbrella',
        label: { en: 'Hand over your umbrella and sprint home', vi: 'Đưa luôn ô cho bạn ấy rồi đội mưa chạy về' },
        outcomes: [
          {
            weight: 60,
            text: {
              en: 'Total rom-com move! They texted you that night, though you caught a tiny sniffle.',
              vi: 'Chuẩn phim ngôn tình! Tối đó bạn ấy nhắn tin cảm ơn ríu rít, dù bạn hơi cảm nhẹ.',
            },
            effects: { happiness: 10, health: -4 },
            addPartner: true,
          },
          {
            weight: 40,
            text: {
              en: 'You got drenched and caught a cold before they even noticed who gave it.',
              vi: 'Bạn ướt như chuột lột và bị cảm lạnh mà bạn ấy còn chưa kịp nhớ tên.',
            },
            effects: { health: -7, happiness: -4 },
          },
        ],
      },
    ],
  },
  {
    id: 'teen_viral_video',
    minAge: 13,
    maxAge: 18,
    category: 'viral',
    icon: 'activities',
    title: { en: 'Overnight Viral Clip', vi: 'Clip Bỗng Dưng Lên Xu Hướng' },
    prompt: {
      en: 'A funny 15-second clip you filmed with your friends just crossed 400,000 views overnight!',
      vi: 'Đoạn video hài hước dài 15 giây bạn quay cùng nhóm bạn bỗng đạt 400.000 lượt xem chỉ sau một đêm!',
    },
    choices: [
      {
        id: 'monetize',
        label: { en: 'Post a follow-up series and accept brand sponsorships', vi: 'Quay thêm phần tiếp theo và nhận tài trợ' },
        outcomes: [
          {
            weight: 70,
            text: {
              en: 'Your channel exploded to 100k followers and earned your first creator payout!',
              vi: 'Kênh của bạn cán mốc 100k người theo dõi và nhận khoản thu nhập đầu tay!',
            },
            effects: { cash: 1400, happiness: 12, looks: 4 },
          },
          {
            weight: 30,
            text: {
              en: 'Internet commenters roasted your editing relentlessly for a week.',
              vi: 'Cư dân mạng chê bai kịch bản của bạn suốt cả tuần lễ.',
            },
            effects: { happiness: -9, smarts: 2 },
            feedbackCue: 'disappointed',
            disappointmentKind: 'fumbled_chance',
          },
        ],
      },
      {
        id: 'stay_lowkey',
        label: { en: 'Enjoy the laugh and turn off notifications', vi: 'Cười vui rồi tắt thông báo tập trung học' },
        outcomes: [
          {
            weight: 100,
            text: {
              en: 'You kept your peace of mind while still enjoying local fame at school.',
              vi: 'Bạn giữ được sự bình yên mà vẫn được bạn bè trong trường nhắc đến đầy thích thú.',
            },
            effects: { happiness: 6, smarts: 4 },
          },
        ],
      },
    ],
  },
  {
    id: 'teen_exam_cheat',
    minAge: 14,
    maxAge: 17,
    category: 'school',
    icon: 'education',
    title: { en: 'Leaked Exam Paper', vi: 'Đề Thi Bị Lộ Trước Giờ G' },
    prompt: {
      en: 'Someone drops photos of tomorrow’s final math exam into the class group chat at midnight.',
      vi: 'Nửa đêm có người tung ảnh chụp đề thi cuối kỳ môn Toán vào nhóm chat của lớp.',
    },
    choices: [
      {
        id: 'delete_study',
        label: { en: 'Mute the chat and study your own notes', vi: 'Tắt thông báo nhóm và tự ôn bài của mình' },
        outcomes: [
          {
            weight: 100,
            text: {
              en: 'The teacher swapped the exam paper at the last minute! Your genuine prep saved you.',
              vi: 'Thầy giáo đổi đề vào phút chót! Nhờ tự học mà bạn làm bài ngon ơ trong khi cả lớp ngỡ ngàng.',
            },
            effects: { smarts: 10, happiness: 8 },
          },
        ],
      },
      {
        id: 'memorize_leak',
        label: { en: 'Memorize every answer from the leaked photo', vi: 'Học thuộc lòng đáp án từ ảnh lộ đề' },
        outcomes: [
          {
            weight: 40,
            text: {
              en: 'The paper was real and you scored top marks—though it felt hollow.',
              vi: 'Đề thi trúng phóc và bạn được điểm cao, dù cảm giác hơi trống rỗng.',
            },
            effects: { happiness: 2, smarts: -2 },
          },
          {
            weight: 60,
            text: {
              en: 'The school traced the group chat and gave everyone involved a zero!',
              vi: 'Nhà trường truy ra nhóm chat và hủy điểm toàn bộ những người tham gia!',
            },
            effects: { smarts: -8, happiness: -12 },
          },
        ],
      },
    ],
  },
  {
    id: 'teen_scooter_test',
    minAge: 16,
    maxAge: 18,
    category: 'teen',
    icon: 'vehicles',
    title: { en: 'First Road License Test', vi: 'Ngày Thi Bằng Lái Đầu Tiên' },
    prompt: {
      en: 'Your hands sweat slightly at the starting line of the practical driving test.',
      vi: 'Tay bạn hơi rịn mồ hôi tại vạch xuất phát của kỳ thi sát hạch lái xe thực hành.',
    },
    choices: [
      {
        id: 'focus_steady',
        label: { en: 'Breathe deep and take the figure-eight slow', vi: 'Hít sâu và đi thật chậm, chắc tay lái' },
        outcomes: [
          {
            weight: 85,
            text: {
              en: '100/100 score! Freedom on two or four wheels is officially yours.',
              vi: 'Đạt điểm tuyệt đối 100/100! Tự do trên mọi cung đường chính thức thuộc về bạn.',
            },
            effects: { happiness: 11, smarts: 3 },
          },
          {
            weight: 15,
            text: {
              en: 'Your tire barely grazed the white line on the final turn. Retake next month.',
              vi: 'Bánh xe chạm nhẹ vạch trắng ở khúc cua cuối. Hẹn tháng sau thi lại.',
            },
            effects: { happiness: -6, cash: -45 },
          },
        ],
      },
    ],
  },
  {
    id: 'teen_thrift_flip',
    minAge: 14,
    maxAge: 18,
    category: 'wealth',
    icon: 'assets',
    title: { en: 'Vintage Jacket Find', vi: 'Chiếc Áo Khoác Vintage Giá Hời' },
    prompt: {
      en: 'At a weekend flea market, you spot a rare limited-edition jacket priced at just {usd:15}.',
      vi: 'Ở chợ đồ cũ cuối tuần, bạn phát hiện một chiếc áo khoác phiên bản giới hạn giá chỉ bằng bữa ăn sáng.',
    },
    choices: [
      {
        id: 'resell',
        label: { en: 'Buy, wash, and resell it to collectors online', vi: 'Mua về giặt sạch rồi bán lại cho dân sưu tầm' },
        outcomes: [
          {
            weight: 80,
            text: {
              en: 'A collector snapped it up within two hours for 20x what you paid!',
              vi: 'Một nhà sưu tầm chốt đơn chỉ sau hai giờ với giá gấp 20 lần!',
            },
            effects: { cash: 285, smarts: 4, happiness: 8 },
          },
          {
            weight: 20,
            text: {
              en: 'Turned out to be a clever replica—still looks great on you though.',
              vi: 'Hóa ra là hàng nhái cao cấp—nhưng mặc lên vẫn cực kỳ phong cách.',
            },
            effects: { cash: -15, looks: 4 },
          },
        ],
      },
      {
        id: 'wear_it',
        label: { en: 'Keep it and rock the new street style', vi: 'Giữ lại mặc nâng tầm phong cách' },
        outcomes: [
          {
            weight: 100,
            text: {
              en: 'Everyone at school asked where you scored that jacket.',
              vi: 'Cả trường xuýt xoa hỏi bạn mua chiếc áo đó ở đâu.',
            },
            effects: { cash: -15, looks: 7, happiness: 6 },
          },
        ],
      },
    ],
  },
  {
    id: 'teen_all_nighter',
    minAge: 15,
    maxAge: 18,
    category: 'health',
    icon: 'healthMind',
    title: { en: '3 AM Energy Drink Trap', vi: 'Cái Bẫy Thức Trắng 3 Giờ Sáng' },
    prompt: {
      en: 'A huge esports tournament finals and an important essay deadline collide on the same night.',
      vi: 'Giải đấu game đỉnh cao và hạn nộp bài luận quan trọng rơi vào đúng cùng một đêm.',
    },
    choices: [
      {
        id: 'sleep_first',
        label: { en: 'Finish the essay early and sleep 8 hours', vi: 'Làm xong bài luận sớm rồi đi ngủ đủ giấc' },
        outcomes: [
          {
            weight: 100,
            text: {
              en: 'You aced the essay rested and watched the highlights over breakfast.',
              vi: 'Bạn đạt điểm cao bài luận với tinh thần minh mẫn và xem lại highlight lúc ăn sáng.',
            },
            effects: { health: 6, smarts: 6, happiness: 4 },
          },
        ],
      },
      {
        id: 'grind_all',
        label: { en: 'Chug caffeine and pull a full all-nighter', vi: 'Nốc cà phê thức trắng đêm chiến cả hai' },
        outcomes: [
          {
            weight: 50,
            text: {
              en: 'You clutched the tournament win AND submitted at 7:59 AM, though your heart raced.',
              vi: 'Bạn vô địch giải đấu VÀ nộp bài kịp phút chót 7:59 sáng, dù tim đập thình thịch.',
            },
            effects: { cash: 150, happiness: 7, health: -8 },
          },
          {
            weight: 50,
            text: {
              en: 'You passed out on your keyboard and missed the morning bell.',
              vi: 'Bạn gục luôn trên bàn phím và lỡ mất buổi học sáng.',
            },
            effects: { health: -9, smarts: -4, happiness: -6 },
          },
        ],
      },
    ],
  },
  {
    id: 'teen_gym_start',
    minAge: 14,
    maxAge: 18,
    category: 'health',
    icon: 'gym',
    title: { en: 'Morning Track Invite', vi: 'Lời Rủ Chạy Bộ Sáng Sớm' },
    prompt: {
      en: 'A track athlete in your class invites you to train at 6 AM every morning this month.',
      vi: 'Một bạn trong đội điền kinh rủ bạn dậy từ 6 giờ sáng tập chạy cùng suốt cả tháng.',
    },
    choices: [
      {
        id: 'commit_run',
        label: { en: 'Set the alarm and commit for 30 days', vi: 'Đặt báo thức và kiên trì suốt 30 ngày' },
        outcomes: [
          {
            weight: 100,
            text: {
              en: 'Your stamina, posture, and confidence transformed noticeably.',
              vi: 'Thể lực, vóc dáng và sự tự tin của bạn thay đổi rõ rệt.',
            },
            effects: { health: 10, looks: 7, happiness: 6 },
          },
        ],
      },
      {
        id: 'snooze',
        label: { en: 'Hit snooze and stay under the blanket', vi: 'Tắt báo thức ngủ nướng tiếp' },
        outcomes: [
          {
            weight: 100,
            text: {
              en: 'Cozy mornings, zero sweat.',
              vi: 'Ngủ nướng ấm áp, chẳng tốn giọt mồ hôi nào.',
            },
            effects: { happiness: 3, health: -2 },
          },
        ],
      },
    ],
  },
  {
    id: 'teen_parttime_offer',
    minAge: 15,
    maxAge: 18,
    category: 'career',
    icon: 'occupation',
    title: { en: 'Neighborhood Cafe Rush', vi: 'Ca Làm Thêm Cuối Tuần Bận Rộn' },
    prompt: {
      en: 'A popular neighborhood cafe needs someone immediately to handle a sudden weekend tourist rush.',
      vi: 'Quán cà phê đầu phố đang thiếu người gấp vì lượng khách cuối tuần tăng đột biến.',
    },
    choices: [
      {
        id: 'step_in',
        label: { en: 'Put on an apron and hustle hard', vi: 'Đeo tạp dề vào phụ quán hết mình' },
        outcomes: [
          {
            weight: 100,
            text: {
              en: 'The owner was amazed by your speed and paid double wages plus generous tips!',
              vi: 'Chủ quán ấn tượng với sự nhanh nhẹn nên trả lương gấp đôi kèm tiền boa hậu hĩnh!',
            },
            effects: { cash: 240, smarts: 3, happiness: 7 },
          },
        ],
      },
      {
        id: 'pass',
        label: { en: 'Spend the weekend relaxing instead', vi: 'Từ chối để dành cuối tuần nghỉ ngơi' },
        outcomes: [
          {
            weight: 100,
            text: {
              en: 'You enjoyed a quiet weekend reading and recharging.',
              vi: 'Bạn có hai ngày cuối tuần thảnh thơi đọc sách và nạp lại năng lượng.',
            },
            effects: { happiness: 5, health: 2 },
          },
        ],
      },
    ],
  },
  {
    id: 'teen_concert_tickets',
    minAge: 15,
    maxAge: 19,
    category: 'teen',
    icon: 'nightlife',
    title: { en: 'Sold-Out Stadium Tour', vi: 'Vé Hòa Nhạc Cháy Hàng' },
    prompt: {
      en: 'Your favorite artist announced one surprise show in town, but ticket scalpers want steep prices.',
      vi: 'Thần tượng của bạn bất ngờ tổ chức một đêm diễn duy nhất trong thành phố, nhưng vé chợ đen đang bị thổi giá rất cao.',
    },
    choices: [
      {
        id: 'buy_ticket',
        label: { en: 'Splurge on the ticket anyway', vi: 'Chịu chi mua vé đi quẩy hết mình' },
        outcomes: [
          {
            weight: 80,
            text: {
              en: 'Singing under confetti with 30,000 fans gave you chills for weeks!',
              vi: 'Hòa giọng dưới cơn mưa pháo giấy cùng 30.000 khán giả là ký ức khó quên!',
            },
            effects: { cash: -180, happiness: 14 },
          },
          {
            weight: 20,
            text: {
              en: 'The QR code turned out to be fake at the gate! Lesson learned the hard way.',
              vi: 'Mã vé QR bị giả ngay trước cổng soát vé! Một bài học nhớ đời.',
            },
            effects: { cash: -180, happiness: -12 },
          },
        ],
      },
      {
        id: 'livestream',
        label: { en: 'Watch the official livestream with snacks', vi: 'Ở nhà xem livestream chính thức và ăn vặt' },
        outcomes: [
          {
            weight: 100,
            text: {
              en: 'Front-row sound quality from your sofa with zero crowds.',
              vi: 'Nghe nhạc cực nét ngay trên ghế sofa mà chẳng cần chen chúc.',
            },
            effects: { happiness: 6, cash: -12 },
          },
        ],
      },
    ],
  },

  // ===================== ADULT & CAREER (18 - 55) =====================
  {
    id: 'adult_startup_equity',
    minAge: 21,
    maxAge: 42,
    category: 'career',
    icon: 'occupation',
    title: { en: 'Late-Night Startup Pitch', vi: 'Lời Mời Gia Nhập Startup' },
    prompt: {
      en: 'Two college acquaintances offer you a founding seat at their new AI logistics startup—lower salary, high equity.',
      vi: 'Hai người bạn cũ mời bạn làm đồng sáng lập một startup công nghệ mới—lương thấp hơn nhưng cổ phần hấp dẫn.',
    },
    choices: [
      {
        id: 'take_equity',
        label: { en: 'Bet on yourself and buy in for {usd:4000}', vi: 'Đặt cược vào bản thân và góp vốn {usd:4000}' },
        outcomes: [
          {
            weight: 42,
            text: {
              en: 'An enterprise buyer acquired the startup 14 months later—massive windfall!',
              vi: 'Một tập đoàn lớn mua lại startup sau 14 tháng—bạn thu về khoản lợi nhuận khổng lồ!',
            },
            effects: { cash: 48000, happiness: 18, smarts: 6 },
          },
          {
            weight: 58,
            text: {
              en: 'The product ran out of runway, though the network you built opened better doors.',
              vi: 'Startup hết vốn vận hành, nhưng những mối quan hệ có được rất đáng giá.',
            },
            effects: { cash: -4000, smarts: 7, happiness: -6 },
          },
        ],
      },
      {
        id: 'decline_safe',
        label: { en: 'Wish them luck and protect your savings', vi: 'Chúc họ may mắn và giữ an toàn tiền tiết kiệm' },
        outcomes: [
          {
            weight: 100,
            text: {
              en: 'You kept your finances steady and focused on your own lane.',
              vi: 'Bạn bảo toàn tài chính ổn định và tập trung vào lộ trình riêng.',
            },
            effects: { happiness: 3, smarts: 2 },
          },
        ],
      },
    ],
  },
  {
    id: 'adult_credit_stolen',
    minAge: 20,
    maxAge: 55,
    category: 'career',
    icon: 'occupation',
    requiresJob: true,
    title: { en: 'Stolen Presentation Credit', vi: 'Đồng Nghiệp Cướp Công Báo Cáo' },
    prompt: {
      en: 'Right before the quarterly review, a teammate presents your two-week analysis with their name on the cover slide.',
      vi: 'Ngay trước buổi họp quý, một đồng nghiệp trình bày bản phân tích hai tuần của bạn nhưng lại để tên họ trên trang bìa.',
    },
    choices: [
      {
        id: 'show_proof',
        label: { en: 'Calmly walk through the live spreadsheet formulas', vi: 'Bình tĩnh mở file gốc giải thích chi tiết công thức' },
        outcomes: [
          {
            weight: 85,
            text: {
              en: 'Your mastery made it obvious who built the work. Management awarded you a bonus!',
              vi: 'Sự am hiểu sâu sắc cho thấy ngay ai là tác giả thực sự. Sếp thưởng nóng cho bạn!',
            },
            effects: { cash: 1800, smarts: 4, happiness: 10 },
          },
          {
            weight: 15,
            text: {
              en: 'The room got awkward, though your boss noted your contribution privately.',
              vi: 'Không khí phòng họp hơi căng thẳng, nhưng sếp đã ghi nhận công sức của bạn.',
            },
            effects: { happiness: 2 },
          },
        ],
      },
      {
        id: 'confront_loudly',
        label: { en: 'Call them out angrily across the table', vi: 'Lớn tiếng vạch mặt ngay giữa cuộc họp' },
        outcomes: [
          {
            weight: 35,
            text: {
              en: 'They apologized on the spot, though HR reminded everyone about meeting etiquette.',
              vi: 'Người kia phải xin lỗi tại chỗ, nhưng nhân sự cũng nhắc nhở bạn về thái độ.',
            },
            effects: { happiness: 2 },
          },
          {
            weight: 65,
            text: {
              en: 'The outburst backfired and cost you your year-end performance bonus.',
              vi: 'Sự nóng nảy phản tác dụng khiến bạn bị cắt khoản thưởng cuối năm.',
            },
            effects: { happiness: -10, cash: -600 },
          },
        ],
      },
    ],
  },
  {
    id: 'adult_coffee_ceo',
    minAge: 19,
    maxAge: 50,
    category: 'career',
    icon: 'occupation',
    title: { en: 'Espresso Collision in the Lobby', vi: 'Va Phải Lãnh Đạo Ở Sảnh' },
    prompt: {
      en: 'Rushing through the revolving doors, you accidentally bump into a sharply dressed executive holding iced coffee.',
      vi: 'Đang vội chạy qua cửa xoay, bạn vô tình đụng trúng một vị giám đốc làm đổ ly cà phê sữa đá.',
    },
    choices: [
      {
        id: 'apologize_help',
        label: { en: 'Offer tissues, pay dry cleaning, and crack a warm joke', vi: 'Đưa khăn giấy, nhận trả tiền giặt ủi và cười xòa thân thiện' },
        outcomes: [
          {
            weight: 70,
            text: {
              en: 'Impressed by your composure, they handed you their card and a consulting gig!',
              vi: 'Ấn tượng trước cách xử lý lịch thiệp, họ đưa danh thiếp và mời bạn hợp tác dự án!',
            },
            effects: { cash: 2200, happiness: 9, smarts: 3 },
          },
          {
            weight: 30,
            text: {
              en: 'You paid {usd:45} for the shirt cleaning and parted politely.',
              vi: 'Bạn gửi {usd:45} tiền giặt áo và hai bên chào nhau lịch sự.',
            },
            effects: { cash: -45, happiness: 1 },
          },
        ],
      },
      {
        id: 'bolt',
        label: { en: 'Mutter sorry and dash into the elevator', vi: 'Lắp bắp xin lỗi rồi chui tọt vào thang máy' },
        outcomes: [
          {
            weight: 100,
            text: {
              en: 'Awkward silence in the elevator for ten straight floors.',
              vi: 'Không khí ngại ngùng bao trùm suốt mười tầng thang máy.',
            },
            effects: { happiness: -4 },
          },
        ],
      },
    ],
  },
  {
    id: 'adult_street_interview',
    minAge: 18,
    maxAge: 45,
    category: 'viral',
    icon: 'activities',
    title: { en: 'Street Mic Challenge', vi: 'Phỏng Vấn Nhanh Trên Phố' },
    prompt: {
      en: 'A popular street interviewer thrusts a microphone toward you: "Give one piece of life advice or win {usd:500} trivia!"',
      vi: 'Một YouTuber phỏng vấn dạo giơ micro hỏi bạn: "Chia sẻ một lời khuyên cuộc sống hoặc trả lời đố vui nhận {usd:500}!"',
    },
    choices: [
      {
        id: 'trivia',
        label: { en: 'Take the {usd:500} rapid-fire trivia', vi: 'Chọn thử thách đố nhanh {usd:500}' },
        outcomes: [
          {
            weight: 65,
            text: {
              en: 'Five questions, five clean answers—plus the reel hit 2 million views!',
              vi: 'Năm câu hỏi trả lời gọn lẹ—video còn đạt 2 triệu lượt xem!',
            },
            effects: { cash: 500, happiness: 11, smarts: 3 },
          },
          {
            weight: 35,
            text: {
              en: 'You blanked on the capital of Australia on camera. Meme status unlocked.',
              vi: 'Bạn quên béng thủ đô nước Úc ngay trước ống kính. Thành meme khắp mạng.',
            },
            effects: { happiness: -6 },
            feedbackCue: 'disappointed',
            disappointmentKind: 'fumbled_chance',
          },
        ],
      },
      {
        id: 'wisdom',
        label: { en: 'Share heartfelt wisdom about kindness', vi: 'Chia sẻ một lời khuyên chân thành về lòng tốt' },
        outcomes: [
          {
            weight: 100,
            text: {
              en: 'Thousands of viewers commented that your words brightened their week.',
              vi: 'Hàng nghìn bình luận khen lời nói của bạn tiếp thêm năng lượng tích cực cho họ.',
            },
            effects: { happiness: 9, looks: 3 },
          },
        ],
      },
    ],
  },
  {
    id: 'adult_crypto_cousin',
    minAge: 20,
    maxAge: 55,
    category: 'wealth',
    icon: 'investments',
    title: { en: 'Cousin’s "Sure-Thing" Token', vi: 'Kèo Coin "Chắc Thắng" Của Người Quen' },
    prompt: {
      en: 'Your cousin swears a brand-new dog-themed digital token will 10x before Friday.',
      vi: 'Người anh họ thề rằng một đồng coin hình chú chó sắp tăng gấp 10 lần ngay thứ Sáu này.',
    },
    choices: [
      {
        id: 'ape_in',
        label: { en: 'Put in {usd:2500} just in case', vi: 'Thử vận may vào {usd:2500}' },
        outcomes: [
          {
            weight: 28,
            text: {
              en: 'Somehow it actually surged—and you sold cleanly right at the peak!',
              vi: 'Không thể tin nổi, nó tăng dựng đứng thật—và bạn chốt lời đúng đỉnh!',
            },
            effects: { cash: 14500, happiness: 15 },
          },
          {
            weight: 72,
            text: {
              en: 'Liquidity vanished overnight. Classic rug pull.',
              vi: 'Thanh khoản bốc hơi chỉ sau một đêm. Mất trắng khoản vốn.',
            },
            effects: { cash: -2500, happiness: -11, smarts: 3 },
          },
        ],
      },
      {
        id: 'pass_etf',
        label: { en: 'Politely decline and stick to fundamentals', vi: 'Khéo léo từ chối và giữ nguyên tắc đầu tư' },
        outcomes: [
          {
            weight: 100,
            text: {
              en: 'Three days later the token crashed 99%. You dodged a bullet.',
              vi: 'Ba ngày sau đồng coin chia 100 lần. Bạn né được một cú lừa ngoạn mục.',
            },
            effects: { smarts: 5, happiness: 6 },
          },
        ],
      },
    ],
  },
  {
    id: 'adult_mystery_briefcase',
    minAge: 20,
    maxAge: 65,
    category: 'dilemma',
    icon: 'crime',
    title: { en: 'Unattended Metal Briefcase', vi: 'Chiếc Vali Nhôm Bỏ Quên' },
    prompt: {
      en: 'Late at night near a quiet train platform, you notice an unlocked briefcase containing stacked bills.',
      vi: 'Đêm muộn tại sân ga vắng người, bạn thấy một chiếc vali nhôm hé mở bên trong xếp đầy tiền mặt.',
    },
    choices: [
      {
        id: 'police',
        label: { en: 'Call station security immediately', vi: 'Báo ngay cho bảo vệ nhà ga và công an' },
        outcomes: [
          {
            weight: 100,
            text: {
              en: 'Authorities recovered missing payroll funds and awarded you a civic commendation!',
              vi: 'Cơ quan chức năng thu hồi số tiền bị thất lạc và trao giấy khen cùng tiền thưởng!',
            },
            effects: { cash: 1200, happiness: 10, smarts: 3 },
          },
        ],
      },
      {
        id: 'take_briefcase',
        label: { en: 'Grab the cash and vanish into an alley', vi: 'Ôm tiền chuồn lẹ vào ngõ tối' },
        outcomes: [
          {
            weight: 40,
            text: {
              en: 'No tracking chip, no witnesses. Your heart pounded all week, richer by {usd:18000}.',
              vi: 'Không thiết bị định vị, không nhân chứng. Bạn hồi hộp cả tuần nhưng có thêm {usd:18000}.',
            },
            effects: { cash: 18000, happiness: 5 },
          },
          {
            weight: 60,
            text: {
              en: 'It was a police sting operation! You were arrested on the spot.',
              vi: 'Đó là chuyên án giăng bẫy của cảnh sát! Bạn bị bắt giữ ngay tại trận.',
            },
            effects: { happiness: -20, cash: -1500 },
            addPrisonYears: 2,
          },
        ],
      },
    ],
  },
  {
    id: 'adult_street_food_gamble',
    minAge: 18,
    maxAge: 70,
    category: 'health',
    icon: 'healthMind',
    title: { en: '2 AM Street Cart Temptation', vi: 'Xe Đồ Ăn Đêm Lúc 2 Giờ Sáng' },
    prompt: {
      en: 'Walking home hungry at 2 AM, you smell sizzling skewers from a cart with questionable hygiene.',
      vi: 'Đi bộ về nhà lúc 2 giờ sáng với cái bụng đói meo, bạn thấy mùi xiên nướng thơm lừng từ một xe đẩy khá sơ sài.',
    },
    choices: [
      {
        id: 'eat_skewers',
        label: { en: 'Order three skewers with extra chili', vi: 'Gọi ngay ba xiên nướng thật cay' },
        outcomes: [
          {
            weight: 55,
            text: {
              en: 'Heavenly midnight snack! Best {usd:4} you spent all month.',
              vi: 'Món ăn đêm đỉnh cao! Khoản chi {usd:4} xứng đáng nhất cả tháng.',
            },
            effects: { cash: -4, happiness: 7 },
          },
          {
            weight: 45,
            text: {
              en: 'Brutal food poisoning kept you glued to the bathroom for 48 hours.',
              vi: 'Ngộ độc thực phẩm khiến bạn nằm bẹp suốt 48 tiếng đồng hồ.',
            },
            effects: { cash: -120, health: -12, happiness: -9 },
          },
        ],
      },
      {
        id: 'cook_home',
        label: { en: 'Wait ten minutes and scramble eggs at home', vi: 'Nhịn thêm mười phút về nhà tự chiên trứng' },
        outcomes: [
          {
            weight: 100,
            text: {
              en: 'Clean, hot, and easy on the stomach.',
              vi: 'Nóng hổi, sạch sẽ và êm bụng tuyệt đối.',
            },
            effects: { health: 3, happiness: 3 },
          },
        ],
      },
    ],
  },
  {
    id: 'adult_blind_date',
    minAge: 19,
    maxAge: 50,
    category: 'romance',
    icon: 'relationships',
    title: { en: 'Rooftop Blind Date', vi: 'Buổi Hẹn Giấu Mặt Trên Sân Thượng' },
    prompt: {
      en: 'A close friend insists on setting you up with someone charming at a cozy rooftop bistro.',
      vi: 'Đứa bạn thân nhất quyết mai mối cho bạn một buổi hẹn tại quán bistro sân thượng ấm cúng.',
    },
    choices: [
      {
        id: 'go_date',
        label: { en: 'Dress sharp and show up with an open mind', vi: 'Ăn mặc chỉn chu và đến hẹn với tâm thế cởi mở' },
        outcomes: [
          {
            weight: 70,
            text: {
              en: 'You talked for four hours straight until the waiters stacked the chairs!',
              vi: 'Hai bạn trò chuyện say sưa suốt bốn tiếng đến tận lúc quán dọn bàn!',
            },
            effects: { happiness: 13, cash: -65, looks: 2 },
            addPartner: true,
          },
          {
            weight: 30,
            text: {
              en: 'They spent the whole dinner pitching an MLM wellness powder. Polite exit.',
              vi: 'Đối phương dành cả bữa tối để rủ bạn bán hàng đa cấp. Bạn xin phép về sớm.',
            },
            effects: { happiness: -4, cash: -45 },
            feedbackCue: 'disappointed',
            disappointmentKind: 'scammed',
          },
        ],
      },
      {
        id: 'cancel_date',
        label: { en: 'Cancel and enjoy a solo movie night', vi: 'Hủy kèo để ở nhà xem phim một mình' },
        outcomes: [
          {
            weight: 100,
            text: {
              en: 'Peaceful night, zero social battery drained.',
              vi: 'Một buổi tối yên tĩnh, chẳng tốn chút năng lượng xã giao nào.',
            },
            effects: { happiness: 4 },
          },
        ],
      },
    ],
  },
  {
    id: 'adult_marathon_dare',
    minAge: 19,
    maxAge: 55,
    category: 'health',
    icon: 'gym',
    title: { en: 'City Half-Marathon', vi: 'Giải Chạy Bán Marathon Thành Phố' },
    prompt: {
      en: 'Coworkers signed up for a charity 21km race this Sunday and challenge you to join.',
      vi: 'Đồng nghiệp rủ nhau đăng ký giải chạy thiện nguyện 21km vào Chủ nhật và thách bạn tham gia.',
    },
    choices: [
      {
        id: 'run_race',
        label: { en: 'Lace up and run all 21 kilometers', vi: 'Xỏ giày vào chạy trọn 21 cây số' },
        outcomes: [
          {
            weight: 75,
            text: {
              en: 'Crossing the finish arch gave you a runner’s high and a shiny finisher medal!',
              vi: 'Khoảnh khắc băng qua vạch đích khiến bạn vỡ òa hạnh phúc cùng tấm huy chương!',
            },
            effects: { health: 12, happiness: 11, looks: 4, cash: -35 },
          },
          {
            weight: 25,
            text: {
              en: 'You cramped up badly at kilometer 16 and limped for three days.',
              vi: 'Bạn bị chuột rút nặng ở km thứ 16 và đi tập tễnh mất ba hôm.',
            },
            effects: { health: -6, happiness: -3, cash: -35 },
          },
        ],
      },
      {
        id: 'volunteer_water',
        label: { en: 'Volunteer at the hydration booth instead', vi: 'Xung phong đứng trạm tiếp nước cổ vũ' },
        outcomes: [
          {
            weight: 100,
            text: {
              en: 'High-fiving hundreds of runners made your Sunday morning electric.',
              vi: 'Đập tay tiếp sức cho hàng trăm vận động viên giúp buổi sáng của bạn tràn đầy năng lượng.',
            },
            effects: { happiness: 7, health: 2 },
          },
        ],
      },
    ],
  },
  {
    id: 'adult_tax_refund',
    minAge: 21,
    maxAge: 65,
    category: 'wealth',
    icon: 'assets',
    title: { en: 'Accounting Surprise', vi: 'Bất Ngờ Từ Quyết Toán Thuế' },
    prompt: {
      en: 'An official envelope from the revenue office lands in your mailbox.',
      vi: 'Một phong thư chính thức từ cơ quan thuế vừa được gửi tới hòm thư nhà bạn.',
    },
    choices: [
      {
        id: 'open_letter',
        label: { en: 'Open the envelope right away', vi: 'Mở thư ra xem ngay lập tức' },
        outcomes: [
          {
            weight: 65,
            text: {
              en: 'Overpaid withholdings! You received a tidy refund check.',
              vi: 'Bạn đã nộp thừa thuế trước đó! Nhà nước hoàn lại một khoản kha khá.',
            },
            effects: { cash: 1650, happiness: 9 },
          },
          {
            weight: 35,
            text: {
              en: 'An overlooked freelance invoice triggered a back-tax bill.',
              vi: 'Một hóa đơn làm thêm bị sót khiến bạn phải đóng bổ sung tiền thuế.',
            },
            effects: { cash: -950, happiness: -6 },
          },
        ],
      },
    ],
  },
  {
    id: 'adult_whistleblower',
    minAge: 22,
    maxAge: 58,
    category: 'dilemma',
    icon: 'occupation',
    requiresJob: true,
    title: { en: 'Shredded Safety Logs', vi: 'Hồ Sơ An Toàn Bị Tiêu Hủy' },
    prompt: {
      en: 'Late at the office, you discover a senior manager quietly falsifying product safety inspection logs.',
      vi: 'Ở lại văn phòng muộn, bạn vô tình phát hiện một quản lý cấp cao đang lén sửa số liệu kiểm định an toàn.',
    },
    choices: [
      {
        id: 'report_ethics',
        label: { en: 'Report the anomaly to regulators', vi: 'Báo cáo sự việc lên thanh tra độc lập' },
        outcomes: [
          {
            weight: 70,
            text: {
              en: 'Regulators intervened, praised your integrity, and awarded a whistleblower grant!',
              vi: 'Thanh tra vào cuộc kịp thời, bảo vệ người tiêu dùng và thưởng cho sự chính trực của bạn!',
            },
            effects: { cash: 5500, happiness: 11, smarts: 5 },
          },
          {
            weight: 30,
            text: {
              en: 'The investigation dragged on and office politics turned icy for months.',
              vi: 'Cuộc điều tra kéo dài khiến bầu không khí công ty căng thẳng suốt nhiều tháng.',
            },
            effects: { happiness: -8, smarts: 4 },
          },
        ],
      },
      {
        id: 'look_away',
        label: { en: 'Pretend you saw nothing and go home', vi: 'Làm ngơ như chưa thấy gì và đi về' },
        outcomes: [
          {
            weight: 100,
            text: {
              en: 'You kept your quiet routine, though the headline weeks later haunted you.',
              vi: 'Bạn giữ được sự yên ổn trước mắt, nhưng cứ day dứt khi đọc tin tức sau đó.',
            },
            effects: { happiness: -9 },
          },
        ],
      },
    ],
  },
  {
    id: 'adult_lottery_scratch',
    minAge: 18,
    maxAge: 85,
    category: 'wealth',
    icon: 'lottery',
    title: { en: 'Corner Store Scratch-Off', vi: 'Tờ Vé Số Cào Cuối Quầy' },
    prompt: {
      en: 'While paying for groceries, the cashier notes there is one last {usd:10} golden scratch ticket left.',
      vi: 'Lúc tính tiền siêu thị, thu ngân chỉ vào tờ vé số cào {usd:10} cuối cùng còn lại trên quầy.',
    },
    choices: [
      {
        id: 'scratch_it',
        label: { en: 'Buy it and scratch right there', vi: 'Mua luôn và cào thử tại chỗ' },
        outcomes: [
          {
            weight: 22,
            text: {
              en: 'Three matching crowns! You walked out grinning ear to ear.',
              vi: 'Trúng ba biểu tượng vương miện! Bạn cười tít mắt bước ra khỏi cửa hàng.',
            },
            effects: { cash: 3200, happiness: 13 },
          },
          {
            weight: 78,
            text: {
              en: 'Not even a single matching pair. Better luck next time.',
              vi: 'Trật lất không trúng cặp nào. Chúc bạn may mắn lần sau.',
            },
            effects: { cash: -10, happiness: -1 },
          },
        ],
      },
      {
        id: 'skip_ticket',
        label: { en: 'Keep your {usd:10} in your pocket', vi: 'Giữ lại {usd:10} trong ví cho chắc' },
        outcomes: [
          {
            weight: 100,
            text: {
              en: 'Smart discipline. You bought fresh fruit instead.',
              vi: 'Kỷ luật tài chính vững vàng. Bạn mua thêm ít hoa quả tươi mang về.',
            },
            effects: { health: 2, smarts: 1 },
          },
        ],
      },
    ],
  },
  {
    id: 'adult_antique_vase',
    minAge: 24,
    maxAge: 75,
    category: 'wealth',
    icon: 'assets',
    title: { en: 'Garage Sale Porcelain', vi: 'Chiếc Bình Gốm Trong Kho Cũ' },
    prompt: {
      en: 'You spot a dusty hand-painted porcelain vase marked {usd:35} at a neighborhood estate sale.',
      vi: 'Bạn bắt gặp một chiếc bình gốm vẽ tay bám bụi được rao bán chỉ {usd:35} tại phiên thanh lý đồ cũ.',
    },
    choices: [
      {
        id: 'appraise',
        label: { en: 'Buy it and take it to an antique appraiser', vi: 'Mua ngay rồi mang đi thẩm định cổ vật' },
        outcomes: [
          {
            weight: 35,
            text: {
              en: 'Jackpot! It turned out to be an authentic 19th-century kiln piece!',
              vi: 'Trúng đậm! Chuyên gia xác nhận đây là bình gốm cổ thế kỷ 19 cực hiếm!',
            },
            effects: { cash: 19500, happiness: 16, smarts: 4 },
          },
          {
            weight: 65,
            text: {
              en: 'Just a 1990s decorative souvenir—pretty for flowers on your dining table though.',
              vi: 'Chỉ là đồ trang trí thập niên 90—nhưng cắm hoa lên bàn ăn trông vẫn rất trang nhã.',
            },
            effects: { cash: -35, happiness: 3 },
          },
        ],
      },
      {
        id: 'leave_vase',
        label: { en: 'Walk past without buying clutter', vi: 'Đi qua để tránh tha thêm đồ chật nhà' },
        outcomes: [
          {
            weight: 100,
            text: {
              en: 'Your minimalist living room remains clutter-free.',
              vi: 'Phòng khách tối giản của bạn tiếp tục gọn gàng ngăn nắp.',
            },
            effects: { happiness: 2 },
          },
        ],
      },
    ],
  },
  {
    id: 'adult_toxic_boss',
    minAge: 21,
    maxAge: 58,
    category: 'career',
    icon: 'occupation',
    requiresJob: true,
    title: { en: '9 PM Weekend Email', vi: 'Email Giao Việc Lúc 9 Giờ Tối Thứ Bảy' },
    prompt: {
      en: 'Your manager sends a non-urgent slide deck request at 9 PM on Saturday demanding edits by Sunday sunrise.',
      vi: 'Sếp gửi email yêu cầu sửa một bộ slide không gấp vào lúc 9 giờ tối thứ Bảy, đòi sáng Chủ nhật phải có.',
    },
    choices: [
      {
        id: 'boundary',
        label: { en: 'Set a polite boundary for Monday morning', vi: 'Khéo léo hẹn xử lý vào đầu giờ sáng thứ Hai' },
        outcomes: [
          {
            weight: 70,
            text: {
              en: 'Your manager respected your professionalism and backed off.',
              vi: 'Sếp tôn trọng ranh giới làm việc của bạn và đồng ý chờ đến thứ Hai.',
            },
            effects: { happiness: 8, health: 3 },
          },
          {
            weight: 30,
            text: {
              en: 'They grumbled passively in Monday’s standup, though you enjoyed your weekend.',
              vi: 'Sếp hơi cằn nhằn trong buổi họp đầu tuần, nhưng bù lại bạn có cuối tuần trọn vẹn.',
            },
            effects: { happiness: 3 },
          },
        ],
      },
      {
        id: 'do_now',
        label: { en: 'Cancel plans and finish it tonight', vi: 'Hủy hẹn cuối tuần để làm cho xong ngay tối nay' },
        outcomes: [
          {
            weight: 100,
            text: {
              en: 'You earned a quick thank-you sticker and extra stress.',
              vi: 'Bạn nhận được một câu cảm ơn ngắn ngủi cùng cảm giác kiệt sức nhẹ.',
            },
            effects: { happiness: -7, health: -4, cash: 250 },
          },
        ],
      },
    ],
  },
  {
    id: 'adult_lost_dog_reward',
    minAge: 18,
    maxAge: 75,
    category: 'dilemma',
    icon: 'pet',
    title: { en: 'Missing Shiba Poster', vi: 'Tờ Rơi Tìm Chó Lạc' },
    prompt: {
      en: 'You recognize a chubby Shiba Inu sniffing around a bakery from a "{usd:1000} Reward" poster down the block.',
      vi: 'Bạn nhận ra chú chó Shiba mũm mĩm đang ngửi mùi bánh mì chính là chú chó trên tờ rơi "Hậu tạ {usd:1000}".',
    },
    choices: [
      {
        id: 'reunite',
        label: { en: 'Keep the pup safe with water and call the owner', vi: 'Cho cún uống nước và gọi ngay cho chủ nhân' },
        outcomes: [
          {
            weight: 100,
            text: {
              en: 'Tears of joy! The relieved family insisted you take the full reward.',
              vi: 'Cuộc hội ngộ đầy nước mắt hạnh phúc! Gia đình chủ chó gửi trọn phần thưởng cảm ơn.',
            },
            effects: { cash: 1000, happiness: 14 },
          },
        ],
      },
    ],
  },
  {
    id: 'adult_roommate_rent',
    minAge: 19,
    maxAge: 34,
    category: 'dilemma',
    icon: 'realestate',
    title: { en: 'Late Rent Excuse', vi: 'Bạn Cùng Phòng Khất Tiền Nhà' },
    prompt: {
      en: 'Your roommate asks to spot their half of the rent this month while they wait on a delayed paycheck.',
      vi: 'Bạn cùng phòng hỏi mượn tạm nửa tiền nhà tháng này vì công ty họ đang chậm lương.',
    },
    choices: [
      {
        id: 'help_out',
        label: { en: 'Cover their half ({usd:550}) for two weeks', vi: 'Ứng trước giúp họ {usd:550} trong hai tuần' },
        outcomes: [
          {
            weight: 70,
            text: {
              en: 'They paid back every cent on time plus treated you to hotpot!',
              vi: 'Họ trả đủ từng đồng đúng hẹn và còn khao bạn một bữa lẩu thịnh soạn!',
            },
            effects: { happiness: 8 },
            addFriend: true,
          },
          {
            weight: 30,
            text: {
              en: 'They moved out quietly leaving only half the money.',
              vi: 'Họ dọn đi lặng lẽ và chỉ trả lại được một nửa số tiền.',
            },
            effects: { cash: -275, happiness: -9 },
          },
        ],
      },
      {
        id: 'decline_rent',
        label: { en: 'Explain you cannot afford to cover it', vi: 'Thẳng thắn từ chối vì tài chính của bạn cũng eo hẹp' },
        outcomes: [
          {
            weight: 100,
            text: {
              en: 'They borrowed from family instead and things stayed civil.',
              vi: 'Họ xoay xở vay gia đình và mối quan hệ hai bên vẫn bình thường.',
            },
            effects: { smarts: 2 },
          },
        ],
      },
    ],
  },
  {
    id: 'adult_dentist_ache',
    minAge: 18,
    maxAge: 75,
    category: 'health',
    icon: 'doctor',
    title: { en: 'Throbbing Wisdom Tooth', vi: 'Cơn Đau Răng Khôn Bất Ngờ' },
    prompt: {
      en: 'A wisdom tooth begins throbbing right before a big week.',
      vi: 'Chiếc răng khôn bỗng dưng sưng nhức dữ dội ngay trước một tuần bận rộn.',
    },
    choices: [
      {
        id: 'visit_dentist',
        label: { en: 'Book an extraction right away ({usd:320})', vi: 'Đi nha sĩ nhổ dứt điểm ngay ({usd:320})' },
        outcomes: [
          {
            weight: 100,
            text: {
              en: 'Smooth procedure, swift recovery, and zero future flare-ups!',
              vi: 'Tiểu phẫu nhẹ nhàng, hồi phục nhanh chóng và hết đau triệt để!',
            },
            effects: { cash: -320, health: 7, happiness: 5 },
          },
        ],
      },
      {
        id: 'painkillers',
        label: { en: 'Wait it out with ice packs', vi: 'Chườm đá chịu đựng cho đỡ tốn tiền' },
        outcomes: [
          {
            weight: 100,
            text: {
              en: 'Infection set in, forcing an emergency clinic visit that cost triple.',
              vi: 'Răng bị nhiễm trùng nặng khiến bạn phải cấp cứu tốn gấp ba lần.',
            },
            effects: { cash: -960, health: -10, happiness: -9 },
          },
        ],
      },
    ],
  },
  {
    id: 'adult_viral_cooking',
    minAge: 20,
    maxAge: 65,
    category: 'viral',
    icon: 'activities',
    title: { en: 'Midnight Noodle Recipe', vi: 'Công Thức Mì Trộn Nửa Đêm' },
    prompt: {
      en: 'You improvised a sizzling garlic-chili noodle sauce and snapped a short video.',
      vi: 'Bạn ngẫu hứng chế ra món nước sốt mì trộn tỏi ớt thơm nức và quay lại một đoạn clip ngắn.',
    },
    choices: [
      {
        id: 'share_recipe',
        label: { en: 'Post the full step-by-step recipe online', vi: 'Đăng công thức chi tiết lên mạng xã hội' },
        outcomes: [
          {
            weight: 75,
            text: {
              en: 'Food blogs featured your dish! A condiment brand sent a sponsorship check.',
              vi: 'Các trang ẩm thực chia sẻ rầm rộ! Một nhãn hàng gia vị còn gửi hợp đồng tài trợ.',
            },
            effects: { cash: 2600, happiness: 12, smarts: 3 },
          },
          {
            weight: 25,
            text: {
              en: 'It got 500 likes from friends and neighbors—tasty dinner either way.',
              vi: 'Đạt 500 lượt thích từ bạn bè và hàng xóm—dù sao cũng có bữa tối ngon tuyệt.',
            },
            effects: { happiness: 6 },
          },
        ],
      },
    ],
  },
  {
    id: 'adult_rescue_flood',
    minAge: 18,
    maxAge: 60,
    category: 'dilemma',
    icon: 'healthMind',
    title: { en: 'Flooded Street Crossing', vi: 'Ngã Tư Ngập Nước Sau Bão' },
    prompt: {
      en: 'After a heavy storm, an elderly neighbor’s stalled scooter is stuck in knee-deep water.',
      vi: 'Sau trận mưa bão lớn, xe máy của một bác hàng xóm lớn tuổi bị chết máy giữa đoạn đường ngập sâu.',
    },
    choices: [
      {
        id: 'push_scooter',
        label: { en: 'Wade in and help push it to dry ground', vi: 'Lội nước ra đẩy xe giúp bác lên chỗ khô ráo' },
        outcomes: [
          {
            weight: 85,
            text: {
              en: 'A passerby filmed the rescue and the whole neighborhood praised your kindness.',
              vi: 'Người đi đường ghi lại khoảnh khắc đẹp và cả khu phố đều quý mến tấm lòng của bạn.',
            },
            effects: { happiness: 12, health: 2 },
            addFriend: true,
          },
          {
            weight: 15,
            text: {
              en: 'You helped the neighbor safely, though soaked shoes gave you a brief chill.',
              vi: 'Bạn giúp bác an toàn, dù ngâm nước lạnh làm bạn hơi cảm nhẹ.',
            },
            effects: { happiness: 7, health: -4 },
          },
        ],
      },
    ],
  },
  {
    id: 'adult_mentor_coffee',
    minAge: 21,
    maxAge: 55,
    category: 'career',
    icon: 'library',
    title: { en: 'Industry Veteran Advice', vi: 'Lời Khuyên Từ Bậc Tiền Bối' },
    prompt: {
      en: 'An accomplished director offers 30 minutes of candid mentorship over coffee.',
      vi: 'Một giám đốc kỳ cựu dành 30 phút uống cà phê chia sẻ kinh nghiệm thực chiến cho bạn.',
    },
    choices: [
      {
        id: 'listen_notes',
        label: { en: 'Bring a notebook and ask sharp questions', vi: 'Mang sổ tay ghi chép và hỏi những câu sắc sảo' },
        outcomes: [
          {
            weight: 100,
            text: {
              en: 'Their frameworks leveled up your career strategy immediately.',
              vi: 'Những bài học đắt giá giúp tư duy nghề nghiệp của bạn nâng tầm rõ rệt.',
            },
            effects: { smarts: 8, happiness: 6, cash: -12 },
          },
        ],
      },
      {
        id: 'brag',
        label: { en: 'Spend the time talking about your own achievements', vi: 'Kể lể suốt buổi về thành tích của bản thân' },
        outcomes: [
          {
            weight: 100,
            text: {
              en: 'They checked their watch twice and wrapped up after ten minutes.',
              vi: 'Họ nhìn đồng hồ hai lần rồi cáo bận rời đi chỉ sau mười phút.',
            },
            effects: { happiness: -4, smarts: -2 },
          },
        ],
      },
    ],
  },
  {
    id: 'adult_anniversary_trip',
    minAge: 20,
    maxAge: 75,
    category: 'romance',
    icon: 'relationships',
    requiresPartner: true,
    title: { en: 'Relationship Milestone', vi: 'Ngày Kỷ Niệm Đặc Biệt' },
    prompt: {
      en: 'Your anniversary is tomorrow and {partner} has dropped subtle hints all week.',
      vi: 'Ngày mai là kỷ niệm đặc biệt và {partner} đã nhắc khéo suốt cả tuần nay.',
    },
    choices: [
      {
        id: 'candlelight',
        label: { en: 'Book a candlelit dinner and handwritten letter ({usd:220})', vi: 'Đặt bữa tối lãng mạn kèm lá thư viết tay ({usd:220})' },
        outcomes: [
          {
            weight: 100,
            text: {
              en: '{partner} teared up reading your letter—unforgettable evening!',
              vi: '{partner} rưng rưng xúc động khi đọc lá thư—một buổi tối tuyệt vời!',
            },
            effects: { cash: -220, happiness: 14 },
          },
        ],
      },
      {
        id: 'home_cooked',
        label: { en: 'Cook a favorite meal at home for {partner} with flowers ({usd:45})', vi: 'Tự tay nấu món {partner} thích và mua bó hoa ({usd:45})' },
        outcomes: [
          {
            weight: 100,
            text: {
              en: 'Warm, personal, and delicious—your bond grew even stronger.',
              vi: 'Ấm áp, chân thành và ngon miệng—hai bạn càng thêm gắn bó.',
            },
            effects: { cash: -45, happiness: 11 },
          },
        ],
      },
    ],
  },
  {
    id: 'adult_inheritance_letter',
    minAge: 26,
    maxAge: 70,
    category: 'wealth',
    icon: 'assets',
    title: { en: 'Great-Aunt’s Envelope', vi: 'Di Vật Từ Người Bà Phương Xa' },
    prompt: {
      en: 'A solicitor contacts you about a modest estate left behind by a distant great-aunt you met once as a child.',
      vi: 'Một văn phòng luật sư liên hệ báo tin người bà họ xa từng gặp bạn hồi nhỏ có để lại một phần tài sản.',
    },
    choices: [
      {
        id: 'claim',
        label: { en: 'Sign the legal release paperwork', vi: 'Ký xác nhận nhận thừa kế hợp pháp' },
        outcomes: [
          {
            weight: 75,
            text: {
              en: 'After fees, you inherited a clean {usd:14000} savings bond!',
              vi: 'Sau khi trừ lệ phí, bạn nhận được khoản thừa kế {usd:14000}!',
            },
            effects: { cash: 14000, happiness: 14 },
          },
          {
            weight: 25,
            text: {
              en: 'Instead of cash, you received an oil painting and a handwritten recipe book.',
              vi: 'Thay vì tiền mặt, bạn nhận được một bức tranh sơn dầu và cuốn sổ tay gia truyền.',
            },
            effects: { happiness: 6, smarts: 3 },
          },
        ],
      },
    ],
  },
  {
    id: 'adult_side_hustle',
    minAge: 22,
    maxAge: 55,
    category: 'wealth',
    icon: 'occupation',
    title: { en: 'Weekend Consulting Offer', vi: 'Dự Án Tư Vấn Cuối Tuần' },
    prompt: {
      en: 'A small business owner offers {usd:3500} if you overhaul their workflow over three weekends.',
      vi: 'Một chủ doanh nghiệp nhỏ đề nghị trả {usd:3500} nếu bạn tối ưu quy trình giúp họ trong ba ngày cuối tuần.',
    },
    choices: [
      {
        id: 'accept_gig',
        label: { en: 'Take the contract and deliver fast', vi: 'Nhận hợp đồng và hoàn thành xuất sắc' },
        outcomes: [
          {
            weight: 85,
            text: {
              en: 'Delivered ahead of schedule! They paid in full and referred two more clients.',
              vi: 'Bàn giao vượt tiến độ! Khách trả đủ tiền và giới thiệu thêm khách mới.',
            },
            effects: { cash: 3500, smarts: 5, health: -3, happiness: 8 },
          },
          {
            weight: 15,
            text: {
              en: 'Endless scope creep burned out your weekends, though you still got paid.',
              vi: 'Khách sửa yêu cầu liên tục khiến bạn kiệt sức, nhưng vẫn thu đủ thù lao.',
            },
            effects: { cash: 3500, health: -7, happiness: -5 },
          },
        ],
      },
      {
        id: 'rest_instead',
        label: { en: 'Protect your rest and decline', vi: 'Từ chối để ưu tiên nghỉ ngơi' },
        outcomes: [
          {
            weight: 100,
            text: {
              en: 'You slept deeply and returned to Monday feeling renewed.',
              vi: 'Bạn ngủ sâu giấc và bước vào tuần mới đầy sảng khoái.',
            },
            effects: { health: 5, happiness: 5 },
          },
        ],
      },
    ],
  },
  {
    id: 'adult_old_flame',
    minAge: 24,
    maxAge: 62,
    category: 'romance',
    icon: 'relationships',
    title: { en: 'Coffee Shop Reunion', vi: 'Tình Cờ Gặp Lại Người Cũ' },
    prompt: {
      en: 'While waiting for your latte, someone you once admired from years ago smiles and says hello.',
      vi: 'Trong lúc chờ ly cà phê sáng, một người cũ từng khiến bạn rung động năm xưa mỉm cười chào bạn.',
    },
    choices: [
      {
        id: 'catch_up',
        label: { en: 'Sit down and catch up for an hour', vi: 'Ngồi xuống trò chuyện hàn huyên một tiếng' },
        outcomes: [
          {
            weight: 60,
            text: {
              en: 'Old sparks felt brand new—you swapped numbers warmly.',
              vi: 'Cảm xúc xưa bỗng ùa về—hai bạn trao đổi lại số điện thoại đầy ấm áp.',
            },
            effects: { happiness: 10 },
            addPartner: true,
          },
          {
            weight: 40,
            text: {
              en: 'Pleasant catch-up that gave both of you warm closure.',
              vi: 'Cuộc trò chuyện nhẹ nhàng khép lại quá khứ bằng một nụ cười.',
            },
            effects: { happiness: 5 },
          },
        ],
      },
      {
        id: 'wave_go',
        label: { en: 'Smile politely and head to your meeting', vi: 'Mỉm cười xã giao rồi đi tiếp cho kịp việc' },
        outcomes: [
          {
            weight: 100,
            text: {
              en: 'Clean, composed, and focused on your present.',
              vi: 'Nhẹ nhàng, điềm tĩnh và tập trung cho hiện tại.',
            },
            effects: { smarts: 2 },
          },
        ],
      },
    ],
  },
  {
    id: 'adult_hoa_feud',
    minAge: 28,
    maxAge: 70,
    category: 'dilemma',
    icon: 'realestate',
    title: { en: 'Mango Tree Overhang', vi: 'Cành Xoài Vươn Sang Nhà Hàng Xóm' },
    prompt: {
      en: 'A neighbor complains that branches from your yard are dropping leaves onto their driveway.',
      vi: 'Hàng xóm phàn nàn cành cây từ sân nhà bạn rụng lá sang lối đi nhà họ.',
    },
    choices: [
      {
        id: 'trim_share',
        label: { en: 'Trim the branches and bring over a basket of mangoes', vi: 'Cắt tỉa gọn gàng và biếu hàng xóm giỏ xoài chín' },
        outcomes: [
          {
            weight: 100,
            text: {
              en: 'Your neighbor melted instantly and invited you over for weekend tea!',
              vi: 'Hàng xóm vui vẻ hẳn lên và còn mời bạn sang uống trà cuối tuần!',
            },
            effects: { happiness: 9, cash: -40 },
            addFriend: true,
          },
        ],
      },
      {
        id: 'argue_property',
        label: { en: 'Argue about property lines', vi: 'Tranh cãi gay gắt về ranh giới đất' },
        outcomes: [
          {
            weight: 100,
            text: {
              en: 'Months of cold stares and a {usd:250} municipal trimming fine.',
              vi: 'Cả hai bên mặt lạnh nhiều tháng liền và bạn còn bị phạt {usd:250} phí vệ sinh.',
            },
            effects: { happiness: -10, cash: -250 },
          },
        ],
      },
    ],
  },
  {
    id: 'adult_health_scare',
    minAge: 32,
    maxAge: 72,
    category: 'health',
    icon: 'doctor',
    title: { en: 'Annual Blood Panel Alert', vi: 'Cảnh Báo Từ Xét Nghiệm Tổng Quát' },
    prompt: {
      en: 'Your doctor flags elevated blood pressure and urges immediate lifestyle changes.',
      vi: 'Bác sĩ cảnh báo chỉ số huyết áp của bạn tăng cao và khuyên thay đổi lối sống ngay.',
    },
    choices: [
      {
        id: 'overhaul_diet',
        label: { en: 'Cut sodium, join a swim club, and follow treatment ({usd:280})', vi: 'Ăn nhạt lại, đi bơi đều và uống thuốc theo đơn ({usd:280})' },
        outcomes: [
          {
            weight: 100,
            text: {
              en: 'Within six months your numbers returned to textbook healthy!',
              vi: 'Sau sáu tháng, mọi chỉ số sức khỏe của bạn quay về mức lý tưởng!',
            },
            effects: { cash: -280, health: 14, happiness: 6 },
          },
        ],
      },
      {
        id: 'ignore_warning',
        label: { en: 'Shrug it off—you feel fine right now', vi: 'Tặc lưỡi bỏ qua vì thấy vẫn khỏe re' },
        outcomes: [
          {
            weight: 100,
            text: {
              en: 'Silent strain wore down your cardiovascular health over the year.',
              vi: 'Áp lực âm thầm bào mòn sức khỏe tim mạch của bạn suốt cả năm.',
            },
            effects: { health: -14, happiness: -4 },
          },
        ],
      },
    ],
  },
  {
    id: 'adult_art_gallery',
    minAge: 23,
    maxAge: 68,
    category: 'wealth',
    icon: 'activities',
    title: { en: 'Indie Art Exhibition', vi: 'Triển Lãm Tranh Đương Đại' },
    prompt: {
      en: 'At a tiny pop-up gallery, an unknown painter’s canvas captivates you for {usd:600}.',
      vi: 'Tại một phòng tranh nhỏ, tác phẩm của một họa sĩ trẻ vô danh khiến bạn mê mẩn với giá {usd:600}.',
    },
    choices: [
      {
        id: 'buy_canvas',
        label: { en: 'Support the artist and buy the painting ({usd:600})', vi: 'Ủng hộ họa sĩ trẻ và mua bức tranh ({usd:600})' },
        outcomes: [
          {
            weight: 45,
            text: {
              en: 'The artist blew up globally! Collectors offered 12x for your original piece.',
              vi: 'Họa sĩ bỗng nổi tiếng toàn cầu! Giới sưu tầm trả giá gấp 12 lần cho bức tranh của bạn.',
            },
            effects: { cash: 6600, happiness: 14, smarts: 3 },
          },
          {
            weight: 55,
            text: {
              en: 'It hangs warmly in your living room, sparking conversation with every guest.',
              vi: 'Bức tranh treo trang trọng trong phòng khách, vị khách nào tới chơi cũng khen đẹp.',
            },
            effects: { cash: -600, happiness: 8 },
          },
        ],
      },
      {
        id: 'just_admire',
        label: { en: 'Take a photo and applaud their talent', vi: 'Chụp ảnh lưu niệm và khen ngợi tài năng' },
        outcomes: [
          {
            weight: 100,
            text: {
              en: 'A cultured afternoon that cost nothing.',
              vi: 'Một buổi chiều thưởng thức nghệ thuật nhẹ nhàng không tốn kém.',
            },
            effects: { happiness: 4, smarts: 2 },
          },
        ],
      },
    ],
  },
  {
    id: 'adult_corporate_fraud_tempt',
    minAge: 25,
    maxAge: 60,
    category: 'dilemma',
    icon: 'crime',
    requiresJob: true,
    title: { en: 'Glitch in Expense Reimbursements', vi: 'Lỗ Hổng Trong Hệ Thống Thanh Toán' },
    prompt: {
      en: 'You accidentally discover the company expense portal approves duplicate travel receipts without review.',
      vi: 'Bạn vô tình phát hiện cổng thanh toán công ty tự động duyệt các hóa đơn công tác trùng lặp mà không kiểm tra.',
    },
    choices: [
      {
        id: 'alert_it',
        label: { en: 'Report the bug to Finance & IT immediately', vi: 'Báo ngay lỗ hổng cho bộ phận Tài chính và IT' },
        outcomes: [
          {
            weight: 100,
            text: {
              en: 'Leadership thanked you with an ethics award and a {usd:1500} spot bonus!',
              vi: 'Ban giám đốc biểu dương tinh thần liêm chính và thưởng nóng {usd:1500}!',
            },
            effects: { cash: 1500, happiness: 10, smarts: 4 },
          },
        ],
      },
      {
        id: 'exploit',
        label: { en: 'Submit fake receipts for {usd:9000}', vi: 'Tạo hóa đơn khống rút ruột {usd:9000}' },
        outcomes: [
          {
            weight: 35,
            text: {
              en: 'Somehow the audit missed it—though paranoia kept you awake.',
              vi: 'Đợt kiểm toán tạm thời bỏ sót—nhưng bạn lúc nào cũng nơm nớp lo sợ.',
            },
            effects: { cash: 9000, happiness: -6 },
          },
          {
            weight: 65,
            text: {
              en: 'Quarterly audit flagged the duplicate hashes! Fired and sentenced.',
              vi: 'Kiểm toán quý phát hiện mã hóa đơn trùng! Bạn bị sa thải và lĩnh án tù.',
            },
            effects: { cash: -3000, happiness: -22 },
            addPrisonYears: 2,
          },
        ],
      },
    ],
  },

  // ===================== MIDLIFE & ELDER (40 - 110) =====================
  {
    id: 'midlife_motorbike_itch',
    minAge: 38,
    maxAge: 62,
    category: 'wealth',
    icon: 'vehicles',
    title: { en: 'Midlife Adventure Craving', vi: 'Cơn Thèm Phượt Tuổi Trung Niên' },
    prompt: {
      en: 'Watching touring bikes cruise up the mountain pass gives you a sudden itch for adventure.',
      vi: 'Nhìn đoàn xe mô-tô đường trường băng qua đèo núi khiến máu phiêu lưu trong bạn trỗi dậy.',
    },
    choices: [
      {
        id: 'road_trip',
        label: { en: 'Rent a touring bike for a coastal weekend ({usd:450})', vi: 'Thuê xe đi phượt cung đường biển cuối tuần ({usd:450})' },
        outcomes: [
          {
            weight: 100,
            text: {
              en: 'Ocean breeze and winding cliffs made you feel twenty years younger!',
              vi: 'Gió biển và những khúc cua ven vách đá khiến bạn thấy mình trẻ lại hai mươi tuổi!',
            },
            effects: { cash: -450, happiness: 15, health: 3 },
          },
        ],
      },
      {
        id: 'invest_instead',
        label: { en: 'Stay grounded and put {usd:450} toward health checkups', vi: 'Ở nhà dưỡng sức và dành tiền khám sức khỏe' },
        outcomes: [
          {
            weight: 100,
            text: {
              en: 'Prudent, calm, and zero road rash.',
              vi: 'Thực tế, điềm đạm và an toàn tuyệt đối.',
            },
            effects: { health: 5, smarts: 2 },
          },
        ],
      },
    ],
  },
  {
    id: 'midlife_charity_gala',
    minAge: 35,
    maxAge: 75,
    category: 'dilemma',
    icon: 'relationships',
    title: { en: 'Community Library Fundraiser', vi: 'Gây Quỹ Thư Viện Cộng Đồng' },
    prompt: {
      en: 'Your local neighborhood library needs urgent funding to keep free children’s programs open.',
      vi: 'Thư viện cộng đồng gần nhà đang kêu gọi đóng góp khẩn cấp để duy trì lớp đọc sách miễn phí cho trẻ em.',
    },
    choices: [
      {
        id: 'donate_big',
        label: { en: 'Donate {usd:1000} and sponsor a reading corner', vi: 'Quyên góp {usd:1000} tài trợ hẳn một góc đọc sách' },
        outcomes: [
          {
            weight: 100,
            text: {
              en: 'Your name was engraved on a brass plaque and local kids sent thank-you drawings!',
              vi: 'Tên bạn được khắc lên bảng tri ân và các em nhỏ gửi tặng đầy tranh vẽ cảm ơn!',
            },
            effects: { cash: -1000, happiness: 16 },
          },
        ],
      },
      {
        id: 'volunteer_time',
        label: { en: 'Volunteer your Saturday sorting books', vi: 'Đến làm tình nguyện sắp xếp lại kho sách' },
        outcomes: [
          {
            weight: 100,
            text: {
              en: 'A deeply rewarding weekend surrounded by paperbacks and grateful neighbors.',
              vi: 'Một cuối tuần ý nghĩa bên những giá sách thơm mùi giấy và hàng xóm thân thiện.',
            },
            effects: { happiness: 10, smarts: 3 },
          },
        ],
      },
    ],
  },
  {
    id: 'elder_taichi_club',
    minAge: 60,
    maxAge: 100,
    category: 'elder',
    icon: 'meditate',
    title: { en: 'Dawn Park Tai Chi Circle', vi: 'Hội Dưỡng Sinh Công Viên Sáng Sớm' },
    prompt: {
      en: 'Every morning at 5:30 AM, a lively group of seniors practices graceful tai chi by the lake.',
      vi: 'Sáng nào lúc 5 giờ 30, nhóm các cụ hưu trí cũng tập dưỡng sinh thái cực quyền rất đều bên bờ hồ.',
    },
    choices: [
      {
        id: 'join_circle',
        label: { en: 'Join the morning circle and learn the forms', vi: 'Gia nhập hội tập mỗi sáng cùng mọi người' },
        outcomes: [
          {
            weight: 100,
            text: {
              en: 'Your balance, joints, and social circle flourished wonderfully!',
              vi: 'Khớp gối dẻo dai hơn hẳn, tinh thần sảng khoái và có thêm bao bạn già tri kỷ!',
            },
            effects: { health: 12, happiness: 12 },
            addFriend: true,
          },
        ],
      },
      {
        id: 'sleep_in',
        label: { en: 'Enjoy slow mornings with tea and newspapers', vi: 'Thong thả ngủ thêm rồi pha trà đọc báo' },
        outcomes: [
          {
            weight: 100,
            text: {
              en: 'Quiet morning comfort in your favorite armchair.',
              vi: 'Buổi sáng thanh bình bên ấm trà nóng và tờ báo mới.',
            },
            effects: { happiness: 6 },
          },
        ],
      },
    ],
  },
  {
    id: 'elder_memoir',
    minAge: 62,
    maxAge: 105,
    category: 'elder',
    icon: 'library',
    title: { en: 'Writing Your Memoirs', vi: 'Chấp Bút Cuốn Hồi Ký Cuộc Đời' },
    prompt: {
      en: 'Younger relatives beg you to write down the wild stories from your youth before they fade.',
      vi: 'Con cháu nài nỉ bạn viết lại những câu chuyện thời trẻ đầy thăng trầm thành một cuốn hồi ký.',
    },
    choices: [
      {
        id: 'publish_book',
        label: { en: 'Spend six months writing and self-publish ({usd:300})', vi: 'Dành nửa năm viết và tự in sách kỷ niệm ({usd:300})' },
        outcomes: [
          {
            weight: 60,
            text: {
              en: 'A regional publisher picked it up! Readers loved your humor and honesty.',
              vi: 'Một nhà xuất bản mua lại bản quyền! Độc giả vô cùng yêu thích giọng văn chân thật của bạn.',
            },
            effects: { cash: 4200, happiness: 16, smarts: 6 },
          },
          {
            weight: 40,
            text: {
              en: 'Every family member treasured their signed hardcover copy.',
              vi: 'Mỗi thành viên trong gia đình đều nâng niu cuốn sách có chữ ký của bạn.',
            },
            effects: { cash: -300, happiness: 12, smarts: 4 },
          },
        ],
      },
      {
        id: 'oral_stories',
        label: { en: 'Share stories over Sunday family dinners instead', vi: 'Kể chuyện trực tiếp bên mâm cơm Chủ nhật' },
        outcomes: [
          {
            weight: 100,
            text: {
              en: 'Laughter echoed around the dining table every weekend.',
              vi: 'Tiếng cười vang rộn khắp bàn ăn mỗi dịp cuối tuần sum họp.',
            },
            effects: { happiness: 10 },
          },
        ],
      },
    ],
  },
  {
    id: 'elder_scam_call',
    minAge: 58,
    maxAge: 105,
    category: 'elder',
    icon: 'crime',
    title: { en: 'Suspicious "Bank Security" Call', vi: 'Cuộc Gọi Mạo Danh Ngân Hàng' },
    prompt: {
      en: 'An urgent caller claims your bank account was hacked and demands your one-time verification code.',
      vi: 'Một giọng nói khẩn trương tự xưng nhân viên ngân hàng báo tài khoản của bạn sắp bị khóa và đòi đọc mã OTP.',
    },
    choices: [
      {
        id: 'hang_up',
        label: { en: 'Hang up immediately and call the official branch', vi: 'Cúp máy ngay và gọi số hotline chính thức' },
        outcomes: [
          {
            weight: 100,
            text: {
              en: 'Total scam! The bank confirmed your accounts are completely untouched.',
              vi: 'Đúng là lừa đảo! Ngân hàng xác nhận tài khoản của bạn hoàn toàn an toàn.',
            },
            effects: { smarts: 5, happiness: 6 },
          },
        ],
      },
      {
        id: 'read_code',
        label: { en: 'Panic and read them the verification digits', vi: 'Hoảng hốt đọc luôn dãy số xác nhận' },
        outcomes: [
          {
            weight: 100,
            text: {
              en: 'They drained {usd:4500} before the fraud team froze the transfer!',
              vi: 'Kẻ gian rút mất {usd:4500} trước khi hệ thống kịp khóa giao dịch!',
            },
            effects: { cash: -4500, happiness: -16 },
          },
        ],
      },
    ],
  },
  {
    id: 'elder_knee_surgery',
    minAge: 64,
    maxAge: 105,
    category: 'health',
    icon: 'surgery',
    title: { en: 'Stubborn Knee Pain', vi: 'Cơn Đau Khớp Gối Kéo Dài' },
    prompt: {
      en: 'Stairs have become a daily obstacle. Your orthopedic surgeon recommends physical therapy or minor arthroscopy.',
      vi: 'Leo cầu thang trở nên khó nhọc. Bác sĩ chỉnh hình khuyên tập vật lý trị liệu hoặc nội soi khớp gối.',
    },
    choices: [
      {
        id: 'rehab',
        label: { en: 'Commit to guided physical therapy ({usd:480})', vi: 'Kiên trì tập vật lý trị liệu chuyên sâu ({usd:480})' },
        outcomes: [
          {
            weight: 85,
            text: {
              en: 'Steady rehab restored smooth mobility without invasive surgery!',
              vi: 'Quá trình phục hồi chức năng giúp bạn đi lại nhẹ nhàng không cần mổ!',
            },
            effects: { cash: -480, health: 12, happiness: 9 },
          },
          {
            weight: 15,
            text: {
              en: 'Recovery took longer than expected, leaving mild stiffness.',
              vi: 'Quá trình hồi phục hơi chậm, khớp vẫn còn hơi mỏi khi trở trời.',
            },
            effects: { cash: -480, health: 3 },
          },
        ],
      },
      {
        id: 'cane',
        label: { en: 'Buy a carved wooden cane and take it slow', vi: 'Mua một chiếc gậy gỗ chạm khắc và đi chậm lại' },
        outcomes: [
          {
            weight: 100,
            text: {
              en: 'Distinguished look, though long walks remain tiring.',
              vi: 'Trông rất phong thái, dù đi bộ đường dài vẫn hơi mỏi.',
            },
            effects: { cash: -60, looks: 2, health: -3 },
          },
        ],
      },
    ],
  },
  {
    id: 'elder_cruise_mystery',
    minAge: 60,
    maxAge: 98,
    category: 'elder',
    icon: 'vacation',
    title: { en: 'Sunset River Cruise Bingo', vi: 'Đêm Bingo Trên Du Thuyền Sông' },
    prompt: {
      en: 'You are down to one final number in the grand jackpot round on a scenic evening cruise.',
      vi: 'Bạn chỉ còn thiếu đúng một con số cuối cùng để thắng giải độc đắc trò chơi trên du thuyền ngắm hoàng hôn.',
    },
    choices: [
      {
        id: 'shout_bingo',
        label: { en: 'Hold your lucky charm and watch the wheel', vi: 'Nắm chặt bùa may mắn và chờ vòng quay' },
        outcomes: [
          {
            weight: 45,
            text: {
              en: 'BINGO!! You won the cruise jackpot and danced on deck!',
              vi: 'TRÚNG ĐỘC ĐẮC!! Bạn thắng trọn giải thưởng và nhảy múa tưng bừng trên boong tàu!',
            },
            effects: { cash: 2800, happiness: 16 },
          },
          {
            weight: 55,
            text: {
              en: 'Someone two tables away yelled first—still a joyful night under the stars.',
              vi: 'Một bác ở bàn bên hô trúng trước một giây—dù sao vẫn là một đêm ngắm sao tuyệt đẹp.',
            },
            effects: { happiness: 6 },
          },
        ],
      },
    ],
  },
  {
    id: 'elder_attic_map',
    minAge: 65,
    maxAge: 105,
    category: 'elder',
    icon: 'assets',
    title: { en: 'Tin Box in the Attic', vi: 'Chiếc Hộp Thiếc Trên Gác Mái' },
    prompt: {
      en: 'Clearing out an old closet, you pry open a forgotten tin box packed with vintage stamps and silver coins.',
      vi: 'Dọn dẹp tủ đồ cũ, bạn mở ra một chiếc hộp thiếc bị lãng quên chứa đầy tem cổ và đồng xu bạc.',
    },
    choices: [
      {
        id: 'auction',
        label: { en: 'Auction the collection to collectors', vi: 'Mang bộ sưu tập đi đấu giá' },
        outcomes: [
          {
            weight: 100,
            text: {
              en: 'Collectors bid fiercely for three rare stamps, netting a tidy sum!',
              vi: 'Giới sưu tầm tranh nhau trả giá cho ba con tem hiếm, mang về khoản tiền bất ngờ!',
            },
            effects: { cash: 6200, happiness: 12 },
          },
        ],
      },
      {
        id: 'gift_family',
        label: { en: 'Pass it down to your youngest relative', vi: 'Tặng lại làm kỷ vật cho cháu nhỏ trong nhà' },
        outcomes: [
          {
            weight: 100,
            text: {
              en: 'Their eyes lit up like treasure hunters—priceless joy.',
              vi: 'Đôi mắt đứa nhỏ sáng rực như tìm thấy kho báu—niềm vui vô giá.',
            },
            effects: { happiness: 15 },
          },
        ],
      },
    ],
  },

  // ===================== ADDITIONAL RICH VARIETY (FILLING OUT TO 65+) =====================
  {
    id: 'var_piano_busker',
    minAge: 16,
    maxAge: 65,
    category: 'viral',
    icon: 'activities',
    title: { en: 'Public Station Piano', vi: 'Cây Đàn Piano Công Cộng Ở Nhà Ga' },
    prompt: {
      en: 'A grand piano sits open in the concourse with commuters hurrying past.',
      vi: 'Một cây đàn piano đặt giữa sảnh ga tấp nập người qua lại.',
    },
    choices: [
      {
        id: 'play_piece',
        label: { en: 'Sit down and play an expressive ballad', vi: 'Ngồi xuống dạo một bản nhạc đầy cảm xúc' },
        outcomes: [
          {
            weight: 70,
            text: {
              en: 'Dozens of commuters stopped to listen, applaud, and tip in your hat!',
              vi: 'Hàng chục hành khách dừng chân lắng nghe, vỗ tay và gửi tặng tiền thưởng!',
            },
            effects: { cash: 185, happiness: 12, looks: 2 },
          },
          {
            weight: 30,
            text: {
              en: 'You hit three sour notes early and grinned awkwardly before bowing out.',
              vi: 'Bạn bấm nhầm mấy nốt đầu nên cười trừ đứng dậy nhường chỗ.',
            },
            effects: { happiness: -3 },
            feedbackCue: 'disappointed',
            disappointmentKind: 'fumbled_chance',
          },
        ],
      },
      {
        id: 'keep_walking',
        label: { en: 'Listen to another player as you walk by', vi: 'Lắng nghe người khác đàn trên đường đi' },
        outcomes: [
          {
            weight: 100,
            text: {
              en: 'The melody lifted your mood for the entire commute.',
              vi: 'Giai điệu êm ái giúp tâm trạng bạn thư thái suốt quãng đường.',
            },
            effects: { happiness: 4 },
          },
        ],
      },
    ],
  },
  {
    id: 'var_food_truck_pitch',
    minAge: 22,
    maxAge: 55,
    category: 'wealth',
    icon: 'occupation',
    title: { en: 'Banh Mi & Taco Pop-Up', vi: 'Hùn Vốn Xe Đồ Ăn Lưu Động' },
    prompt: {
      en: 'A chef friend invites you to co-fund a weekend fusion food cart near the night market ({usd:2000}).',
      vi: 'Một người bạn đầu bếp rủ bạn góp {usd:2000} mở xe đồ ăn fusion bán cuối tuần gần chợ đêm.',
    },
    choices: [
      {
        id: 'invest_cart',
        label: { en: 'Co-fund the cart ({usd:2000})', vi: 'Góp vốn {usd:2000} cùng bạn' },
        outcomes: [
          {
            weight: 60,
            text: {
              en: 'Lines wrapped around the block! You earned back double in two months.',
              vi: 'Khách xếp hàng dài dằng dặc! Bạn thu hồi gấp đôi vốn chỉ sau hai tháng.',
            },
            effects: { cash: 4400, happiness: 12 },
          },
          {
            weight: 40,
            text: {
              en: 'Rainy weekends hurt foot traffic and the cart shut down.',
              vi: 'Mưa bão liên miên cuối tuần khiến xe vắng khách và phải đóng cửa.',
            },
            effects: { cash: -1400, happiness: -7 },
          },
        ],
      },
      {
        id: 'taste_tester',
        label: { en: 'Be their free taste-tester instead', vi: 'Chỉ xin làm khách thử món miễn phí thôi' },
        outcomes: [
          {
            weight: 100,
            text: {
              en: 'Free crispy sandwiches and zero financial risk!',
              vi: 'Được ăn bánh mì giòn rụm miễn phí mà chẳng lo rủi ro tài chính!',
            },
            effects: { happiness: 6 },
          },
        ],
      },
    ],
  },
  {
    id: 'var_meditation_retreat',
    minAge: 20,
    maxAge: 80,
    category: 'health',
    icon: 'meditate',
    title: { en: 'Silent Mountain Retreat', vi: 'Khóa Thiền Tĩnh Tâm Trên Núi' },
    prompt: {
      en: 'You have an opportunity to spend four days without phones at a misty hillside sanctuary.',
      vi: 'Bạn có cơ hội dành bốn ngày hoàn toàn không điện thoại tại một thiền viện mờ sương trên đồi.',
    },
    choices: [
      {
        id: 'go_retreat',
        label: { en: 'Unplug completely for four days ({usd:240})', vi: 'Ngắt kết nối hoàn toàn bốn ngày ({usd:240})' },
        outcomes: [
          {
            weight: 100,
            text: {
              en: 'Your mind cleared like glass. Stress melted right off your shoulders.',
              vi: 'Tâm trí sáng trong như gương, mọi căng thẳng tan biến hoàn toàn.',
            },
            effects: { cash: -240, happiness: 14, health: 9, smarts: 3 },
          },
        ],
      },
      {
        id: 'stay_connected',
        label: { en: 'Stay in town—too many notifications to answer', vi: 'Ở lại thành phố vì còn quá nhiều việc phải trả lời' },
        outcomes: [
          {
            weight: 100,
            text: {
              en: 'Endless scrolling left your eyes dry by Sunday night.',
              vi: 'Lướt điện thoại suốt cuối tuần khiến mắt bạn mỏi nhừ.',
            },
            effects: { happiness: -3, health: -2 },
          },
        ],
      },
    ],
  },
  {
    id: 'var_karaoke_night',
    minAge: 18,
    maxAge: 65,
    category: 'viral',
    icon: 'nightlife',
    title: { en: 'Company Karaoke Showstopper', vi: 'Đại Chiến Karaoke Cuối Năm' },
    prompt: {
      en: 'Someone puts your name down for a high-note power ballad at the party.',
      vi: 'Ai đó vừa bấm sẵn tên bạn lên màn hình với một bản hit có nốt cao chót vót.',
    },
    choices: [
      {
        id: 'belt_it',
        label: { en: 'Grab the mic and belt every note!', vi: 'Cầm micro lên phiêu hết mình luôn!' },
        outcomes: [
          {
            weight: 70,
            text: {
              en: 'You nailed the chorus! Everyone cheered and dubbed you party legend.',
              vi: 'Bạn lên nốt cao mượt mà! Cả phòng hò reo phong bạn làm huyền thoại tiệc tùng.',
            },
            effects: { happiness: 12, looks: 2 },
            addFriend: true,
          },
          {
            weight: 30,
            text: {
              en: 'Off-key from start to finish, yet the room laughed with pure joy.',
              vi: 'Lệch tông từ đầu đến cuối nhưng cả phòng cười nghiêng ngả đầy vui vẻ.',
            },
            effects: { happiness: 5 },
          },
        ],
      },
    ],
  },
  {
    id: 'var_stray_rain_umbrella',
    minAge: 16,
    maxAge: 80,
    category: 'dilemma',
    icon: 'relationships',
    title: { en: 'Elder at the Crosswalk', vi: 'Cụ Già Qua Đường Dưới Mưa' },
    prompt: {
      en: 'An elderly pedestrian drops a heavy bag of oranges across a busy crosswalk right as the signal counts down.',
      vi: 'Một cụ già làm rơi túi cam lăn khắp vạch qua đường đúng lúc đèn xanh chỉ còn vài giây.',
    },
    choices: [
      {
        id: 'gather_oranges',
        label: { en: 'Rush out and gather every orange safely', vi: 'Chạy ra nhặt giúp cụ từng quả cam an toàn' },
        outcomes: [
          {
            weight: 100,
            text: {
              en: 'Drivers waited patiently and the elder blessed you with warm smiles and two sweet oranges.',
              vi: 'Các xe đều kiên nhẫn dừng chờ và cụ cảm ơn rối rít tặng bạn hai quả cam ngọt lịm.',
            },
            effects: { happiness: 11, health: 2 },
          },
        ],
      },
    ],
  },
  {
    id: 'var_speed_trap',
    minAge: 18,
    maxAge: 75,
    category: 'dilemma',
    icon: 'vehicles',
    title: { en: 'Flashing Sirens Behind You', vi: 'Tiếng Còi Giao Thông Phía Sau' },
    prompt: {
      en: 'You drifted 15 km/h above the limit on an open boulevard and traffic police wave you over.',
      vi: 'Bạn lỡ chạy quá tốc độ 15 km/h trên đại lộ vắng và cảnh sát giao thông ra hiệu dừng xe.',
    },
    choices: [
      {
        id: 'polite_ticket',
        label: { en: 'Accept responsibility politely ({usd:160} fine)', vi: 'Nhận lỗi lịch sự và nộp phạt theo quy định ({usd:160})' },
        outcomes: [
          {
            weight: 100,
            text: {
              en: 'Clean interaction—you drove calmly home.',
              vi: 'Làm việc đúng quy trình—bạn chạy xe điềm đạm hơn hẳn.',
            },
            effects: { cash: -160, happiness: -4 },
          },
        ],
      },
      {
        id: 'bribe_try',
        label: { en: 'Try to slip cash quietly', vi: 'Thử kẹp tiền xin bỏ qua' },
        outcomes: [
          {
            weight: 25,
            text: {
              en: 'You got off with a stern warning, though your hands shook.',
              vi: 'Bạn thoát phạt biên bản nhưng tim đập chân run.',
            },
            effects: { cash: -80, happiness: -3 },
          },
          {
            weight: 75,
            text: {
              en: 'Bodycam was rolling! Bribery charge doubled your trouble.',
              vi: 'Camera giám sát đang quay! Tội đưa hối lộ khiến bạn bị phạt nặng gấp bội.',
            },
            effects: { cash: -1200, happiness: -16 },
            addPrisonYears: 1,
          },
        ],
      },
    ],
  },
  {
    id: 'var_book_club',
    minAge: 18,
    maxAge: 90,
    category: 'health',
    icon: 'library',
    title: { en: 'Sunday Book Salon', vi: 'Câu Lạc Bộ Sách Chủ Nhật' },
    prompt: {
      en: 'A cozy indie bookstore invites locals to debate classic philosophy over pour-over coffee.',
      vi: 'Một hiệu sách nhỏ ấm cúng mời mọi người tới thảo luận về triết học và văn học bên ly cà phê.',
    },
    choices: [
      {
        id: 'attend_salon',
        label: { en: 'Attend and share your perspective', vi: 'Tham gia và chia sẻ góc nhìn của bạn' },
        outcomes: [
          {
            weight: 100,
            text: {
              en: 'You sharpened your thinking and left with a thoughtful new friend.',
              vi: 'Bạn mở mang thêm nhiều góc nhìn sâu sắc và kết thân với một người bạn mới.',
            },
            effects: { smarts: 7, happiness: 8, cash: -15 },
            addFriend: true,
          },
        ],
      },
    ],
  },
  {
    id: 'var_hackathon',
    minAge: 17,
    maxAge: 42,
    category: 'career',
    icon: 'education',
    title: { en: '48-Hour City Hackathon', vi: 'Cuộc Thi Hackathon 48 Giờ' },
    prompt: {
      en: 'Teams around the city are building transit-improvement prototypes for a {usd:5000} grand prize.',
      vi: 'Các đội khắp thành phố đang tranh tài 48 giờ xây dựng giải pháp giao thông thông minh tranh giải {usd:5000}.',
    },
    choices: [
      {
        id: 'build_proto',
        label: { en: 'Team up and build an ambitious live demo', vi: 'Lập đội và dựng sản phẩm chạy thử ngay' },
        outcomes: [
          {
            weight: 50,
            text: {
              en: 'Your team swept Best Product and split the {usd:5000} prize!',
              vi: 'Đội bạn giành giải Xuất sắc nhất và chia nhau phần thưởng {usd:5000}!',
            },
            effects: { cash: 2500, smarts: 8, happiness: 14, health: -3 },
          },
          {
            weight: 50,
            text: {
              en: 'The demo crashed on stage, yet recruiters loved your grit.',
              vi: 'Bản demo gặp lỗi ngay trên sân khấu, nhưng nhà tuyển dụng rất ấn tượng với tinh thần của bạn.',
            },
            effects: { smarts: 5, health: -3, happiness: 2 },
          },
        ],
      },
    ],
  },
  {
    id: 'var_dental_whitening',
    minAge: 18,
    maxAge: 65,
    category: 'health',
    icon: 'surgery',
    title: { en: 'Smile Glow-Up Offer', vi: 'Ưu Đãi Chăm Sóc Nụ Cười' },
    prompt: {
      en: 'A reputable dental studio offers a safe enamel-care whitening package for {usd:260}.',
      vi: 'Phòng khám nha khoa uy tín có gói làm sáng men răng an toàn với giá {usd:260}.',
    },
    choices: [
      {
        id: 'whiten',
        label: { en: 'Book the session ({usd:260})', vi: 'Đặt lịch chăm sóc răng ({usd:260})' },
        outcomes: [
          {
            weight: 100,
            text: {
              en: 'Your bright smile lit up every photo for months.',
              vi: 'Nụ cười rạng rỡ giúp bạn tự tin hẳn trong mọi khung hình.',
            },
            effects: { cash: -260, looks: 8, happiness: 6 },
          },
        ],
      },
      {
        id: 'skip_whiten',
        label: { en: 'Stick to regular brushing and flossing', vi: 'Cứ đánh răng và dùng chỉ nha khoa đều đặn là đủ' },
        outcomes: [
          {
            weight: 100,
            text: {
              en: 'Healthy habits kept your smile natural and your wallet intact.',
              vi: 'Thói quen vệ sinh đều đặn giữ răng chắc khỏe và ví tiền nguyên vẹn.',
            },
            effects: { health: 2 },
          },
        ],
      },
    ],
  },
  {
    id: 'var_charity_concert',
    minAge: 18,
    maxAge: 70,
    category: 'dilemma',
    icon: 'nightlife',
    title: { en: 'VIP Backstage Pass', vi: 'Tấm Vé Hậu Trường VIP' },
    prompt: {
      en: 'A friend hands you an extra VIP backstage wristband right before the encore.',
      vi: 'Một người bạn đưa cho bạn chiếc vòng tay vào khu vực hậu trường VIP ngay trước phần biểu diễn cuối.',
    },
    choices: [
      {
        id: 'go_backstage',
        label: { en: 'Head backstage and mingle with the crew', vi: 'Vào hậu trường giao lưu cùng ban nhạc' },
        outcomes: [
          {
            weight: 100,
            text: {
              en: 'You snapped selfies with the lead guitarist and made unforgettable memories!',
              vi: 'Bạn chụp ảnh kỷ niệm cùng nghệ sĩ chính và có một đêm đáng nhớ!',
            },
            effects: { happiness: 12, looks: 2 },
          },
        ],
      },
    ],
  },
  {
    id: 'var_bike_commute',
    minAge: 15,
    maxAge: 65,
    category: 'health',
    icon: 'gym',
    title: { en: 'Bike-to-Work Challenge', vi: 'Thử Thách Đạp Xe Đi Làm' },
    prompt: {
      en: 'Your neighborhood launches a clean-air challenge rewarding people who commute by bicycle.',
      vi: 'Khu phố phát động tuần lễ không khí sạch, khuyến khích mọi người đạp xe đi học và đi làm.',
    },
    choices: [
      {
        id: 'pedal',
        label: { en: 'Pedal every day this season', vi: 'Đạp xe suốt mùa nắng đẹp này' },
        outcomes: [
          {
            weight: 100,
            text: {
              en: 'You saved on fuel, shed stress, and boosted lung capacity!',
              vi: 'Vừa tiết kiệm tiền xăng, vừa giảm căng thẳng và tăng sức bền hô hấp!',
            },
            effects: { health: 9, happiness: 7, cash: 140 },
          },
        ],
      },
    ],
  },
  {
    id: 'var_lost_ring',
    minAge: 18,
    maxAge: 85,
    category: 'dilemma',
    eventTone: 'ordinary',
    icon: 'ring',
    title: { en: 'Diamond Ring in the Park', vi: 'Chiếc Nhẫn Kim Cương Ở Công Viên' },
    prompt: {
      en: 'Glinting near a park bench, you pick up a delicate diamond engagement ring.',
      vi: 'Lấp lánh dưới chân ghế đá công viên, bạn nhặt được một chiếc nhẫn đính hôn gắn kim cương.',
    },
    choices: [
      {
        id: 'post_lost_found',
        label: { en: 'Post in local community groups to verify the rightful owner', vi: 'Đăng tin tìm chủ nhân đúng mô tả khắc bên trong nhẫn' },
        outcomes: [
          {
            weight: 100,
            text: {
              en: 'A panicked fiancé verified the engraving and rewarded you warmly!',
              vi: 'Chàng trai hớt hải đọc đúng dòng chữ khắc trong lòng nhẫn và gửi quà cảm ơn hậu hĩnh!',
            },
            effects: { cash: 650, happiness: 14 },
          },
        ],
      },
      {
        id: 'pawn_ring',
        label: { en: 'Quietly take it to a pawn shop', vi: 'Lén mang ra tiệm cầm đồ bán lấy tiền' },
        outcomes: [
          {
            weight: 50,
            text: {
              en: 'You pocketed {usd:1800}, though guilt followed you past that bench.',
              vi: 'Bạn bán được {usd:1800}, nhưng lần nào đi qua chiếc ghế đá cũng thấy cắn rứt.',
            },
            effects: { cash: 1800, happiness: -9 },
          },
          {
            weight: 50,
            text: {
              en: 'The serial number was registered as lost property! Police cited you.',
              vi: 'Mã số trên nhẫn đã được báo mất! Cảnh sát mời bạn lên làm việc.',
            },
            effects: { happiness: -16, cash: -600 },
            addPrisonYears: 1,
          },
        ],
      },
    ],
  },
  {
    id: 'var_sleep_clinic',
    minAge: 25,
    maxAge: 85,
    category: 'health',
    icon: 'healthMind',
    title: { en: 'Midnight Insomnia Streak', vi: 'Chuỗi Ngày Mất Ngủ Triền Miên' },
    prompt: {
      en: 'You have been staring at the ceiling until 2 AM for two weeks straight.',
      vi: 'Suốt hai tuần liền, đêm nào bạn cũng trằn trọc nhìn trần nhà đến tận 2 giờ sáng.',
    },
    choices: [
      {
        id: 'sleep_hygiene',
        label: { en: 'Ban screens before bed and drink chamomile tea', vi: 'Bỏ điện thoại trước khi ngủ và uống trà hoa cúc' },
        outcomes: [
          {
            weight: 100,
            text: {
              en: 'Deep REM sleep returned within days, lifting your mood and focus.',
              vi: 'Giấc ngủ sâu quay trở lại chỉ sau vài ngày, giúp tinh thần minh mẫn hẳn.',
            },
            effects: { health: 8, happiness: 8, smarts: 3 },
          },
        ],
      },
    ],
  },
  {
    id: 'var_neighborhood_cookoff',
    minAge: 18,
    maxAge: 85,
    category: 'dilemma',
    icon: 'activities',
    title: { en: 'Street Block Cook-Off', vi: 'Hội Thi Nấu Ăn Khu Phố' },
    prompt: {
      en: 'Your street is hosting a friendly weekend cook-off with a {usd:400} golden ladle prize.',
      vi: 'Khu phố tổ chức hội thi nấu ăn cuối tuần với giải thưởng chiếc muôi vàng trị giá {usd:400}.',
    },
    choices: [
      {
        id: 'enter_dish',
        label: { en: 'Enter your signature slow-braised dish', vi: 'Dự thi bằng món kho gia truyền tâm đắc' },
        outcomes: [
          {
            weight: 60,
            text: {
              en: 'Judges went back for thirds! First place is yours.',
              vi: 'Ban giám khảo ăn liền ba bát! Giải Nhất gọi tên bạn.',
            },
            effects: { cash: 400, happiness: 12 },
          },
          {
            weight: 40,
            text: {
              en: 'A touch too salty, yet everyone finished the pot smiling.',
              vi: 'Hơi mặn một xíu nhưng hàng xóm vẫn ăn sạch nồi đầy vui vẻ.',
            },
            effects: { happiness: 5, cash: -35 },
          },
        ],
      },
    ],
  },
  {
    id: 'var_skill_workshop',
    minAge: 18,
    maxAge: 70,
    category: 'career',
    icon: 'education',
    title: { en: 'Public Speaking Bootcamp', vi: 'Khóa Huấn Luyện Thuyết Trình' },
    prompt: {
      en: 'A weekend public speaking workshop promises to cure stage fright for {usd:190}.',
      vi: 'Một khóa học thuyết trình cuối tuần giúp xóa tan nỗi sợ đám đông với học phí {usd:190}.',
    },
    choices: [
      {
        id: 'join_bootcamp',
        label: { en: 'Enroll and deliver three practice speeches ({usd:190})', vi: 'Đăng ký học và luyện nói trước đám đông ({usd:190})' },
        outcomes: [
          {
            weight: 100,
            text: {
              en: 'Your voice steadied and your executive presence sharpened noticeably.',
              vi: 'Giọng nói của bạn vang ấm, tự tin và cuốn hút hơn hẳn.',
            },
            effects: { cash: -190, smarts: 7, looks: 3, happiness: 6 },
          },
        ],
      },
    ],
  },
  {
    id: 'var_flash_flood_help',
    minAge: 20,
    maxAge: 75,
    category: 'dilemma',
    icon: 'realestate',
    title: { en: 'Roof Leak During Monsoon', vi: 'Mái Nhà Dột Giữa Mùa Mưa' },
    prompt: {
      en: 'Heavy monsoon rain found a hairline crack above your bedroom ceiling.',
      vi: 'Trận mưa lớn kéo dài làm nước bắt đầu rỉ qua khe nứt trên trần phòng ngủ.',
    },
    choices: [
      {
        id: 'seal_pro',
        label: { en: 'Hire waterproof contractors right away ({usd:380})', vi: 'Thuê thợ chống thấm xử lý triệt để ngay ({usd:380})' },
        outcomes: [
          {
            weight: 100,
            text: {
              en: 'Sealed tight! Dry, cozy, and mold-free.',
              vi: 'Chống thấm kín mít! Nhà cửa khô ráo, sạch sẽ không lo ẩm mốc.',
            },
            effects: { cash: -380, health: 3, happiness: 4 },
          },
        ],
      },
      {
        id: 'bucket_it',
        label: { en: 'Put a plastic bucket underneath and wait', vi: 'Đặt tạm cái xô hứng nước chờ hết mùa mưa' },
        outcomes: [
          {
            weight: 100,
            text: {
              en: 'Damp plaster collapsed two weeks later—costing {usd:1100} to repair.',
              vi: 'Mảng vữa ngấm nước sập xuống hai tuần sau—tốn tận {usd:1100} để sửa lại.',
            },
            effects: { cash: -1100, happiness: -9, health: -3 },
          },
        ],
      },
    ],
  },
  {
    id: 'var_vintage_camera',
    minAge: 16,
    maxAge: 75,
    category: 'dilemma',
    icon: 'activities',
    title: { en: 'Film Photography Walk', vi: 'Dạo Phố Chụp Ảnh Phim' },
    prompt: {
      en: 'A friend lends you a classic 35mm film camera with one fresh roll of 36 exposures.',
      vi: 'Một người bạn cho bạn mượn chiếc máy ảnh phim 35mm cổ điển kèm một cuộn phim 36 kiểu.',
    },
    choices: [
      {
        id: 'shoot_roll',
        label: { en: 'Spend Sunday capturing candid street portraits', vi: 'Dành Chủ nhật dạo phố ghi lại khoảnh khắc đời thường' },
        outcomes: [
          {
            weight: 100,
            text: {
              en: 'Several frames came back breathtaking—creative soul nourished!',
              vi: 'Vài tấm ảnh rửa ra đẹp xuất thần—tâm hồn nghệ sĩ được nuôi dưỡng trọn vẹn!',
            },
            effects: { happiness: 10, smarts: 3, cash: -25 },
          },
        ],
      },
    ],
  },
  {
    id: 'var_blood_donation',
    minAge: 18,
    maxAge: 62,
    category: 'health',
    icon: 'doctor',
    title: { en: 'Mobile Blood Drive', vi: 'Ngày Hội Hiến Máu Nhân Đạo' },
    prompt: {
      en: 'A mobile blood donation bus parks outside your office plaza.',
      vi: 'Xe hiến máu nhân đạo đỗ ngay trước quảng trường nơi bạn đi qua.',
    },
    choices: [
      {
        id: 'donate_blood',
        label: { en: 'Roll up your sleeve and donate', vi: 'Xắn tay áo lên tham gia hiến máu' },
        outcomes: [
          {
            weight: 100,
            text: {
              en: 'You received orange juice, a thank-you badge, and deep pride knowing you helped save lives.',
              vi: 'Bạn nhận hộp sữa, giấy chứng nhận và niềm tự hào vì đã góp phần cứu người.',
            },
            effects: { happiness: 11, health: 2 },
          },
        ],
      },
    ],
  },
  {
    id: 'var_neighbor_cat_sit',
    minAge: 14,
    maxAge: 85,
    category: 'wealth',
    icon: 'pet',
    title: { en: 'Weekend Pet-Sitting Gig', vi: 'Nhận Trông Thú Cưng Cuối Tuần' },
    prompt: {
      en: 'Neighbors flying out for a wedding offer {usd:180} if you feed and walk their corgi for three days.',
      vi: 'Hàng xóm đi ăn cưới xa đề nghị trả {usd:180} nhờ bạn cho ăn và dắt bé Corgi đi dạo ba ngày.',
    },
    choices: [
      {
        id: 'watch_corgi',
        label: { en: 'Say yes to corgi duty!', vi: 'Nhận lời trông bé Corgi ngay!' },
        outcomes: [
          {
            weight: 100,
            text: {
              en: 'Best weekend job ever—tail wags, fresh park air, and {usd:180} richer!',
              vi: 'Công việc cuối tuần tuyệt nhất quả đất—vừa được nựng cún, đi dạo công viên lại có thêm {usd:180}!',
            },
            effects: { cash: 180, happiness: 9, health: 3 },
          },
        ],
      },
    ],
  },
  {
    id: 'var_stock_rumor',
    minAge: 22,
    maxAge: 70,
    category: 'wealth',
    icon: 'investments',
    title: { en: 'Whispered Insider Tip', vi: 'Tin Đồn Nội Bộ Trên Bàn Tiệc' },
    prompt: {
      en: 'At a dinner party, an acquaintance hints that a local tech supplier is about to announce a merger.',
      vi: 'Trên bàn tiệc, một người quen úp mở rằng một công ty công nghệ sắp công bố thương vụ sáp nhập lớn.',
    },
    choices: [
      {
        id: 'buy_rumor',
        label: { en: 'Speculate with {usd:3000}', vi: 'Đánh cược {usd:3000} theo tin đồn' },
        outcomes: [
          {
            weight: 45,
            text: {
              en: 'The deal closed and the stock jumped 80%!',
              vi: 'Thương vụ thành công và cổ phiếu tăng vọt 80%!',
            },
            effects: { cash: 2400, happiness: 10 },
          },
          {
            weight: 55,
            text: {
              en: 'The rumor was false—earnings missed and shares plunged.',
              vi: 'Tin đồn thất thiệt—báo cáo lỗ khiến cổ phiếu lao dốc không phanh.',
            },
            effects: { cash: -1800, happiness: -9 },
          },
        ],
      },
      {
        id: 'ignore_rumor',
        label: { en: 'Stay clear of shady tips', vi: 'Tránh xa các tin đồn thiếu kiểm chứng' },
        outcomes: [
          {
            weight: 100,
            text: {
              en: 'Peace of mind and clean compliance.',
              vi: 'An tâm tuyệt đối và giữ vững kỷ luật tài chính.',
            },
            effects: { smarts: 4 },
          },
        ],
      },
    ],
  },
  {
    id: 'var_mystery_package',
    minAge: 18,
    maxAge: 85,
    category: 'dilemma',
    icon: 'assets',
    title: { en: 'Misdelivered Gourmet Hamper', vi: 'Giỏ Quà Giao Nhầm Địa Chỉ' },
    prompt: {
      en: 'A luxury basket of imported chocolates and tea was mistakenly left on your doorstep for apartment 4B (you are 4A).',
      vi: 'Một giỏ quà cao cấp gồm socola và trà thượng hạng bị shipper giao nhầm trước cửa nhà bạn (địa chỉ đúng là phòng bên cạnh).',
    },
    choices: [
      {
        id: 'walk_next_door',
        label: { en: 'Carry it over to apartment 4B', vi: 'Mang sang trả tận tay hàng xóm phòng bên' },
        outcomes: [
          {
            weight: 100,
            text: {
              en: 'Your neighbor insisted you keep half the truffles and became a warm ally!',
              vi: 'Hàng xóm cảm kích chia ngay cho bạn một nửa hộp socola và trở nên rất thân thiết!',
            },
            effects: { happiness: 9 },
            addFriend: true,
          },
        ],
      },
    ],
  },
  {
    id: 'var_flu_season',
    minAge: 10,
    maxAge: 95,
    category: 'health',
    icon: 'doctor',
    title: { en: 'Seasonal Flu Wave', vi: 'Đợt Cúm Mùa Lan Rộng' },
    prompt: {
      en: 'Everyone around town seems to be sneezing this winter.',
      vi: 'Mùa lạnh năm nay đi đâu cũng thấy mọi người sụt sùi cảm cúm.',
    },
    choices: [
      {
        id: 'flu_shot',
        label: { en: 'Get a seasonal flu shot and stock up on ginger tea ({usd:35})', vi: 'Đi tiêm phòng cúm và uống trà gừng giữ ấm ({usd:35})' },
        outcomes: [
          {
            weight: 100,
            text: {
              en: 'You sailed through winter without a single fever!',
              vi: 'Bạn vượt qua cả mùa đông khỏe mạnh không hề sốt một ngày nào!',
            },
            effects: { cash: -35, health: 6, happiness: 3 },
          },
        ],
      },
      {
        id: 'tough_out',
        label: { en: 'Skip the shot and hope for the best', vi: 'Thôi khỏi tiêm, hy vọng sức đề kháng tự lo' },
        outcomes: [
          {
            weight: 60,
            text: {
              en: 'Caught a rough week-long flu with soup and tissues.',
              vi: 'Bạn dính cúm nằm bẹp mất một tuần với cháo nóng và khăn giấy.',
            },
            effects: { health: -8, happiness: -6 },
          },
          {
            weight: 40,
            text: {
              en: 'Your immune system held strong!',
              vi: 'Hệ miễn dịch của bạn trụ vững ngoạn mục!',
            },
            effects: { health: 2 },
          },
        ],
      },
    ],
  },
  {
    id: 'var_piano_duet_child',
    minAge: 30,
    maxAge: 75,
    category: 'dilemma',
    icon: 'relationships',
    title: { en: 'Rainy Board Game Marathon', vi: 'Cuối Tuần Chơi Cờ Tỷ Phú Dưới Mưa' },
    prompt: {
      en: 'A thunderstorm knocks out Wi-Fi across the neighborhood on Sunday afternoon.',
      vi: 'Cơn dông chiều Chủ nhật làm mất kết nối Wi-Fi khắp cả khu phố.',
    },
    choices: [
      {
        id: 'board_games',
        label: { en: 'Light candles and host a board game marathon', vi: 'Thắp nến lên và rủ mọi người chơi cờ tỷ phú' },
        outcomes: [
          {
            weight: 100,
            text: {
              en: 'Zero screens, playful rivalries, and hours of genuine laughter.',
              vi: 'Không màn hình điện thoại, chỉ có tiếng cười rộn rã suốt cả buổi chiều.',
            },
            effects: { happiness: 11, smarts: 2 },
          },
        ],
      },
    ],
  },
  {
    id: 'var_unexpected_bonus',
    minAge: 21,
    maxAge: 62,
    category: 'career',
    icon: 'occupation',
    requiresJob: true,
    title: { en: 'Client Appreciation Award', vi: 'Thưởng Tri Ân Từ Khách Hàng Lớn' },
    prompt: {
      en: 'A major client wrote directly to your CEO praising your calm problem-solving.',
      vi: 'Một khách hàng lớn vừa gửi thư trực tiếp cho tổng giám đốc khen ngợi sự tận tâm của bạn.',
    },
    choices: [
      {
        id: 'celebrate_team',
        label: { en: 'Accept the spot bonus and share snacks with your team', vi: 'Nhận thưởng nóng và khao trà sữa cả nhóm' },
        outcomes: [
          {
            weight: 100,
            text: {
              en: 'You pocketed {usd:1200} net and became everyone’s favorite colleague!',
              vi: 'Bạn bỏ túi {usd:1200} tiền thưởng và được cả phòng quý mến hết mực!',
            },
            effects: { cash: 1200, happiness: 12 },
          },
        ],
      },
    ],
  },
  {
    id: 'var_gym_pr',
    minAge: 16,
    maxAge: 68,
    category: 'health',
    icon: 'gym',
    title: { en: 'Personal Record Attempt', vi: 'Thử Thách Phá Kỷ Lục Cá Nhân' },
    prompt: {
      en: 'At the gym, you feel strong enough to attempt a new personal record lift.',
      vi: 'Tại phòng tập hôm nay, bạn thấy cơ thể sung sức muốn thử mức tạ kỷ lục mới.',
    },
    choices: [
      {
        id: 'ask_spotter',
        label: { en: 'Ask a trainer to spot you and focus on form', vi: 'Nhờ huấn luyện viên hỗ trợ giữ kỹ thuật chuẩn' },
        outcomes: [
          {
            weight: 90,
            text: {
              en: 'Clean lift! New PR unlocked safely.',
              vi: 'Nâng tạ chuẩn xác! Phá kỷ lục cá nhân an toàn tuyệt đối.',
            },
            effects: { health: 7, looks: 5, happiness: 8 },
          },
          {
            weight: 10,
            text: {
              en: 'Mild shoulder soreness reminded you to warm up longer.',
              vi: 'Hơi mỏi vai nhẹ nhắc bạn lần sau nhớ khởi động kỹ hơn.',
            },
            effects: { health: -2, happiness: 2 },
          },
        ],
      },
      {
        id: 'ego_lift',
        label: { en: 'Load extra plates without a spotter', vi: 'Lắp thêm tạ nặng tự đẩy một mình' },
        outcomes: [
          {
            weight: 30,
            text: {
              en: 'Pulled it off, though your lower back protested loudly.',
              vi: 'Đẩy qua được nhưng lưng dưới ê ẩm suốt mấy ngày.',
            },
            effects: { looks: 4, health: -4 },
          },
          {
            weight: 70,
            text: {
              en: 'Tweaked your lower back—two weeks on the couch with ice.',
              vi: 'Căng cơ lưng dưới—nằm nghỉ chườm đá mất hai tuần.',
            },
            effects: { health: -11, happiness: -8 },
          },
        ],
      },
    ],
  },
  {
    id: 'var_language_exchange',
    minAge: 16,
    maxAge: 75,
    category: 'school',
    icon: 'library',
    title: { en: 'Bilingual Coffee Meetup', vi: 'Buổi Giao Lưu Ngôn Ngữ Cuối Tuần' },
    prompt: {
      en: 'Travelers and locals gather downtown to practice English and Vietnamese over iced coffee.',
      vi: 'Du khách quốc tế và người bản địa tụ họp tại quán cà phê trung tâm để giao lưu tiếng Anh và tiếng Việt.',
    },
    choices: [
      {
        id: 'join_meetup',
        label: { en: 'Pull up a chair and join the conversation', vi: 'Kéo ghế ngồi xuống trò chuyện ngay' },
        outcomes: [
          {
            weight: 100,
            text: {
              en: 'Your fluency jumped and you made a cross-cultural friend!',
              vi: 'Khả năng ngoại ngữ tiến bộ hẳn và bạn có thêm một người bạn quốc tế!',
            },
            effects: { smarts: 6, happiness: 9, cash: -10 },
            addFriend: true,
          },
        ],
      },
    ],
  },
  {
    id: 'var_street_portrait',
    minAge: 16,
    maxAge: 75,
    category: 'dilemma',
    icon: 'activities',
    title: { en: 'Charcoal Street Artist', vi: 'Họa Sĩ Vẽ Chân Dung Phố Đi Bộ' },
    prompt: {
      en: 'A skilled portrait artist along the walking street offers to sketch you in charcoal for {usd:30}.',
      vi: 'Một họa sĩ tài hoa trên phố đi bộ ngỏ lời ký họa chân dung bằng bút than cho bạn với giá {usd:30}.',
    },
    choices: [
      {
        id: 'sit_portrait',
        label: { en: 'Sit for 15 minutes ({usd:30})', vi: 'Ngồi làm mẫu 15 phút ({usd:30})' },
        outcomes: [
          {
            weight: 100,
            text: {
              en: 'The likeness was uncanny—everyone complimented the framed sketch!',
              vi: 'Bức ký họa có thần thái y hệt—ai nhìn thấy cũng trầm trồ khen ngợi!',
            },
            effects: { cash: -30, happiness: 8, looks: 2 },
          },
        ],
      },
    ],
  },
  {
    id: 'var_rainy_bookstore',
    minAge: 12,
    maxAge: 88,
    category: 'school',
    icon: 'library',
    title: { en: 'Hidden Secondhand Bookshop', vi: 'Tiệm Sách Cũ Trong Con Hẻm Nhỏ' },
    prompt: {
      en: 'Ducking out of the rain, you stumble into a narrow alley bookshop smelling of cedar and old paper.',
      vi: 'Chạy trú mưa, bạn tình cờ lạc vào một hiệu sách cũ thơm mùi gỗ tuyết tùng và giấy ngả màu.',
    },
    choices: [
      {
        id: 'buy_books',
        label: { en: 'Pick up two intriguing paperbacks ({usd:22})', vi: 'Chọn mua hai cuốn sách hay ({usd:22})' },
        outcomes: [
          {
            weight: 100,
            text: {
              en: 'Inside one book, you found an encouraging handwritten note from a previous reader.',
              vi: 'Kẹp giữa trang sách là một mẩu giấy nhắn đầy động lực từ người đọc trước.',
            },
            effects: { cash: -22, smarts: 6, happiness: 8 },
          },
        ],
      },
    ],
  },
  {
    id: 'var_sunset_hike',
    minAge: 14,
    maxAge: 80,
    category: 'health',
    icon: 'vacation',
    title: { en: 'Golden Hour Ridge Trail', vi: 'Chinh Phục Đỉnh Đồi Hoàng Hôn' },
    prompt: {
      en: 'Friends invite you on an impromptu late-afternoon hike up the coastal ridge.',
      vi: 'Nhóm bạn rủ bạn leo lên đỉnh đồi ven biển đón ánh hoàng hôn.',
    },
    choices: [
      {
        id: 'hike_up',
        label: { en: 'Climb to the summit', vi: 'Leo thẳng lên đỉnh đồi' },
        outcomes: [
          {
            weight: 100,
            text: {
              en: 'Watching the crimson sun dip into the sea refreshed your soul completely.',
              vi: 'Khoảnh khắc mặt trời đỏ rực lặn xuống biển khiến tâm hồn bạn nhẹ bẫng.',
            },
            effects: { health: 6, happiness: 10 },
          },
        ],
      },
    ],
  },
  {
    id: 'var_neighbor_piano',
    minAge: 18,
    maxAge: 85,
    category: 'dilemma',
    icon: 'relationships',
    title: { en: 'Midnight Violin Neighbor', vi: 'Hàng Xóm Kéo Đàn Lúc Nửa Đêm' },
    prompt: {
      en: 'Your upstairs neighbor has been practicing scales at 11:30 PM all week.',
      vi: 'Hàng xóm tầng trên cứ 11 giờ rưỡi đêm lại lôi đàn ra kéo suốt cả tuần nay.',
    },
    choices: [
      {
        id: 'friendly_note',
        label: { en: 'Leave a friendly note asking for quiet after 10 PM', vi: 'Gửi mẩu giấy lịch sự xin giữ yên tĩnh sau 10 giờ tối' },
        outcomes: [
          {
            weight: 100,
            text: {
              en: 'They apologized with homemade pastries and switched to daytime practice!',
              vi: 'Họ xin lỗi kèm hộp bánh tự làm và chuyển sang tập đàn vào ban ngày!',
            },
            effects: { happiness: 8, health: 4 },
          },
        ],
      },
      {
        id: 'bang_ceiling',
        label: { en: 'Bang a broomstick against the ceiling', vi: 'Lấy cán chổi gõ rầm rầm lên trần nhà' },
        outcomes: [
          {
            weight: 100,
            text: {
              en: 'They played louder out of spite and nobody slept well.',
              vi: 'Họ tức mình kéo đàn to hơn khiến cả hai nhà đều mất ngủ.',
            },
            effects: { happiness: -8, health: -4 },
          },
        ],
      },
    ],
  },
  {
    id: 'var_unexpected_refund',
    minAge: 18,
    maxAge: 85,
    category: 'wealth',
    icon: 'assets',
    title: { en: 'Forgotten Winter Coat Pocket', vi: 'Chiếc Áo Khoác Mùa Đông Năm Ngoái' },
    prompt: {
      en: 'Pulling out a coat from the back of the closet, your fingers brush crisp folded bills in the lining.',
      vi: 'Lôi chiếc áo khoác cũ từ sâu trong tủ ra mặc, tay bạn chạm trúng một xấp tiền gấp gọn trong túi áo.',
    },
    choices: [
      {
        id: 'keep_find',
        label: { en: 'Celebrate past-you’s accidental savings!', vi: 'Ăn mừng khoản "tiết kiệm ngoài ý muốn" của chính mình!' },
        outcomes: [
          {
            weight: 100,
            text: {
              en: 'Finding {usd:140} in your own coat pocket never gets old.',
              vi: 'Cảm giác tự nhặt được {usd:140} trong túi áo mình lúc nào cũng sướng rơn.',
            },
            effects: { cash: 140, happiness: 9 },
          },
        ],
      },
    ],
  },
  {
    id: 'var_school_scholarship_quiz',
    minAge: 15,
    maxAge: 21,
    category: 'school',
    icon: 'education',
    requiresInSchool: true,
    title: { en: 'Surprise Academic Olympiad', vi: 'Kỳ Thi Học Sinh Giỏi Bất Ngờ' },
    prompt: {
      en: 'Your advisor nominates you on short notice for a regional academic quiz bowl.',
      vi: 'Thầy cố vấn bất ngờ đề cử bạn tham gia đội tuyển thi đấu kiến thức liên trường.',
    },
    choices: [
      {
        id: 'compete_quiz',
        label: { en: 'Accept the challenge and cram smartly', vi: 'Nhận lời thử sức và ôn tập trọng tâm' },
        outcomes: [
          {
            weight: 70,
            text: {
              en: 'You buzzed in on the tie-breaker and won a {usd:600} academic stipend!',
              vi: 'Bạn bấm chuông chính xác ở câu phụ quyết định và giành học bổng {usd:600}!',
            },
            effects: { cash: 600, smarts: 9, happiness: 11 },
          },
          {
            weight: 30,
            text: {
              en: 'Tough competition, yet you gained sharp analytical confidence.',
              vi: 'Đối thủ rất mạnh, nhưng bạn rèn được bản lĩnh thi đấu vững vàng.',
            },
            effects: { smarts: 5, happiness: 2 },
          },
        ],
      },
    ],
  },
  {
    id: 'var_gym_smoothie',
    minAge: 16,
    maxAge: 65,
    category: 'health',
    icon: 'healthMind',
    title: { en: 'Green Detox Challenge', vi: 'Thử Thách 14 Ngày Nước Ép Xanh' },
    prompt: {
      en: 'You decide whether to swap sugary afternoon sodas for fresh fruit & greens for two weeks.',
      vi: 'Bạn cân nhắc đổi thói quen uống nước ngọt buổi chiều sang nước ép rau củ tươi trong hai tuần.',
    },
    choices: [
      {
        id: 'go_green',
        label: { en: 'Make the two-week healthy swap ({usd:30})', vi: 'Thay đổi thói quen suốt hai tuần ({usd:30})' },
        outcomes: [
          {
            weight: 100,
            text: {
              en: 'Afternoon energy crashes vanished and your skin cleared up!',
              vi: 'Không còn buồn ngủ buổi chiều và làn da trông tươi tắn hẳn ra!',
            },
            effects: { cash: -30, health: 8, looks: 5, happiness: 4 },
          },
        ],
      },
    ],
  },
  {
    id: 'var_midnight_astronomy',
    minAge: 8,
    maxAge: 95,
    category: 'dilemma',
    icon: 'activities',
    title: { en: 'Perseid Meteor Shower', vi: 'Đêm Mưa Sao Băng Rực Rỡ' },
    prompt: {
      en: 'Clear skies tonight promise the brightest meteor shower of the decade around 1 AM.',
      vi: 'Bầu trời đêm nay quang đãng hứa hẹn trận mưa sao băng đẹp nhất thập kỷ vào lúc 1 giờ sáng.',
    },
    choices: [
      {
        id: 'stargaze',
        label: { en: 'Climb to the rooftop with a blanket', vi: 'Mang chăn lên sân thượng ngắm sao trời' },
        outcomes: [
          {
            weight: 100,
            text: {
              en: 'You counted seventeen shooting stars streaking across the Milky Way.',
              vi: 'Bạn đếm được mười bảy vệt sao băng rực sáng vắt ngang dải Ngân Hà.',
            },
            effects: { happiness: 11, smarts: 2 },
          },
        ],
      },
    ],
  },
  {
    id: 'var_career_language_bonus',
    minAge: 21,
    maxAge: 60,
    category: 'career',
    icon: 'occupation',
    requiresJob: true,
    title: { en: 'International Delegation Visit', vi: 'Đón Đoàn Đối Tác Quốc Tế' },
    prompt: {
      en: 'Overseas partners arrive unexpectedly and need someone to lead the product tour.',
      vi: 'Đoàn đối tác nước ngoài ghé thăm đột xuất và công ty cần người dẫn dắt buổi giới thiệu.',
    },
    choices: [
      {
        id: 'lead_tour',
        label: { en: 'Step forward and host the tour smoothly', vi: 'Tự tin bước ra chủ trì buổi tiếp đón' },
        outcomes: [
          {
            weight: 80,
            text: {
              en: 'The partners signed a multi-year deal! Management rewarded you handsomely.',
              vi: 'Đối tác ký hợp đồng dài hạn ngay sau đó! Công ty thưởng lớn cho bạn.',
            },
            effects: { cash: 2400, happiness: 12, smarts: 4 },
          },
          {
            weight: 20,
            text: {
              en: 'You stumbled on a technical term, yet the guests appreciated your warmth.',
              vi: 'Bạn hơi vấp một thuật ngữ chuyên ngành, nhưng khách vẫn khen sự hiếu khách.',
            },
            effects: { smarts: 3, happiness: 4 },
          },
        ],
      },
    ],
  },
  {
    id: 'var_elder_garden_prize',
    minAge: 55,
    maxAge: 105,
    category: 'elder',
    icon: 'realestate',
    title: { en: 'Balcony Orchid Bloom', vi: 'Chậu Lan Ban Công Nở Rộ' },
    prompt: {
      en: 'An orchid you tended patiently for three years finally opens twelve snowy blossoms at once.',
      vi: 'Giò lan bạn kiên nhẫn chăm suốt ba năm cuối cùng nở rộ mười hai bông trắng muốt cùng lúc.',
    },
    choices: [
      {
        id: 'enter_flower_show',
        label: { en: 'Bring it to the neighborhood flower show', vi: 'Mang đi trưng bày tại hội hoa xuân khu phố' },
        outcomes: [
          {
            weight: 100,
            text: {
              en: 'Won Best Home Garden ribbon and {usd:350} prize!',
              vi: 'Giành giải Vườn Nhà Đẹp Nhất kèm phần thưởng {usd:350}!',
            },
            effects: { cash: 350, happiness: 14 },
          },
        ],
      },
    ],
  },
  {
    id: 'var_elder_chess_park',
    minAge: 50,
    maxAge: 105,
    category: 'elder',
    icon: 'education',
    title: { en: 'Park Bench Chess Master', vi: 'Cao Thủ Cờ Tướng Ghế Đá' },
    prompt: {
      en: 'A sharp-eyed regular at the park challenges you to a friendly {usd:50} chess match.',
      vi: 'Một cao thủ quen mặt ở công viên thách bạn đấu một ván cờ giao hữu {usd:50}.',
    },
    choices: [
      {
        id: 'play_chess',
        label: { en: 'Accept the match and play your sharpest opening', vi: 'Nhận kèo và tung thế trận tủ ra đấu' },
        outcomes: [
          {
            weight: 60,
            text: {
              en: 'Checkmate in 28 moves! Crowd nodded in admiration.',
              vi: 'Chiếu bí sau 28 nước! Cả bàn cờ vây quanh gật gù thán phục.',
            },
            effects: { cash: 50, smarts: 5, happiness: 10 },
          },
          {
            weight: 40,
            text: {
              en: 'Outplayed by a sneaky knight fork, yet you learned a brilliant trap.',
              vi: 'Bị dính bẫy mã ngọa tào, nhưng bạn học thêm được một nước biến cực hay.',
            },
            effects: { cash: -50, smarts: 4, happiness: 2 },
          },
        ],
      },
    ],
  },
  {
    id: 'var_teen_debate_finals',
    minAge: 14,
    maxAge: 18,
    category: 'school',
    icon: 'education',
    title: { en: 'City Debate Semi-Finals', vi: 'Bán Kết Giải Tranh Biện Thành Phố' },
    prompt: {
      en: 'Your team must argue whether cities should ban private cars from downtown cores.',
      vi: 'Đội bạn phải bảo vệ quan điểm về việc hạn chế xe cá nhân vào khu vực trung tâm thành phố.',
    },
    choices: [
      {
        id: 'cite_transit',
        label: { en: 'Anchor your speech on public transit data', vi: 'Dẫn chứng số liệu giao thông công cộng thuyết phục' },
        outcomes: [
          {
            weight: 80,
            text: {
              en: 'Crisp rebuttals carried your team straight to the championship trophy!',
              vi: 'Màn phản biện sắc bén đưa đội bạn tiến thẳng tới chiếc cúp vô địch!',
            },
            effects: { smarts: 8, happiness: 11, cash: 200 },
          },
          {
            weight: 20,
            text: {
              en: 'Close 2-1 split decision—valuable stage experience.',
              vi: 'Thua sát nút 1-2 trước đội đương kim vô địch—trải nghiệm sân khấu cực quý.',
            },
            effects: { smarts: 5, happiness: 3 },
          },
        ],
      },
    ],
  },
  {
    id: 'var_adult_karaoke_viral',
    minAge: 20,
    maxAge: 50,
    category: 'viral',
    icon: 'activities',
    title: { en: 'Photobombed News Broadcast', vi: 'Vô Tình Lọt Sóng Truyền Hình' },
    prompt: {
      en: 'During a live street weather report, your cheerful umbrella rescue of a stray cat goes out live to millions.',
      vi: 'Giữa bản tin thời tiết truyền hình trực tiếp, khoảnh khắc bạn nhường ô cho chú mèo ướt lọt thẳng lên sóng quốc gia.',
    },
    choices: [
      {
        id: 'wave_smile',
        label: { en: 'Smile warmly and carry on', vi: 'Mỉm cười hiền hòa rồi bước tiếp' },
        outcomes: [
          {
            weight: 100,
            text: {
              en: 'Social media dubbed you "The Kind Stranger" and a local cafe gifted you free coffee for a year!',
              vi: 'Cộng đồng mạng gọi bạn là "Người hùng áo mưa" và một chuỗi cà phê tặng bạn thẻ uống miễn phí cả năm!',
            },
            effects: { cash: 400, happiness: 14, looks: 4 },
          },
        ],
      },
    ],
  },
  {
    id: 'var_adult_bike_crash_avoid',
    minAge: 18,
    maxAge: 68,
    category: 'health',
    icon: 'vehicles',
    title: { en: 'Wet Leaves on the Curve', vi: 'Khúc Cua Trơn Trượt Sau Mưa' },
    prompt: {
      en: 'Cruising down a tree-lined avenue, a delivery van swerves suddenly into your lane.',
      vi: 'Đang chạy trên đại lộ rợp bóng cây, một chiếc xe tải giao hàng bỗng đánh lái gắt tạt ngang đầu xe bạn.',
    },
    choices: [
      {
        id: 'brake_controlled',
        label: { en: 'Squeeze both brakes evenly and steer clear', vi: 'Phanh đều cả hai bánh và đánh lái né bình tĩnh' },
        outcomes: [
          {
            weight: 85,
            text: {
              en: 'Heart-stopping save! You avoided collision without a scratch.',
              vi: 'Pha xử lý thót tim! Bạn tránh va chạm thành công không một vết xước.',
            },
            effects: { smarts: 3, happiness: 4 },
          },
          {
            weight: 15,
            text: {
              en: 'Your front wheel slid out slightly, leaving minor scrapes and a clinic bill.',
              vi: 'Bánh trước hơi trượt nhẹ khiến bạn trầy xước tay chân và tốn tiền băng bó.',
            },
            effects: { health: -9, cash: -180, happiness: -6 },
          },
        ],
      },
    ],
  },
  {
    id: 'var_adult_investment_windfall',
    minAge: 24,
    maxAge: 75,
    category: 'wealth',
    icon: 'investments',
    title: { en: 'Dividend Reinvestment Bonus', vi: 'Cổ Tức Đặc Biệt Cuối Năm' },
    prompt: {
      en: 'A blue-chip company you researched years ago announces a surprise special shareholder payout.',
      vi: 'Một doanh nghiệp đầu ngành bạn từng tìm hiểu công bố chia cổ tức tiền mặt đặc biệt.',
    },
    choices: [
      {
        id: 'collect_div',
        label: { en: 'Claim your payout ({usd:850})', vi: 'Nhận ngay cổ tức ({usd:850})' },
        outcomes: [
          {
            weight: 100,
            text: {
              en: 'Compound patience paid off cleanly.',
              vi: 'Sự kiên nhẫn đầu tư đã mang lại trái ngọt.',
            },
            effects: { cash: 850, happiness: 9, smarts: 2 },
          },
        ],
      },
    ],
  },
  {
    id: 'var_adult_wedding_toast',
    minAge: 22,
    maxAge: 65,
    category: 'romance',
    icon: 'relationships',
    title: { en: 'Best Friend’s Wedding Toast', vi: 'Lời Chúc Trong Đám Cưới Bạn Thân' },
    prompt: {
      en: 'Your best friend hands you the microphone before 200 guests to deliver the wedding toast.',
      vi: 'Người bạn thân nhất trao cho bạn micro trước 200 quan khách để phát biểu chúc mừng ngày cưới.',
    },
    choices: [
      {
        id: 'heartfelt_toast',
        label: { en: 'Tell one funny memory and one heartfelt blessing', vi: 'Kể một kỷ niệm hài hước rồi chúc phúc chân thành' },
        outcomes: [
          {
            weight: 100,
            text: {
              en: 'Not a dry eye or quiet table in the banquet hall!',
              vi: 'Cả khán phòng vừa cười rộ vừa rưng rưng xúc động vỗ tay rào rào!',
            },
            effects: { happiness: 12, looks: 2 },
          },
        ],
      },
    ],
  },
  {
    id: 'var_child_lost_mall',
    minAge: 4,
    maxAge: 7,
    category: 'childhood',
    icon: 'relationships',
    requiresLivingParent: true,
    title: { en: 'Toy Aisle Detour', vi: 'Lạc Ở Quầy Đồ Chơi Siêu Thị' },
    prompt: {
      en: 'Staring at miniature trains in the department store, you turn around and realize your parents walked ahead.',
      vi: 'Mải mê ngắm đoàn tàu đồ chơi trong siêu thị, bạn quay lại thì thấy bố mẹ đã đi mất.',
    },
    choices: [
      {
        id: 'stay_counter',
        label: { en: 'Walk straight to the uniformed cashier desk', vi: 'Đi thẳng tới quầy thu ngân nhờ cô nhân viên gọi loa' },
        outcomes: [
          {
            weight: 100,
            text: {
              en: 'Your parents rushed over two minutes later in tears of relief—and praised how calm you stayed.',
              vi: 'Hai phút sau bố mẹ chạy tới ôm chầm lấy bạn và khen con bình tĩnh xử lý quá giỏi.',
            },
            effects: { smarts: 6, happiness: 5 },
          },
        ],
      },
    ],
  },
  {
    id: 'var_school_gardening',
    minAge: 7,
    maxAge: 12,
    category: 'school',
    icon: 'healthMind',
    title: { en: 'Classroom Sprout Project', vi: 'Dự Án Trồng Đậu Nảy Mầm' },
    prompt: {
      en: 'Everyone receives three bean seeds to sprout on the sunny classroom windowsill.',
      vi: 'Mỗi học sinh được phát ba hạt đậu để chăm sóc nảy mầm trên bậu cửa sổ lớp học.',
    },
    choices: [
      {
        id: 'measure_daily',
        label: { en: 'Water carefully and log daily millimeter growth', vi: 'Tưới nước vừa đủ và ghi chép độ cao mỗi ngày' },
        outcomes: [
          {
            weight: 100,
            text: {
              en: 'Your sprout grew tallest in class and bloomed tiny white flowers!',
              vi: 'Chậu cây của bạn cao nhất lớp và còn nở hoa trắng xinh xắn!',
            },
            effects: { smarts: 5, happiness: 7 },
          },
        ],
      },
    ],
  },
  {
    id: 'var_elder_grandchild_pitch',
    minAge: 62,
    maxAge: 105,
    category: 'elder',
    icon: 'assets',
    title: { en: 'Youthful Coffee Shop Dream', vi: 'Ước Mơ Mở Quán Cà Phê Của Cháu' },
    prompt: {
      en: 'A bright young relative shows you their business plan for a specialty roastery and asks for {usd:2500} seed backing.',
      vi: 'Một người cháu năng động mang bản kế hoạch mở quán cà phê rang xay đến xin bạn góp {usd:2500} vốn khởi đầu.',
    },
    choices: [
      {
        id: 'back_dream',
        label: { en: 'Invest {usd:2500} and share your life wisdom', vi: 'Đầu tư {usd:2500} và truyền lại kinh nghiệm sống' },
        outcomes: [
          {
            weight: 70,
            text: {
              en: 'The roastery became a neighborhood hit! They paid back {usd:5000} in gratitude.',
              vi: 'Quán cà phê đông khách nườm nượp! Cháu gửi biếu lại bạn {usd:5000} đầy tự hào.',
            },
            effects: { cash: 2500, happiness: 15 },
          },
          {
            weight: 30,
            text: {
              en: 'Margins were tight, yet the joy of mentoring them was worth every penny.',
              vi: 'Lợi nhuận khiêm tốn nhưng niềm vui được tiếp sức cho thế hệ trẻ thật đáng giá.',
            },
            effects: { cash: -2500, happiness: 8 },
          },
        ],
      },
      {
        id: 'advise_only',
        label: { en: 'Give free business feedback without risking savings', vi: 'Chỉ góp ý chỉnh sửa kế hoạch chứ không xuất tiền' },
        outcomes: [
          {
            weight: 100,
            text: {
              en: 'Your sharp critique helped them trim costs before opening.',
              vi: 'Những góp ý sắc sảo giúp cháu cắt giảm được nhiều chi phí lãng phí.',
            },
            effects: { smarts: 3, happiness: 5 },
          },
        ],
      },
    ],
  },
  {
    id: 'extra_child_lemonade',
    minAge: 6,
    maxAge: 11,
    category: 'childhood',
    icon: 'assets',
    title: { en: 'Sidewalk Iced Tea Stand', vi: 'Quầy Trà Chanh Vỉa Hè' },
    prompt: {
      en: 'On a scorching Saturday afternoon, you set up a pitcher of iced lemon tea outside your front gate.',
      vi: 'Vào buổi trưa thứ Bảy nắng gắt, bạn bày một bình trà chanh mát lạnh ra bán ngay trước cổng nhà.',
    },
    choices: [
      {
        id: 'sell_cups',
        label: { en: 'Wave at cyclists and sell fresh cups', vi: 'Vẫy chào người đi đường và mời uống trà mát' },
        outcomes: [
          {
            weight: 100,
            text: {
              en: 'Neighborhood joggers bought every single cup! First taste of entrepreneurship.',
              vi: 'Các cô chú tập thể dục mua sạch veo cả bình! Bài học kinh doanh đầu đời quá vui.',
            },
            effects: { cash: 55, smarts: 4, happiness: 8 },
          },
        ],
      },
    ],
  },
  {
    id: 'extra_teen_art_poster',
    minAge: 13,
    maxAge: 18,
    category: 'school',
    icon: 'education',
    title: { en: 'Festival Poster Design', vi: 'Thiết Kế Áp Phích Lễ Hội Trường' },
    prompt: {
      en: 'The student council needs an eye-catching poster for the spring cultural festival by tomorrow.',
      vi: 'Ban chấp hành đoàn trường cần gấp một tấm áp phích thật ấn tượng cho ngày hội văn hóa mùa xuân.',
    },
    choices: [
      {
        id: 'design_poster',
        label: { en: 'Sketch a bold custom illustration overnight', vi: 'Thức khuya tự vẽ minh họa cực chất' },
        outcomes: [
          {
            weight: 100,
            text: {
              en: 'Your poster hung on every bulletin board and earned a {usd:120} design prize!',
              vi: 'Áp phích của bạn được treo khắp sân trường và nhận giải thưởng thiết kế {usd:120}!',
            },
            effects: { cash: 120, smarts: 5, looks: 2, happiness: 9 },
          },
        ],
      },
    ],
  },
  {
    id: 'extra_adult_podcast',
    minAge: 22,
    maxAge: 52,
    category: 'viral',
    icon: 'activities',
    title: { en: 'Guest Mic on a Hit Podcast', vi: 'Khách Mời Podcast Triệu Lượt Nghe' },
    prompt: {
      en: 'A popular career podcast invites you to share unfiltered stories about your industry.',
      vi: 'Một kênh podcast nổi tiếng mời bạn làm khách mời chia sẻ chuyện hậu trường nghề nghiệp.',
    },
    choices: [
      {
        id: 'speak_candidly',
        label: { en: 'Share candid lessons and practical tips', vi: 'Chia sẻ chân thật những bài học xương máu' },
        outcomes: [
          {
            weight: 100,
            text: {
              en: 'The episode trended in the Top 10! Recruiters and peers flooded your inbox.',
              vi: 'Tập phát sóng lọt Top 10 thịnh hành! Hàng loạt đối tác nhắn tin kết nối với bạn.',
            },
            effects: { cash: 900, smarts: 4, happiness: 12 },
          },
        ],
      },
    ],
  },
  {
    id: 'extra_adult_freelance_scam',
    minAge: 20,
    maxAge: 55,
    category: 'dilemma',
    icon: 'crime',
    title: { en: 'Too-Good-To-Be-True Client', vi: 'Vị Khách Hàng Trả Giá Cao Bất Thường' },
    prompt: {
      en: 'An overseas stranger offers {usd:8000} upfront if you cash a check and wire half to their "supplier".',
      vi: 'Một người lạ nhắn tin đề nghị trả công {usd:8000} nếu bạn nhận hộ tấm séc rồi chuyển lại một nửa cho "nhà cung cấp".',
    },
    choices: [
      {
        id: 'block_scammer',
        label: { en: 'Spot the money-laundering trap and block immediately', vi: 'Nhận diện bẫy rửa tiền và chặn liên hệ ngay' },
        outcomes: [
          {
            weight: 100,
            text: {
              en: 'Classic check-bounce scam avoided completely!',
              vi: 'Bạn né được cái bẫy lừa đảo chuyển khoản kinh điển một cách ngoạn mục!',
            },
            effects: { smarts: 6, happiness: 5 },
          },
        ],
      },
      {
        id: 'wire_back',
        label: { en: 'Accept and wire the "supplier" portion', vi: 'Tin lời và chuyển khoản lại một nửa' },
        outcomes: [
          {
            weight: 100,
            text: {
              en: 'The check bounced three days later! You lost {usd:4000}.',
              vi: 'Tấm séc bị ngân hàng từ chối ba ngày sau! Bạn mất trắng {usd:4000}.',
            },
            effects: { cash: -4000, happiness: -15 },
          },
        ],
      },
    ],
  },
  {
    id: 'extra_midlife_cooking',
    minAge: 30,
    maxAge: 70,
    category: 'health',
    icon: 'healthMind',
    title: { en: 'Artisan Sourdough & Pho Workshop', vi: 'Lớp Học Nấu Ăn Cuối Tuần' },
    prompt: {
      en: 'A weekend culinary masterclass teaches slow-simmered broths and fresh baking for {usd:150}.',
      vi: 'Một lớp học nấu ăn chuyên sâu dạy bí quyết hầm nước dùng và nướng bánh thủ công giá {usd:150}.',
    },
    choices: [
      {
        id: 'enroll_cook',
        label: { en: 'Tie on an apron and learn ({usd:150})', vi: 'Đeo tạp dề vào bếp học ngay ({usd:150})' },
        outcomes: [
          {
            weight: 100,
            text: {
              en: 'Your home kitchen now rivals neighborhood restaurants!',
              vi: 'Tay nghề bếp núc của bạn giờ sánh ngang nhà hàng thực thụ!',
            },
            effects: { cash: -150, happiness: 11, health: 4, smarts: 3 },
          },
        ],
      },
    ],
  },
  {
    id: 'extra_elder_penpal',
    minAge: 60,
    maxAge: 105,
    category: 'elder',
    icon: 'relationships',
    title: { en: 'Postcard From an Old Classmate', vi: 'Tấm Bưu Thiếp Của Bạn Học Cũ' },
    prompt: {
      en: 'An old high school classmate you lost touch with decades ago sends a postcard inviting you for tea.',
      vi: 'Một người bạn học thời cấp ba thất lạc hàng chục năm bất ngờ gửi bưu thiếp mời bạn đi uống trà.',
    },
    choices: [
      {
        id: 'meet_tea',
        label: { en: 'Meet at the lakeside tea house', vi: 'Đến quán trà ven hồ gặp lại cố nhân' },
        outcomes: [
          {
            weight: 100,
            text: {
              en: 'You laughed over faded yearbook stories for three joyful hours!',
              vi: 'Hai người cười nghiêng ngả ôn lại chuyện thời áo trắng suốt ba tiếng đồng hồ!',
            },
            effects: { happiness: 14 },
            addFriend: true,
          },
        ],
      },
    ],
  },
  {
    id: 'extra_teen_curfew',
    minAge: 15,
    maxAge: 18,
    category: 'teen',
    icon: 'nightlife',
    requiresLivingParent: true,
    title: { en: 'Midnight Milk Tea Run', vi: 'Kèo Trà Sữa Đêm Muộn' },
    prompt: {
      en: 'Friends invite you to sneak out at 11:45 PM for night-market snacks past curfew.',
      vi: 'Hội bạn rủ bạn trốn ra ngoài lúc 11 giờ 45 đêm đi ăn vặt chợ đêm quá giờ giới nghiêm.',
    },
    choices: [
      {
        id: 'sneak_out',
        label: { en: 'Tiploe out the back gate', vi: 'Rón rén chuồn ra cửa sau' },
        outcomes: [
          {
            weight: 60,
            text: {
              en: 'Crispy fried rice cakes under neon signs and back in bed undetected!',
              vi: 'Bánh gạo chiên giòn rụm giữa phố đêm rồi về giường ngủ ngon lành không ai hay!',
            },
            effects: { happiness: 10, cash: -15 },
          },
          {
            weight: 40,
            text: {
              en: 'Your father was waiting on the porch with arms crossed. Grounded for two weeks!',
              vi: 'Bố đứng khoanh tay chờ sẵn ngoài hiên. Bạn bị cấm túc hai tuần liền!',
            },
            effects: { happiness: -9 },
          },
        ],
      },
      {
        id: 'stay_home_teen',
        label: { en: 'Pass and catch up on sleep', vi: 'Ở nhà ngủ cho khỏe thân' },
        outcomes: [
          {
            weight: 100,
            text: {
              en: 'Woke up refreshed at 7 AM with zero drama.',
              vi: 'Sáng hôm sau tỉnh dậy lúc 7 giờ đầy sảng khoái không chút rắc rối.',
            },
            effects: { health: 4, happiness: 2 },
          },
        ],
      },
    ],
  },
  {
    id: 'extra_adult_volunteer_teach',
    minAge: 20,
    maxAge: 75,
    category: 'dilemma',
    icon: 'education',
    title: { en: 'Weekend Literacy Volunteer', vi: 'Dạy Học Thiện Nguyện Cuối Tuần' },
    prompt: {
      en: 'A community center seeks volunteers to teach basic math and digital skills to underserved youth.',
      vi: 'Trung tâm cộng đồng tìm tình nguyện viên dạy kỹ năng tin học cơ bản cho các em nhỏ khó khăn.',
    },
    choices: [
      {
        id: 'teach_class',
        label: { en: 'Spend Sunday morning teaching', vi: 'Dành sáng Chủ nhật đứng lớp giảng dạy' },
        outcomes: [
          {
            weight: 100,
            text: {
              en: 'Seeing students light up when they built their first document filled you with purpose.',
              vi: 'Ánh mắt rạng rỡ của các em nhỏ khi tự tay gõ văn bản khiến bạn thấy cuộc đời thật ý nghĩa.',
            },
            effects: { happiness: 13, smarts: 4 },
          },
        ],
      },
    ],
  },
  // ===================== FINANCIAL STRUGGLE EVENTS =====================
  {
    id: 'hardship_broken_roof',
    minAge: 10,
    maxAge: 70,
    category: 'dilemma',
    icon: 'assets',
    hardshipEvent: true,
    requiresMiddleClassOrBelow: true,
    title: { en: 'Sudden Utility & Repair Bill', vi: 'Hóa Đơn Sửa Chữa Bất Ngờ' },
    prompt: {
      en: 'Heavy monsoon rain damaged the wiring and roof tiles at home, leaving an urgent repair bill that stretches the household budget.',
      vi: 'Cơn mưa bão lớn làm hư hỏng đường dây điện và mái nhà, để lại khoản chi phí sửa chữa cấp bách đè nặng lên ngân sách.',
    },
    choices: [
      {
        id: 'pay_repair',
        label: { en: 'Pay for emergency repairs immediately', vi: 'Vay mượn xoay xở trả tiền sửa ngay' },
        outcomes: [
          {
            weight: 100,
            text: {
              en: 'The roof is safe again, though your wallet feels noticeably lighter.',
              vi: 'Mái nhà đã an toàn trở lại, dù túi tiền của bạn bị thâm hụt đáng kể.',
            },
            effects: { cash: -350, happiness: -6, health: 2 },
          },
        ],
      },
      {
        id: 'diy_patch',
        label: { en: 'Patch it yourself with secondhand tarps', vi: 'Tự vá tạm bằng bạt cũ để tiết kiệm' },
        outcomes: [
          {
            weight: 60,
            text: {
              en: 'Your makeshift fix held up through the week and saved cash!',
              vi: 'Cách xử lý tạm thời khá hiệu quả, giúp bạn giữ lại được khoản tiền quý giá!',
            },
            effects: { smarts: 3, happiness: -2 },
          },
          {
            weight: 40,
            text: {
              en: 'Damp air lingered inside and gave you a stubborn cold.',
              vi: 'Hơi ẩm đọng lại khiến bạn bị cảm lạnh kéo dài.',
            },
            effects: { health: -8, happiness: -6 },
          },
        ],
      },
    ],
  },
  {
    id: 'hardship_grocery_crunch',
    minAge: 14,
    maxAge: 65,
    category: 'dilemma',
    icon: 'partTime',
    hardshipEvent: true,
    requiresMiddleClassOrBelow: true,
    title: { en: 'Tight Month at the Market', vi: 'Tháng Chật Vật Chi Tiêu' },
    prompt: {
      en: 'Rising prices have squeezed every penny this season. A neighbor offers extra late-night shifts unloading crates for cash.',
      vi: 'Vật giá leo thang khiến chi tiêu trong tháng trở nên eo hẹp. Hàng xóm rủ bạn làm thêm ca đêm bốc xếp hàng lấy tiền mặt.',
    },
    choices: [
      {
        id: 'take_night_shift',
        label: { en: 'Grind through the extra night shifts', vi: 'Nhận làm thêm ca đêm kiếm thu nhập' },
        outcomes: [
          {
            weight: 100,
            text: {
              en: 'Your back aches, but the extra cash kept bills paid on time.',
              vi: 'Tuy hơi mỏi lưng nhưng khoản tiền công thêm giúp bạn trang trải kịp các hóa đơn.',
            },
            effects: { cash: 260, health: -4, happiness: -3 },
          },
        ],
      },
      {
        id: 'skip_shift',
        label: { en: 'Rest and cut back on non-essentials', vi: 'Nghỉ ngơi và thắt chặt chi tiêu' },
        outcomes: [
          {
            weight: 100,
            text: {
              en: 'You cooked simple meals at home and stretched every dollar.',
              vi: 'Bạn tự nấu những bữa cơm đạm bạc tại nhà và tiết kiệm từng đồng.',
            },
            effects: { cash: -80, health: 2, happiness: -4 },
          },
        ],
      },
    ],
  },
  {
    id: 'hardship_commute_breakdown',
    minAge: 16,
    maxAge: 60,
    category: 'dilemma',
    icon: 'vehicles',
    hardshipEvent: true,
    requiresMiddleClassOrBelow: true,
    title: { en: 'Unexpected Transit Crunch', vi: 'Sự Cố Đi Lại Bất Ngờ' },
    prompt: {
      en: 'Your daily bicycle/motorbike broke a transmission chain right before an important week.',
      vi: 'Chiếc xe đi lại hằng ngày bất ngờ hỏng nặng ngay trước tuần làm việc quan trọng.',
    },
    choices: [
      {
        id: 'mechanic_fix',
        label: { en: 'Pay a neighborhood mechanic', vi: 'Mang ra tiệm sửa ngay' },
        outcomes: [
          {
            weight: 100,
            text: {
              en: 'Paid out of pocket to get rolling smoothly again.',
              vi: 'Bạn phải rút ví trả phí sửa xe để kịp lịch trình.',
            },
            effects: { cash: -180, happiness: -3 },
          },
        ],
      },
      {
        id: 'walk_miles',
        label: { en: 'Walk every day until payday', vi: 'Đi bộ mỗi ngày chờ đến kỳ lương' },
        outcomes: [
          {
            weight: 100,
            text: {
              en: 'Your legs got stronger even though commutes took an extra hour.',
              vi: 'Đôi chân thêm dẻo dai dù bạn phải dậy sớm hơn một tiếng mỗi ngày.',
            },
            effects: { health: 4, happiness: -5 },
          },
        ],
      },
    ],
  },
  // ===================== LANDLORD & REAL ESTATE EVENTS =====================
  {
    id: 'landlord_plumbing_repair',
    minAge: 18,
    maxAge: 105,
    category: 'wealth',
    icon: 'renovate',
    requiresRentedProperty: true,
    title: { en: 'Tenant Requests Plumbing Repair', vi: 'Khách Thuê Báo Hỏng Ống Nước' },
    prompt: {
      en: 'Your tenant called about a burst pipe under the kitchen sink and asked for urgent repairs.',
      vi: 'Khách thuê nhà gọi báo đường ống nước dưới bồn rửa bếp bị rò rỉ và yêu cầu sửa chữa gấp.',
    },
    choices: [
      {
        id: 'hire_pro_plumber',
        label: { en: 'Hire a certified plumber promptly', vi: 'Gọi thợ chuyên nghiệp sửa ngay' },
        outcomes: [
          {
            weight: 100,
            text: {
              en: 'Fixed within hours! Your tenant appreciated the swift care and stayed loyal.',
              vi: 'Ống nước được sửa trong vài giờ! Khách thuê rất hài lòng và yên tâm gắn bó lâu dài.',
            },
            effects: { cash: -480, happiness: 5 },
          },
        ],
      },
      {
        id: 'delay_plumber',
        label: { en: 'Ask tenant to handle it themselves', vi: 'Bảo khách thuê tự xử lý tạm' },
        outcomes: [
          {
            weight: 45,
            text: {
              en: 'They patched it cheaply without extra complaint.',
              vi: 'Khách thuê tự mua đồ sửa tạm và không phàn nàn thêm.',
            },
            effects: { happiness: -1 },
          },
          {
            weight: 55,
            text: {
              en: 'Water leaked onto the floorboards and forced an expensive emergency bill!',
              vi: 'Nước tràn thấm sàn gỗ khiến bạn phải đền bù chi phí khắc phục lớn hơn nhiều!',
            },
            effects: { cash: -1450, happiness: -8 },
          },
        ],
      },
    ],
  },
  {
    id: 'landlord_lease_renewal',
    minAge: 18,
    maxAge: 105,
    category: 'wealth',
    icon: 'rentToggle',
    requiresRentedProperty: true,
    title: { en: 'Reliable Tenant Renews Lease (+10% Rent)', vi: 'Khách Uy Tín Gia Hạn Hợp Đồng (+10% Giá Thuê)' },
    prompt: {
      en: 'Your spotless, punctual tenant loves living in your property and proposes signing a multi-year lease renewal at +10% rent!',
      vi: 'Người thuê nhà giữ gìn tài sản sạch đẹp và thanh toán đúng hạn muốn ký gia hạn hợp đồng nhiều năm với mức tăng +10% tiền thuê!',
    },
    choices: [
      {
        id: 'sign_renewal',
        label: { en: 'Sign the +10% lease renewal', vi: 'Ký gia hạn hợp đồng tăng +10%' },
        outcomes: [
          {
            weight: 100,
            text: {
              en: 'Signed! You pocketed a lease-signing bonus and secured stronger rental income.',
              vi: 'Đã ký kết! Bạn nhận thêm khoản thưởng giữ chỗ và nâng cao lợi suất cho thuê.',
            },
            effects: { cash: 950, happiness: 9 },
          },
        ],
      },
      {
        id: 'keep_flat_rent',
        label: { en: 'Keep current rent as goodwill', vi: 'Giữ nguyên giá thuê để tri ân' },
        outcomes: [
          {
            weight: 100,
            text: {
              en: 'Your generosity earned glowing word-of-mouth and zero vacancy headaches.',
              vi: 'Sự hào phóng giúp bạn giữ được khách thuê tuyệt vời suốt nhiều năm tới.',
            },
            effects: { happiness: 8 },
          },
        ],
      },
    ],
  },
  {
    id: 'landlord_skipped_rent',
    minAge: 18,
    maxAge: 105,
    category: 'wealth',
    icon: 'rentToggle',
    requiresRentedProperty: true,
    title: { en: 'Tenant Skipped Rent!', vi: 'Khách Thuê Bùng Tiền Nhà!' },
    prompt: {
      en: 'One of your tenants vanished overnight leaving an unpaid utility bill and overdue rent behind.',
      vi: 'Một khách thuê bất ngờ dọn đi trong đêm, để lại tiền thuê quá hạn và hóa đơn điện nước chưa thanh toán.',
    },
    choices: [
      {
        id: 'pursue_deposit',
        label: { en: 'Claim security deposit & re-list quickly', vi: 'Khấu trừ tiền cọc và đăng cho thuê lại' },
        outcomes: [
          {
            weight: 70,
            text: {
              en: 'The security deposit covered most losses and a new tenant moved in right away.',
              vi: 'Tiền cọc bù đắp được phần lớn thiệt hại và bạn nhanh chóng tìm được khách mới.',
            },
            effects: { cash: -320, happiness: -4 },
          },
          {
            weight: 30,
            text: {
              en: 'Cleanup and arrears cost more than expected this quarter.',
              vi: 'Chi phí dọn dẹp và tiền nợ đọng khiến quý này bạn hao hụt một khoản.',
            },
            effects: { cash: -980, happiness: -9 },
          },
        ],
      },
      {
        id: 'hire_agency',
        label: { en: 'Hire a property manager to screen future tenants', vi: 'Thuê đơn vị quản lý sàng lọc khách mới' },
        outcomes: [
          {
            weight: 100,
            text: {
              en: 'It cost a management fee, but reliable verified tenants moved in safely.',
              vi: 'Tốn một khoản phí môi giới nhưng bạn đã có khách thuê được thẩm định kỹ lưỡng.',
            },
            effects: { cash: -650, happiness: 2 },
          },
        ],
      },
    ],
  },
  // ===================== CEO BOARDROOM & MARKET DILEMMAS =====================
  {
    id: 'ceo_supply_chain_crisis',
    minAge: 24,
    maxAge: 90,
    category: 'career',
    icon: 'corporateLoan',
    requiresCeo: true,
    title: { en: 'Global Supply Chain Bottleneck', vi: 'Khủng Hoảng Chuỗi Cung Ứng' },
    prompt: {
      en: 'Port congestion has delayed critical components for six weeks, threatening quarterly shipments.',
      vi: 'Tắc nghẽn cảng biển khiến linh kiện quan trọng bị chậm 6 tuần, đe dọa đơn hàng quý này.',
    },
    choices: [
      {
        id: 'air_freight_reroute',
        label: { en: 'Pay for emergency air-freight rerouting', vi: 'Chi tiền quỹ thuê vận tải hàng không khẩn cấp' },
        outcomes: [
          {
            weight: 100,
            text: {
              en: 'Costly logistics, yet clients praised your reliability and stayed loyal!',
              vi: 'Chi phí vận chuyển cao nhưng khách hàng cực kỳ hài lòng với tiến độ giao hàng!',
            },
            effects: { happiness: 3 },
            companyEffects: { cashDelta: -420000, reputationDelta: 6, boardDelta: 4 },
          },
        ],
      },
      {
        id: 'absorb_delay',
        label: { en: 'Wait for sea freight to clear and issue apologies', vi: 'Chờ tàu biển thông quan và xin lỗi khách hàng' },
        outcomes: [
          {
            weight: 100,
            text: {
              en: 'You preserved corporate cash, though several accounts trimmed orders.',
              vi: 'Bạn bảo toàn được tiền mặt nhưng vài khách hàng lớn đã giảm đơn đặt hàng.',
            },
            effects: { happiness: -4 },
            companyEffects: { revenueFactor: 0.91, reputationDelta: -6, marketShareDelta: -0.8 },
          },
        ],
      },
    ],
  },
  {
    id: 'ceo_price_war',
    minAge: 24,
    maxAge: 90,
    category: 'career',
    icon: 'marketing',
    requiresCeo: true,
    title: { en: 'Rival Launches Aggressive Price War', vi: 'Đối Thủ Phát Động Cuộc Chiến Giá' },
    prompt: {
      en: 'Your biggest competitor just slashed prices by 25% across flagship tiers to poach enterprise accounts.',
      vi: 'Đối thủ lớn nhất bất ngờ giảm giá 25% trên các gói chủ lực để lôi kéo khách hàng doanh nghiệp.',
    },
    choices: [
      {
        id: 'match_discounts',
        label: { en: 'Match the 20% promotional discount to defend share', vi: 'Giảm giá 20% để giữ thị phần' },
        outcomes: [
          {
            weight: 100,
            text: {
              en: 'Margins tightened, yet your Market Share climbed past the rival!',
              vi: 'Biên lợi nhuận thu hẹp nhưng Thị phần của công ty bạn đã vượt lên!',
            },
            effects: { smarts: 2 },
            companyEffects: { cashDelta: -280000, marketShareDelta: 2.2, boardDelta: 3 },
          },
        ],
      },
      {
        id: 'double_down_quality',
        label: { en: 'Hold pricing and pitch premium quality', vi: 'Giữ nguyên giá và nhấn mạnh chất lượng vượt trội' },
        outcomes: [
          {
            weight: 70,
            text: {
              en: 'Enterprise clients stuck with your reliability—brand prestige rose!',
              vi: 'Các tập đoàn lớn vẫn tin tưởng chất lượng của bạn—uy tín thương hiệu tăng cao!',
            },
            effects: { happiness: 4 },
            companyEffects: { reputationDelta: 5, revenueFactor: 1.04 },
          },
          {
            weight: 30,
            text: {
              en: 'Budget-conscious buyers migrated away this quarter.',
              vi: 'Nhóm khách hàng nhạy cảm về giá đã chuyển sang đối thủ trong quý này.',
            },
            effects: { happiness: -3 },
            companyEffects: { marketShareDelta: -1.4, revenueFactor: 0.94, boardDelta: -4 },
          },
        ],
      },
    ],
  },
  {
    id: 'ceo_viral_hit',
    minAge: 24,
    maxAge: 90,
    category: 'viral',
    icon: 'rnd',
    requiresCeo: true,
    title: { en: 'Flagship Product Goes Viral!', vi: 'Sản Phẩm Chủ Lực Bùng Nổ Doanh Số!' },
    prompt: {
      en: 'A major tech showcase spotlighted your flagship release—waitlists jumped 400% overnight!',
      vi: 'Một sự kiện lớn đã đưa sản phẩm chủ lực của công ty bạn lên xu hướng—đơn đặt hàng tăng vọt 400% chỉ sau một đêm!',
    },
    choices: [
      {
        id: 'scale_servers_fast',
        label: { en: 'Authorize overtime & cloud scaling immediately', vi: 'Duyệt tăng ca và mở rộng hạ tầng tức thì' },
        outcomes: [
          {
            weight: 100,
            text: {
              en: 'Zero downtime! Revenue and Market Share surged on global buzz.',
              vi: 'Hệ thống chạy mượt mà! Doanh thu và Thị phần tăng vọt ngoạn mục.',
            },
            effects: { happiness: 8 },
            companyEffects: { revenueFactor: 1.18, marketShareDelta: 2.5, reputationDelta: 7, boardDelta: 6 },
          },
        ],
      },
      {
        id: 'controlled_rollout',
        label: { en: 'Keep an invite-only waitlist to protect staff', vi: 'Mở bán giới hạn để bảo vệ sức khỏe nhân viên' },
        outcomes: [
          {
            weight: 100,
            text: {
              en: 'Steady, sustainable growth—your team loved the balanced leadership!',
              vi: 'Tăng trưởng bền vững và đội ngũ nhân sự cực kỳ trân trọng sự quan tâm của bạn!',
            },
            effects: { happiness: 6 },
            companyEffects: { revenueFactor: 1.08, moraleDelta: 8, reputationDelta: 4 },
          },
        ],
      },
    ],
  },
  {
    id: 'ceo_regulatory_fine',
    minAge: 24,
    maxAge: 90,
    category: 'dilemma',
    icon: 'ceoCrown',
    requiresCeo: true,
    title: { en: 'Regulatory Compliance Audit', vi: 'Thanh Tra Tuân Thủ Pháp Lý' },
    prompt: {
      en: 'Regulators flagged outdated data-privacy disclosures in one subsidiary and demanded immediate remediation.',
      vi: 'Cơ quan quản lý phát hiện thiếu sót về quy trình bảo mật dữ liệu ở một công ty con và yêu cầu khắc phục ngay.',
    },
    choices: [
      {
        id: 'settle_and_upgrade',
        label: { en: 'Pay compliance fine and overhaul security', vi: 'Nộp phạt và nâng cấp toàn bộ hệ thống bảo mật' },
        outcomes: [
          {
            weight: 100,
            text: {
              en: 'Regulators closed the file cleanly and praised your swift transparency.',
              vi: 'Cơ quan chức năng khép hồ sơ êm đẹp và đánh giá cao tinh thần minh bạch.',
            },
            effects: { smarts: 2 },
            companyEffects: { cashDelta: -360000, reputationDelta: 3, boardDelta: 2 },
          },
        ],
      },
      {
        id: 'contest_audit',
        label: { en: 'Hire aggressive lobbyists to fight the ruling', vi: 'Thuê luật sư tranh tụng kéo dài vụ việc' },
        outcomes: [
          {
            weight: 40,
            text: {
              en: 'Your legal team reduced the penalty to a minor warning.',
              vi: 'Đội ngũ pháp chế giúp giảm mức phạt xuống chỉ còn nhắc nhở.',
            },
            effects: { happiness: 2 },
            companyEffects: { cashDelta: -120000 },
          },
          {
            weight: 60,
            text: {
              en: 'Press leaks triggered public backlash and a steeper penalty!',
              vi: 'Tin tức rò rỉ gây phản ứng dữ dội từ dư luận và án phạt tăng nặng!',
            },
            effects: { happiness: -7 },
            companyEffects: { cashDelta: -780000, reputationDelta: -10, boardDelta: -8 },
          },
        ],
      },
    ],
  },
  {
    id: 'ceo_activist_investor',
    minAge: 25,
    maxAge: 90,
    category: 'dilemma',
    icon: 'ipoBell',
    requiresCeo: true,
    title: { en: 'Activist Investor Pressure', vi: 'Áp Lực Từ Cổ Đông Chiến Lược' },
    prompt: {
      en: 'A major institutional investor demands sharper cost-cutting and immediate margin expansion before next quarter.',
      vi: 'Một quỹ đầu tư lớn gây sức ép yêu cầu bạn cắt giảm mạnh chi phí và tăng biên lợi nhuận ngay trong quý tới.',
    },
    choices: [
      {
        id: 'trim_overhead',
        label: { en: 'Freeze non-essential travel & optimize ops', vi: 'Cắt giảm chi phí vận hành dư thừa' },
        outcomes: [
          {
            weight: 100,
            text: {
              en: 'Leaner operations pleased the board while sparing core staff.',
              vi: 'Bộ máy tinh gọn giúp Hội đồng quản trị hài lòng mà không phải sa thải nhân sự.',
            },
            effects: { smarts: 2 },
            companyEffects: { cashDelta: 240000, boardDelta: 7, moraleDelta: -3 },
          },
        ],
      },
      {
        id: 'defend_longterm_vision',
        label: { en: 'Defend long-term R&D investments to the board', vi: 'Bảo vệ tầm nhìn đầu tư R&D dài hạn trước HĐQT' },
        outcomes: [
          {
            weight: 70,
            text: {
              en: 'Your compelling roadmap won the room—morale and brand surged!',
              vi: 'Bài thuyết trình chiến lược đầy thuyết phục giúp nhân viên và thương hiệu thăng hoa!',
            },
            effects: { happiness: 5 },
            companyEffects: { moraleDelta: 7, reputationDelta: 5, boardDelta: 4 },
          },
          {
            weight: 30,
            text: {
              en: 'The activist fund grumbled and trimmed their board support.',
              vi: 'Quỹ đầu tư vẫn tỏ ra hoài nghi và giảm bớt mức độ ủng hộ.',
            },
            effects: { happiness: -3 },
            companyEffects: { boardDelta: -7, moraleDelta: 4 },
          },
        ],
      },
    ],
  },
  // ===================== MULTI-YEAR CALLBACK STORYLINES =====================
  {
    id: 'chain_rain_stranger',
    minAge: 18,
    maxAge: 34,
    category: 'dilemma',
    icon: 'talk',
    forbiddenStoryFlag: 'helped_stranger',
    title: { en: 'Stranded Tycoon in the Downpour', vi: 'Người Lạ Đứng Dưới Cơn Mưa Tầm Tã' },
    prompt: {
      en: 'A drenched older traveler outside a coffee shop drops their briefcase in a puddle and asks to borrow {usd:120} cash for an urgent ride.',
      vi: 'Một vị khách lớn tuổi ướt sũng làm rơi cặp da ngoài quán cà phê và ngỏ ý mượn gấp {usd:120} bắt xe ra sân bay.',
    },
    choices: [
      {
        id: 'help_stranger',
        label: { en: 'Hand them {usd:120} and your dry coat', vi: 'Cho mượn ngay {usd:120} và đưa thêm áo khoác' },
        outcomes: [
          {
            weight: 100,
            text: {
              en: 'They scribbled your name on a crumpled receipt and vanished into the rain. Felt good to help!',
              vi: 'Ông ấy ghi vội tên bạn vào tờ biên lai rồi biến mất trong màn mưa. Bạn thấy lòng ấm áp!',
            },
            effects: { cash: -120, happiness: 8, karma: 12 },
            setStoryFlag: 'helped_stranger',
          },
        ],
      },
      {
        id: 'ignore_stranger',
        label: { en: 'Walk away—sounds like a street scam', vi: 'Bước đi thẳng—trông giống chiêu lừa đảo' },
        outcomes: [
          {
            weight: 100,
            text: {
              en: 'You kept your wallet tight and walked on without looking back.',
              vi: 'Bạn giữ chặt ví tiền và tiếp tục đi về nhà.',
            },
            effects: { smarts: 1, karma: -3 },
          },
        ],
      },
    ],
  },
  {
    id: 'chain_stranger_returns',
    minAge: 28,
    maxAge: 75,
    category: 'wealth',
    icon: 'gift',
    requiredStoryFlag: 'helped_stranger',
    forbiddenStoryFlag: 'stranger_repaid',
    title: { en: 'The Mysterious Black Limousine', vi: 'Chiếc Limousine Đen Bí Ẩn Trước Cửa' },
    prompt: {
      en: 'Remember that stranded traveler you lent {usd:120} to years ago? They turned out to be a reclusive shipping billionaire—and just tracked you down!',
      vi: 'Nhớ người lạ mặt bạn từng cho mượn {usd:120} nhiều năm trước không? Ông ấy hóa ra là tỷ phú hàng hải ẩn danh—và vừa tìm đến tận nhà bạn!',
    },
    choices: [
      {
        id: 'accept_gratitude',
        label: { en: 'Accept their gratitude & founder check', vi: 'Nhận tấm séc tri ân từ vị tỷ phú' },
        outcomes: [
          {
            weight: 100,
            text: {
              en: '"Kindness in the rain deserves a mountain of gold!" They wired you {usd:180000} on the spot!',
              vi: '"Tấm lòng trong cơn mưa đáng giá cả núi vàng!" Ông ấy chuyển thẳng cho bạn {usd:180000}!',
            },
            effects: { cash: 180_000, happiness: 22, karma: 5 },
            setStoryFlag: 'stranger_repaid',
          },
        ],
      },
      {
        id: 'ask_mentorship',
        label: { en: 'Ask for career wisdom & a modest gift', vi: 'Xin lời khuyên thương trường và nhận một phần nhỏ' },
        outcomes: [
          {
            weight: 100,
            text: {
              en: 'Impressed by your humility, they mentored you for hours and gifted {usd:60000}!',
              vi: 'Ấn tượng trước sự khiêm tốn, ông ấy truyền bí quyết kinh doanh và tặng bạn {usd:60000}!',
            },
            effects: { cash: 60_000, smarts: 12, happiness: 15 },
            setStoryFlag: 'stranger_repaid',
          },
        ],
      },
    ],
  },
  {
    id: 'chain_crypto_bro_1',
    minAge: 19,
    maxAge: 45,
    category: 'wealth',
    icon: 'investments',
    forbiddenStoryFlag: 'crypto_bro_met',
    title: { en: 'Shady Guy Pitching "MoonPho Coin"', vi: 'Thanh Niên Rủ Đầu Tư "MoonPho Coin"' },
    prompt: {
      en: 'An old acquaintance wearing neon sunglasses corners you at a café, whispering about a guaranteed 100x memecoin launching tonight.',
      vi: 'Một người quen cũ đeo kính râm rủ bạn ghé tai thì thầm về đồng coin "MoonPho" sắp X100 ngay trong đêm nay.',
    },
    choices: [
      {
        id: 'buy_moonpho',
        label: { en: 'Toss {usd:800} into MoonPho Coin for the thrill', vi: 'Xuống tiền {usd:800} thử vận may' },
        outcomes: [
          {
            weight: 35,
            text: {
              en: 'You sold right before the rug-pull and walked away with {usd:3400}!',
              vi: 'Bạn chốt lời ngay trước khi sập sàn và bỏ túi {usd:3400}!',
            },
            effects: { cash: 2600, happiness: 10 },
            setStoryFlag: 'crypto_bro_met',
          },
          {
            weight: 65,
            text: {
              en: 'The liquidity pool vanished in 11 minutes. Your {usd:800} became digital dust.',
              vi: 'Thanh khoản bốc hơi sau đúng 11 phút. {usd:800} của bạn thành mây khói.',
            },
            effects: { cash: -800, happiness: -9, sanity: -6 },
            setStoryFlag: 'crypto_bro_met',
          },
        ],
      },
      {
        id: 'laugh_it_off',
        label: { en: 'Politely roast his pitch and drink your iced coffee', vi: 'Cười trừ từ chối và nhâm nhi ly cà phê sữa' },
        outcomes: [
          {
            weight: 100,
            text: {
              en: 'You kept your money safe while he frantically checked charts.',
              vi: 'Bạn giữ chặt ví tiền trong khi anh ta cuống cuồng nhìn biểu đồ đỏ rực.',
            },
            effects: { smarts: 4, happiness: 3 },
            setStoryFlag: 'crypto_bro_met',
          },
        ],
      },
    ],
  },
  {
    id: 'chain_crypto_bro_2',
    minAge: 24,
    maxAge: 65,
    category: 'dilemma',
    icon: 'crime',
    requiredStoryFlag: 'crypto_bro_met',
    forbiddenStoryFlag: 'crypto_bro_done',
    title: { en: 'Crypto Bro Returns in a Trench Coat', vi: 'Thanh Niên Tiền Ảo Tái Xuất' },
    prompt: {
      en: 'Your MoonPho acquaintance reappears outside your building—now pitching a "Quantum AI Lobster NFT" syndicate and asking for {usd:5000}.',
      vi: 'Gã quen cũ từng rủ chơi MoonPho lại xuất hiện với áo khoác dài—lần này chào mời dự án "NFT Tôm Hùm AI Lượng Tử" giá {usd:5000}.',
    },
    choices: [
      {
        id: 'report_scammer',
        label: { en: 'Tip off financial fraud investigators', vi: 'Báo ngay cho cơ quan phòng chống lừa đảo' },
        outcomes: [
          {
            weight: 100,
            text: {
              en: 'Investigators busted a massive Ponzi ring and gave you a whistleblower reward!',
              vi: 'Cơ quan chức năng triệt phá đường dây đa cấp và thưởng nóng cho bạn!',
            },
            effects: { cash: 4500, karma: 10, smarts: 5, happiness: 8 },
            setStoryFlag: 'crypto_bro_done',
          },
        ],
      },
      {
        id: 'double_down_nft',
        label: { en: 'Wire {usd:5000} for the Golden Lobster NFT', vi: 'Chuyển {usd:5000} múc luôn NFT Tôm Hùm Vàng' },
        outcomes: [
          {
            weight: 25,
            text: {
              en: 'A celebrity somehow retweeted the lobster! You flipped it for {usd:42000}!',
              vi: 'Một ngôi sao bất ngờ chia sẻ bức ảnh tôm hùm! Bạn bán sang tay kiếm {usd:42000}!',
            },
            effects: { cash: 37_000, happiness: 16 },
            setStoryFlag: 'crypto_bro_done',
          },
          {
            weight: 75,
            text: {
              en: 'He blocked your number before the JPEG even finished minting.',
              vi: 'Hắn chặn số bạn ngay trước khi tấm ảnh JPEG kịp tải xong.',
            },
            effects: { cash: -5000, happiness: -14, sanity: -10 },
            setStoryFlag: 'crypto_bro_done',
          },
        ],
      },
    ],
  },
  {
    id: 'chain_viral_street',
    minAge: 16,
    maxAge: 45,
    category: 'viral',
    icon: 'marketing',
    forbiddenStoryFlag: 'viral_meme_star',
    title: { en: 'Chaotic Street Interview Meme', vi: 'Phỏng Vấn Đường Phố Bỗng Thành Meme' },
    prompt: {
      en: 'A street YouTuber shoves a mic in your face asking: "Would you rather fight 100 duck-sized CEOs or 1 CEO-sized duck?"',
      vi: 'Một TikToker dí micro hỏi bạn: "Bạn chọn đấu 100 sếp nhỏ bằng con vịt hay 1 con vịt to bằng ông sếp?"',
    },
    choices: [
      {
        id: 'iconic_answer',
        label: { en: 'Drop an absurd deadpan philosophy monologue', vi: 'Diễn sâu một bài triết lý cực kỳ nghiêm túc' },
        outcomes: [
          {
            weight: 100,
            text: {
              en: '8 million views overnight! Your deadpan face is now a nationwide sticker pack!',
              vi: '8 triệu lượt xem sau một đêm! Gương mặt tỉnh bơ của bạn thành bộ sticker quốc dân!',
            },
            effects: { cash: 2800, happiness: 12, looks: 4 },
            setStoryFlag: 'viral_meme_star',
          },
        ],
      },
      {
        id: 'sprint_away',
        label: { en: 'Cover your face and sprint into a convenience store', vi: 'Che mặt chạy thẳng vào cửa hàng tiện lợi' },
        outcomes: [
          {
            weight: 100,
            text: {
              en: 'Even your dramatic sprint got remixed to techno music for 900k views!',
              vi: 'Ngay cả cú chạy trốn của bạn cũng bị ghép nhạc remix đạt 900k view!',
            },
            effects: { happiness: 5, health: 2 },
            setStoryFlag: 'viral_meme_star',
          },
        ],
      },
    ],
  },
  {
    id: 'chain_reality_show',
    minAge: 20,
    maxAge: 65,
    category: 'viral',
    icon: 'activities',
    requiredStoryFlag: 'viral_meme_star',
    forbiddenStoryFlag: 'reality_show_done',
    title: { en: 'Prime-Time Reality TV Invitation', vi: 'Lời Mời Tham Gia Gameshow Thực Tế' },
    prompt: {
      en: 'Producers remembered your viral street meme and invited you onto "Island Survival Millionaire" for a huge appearance fee!',
      vi: 'Đài truyền hình nhớ tới meme đình đám của bạn và mời tham gia show "Sinh Tồn Đảo Hoang" với cát-xê khủng!',
    },
    choices: [
      {
        id: 'go_all_out',
        label: { en: 'Join the show and stir up dramatic alliances', vi: 'Tham gia hết mình và tạo drama liên minh' },
        outcomes: [
          {
            weight: 60,
            text: {
              en: 'You outlasted every rival and won the {usd:65000} grand finale prize!',
              vi: 'Bạn vượt qua toàn bộ đối thủ và ẵm trọn giải Quán quân {usd:65000}!',
            },
            effects: { cash: 65_000, happiness: 18, health: -4 },
            setStoryFlag: 'reality_show_done',
          },
          {
            weight: 40,
            text: {
              en: 'You got voted off in episode 2 for eating the camp coconuts, still pocketing {usd:8000}.',
              vi: 'Bạn bị loại ở tập 2 vì lỡ ăn hết dừa của đội, vẫn bỏ túi {usd:8000} cát-xê.',
            },
            effects: { cash: 8000, happiness: 4 },
            setStoryFlag: 'reality_show_done',
          },
        ],
      },
      {
        id: 'decline_gracefully',
        label: { en: 'Sell merchandise rights instead of going', vi: 'Bán bản quyền hình ảnh thay vì đi quay' },
        outcomes: [
          {
            weight: 100,
            text: {
              en: 'Easy licensing royalties with zero mosquito bites!',
              vi: 'Thu tiền bản quyền nhẹ nhàng mà chẳng tốn giọt mồ hôi nào!',
            },
            effects: { cash: 12_000, smarts: 3, happiness: 6 },
            setStoryFlag: 'reality_show_done',
          },
        ],
      },
    ],
  },
  {
    id: 'chain_neighbor_feud',
    minAge: 21,
    maxAge: 70,
    category: 'dilemma',
    icon: 'realestate',
    forbiddenStoryFlag: 'neighbor_feud_started',
    title: { en: 'Midnight Karaoke War Next Door', vi: 'Cuộc Chiến Loa Kéo Lúc Nửa Đêm' },
    prompt: {
      en: 'Your next-door neighbor bought a concert-grade speaker and has been belting tragic ballads at 1:30 AM every Tuesday.',
      vi: 'Hàng xóm sát vách vừa tậu dàn loa kẹo kéo công suất lớn và gào thét nhạc sầu lúc 1 giờ 30 sáng.',
    },
    choices: [
      {
        id: 'bring_snacks_talk',
        label: { en: 'Knock politely with late-night snacks and ask nicely', vi: 'Mang đồ ăn nhẹ sang gõ cửa nói chuyện khéo léo' },
        outcomes: [
          {
            weight: 65,
            text: {
              en: 'They felt embarrassed, turned down the bass, and invited you to weekend BBQ!',
              vi: 'Họ ngại ngùng vặn nhỏ âm lượng ngay và còn mời bạn cuối tuần sang ăn nướng!',
            },
            effects: { happiness: 7, karma: 6 },
            addFriend: true,
          },
          {
            weight: 35,
            text: {
              en: 'They slammed the door and cranked the reverb even louder!',
              vi: 'Họ sập cửa cái rầm rồi vặn tiếng vang to gấp đôi!',
            },
            effects: { happiness: -9, sanity: -6 },
            setStoryFlag: 'neighbor_feud_started',
          },
        ],
      },
      {
        id: 'blast_opera_back',
        label: { en: 'Point speakers at their wall and blast 6 AM opera', vi: 'Chĩa loa sang tường nhà họ bật nhạc opera lúc 6h sáng' },
        outcomes: [
          {
            weight: 100,
            text: {
              en: 'The petty acoustic war has officially begun. Neither side slept a wink.',
              vi: 'Chiến tranh âm thanh chính thức nổ ra. Cả hai nhà đều mất ngủ trắng đêm.',
            },
            effects: { health: -4, happiness: 3, karma: -6, sanity: -7 },
            setStoryFlag: 'neighbor_feud_started',
          },
        ],
      },
    ],
  },
  {
    id: 'chain_neighbor_escalation',
    minAge: 23,
    maxAge: 80,
    category: 'dilemma',
    icon: 'activities',
    requiredStoryFlag: 'neighbor_feud_started',
    forbiddenStoryFlag: 'neighbor_feud_resolved',
    title: { en: 'The Great Trash-Bin Blockade', vi: 'Trận Chiến Thùng Rác Trước Ngõ' },
    prompt: {
      en: 'Your feuding neighbor parked three giant potted palms blocking your driveway in retaliation.',
      vi: 'Ông hàng xóm thù dai vừa kê ba chậu cây cảnh khổng lồ chắn ngay lối ra vào nhà bạn để trả đũa.',
    },
    choices: [
      {
        id: 'call_mediators',
        label: { en: 'Document it and get the neighborhood committee to mediate', vi: 'Chụp ảnh báo tổ dân phố / ban quản lý hòa giải' },
        outcomes: [
          {
            weight: 100,
            text: {
              en: 'Officials ordered them to clear the lane and pay a nuisance fine. Peace restored!',
              vi: 'Tổ dân phố lập biên bản buộc dọn chậu cây và phạt hành chính. Hòa bình lặp lại!',
            },
            effects: { happiness: 10, smarts: 3 },
            setStoryFlag: 'neighbor_feud_resolved',
          },
        ],
      },
      {
        id: 'relocate_night',
        label: { en: 'Hire a forklift at 3 AM to place them on their roof', vi: 'Thuê xe nâng lúc 3h sáng cẩu cả 3 chậu lên mái nhà họ' },
        outcomes: [
          {
            weight: 50,
            text: {
              en: 'Legendary petty victory! They were too baffled to retaliate.',
              vi: 'Pha trả đũa đi vào huyền thoại! Nhà họ ngơ ngác không dám ho he thêm lời nào.',
            },
            effects: { cash: -450, happiness: 14, karma: -10 },
            setStoryFlag: 'neighbor_feud_resolved',
          },
          {
            weight: 50,
            text: {
              en: 'A porch camera caught you! You paid {usd:1600} in fines and damages.',
              vi: 'Camera hiên nhà quay trúng mặt bạn! Bạn mất {usd:1600} tiền bồi thường.',
            },
            effects: { cash: -1600, happiness: -10, sanity: -8 },
            setStoryFlag: 'neighbor_feud_resolved',
          },
        ],
      },
    ],
  },
  // ===================== DRAMATIC CULTURAL & WORKPLACE EVENTS =====================
  {
    id: 'cultural_tet_interrogation',
    minAge: 23,
    maxAge: 38,
    category: 'dilemma',
    icon: 'lixi',
    title: { en: 'Holiday Auntie Interrogation', vi: 'Màn Hỏi Thăm "Bao Giờ Lấy Chồng/Vợ?"' },
    prompt: {
      en: 'At the big family dinner table, three aunties lock eyes on you and ask loudly: "So when are you buying a house and getting married?"',
      vi: 'Giữa mâm cơm sum họp đầu năm, ba cô dì đồng loạt quay sang hỏi to: "Thế bao giờ mới mua nhà, cưới vợ/chồng đây cháu?"',
    },
    choices: [
      {
        id: 'flex_career',
        label: { en: 'Share your latest achievements with a warm smile', vi: 'Mỉm cười tự tin khoe thành tựu công việc gần đây' },
        outcomes: [
          {
            weight: 80,
            text: {
              en: 'They nodded in awe and slipped you a bonus lucky envelope!',
              vi: 'Các cô dì gật gù nể phục và dúi thêm cho bạn phong bao lì xì lấy lộc!',
            },
            effects: { cash: 250, happiness: 8 },
          },
          {
            weight: 20,
            text: {
              en: 'They compared you to your cousin who "just became a VP at 24."',
              vi: 'Họ vẫn kịp so sánh bạn với "con nhà người ta mới 24 tuổi đã làm phó giám đốc".',
            },
            effects: { happiness: -7, sanity: -5 },
          },
        ],
      },
      {
        id: 'deflect_humor',
        label: { en: 'Joke "I’m married to my bank account" and pass snacks', vi: 'Đùa vui "Cháu đang bận làm giàu" rồi gắp thức ăn mời các bác' },
        outcomes: [
          {
            weight: 100,
            text: {
              en: 'The whole table burst into laughter and moved on peacefully.',
              vi: 'Cả bàn tiệc cười vang vui vẻ và chuyển sang chủ đề khác.',
            },
            effects: { happiness: 6, smarts: 2 },
          },
        ],
      },
    ],
  },
  {
    id: 'workplace_betrayal',
    minAge: 21,
    maxAge: 62,
    category: 'career',
    icon: 'occupation',
    requiresJob: true,
    title: { en: 'Rival Stole Your Slide Deck!', vi: 'Đồng Nghiệp Chơi Xấu Cướp Công!' },
    prompt: {
      en: 'Five minutes before the executive review, you discover a slick coworker swapped your name off the winning proposal and presented it as theirs!',
      vi: 'Năm phút trước cuộc họp ban giám đốc, bạn phát hiện đồng nghiệp đã xóa tên bạn khỏi bản đề án tâm huyết để nhận công!',
    },
    choices: [
      {
        id: 'expose_git_history',
        label: { en: 'Calmly open version history & raw data live', vi: 'Bình tĩnh mở lịch sử chỉnh sửa file & số liệu gốc tại chỗ' },
        outcomes: [
          {
            weight: 85,
            text: {
              en: 'Busted! Leadership praised your composure and gave you a spot bonus!',
              vi: 'Bắt tại trận! Ban lãnh đạo khen sự sắc bén của bạn và thưởng nóng ngay lập tức!',
            },
            effects: { cash: 1800, smarts: 4, happiness: 10 },
          },
          {
            weight: 15,
            text: {
              en: 'The VP hated public drama and scolded both of you.',
              vi: 'Phó tổng giám đốc khó chịu vì tranh cãi công khai và khiển trách cả hai.',
            },
            effects: { happiness: -8, sanity: -6 },
          },
        ],
      },
      {
        id: 'ask_hard_question',
        label: { en: 'Ask them a deep technical question they cannot answer', vi: 'Đặt một câu hỏi chuyên môn hóc búa ngay phần hỏi đáp' },
        outcomes: [
          {
            weight: 100,
            text: {
              en: 'They froze on stage for 20 awkward seconds while you stepped in seamlessly!',
              vi: 'Kẻ cướp công đứng hình 20 giây trước cả phòng trong khi bạn giải đáp trôi chảy!',
            },
            effects: { smarts: 6, happiness: 9 },
          },
        ],
      },
    ],
  },
  {
    id: 'cultural_tra_chanh_pitch',
    minAge: 18,
    maxAge: 36,
    category: 'wealth',
    icon: 'partTime',
    title: { en: 'Sidewalk Iced-Tea Startup Pitch', vi: 'Ý Tưởng Khởi Nghiệp Quán Trà Chanh' },
    prompt: {
      en: 'While sitting on tiny plastic stools drinking lemon iced tea, two energetic friends pitch opening a trendy street beverage kiosk together.',
      vi: 'Ngồi ghế nhựa vỉa hè uống trà chanh, hai người bạn rủ bạn hùn vốn {usd:1500} mở chuỗi ki-ốt đồ uống bắt trend.',
    },
    choices: [
      {
        id: 'invest_kiosk',
        label: { en: 'Chip in {usd:1500} as seed partner', vi: 'Góp {usd:1500} làm cổ đông sáng lập' },
        outcomes: [
          {
            weight: 55,
            text: {
              en: 'Lines wrapped around the block! Your share paid back {usd:7200} in profits!',
              vi: 'Khách xếp hàng dài kín vỉa hè! Bạn thu về {usd:7200} tiền lời chia cổ tức!',
            },
            effects: { cash: 5700, happiness: 12 },
          },
          {
            weight: 45,
            text: {
              en: 'Heavy rain and high rent sank the kiosk after two months.',
              vi: 'Mưa bão kéo dài và tiền mặt bằng cao khiến quán phải đóng cửa sau 2 tháng.',
            },
            effects: { cash: -1500, happiness: -7 },
          },
        ],
      },
      {
        id: 'just_cheer',
        label: { en: 'Offer free branding advice and wish them luck', vi: 'Góp ý miễn phí về thương hiệu và chúc họ may mắn' },
        outcomes: [
          {
            weight: 100,
            text: {
              en: 'They appreciated your sharp tips and treated you to free tea all summer.',
              vi: 'Họ cảm kích những góp ý sắc sảo và bao bạn uống trà chanh miễn phí cả mùa hè.',
            },
            effects: { smarts: 3, happiness: 5 },
          },
        ],
      },
    ],
  },
  {
    id: 'dramatic_subway_standoff',
    minAge: 18,
    maxAge: 70,
    category: 'dilemma',
    icon: 'activities',
    title: { en: 'Lost Suitcase at Rush Hour', vi: 'Chiếc Vali Bí Ẩn Ở Nhà Ga Giờ Cao Điểm' },
    prompt: {
      en: 'Rushing through a packed transit station, you see a panicked tourist realizing their passport backpack just stayed inside the departing train.',
      vi: 'Giữa giờ cao điểm tại nhà ga đông đúc, một du khách hốt hoảng nhận ra ba lô hộ chiếu vừa bị kẹt lại trên chuyến tàu sắp đóng cửa.',
    },
    choices: [
      {
        id: 'hold_door_hero',
        label: { en: 'Sprint and alert the conductor just in time', vi: 'Chạy nước rút báo nhân viên ga kịp thời' },
        outcomes: [
          {
            weight: 100,
            text: {
              en: 'The conductor retrieved the bag! The relieved tourist bought you dinner and tipped {usd:300}!',
              vi: 'Nhân viên kịp lấy lại ba lô! Vị du khách cảm ơn rối rít và hậu tạ {usd:300}!',
            },
            effects: { cash: 300, happiness: 11, karma: 10 },
          },
        ],
      },
      {
        id: 'stay_schedule',
        label: { en: 'Keep walking so you do not miss your own transfer', vi: 'Đi tiếp kẻo lỡ chuyến xe của bản thân' },
        outcomes: [
          {
            weight: 100,
            text: {
              en: 'You made your train on time, though their panicked face lingered in memory.',
              vi: 'Bạn bắt kịp chuyến tàu đúng giờ, nhưng ánh mắt hoảng hốt ấy cứ vương vấn mãi.',
            },
            effects: { happiness: -3, karma: -2 },
          },
        ],
      },
    ],
  },
  {
    id: 'dramatic_office_syndicate',
    minAge: 20,
    maxAge: 65,
    category: 'wealth',
    icon: 'lottery',
    requiresJob: true,
    title: { en: 'The Office Lottery Syndicate', vi: 'Hội Mua Chung Vé Số Công Ty' },
    prompt: {
      en: 'Your entire department is pooling {usd:100} each for a record {usd:400000000} rollover jackpot ticket. Everyone is staring at you.',
      vi: 'Cả phòng ban rủ nhau góp mỗi người {usd:100} mua vé số giải độc đắc kỷ lục. Ai cũng đang nhìn xem bạn có tham gia không.',
    },
    choices: [
      {
        id: 'join_pool',
        label: { en: 'Throw {usd:100} into the envelope', vi: 'Góp {usd:100} chung vui cùng đồng nghiệp' },
        outcomes: [
          {
            weight: 15,
            text: {
              en: 'WAIT—YOUR GROUP HIT FIVE NUMBERS! Your share came out to {usd:95000}!',
              vi: 'TRỜI ƠI—NHÓM BẠN TRÚNG GIẢI LỚN! Phần chia của bạn lên tới {usd:95000}!',
            },
            effects: { cash: 95_000, happiness: 25 },
          },
          {
            weight: 85,
            text: {
              en: 'Not a single number matched, though the office banter was priceless.',
              vi: 'Không trúng số nào cả, nhưng cả phòng có một buổi trưa hò reo cực vui.',
            },
            effects: { cash: -100, happiness: 4 },
            feedbackCue: 'disappointed',
          },
        ],
      },
      {
        id: 'skip_pool',
        label: { en: 'Skip it—keep your {usd:100}', vi: 'Không góp—giữ lại {usd:100} cho chắc' },
        outcomes: [
          {
            weight: 90,
            text: {
              en: 'They lost cleanly, making you look like the sole financial genius in the room.',
              vi: 'Cả phòng trượt sạch sẽ, khiến bạn trông như thiên tài tài chính duy nhất.',
            },
            effects: { smarts: 2, happiness: 3 },
          },
          {
            weight: 10,
            text: {
              en: 'They won {usd:18000} each and bought matching watches. Pain.',
              vi: 'Cả phòng trúng mỗi người {usd:18000} và rủ nhau đi mua đồng hồ. Đau lòng thật sự.',
            },
            effects: { happiness: -16, sanity: -12 },
            feedbackCue: 'disappointed',
            disappointmentKind: 'missed_chance',
          },
        ],
      },
    ],
  },
  {
    id: 'dramatic_heartbreak_betrayal',
    minAge: 18,
    maxAge: 60,
    category: 'romance',
    icon: 'relationships',
    requiresPartner: true,
    title: { en: 'Secret Text at Midnight', vi: 'Tin Nhắn Lạ Lúc Nửa Đêm' },
    prompt: {
      en: 'While charging {partner}’s phone, an incoming message pops up with three heart emojis from "Backup Plan 💋".',
      vi: 'Khi cắm sạc điện thoại giúp {partner}, màn hình hiện tin nhắn đầy icon trái tim từ "Phương Án Dự Phòng 💋".',
    },
    choices: [
      {
        id: 'confront_calmly',
        label: { en: 'Wake them up and demand the truth right now', vi: 'Đánh thức dậy hỏi rõ trắng đen ngay lập tức' },
        outcomes: [
          {
            weight: 55,
            text: {
              en: 'Turns out it was their chaotic sibling trolling their contact list—false alarm!',
              vi: 'Hóa ra là đứa em nghịch ngợm đổi tên danh bạ để trêu chọc—hú vía một phen!',
            },
            effects: { happiness: 4 },
          },
          {
            weight: 45,
            text: {
              en: 'They stammered a guilty confession. Your heart sank to the floor.',
              vi: 'Họ ấp úng thú nhận tất cả. Trái tim bạn như vỡ vụn trong đêm.',
            },
            effects: { happiness: -22, sanity: -18 },
          },
        ],
      },
      {
        id: 'investigate_quietly',
        label: { en: 'Sleep on it and check calmly in the morning', vi: 'Kiềm chế bình tĩnh chờ sáng mai nói chuyện' },
        outcomes: [
          {
            weight: 100,
            text: {
              en: 'A tense morning talk revealed miscommunication, though trust took a small hit.',
              vi: 'Cuộc nói chuyện căng thẳng sáng hôm sau hóa giải hiểu lầm nhưng lòng tin có chút rạn nứt.',
            },
            effects: { happiness: -6, smarts: 3, sanity: -6 },
          },
        ],
      },
    ],
  },
  {
    id: 'dramatic_midnight_alley',
    minAge: 18,
    maxAge: 75,
    category: 'health',
    icon: 'healthMind',
    title: { en: 'Freak Monsoon Signboard Crash', vi: 'Biển Quảng Cáo Rơi Trong Bão Lớn' },
    prompt: {
      en: 'Walking home in fierce gale winds, a metallic shop sign creaks violently directly above your head!',
      vi: 'Đang đi bộ về trong cơn giông lốc dữ dội, một tấm biển quảng cáo bằng sắt bỗng gãy chốt ngay trên đầu bạn!',
    },
    choices: [
      {
        id: 'dive_forward',
        label: { en: 'Dive forward into a storefront alcove', vi: 'Lao người về phía trước vào mái hiên' },
        outcomes: [
          {
            weight: 80,
            text: {
              en: 'Inches to spare! Adrenaline surged as the steel crashed right behind your heels.',
              vi: 'Chỉ cách đúng vài centimet! Khung sắt đập xuống ngay sau gót chân bạn.',
            },
            effects: { health: 2, happiness: 5 },
          },
          {
            weight: 20,
            text: {
              en: 'Debris clipped your shoulder, sending you to urgent care.',
              vi: 'Mảnh vỡ quẹt trúng vai khiến bạn phải vào phòng cấp cứu.',
            },
            effects: { health: -16, cash: -450, happiness: -10, sanity: -8 },
          },
        ],
      },
      {
        id: 'pull_elder_back',
        label: { en: 'Yank a nearby pedestrian out of the danger zone', vi: 'Kéo vội người đi đường bên cạnh lùi lại' },
        outcomes: [
          {
            weight: 100,
            text: {
              en: 'You saved both of you! Local news praised your split-second heroism!',
              vi: 'Bạn cứu cả hai thoát nạn trong gang tấc! Báo địa phương ca ngợi hành động dũng cảm!',
            },
            effects: { karma: 15, happiness: 14, cash: 500 },
          },
        ],
      },
    ],
  },
  // ===================== SECRET MUTANT & SANITY EVENTS =====================
  {
    id: 'mutant_awakening_child',
    minAge: 5,
    maxAge: 11,
    category: 'mutant',
    icon: 'mutant',
    requiresMutant: true,
    title: { en: 'Glowing Eyes & Floating Spoons', vi: 'Đôi Mắt Phát Sáng & Thìa Tự Bay' },
    prompt: {
      en: 'While staring angrily at your homework, every metal spoon in the kitchen suddenly lifts into mid-air and begins spinning!',
      vi: 'Khi bạn nhìn chằm chằm vào bài tập về nhà trong cơn bực bội, toàn bộ thìa inox trong bếp bỗng bay lơ lửng và xoay tròn!',
    },
    choices: [
      {
        id: 'focus_powers',
        label: { en: 'Practice controlling the kinetic pulse in secret', vi: 'Lén tập luyện kiểm soát luồng năng lượng' },
        outcomes: [
          {
            weight: 100,
            text: {
              en: 'Your mind expanded beyond ordinary human limits—though whispers echo in your skull.',
              vi: 'Tâm trí bạn vượt qua giới hạn người thường—dù những tiếng thì thầm bắt đầu vang vọng.',
            },
            effects: { smarts: 12, happiness: 4, sanity: -12 },
          },
        ],
      },
      {
        id: 'suppress_powers',
        label: { en: 'Drop them quickly and hide under the blanket', vi: 'Thả rơi xuống ngay và trùm chăn che giấu' },
        outcomes: [
          {
            weight: 100,
            text: {
              en: 'You calmed the storm inside, preserving a shred of normal childhood.',
              vi: 'Bạn kìm nén được cơn bão bên trong để giữ lấy tuổi thơ bình yên.',
            },
            effects: { happiness: -2, sanity: 4 },
          },
        ],
      },
    ],
  },
  {
    id: 'mutant_school_whispers',
    minAge: 12,
    maxAge: 18,
    category: 'mutant',
    icon: 'sanity',
    requiresMutant: true,
    title: { en: 'A Thousand Thoughts at Once', vi: 'Hàng Nghìn Suy Nghĩ Vang Lên Cùng Lúc' },
    prompt: {
      en: 'During a crowded school assembly, your telepathy accidentally unlocks—flooding your brain with every classmate’s raw insecurities and mockery.',
      vi: 'Giữa buổi chào cờ đông đúc, năng lực ngoại cảm bỗng bùng phát—tràn ngập đầu bạn là mọi suy nghĩ phán xét của cả sân trường.',
    },
    choices: [
      {
        id: 'embrace_void',
        label: { en: 'Let the dark psychic static wash over you', vi: 'Mặc kệ làn sóng tâm linh đen tối tràn qua' },
        outcomes: [
          {
            weight: 100,
            text: {
              en: 'Lights flickered across the auditorium. You realized humanity feels small and fragile.',
              vi: 'Đèn hội trường chớp tắt liên hồi. Bạn nhận ra nhân loại thật nhỏ bé và mong manh.',
            },
            effects: { smarts: 6, happiness: -10, sanity: -24 },
          },
        ],
      },
      {
        id: 'shield_mind',
        label: { en: 'Breathe slowly and build a mental firewall', vi: 'Hít thở sâu dựng tường chắn tâm trí' },
        outcomes: [
          {
            weight: 100,
            text: {
              en: 'The noise faded into silence, leaving only a lingering migraine.',
              vi: 'Tiếng ồn dần lắng xuống, chỉ còn lại cơn đau đầu âm ỉ.',
            },
            effects: { health: -3, sanity: -8 },
          },
        ],
      },
    ],
  },
  {
    id: 'mutant_containment_agents',
    minAge: 19,
    maxAge: 70,
    category: 'mutant',
    icon: 'mutant',
    requiresMutant: true,
    title: { en: 'Black Vans Outside Your Door', vi: 'Những Chiếc Xe Đen Trước Cửa' },
    prompt: {
      en: 'Agents from a covert bio-containment bureau detected your anomalous brainwaves and offered "protective custody" or a {usd:50000} silence stipend.',
      vi: 'Đặc vụ từ cục kiểm soát dị nhân phát hiện sóng não bất thường của bạn và đề nghị "bảo hộ đặc biệt" hoặc gói im lặng {usd:50000}.',
    },
    choices: [
      {
        id: 'warp_their_minds',
        label: { en: 'Rewrite their memories & take their briefcase cash', vi: 'Xóa ký ức đám đặc vụ và lấy vali tiền mặt' },
        outcomes: [
          {
            weight: 100,
            text: {
              en: 'They saluted a streetlight and drove away—while your grip on reality cracked further.',
              vi: 'Chúng chào cột đèn rồi lái xe đi—còn lý trí của bạn rạn nứt thêm một mảng lớn.',
            },
            effects: { cash: 65_000, sanity: -28, karma: -12 },
          },
        ],
      },
      {
        id: 'cooperate_test',
        label: { en: 'Submit to harmless scans for the {usd:50000} stipend', vi: 'Chấp nhận kiểm tra sinh học để nhận {usd:50000}' },
        outcomes: [
          {
            weight: 100,
            text: {
              en: 'Cold needles and bright lamps rattled your nerves, yet you left richer.',
              vi: 'Những mũi kim lạnh và đèn pha làm bạn căng thẳng tột độ, nhưng túi tiền dày lên.',
            },
            effects: { cash: 50_000, health: -6, sanity: -14 },
          },
        ],
      },
    ],
  },
  {
    id: 'nepo_anti_corruption_raid',
    minAge: 16,
    maxAge: 95,
    category: 'dilemma',
    icon: 'siphonTax',
    title: {
      en: 'Special Anti-Corruption Investigation',
      vi: 'Thanh tra Đặc biệt Phòng chống Tham nhũng',
    },
    prompt: {
      en: 'Whistleblowers leaked offshore ledgers linking your name to missing public tax funds! Central investigators just froze your doors for questioning.',
      vi: 'Người tố giác đã tung ra sổ sách bí mật nối tên bạn với hàng loạt khoản tiền thuế thất thoát! Đoàn Thanh tra Trung ương vừa ập đến niêm phong hồ sơ.',
    },
    choices: [
      {
        id: 'nepo_bribe_inspectors',
        label: {
          en: 'Pay a massive cash bribe to bury the file (-35% cash)',
          vi: 'Chi đậm tiền mặt để ém nhẹm hồ sơ (-35% tiền mặt)',
        },
        outcomes: [
          {
            weight: 68,
            text: {
              en: 'Envelopes changed hands in a dark garage. The audit report mysteriously vanished.',
              vi: 'Những chiếc vali tiền mặt đã đổi chủ trong hầm xe. Hồ sơ thanh tra bỗng dưng biến mất.',
            },
            effects: { happiness: 4, karma: -14 },
            nepoEffects: { confiscateCashPct: 0.35, clearAudit: true },
          },
          {
            weight: 32,
            text: {
              en: 'The lead inspector recorded your bribe attempt! You lost the cash AND took a 3-year sentence.',
              vi: 'Trưởng đoàn thanh tra đã ghi âm lại hành vi hối lộ! Bạn mất trắng tiền và lĩnh án 3 năm tù.',
            },
            effects: { happiness: -25, karma: -18 },
            addPrisonYears: 3,
            nepoEffects: { confiscateCashPct: 0.55, clearAudit: true },
          },
        ],
      },
      {
        id: 'nepo_scapegoat',
        label: {
          en: 'Pin every forged signature on a junior assistant',
          vi: 'Đổ toàn bộ tội ký khống lên đầu cấp dưới làm vật tế thần',
        },
        outcomes: [
          {
            weight: 60,
            text: {
              en: 'Your assistant took the fall while your family connections shielded your name.',
              vi: 'Cấp dưới gánh toàn bộ án thay bạn nhờ thế lực gia đình đứng sau che chắn.',
            },
            effects: { karma: -22, happiness: -2 },
            nepoEffects: { clearAudit: true },
          },
          {
            weight: 40,
            text: {
              en: 'The assistant handed over text messages proving your guilt! 40% of your cash was seized.',
              vi: 'Cấp dưới tung toàn bộ tin nhắn chỉ đạo của bạn! 40% tiền mặt bị tịch thu và bạn ngồi tù.',
            },
            effects: { happiness: -22, karma: -15 },
            addPrisonYears: 2,
            nepoEffects: { confiscateCashPct: 0.4, clearAudit: true },
          },
        ],
      },
      {
        id: 'nepo_flee_abroad',
        label: {
          en: 'Board a midnight private flight & flee abroad with your wealth',
          vi: 'Lên chuyến bay đêm trốn ra nước ngoài cùng khối tài sản',
        },
        outcomes: [
          {
            weight: 100,
            text: {
              en: 'You slipped across the border hours before the warrant hit, sacrificing your local career to keep your fortune.',
              vi: 'Bạn tẩu thoát qua biên giới ngay trước khi có lệnh bắt, bỏ lại chức vụ trong nước nhưng giữ được tài sản.',
            },
            effects: { happiness: -8, karma: -16 },
            nepoEffects: { fleeCountry: true, confiscateCashPct: 0.1, clearAudit: true },
          },
        ],
      },
      {
        id: 'nepo_face_audit',
        label: {
          en: 'Surrender & let the court seize illicit funds',
          vi: 'Ra trình diện và nộp lại tiền khắc phục hậu quả',
        },
        outcomes: [
          {
            weight: 100,
            text: {
              en: 'Authorities confiscated 65% of your cash reserves and handed down a prison sentence.',
              vi: 'Cơ quan chức năng tịch thu 65% tiền mặt của bạn và tuyên án tù giam.',
            },
            effects: { happiness: -20, karma: 6 },
            addPrisonYears: 2,
            nepoEffects: { confiscateCashPct: 0.65, clearAudit: true },
          },
        ],
      },
    ],
  },
  {
    id: 'nepo_media_leak_scandal',
    minAge: 16,
    maxAge: 95,
    category: 'dilemma',
    icon: 'coverTracks',
    title: {
      en: 'Investigative Journalists Exposed Your Lifestyle',
      vi: 'Báo chí Phanh phui Khối tài sản Bất minh',
    },
    prompt: {
      en: 'Viral photos of your luxury spending triggered public outrage demanding an audit into your family’s government contracts.',
      vi: 'Loạt ảnh ăn chơi xa hoa của bạn bị phát tán gây phẫn nộ dư luận, kéo theo làn sóng đòi thanh tra các dự án công của gia đình.',
    },
    choices: [
      {
        id: 'nepo_suppress_press',
        label: {
          en: 'Use family connections to pull the story offline',
          vi: 'Dùng quan hệ chỉ đạo gỡ bài và bịt miệng truyền thông',
        },
        outcomes: [
          {
            weight: 65,
            text: {
              en: 'The articles vanished overnight, though inspectors are quietly watching closer.',
              vi: 'Các bài báo bị gỡ sạch chỉ sau một đêm, nhưng thanh tra bắt đầu để mắt kỹ hơn.',
            },
            effects: { karma: -10, happiness: 2 },
            nepoEffects: { auditHeatDelta: 12 },
          },
          {
            weight: 35,
            text: {
              en: 'Censoring the story backfired into an even bigger scandal!',
              vi: 'Hành động bịt miệng phản tác dụng khiến bê bối bùng nổ dữ dội hơn!',
            },
            effects: { happiness: -12, karma: -12 },
            nepoEffects: { auditHeatDelta: 26 },
          },
        ],
      },
      {
        id: 'nepo_donate_pr',
        label: {
          en: 'Stage a charity gala & pay off PR spin (-15% cash)',
          vi: 'Tổ chức từ thiện đánh bóng tên tuổi (-15% tiền mặt)',
        },
        outcomes: [
          {
            weight: 100,
            text: {
              en: 'Front-page charity photos cooled down public anger and lowered audit pressure.',
              vi: 'Hình ảnh làm từ thiện ngập tràn mặt báo giúp hạ nhiệt dư luận và giảm áp lực thanh tra.',
            },
            effects: { happiness: 3, karma: 4 },
            nepoEffects: { confiscateCashPct: 0.15, auditHeatDelta: -22 },
          },
        ],
      },
    ],
  },
];

export const MODEL_SCOUT_EVENT: GameEvent = {
  id: 'model_scout_discovery',
  minAge: 16,
  maxAge: 38,
  minLooks: 71,
  excludeCareerTrackId: 'model',
  category: 'career',
  icon: 'modelScout',
  title: {
    en: 'Scouted by a Modeling Agency!',
    vi: 'Được Chuyên Gia Tuyển Mẫu Phát Hiện!',
  },
  prompt: {
    en: 'While walking through a bustling downtown avenue, a sharp-eyed fashion scout stops you and hands over an embossed agency card. Impressed by your striking presence, they invite you to sign on as an Ordinary Model and climb all the way to Supermodel!',
    vi: 'Khi đang dạo bước trên đại lộ trung tâm, một chuyên gia tuyển chọn người mẫu tinh mắt bước tới trao danh thiếp của công ty quản lý thời trang. Ấn tượng trước ngoại hình nổi bật của bạn, họ mời bạn ký hợp đồng khởi đầu ở vị trí Người mẫu Thường và phát triển lên tới Siêu mẫu Quốc tế!',
  },
  choices: [
    {
      id: 'accept_model_contract',
      label: {
        en: 'Accept the contract & start as an Ordinary Model',
        vi: 'Nhận lời mời & khởi đầu ở vị trí Người mẫu Thường',
      },
      outcomes: [
        {
          weight: 100,
          text: {
            en: 'You signed with the agency, shot your debut comp-card portfolio, and stepped onto the runway ladder as an Ordinary Model!',
            vi: 'Bạn chính thức ký hợp đồng cùng công ty quản lý, chụp bộ ảnh hồ sơ đầu tay và bước vào con đường Người mẫu Thường!',
          },
          effects: { cash: 1200, happiness: 14, looks: 3 },
          setStoryFlag: 'model_scout_accepted',
          startCareerTrackId: 'model',
        },
      ],
    },
    {
      id: 'negotiate_model_bonus',
      label: {
        en: 'Negotiate for a stronger agency portfolio & signing bonus',
        vi: 'Đàm phán để nhận gói chụp ảnh hồ sơ & thưởng ký hợp đồng cao hơn',
      },
      outcomes: [
        {
          weight: 70,
          text: {
            en: 'The scout admired your poise and upgraded your starter contract with a bigger signing advance! You debuted as an Ordinary Model.',
            vi: 'Chuyên gia tuyển mẫu ấn tượng với sự tự tin của bạn và nâng mức thưởng ký hợp đồng! Bạn chính thức ra mắt với vai trò Người mẫu Thường.',
          },
          effects: { cash: 2600, happiness: 16, looks: 4, smarts: 2 },
          setStoryFlag: 'model_scout_accepted',
          startCareerTrackId: 'model',
        },
        {
          weight: 30,
          text: {
            en: 'The agency stuck to standard rookie terms, yet still welcomed you aboard as an Ordinary Model.',
            vi: 'Công ty giữ nguyên đãi ngộ tiêu chuẩn cho tân binh nhưng vẫn vui vẻ đón bạn gia nhập đội ngũ Người mẫu Thường.',
          },
          effects: { cash: 900, happiness: 10, looks: 2 },
          setStoryFlag: 'model_scout_accepted',
          startCareerTrackId: 'model',
        },
      ],
    },
    {
      id: 'decline_model_scout',
      label: {
        en: 'Politely decline and stay on your current path',
        vi: 'Lịch sự từ chối và tiếp tục con đường hiện tại',
      },
      outcomes: [
        {
          weight: 100,
          text: {
            en: 'You thanked the scout for the compliment and kept walking with a confident smile.',
            vi: 'Bạn cảm ơn lời khen của chuyên gia tuyển mẫu và tiếp tục hành trình với nụ cười tự tin.',
          },
          effects: { happiness: 6, looks: 1 },
          feedbackCue: 'disappointed',
          disappointmentKind: 'missed_chance',
        },
      ],
    },
  ],
};

LIFE_EVENTS.push(MODEL_SCOUT_EVENT);



