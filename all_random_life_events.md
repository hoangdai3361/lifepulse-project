# Complete Random Life Events Catalog

> Read-only programmatic export directly from the project source data. Zero game code, data, or properties were modified.

## Summary by Source File & Pool

| Pool | Source File | Pool Type | Event Count |
| --- | --- | --- | ---: |
| Standard Random Life Events (`LIFE_EVENTS`) | `src/data/events.ts` | Legacy / Ordinary | 150 |
| Model Scout Discovery (`MODEL_SCOUT_EVENT`) | `src/data/events.ts` | Legacy / Special Discovery | 1 |
| Special Multi-Stage Encounters (`ENCOUNTER_MULTI_STAGE_EVENTS`) | `src/data/encounterEvents.ts` | Rare Encounter | 13 |
| School Life Multi-Stage Events (`SCHOOL_LIFE_EVENTS`) | `src/data/schoolLifeEvents.ts` | Daily / Ordinary (School) | 14 |
| Family Life Multi-Stage Events (`FAMILY_LIFE_EVENTS`) | `src/data/familyLifeEvents.ts` | Daily / Ordinary (Family) | 15 |
| Multi-Stage Dilemma Events (`MULTI_STAGE_DILEMMA_EVENTS`) | `src/data/multiStageEvents.ts` | Legacy / Standalone Multi-Stage Dilemma | 9 |
| Mutant Dormant Events (`MUTANT_DORMANT_EVENTS`) | `src/data/mutant.ts` | Special Mode (Mutant - Dormant) | 8 |
| Mutant Awakened Events (`MUTANT_AWAKENED_EVENTS`) | `src/data/mutant.ts` | Special Mode (Mutant - Awakened) | 12 |
| Mutant Annual Log Events (`MUTANT_ANNUAL_EVENTS`) | `src/data/mutant.ts` | Special Mode (Mutant - Annual Log) | 22 |
| **TOTAL** | | | **244** |

---

## 1. Standard Random Life Events (`LIFE_EVENTS`) (150)

### 1. `child_blocks_tower` — The Skyscraper Tower / Tòa Tháp Khối Gỗ
- **Source / Pool:** `src/data/events.ts` · Legacy / Ordinary (`childhood`)
- **Ages:** 2–4 | **Conditions:** None
- **Stages:** 1
- **Prompt (EN):** You stacked wooden blocks higher than your own head, and the family cat is eyeing the base.
- **Prompt (VI):** Bạn vừa xếp một tòa tháp khối gỗ cao quá đầu, và chú mèo nhà đang rình mò ở chân tháp.
- **Choices:**
  - **[`protect`] Guard the tower carefully** (*Canh giữ tòa tháp cẩn thận*)
    - w=70: You shielded your masterpiece and finished a two-meter spire! / Bạn bảo vệ thành công tác phẩm và hoàn thành ngọn tháp cao vút! [Effects: Happiness +6, Smarts +5]
    - w=30: The cat nudged your elbow and the blocks tumbled right onto your toes. / Chú mèo huých nhẹ vào khuỷu tay khiến cả tòa tháp đổ trúng ngón chân bạn. [Effects: Happiness -4, Health -3]
  - **[`smash`] Knock it down yourself for fun** (*Tự tay xô đổ cho vui*)
    - w=100: The dramatic crash made you laugh until your cheeks hurt. / Tiếng đổ rầm rộ khiến bạn cười nắc nẻ đến đau cả má. [Effects: Happiness +8]

### 2. `child_veggies` — Broccoli Showdown / Cuộc Chiến Bông Cải Xanh
- **Source / Pool:** `src/data/events.ts` · Legacy / Ordinary (`childhood`)
- **Ages:** 2–5 | **Conditions:** None
- **Stages:** 1
- **Prompt (EN):** Dinner has a mountain of steamed greens. Your parents promise dessert only if the bowl is clean.
- **Prompt (VI):** Bữa tối có một đĩa rau xanh đầy ụ. Bố mẹ hứa chỉ cho ăn tráng miệng nếu bạn ăn sạch.
- **Choices:**
  - **[`eat`] Chew bravely and finish it all** (*Cắn răng ăn sạch không chừa miếng nào*)
    - w=100: Turns out with a little soy sauce it was pretty good—and you earned ice cream! / Hóa ra thêm chút nước tương lại khá ngon—và bạn còn được thưởng kem! [Effects: Happiness +5, Health +6]
  - **[`hide`] Slip it into a napkin** (*Lén giấu vào khăn giấy*)
    - w=50: You pulled off the heist and enjoyed pudding guilt-free. / Bạn qua mặt thành công và thưởng thức bánh pudding ngon lành. [Effects: Happiness +4, Smarts +2]
    - w=50: Your mother spotted the green bulge in your pocket. No dessert tonight. / Mẹ phát hiện bọc rau lùng bùng trong túi áo. Tối nay nhịn tráng miệng. [Effects: Happiness -5]

### 3. `child_marker_wall` — Living Room Mural / Bức Tranh Tường Phòng Khách
- **Source / Pool:** `src/data/events.ts` · Legacy / Ordinary (`childhood`)
- **Ages:** 3–5 | **Conditions:** None
- **Stages:** 1
- **Prompt (EN):** You found an unattended pack of permanent markers right next to a spotless white living room wall.
- **Prompt (VI):** Bạn tìm thấy một hộp bút dạ không phai ngay cạnh bức tường trắng tinh ở phòng khách.
- **Choices:**
  - **[`draw_wall`] Paint a giant dragon on the wall** (*Vẽ một con rồng khổng lồ lên tường*)
    - w=40: Your parents gasped—then actually framed the corner because the proportions were uncanny. / Bố mẹ há hốc—rồi quyết định giữ lại góc tường đó vì nét vẽ quá có hồn. [Effects: Happiness +7, Smarts +4]
    - w=60: You spent the whole afternoon scrubbing with a sponge and soapy water. / Bạn phải dành cả buổi chiều cầm miếng bọt biển cọ tường mỏi nhừ tay. [Effects: Happiness -6]
  - **[`use_paper`] Ask for drawing paper instead** (*Xin giấy vẽ thay vì vẽ lên tường*)
    - w=100: Your parents praised your restraint and bought you a proper sketchbook. / Bố mẹ khen bạn ngoan ngoãn và mua tặng hẳn một tập giấy vẽ xịn. [Effects: Happiness +5, Smarts +5]

### 4. `child_stray_kitten` — Rainy Alley Kitten / Chú Mèo Con Dưới Mưa
- **Source / Pool:** `src/data/events.ts` · Legacy / Ordinary (`childhood`)
- **Ages:** 3–6 | **Conditions:** None
- **Stages:** 1
- **Prompt (EN):** A tiny shivering kitten follows you home from the park.
- **Prompt (VI):** Một chú mèo con ướt sũng, run rẩy đi theo bạn từ công viên về tận cửa nhà.
- **Choices:**
  - **[`beg_keep`] Dry it with a towel and ask to feed it** (*Lau khô cho mèo và xin bố mẹ cho nuôi*)
    - w=80: You warmed the kitten with milk and earned a loyal neighborhood companion. / Bạn ủ ấm và cho mèo uống sữa, có thêm một người bạn nhỏ trung thành. [Effects: Happiness +9, Health +2]
    - w=20: A mild flea bite left you scratching for a few days, though the kitten recovered. / Chú mèo khỏe lại nhưng bạn bị vài nốt bọ chét cắn ngứa ngáy mất mấy hôm. [Effects: Happiness +4, Health -3]
  - **[`shelter`] Bring it to a kind neighbor who rescues cats** (*Đưa sang nhờ cô hàng xóm hay cứu hộ mèo*)
    - w=100: The neighbor adopted the kitten and gave you a warm cookie for your kindness. / Cô hàng xóm nhận nuôi chú mèo và tặng bạn chiếc bánh quy thơm phức. [Effects: Happiness +6, Smarts +2]

### 5. `child_playground_swing` — High-Altitude Swings / Xích Đu Lên Tận Mây
- **Source / Pool:** `src/data/events.ts` · Legacy / Ordinary (`childhood`)
- **Ages:** 4–7 | **Conditions:** None
- **Stages:** 1
- **Prompt (EN):** Another kid dares you to jump off the swing at the highest arc.
- **Prompt (VI):** Một đứa trẻ khác thách bạn nhảy khỏi chiếc xích đu đúng lúc bay lên cao nhất.
- **Choices:**
  - **[`jump`] Launch into the air!** (*Lấy đà bay luôn!*)
    - w=45: You stuck a superhero landing in the sandpit to cheers from the playground! / Bạn tiếp đất chuẩn siêu anh hùng trong hố cát trước tiếng reo hò của cả sân chơi! [Effects: Happiness +10, Health +2, Looks +3]
    - w=55: You belly-flopped into the gravel and bruised both knees. / Bạn đáp mặt xuống nền sỏi và trầy xước cả hai đầu gối. [Effects: Happiness -6, Health -8]
  - **[`decline`] Slow down safely** (*Giảm tốc độ và xuống an toàn*)
    - w=100: The daredevil fell five minutes later while you stayed completely unscathed. / Đứa thách bạn tự nhảy và ngã sấp mặt năm phút sau đó, còn bạn vẫn bình an vô sự. [Effects: Health +2, Smarts +4]

### 6. `child_lucky_red_envelope` — Holiday Gift Money / Phong Bao Lì Xì Ngày Tết
- **Source / Pool:** `src/data/events.ts` · Legacy / Ordinary (`childhood`)
- **Ages:** 3–8 | **Conditions:** None
- **Stages:** 1
- **Prompt (EN):** A visiting relative slips a crisp envelope of gift money into your pocket.
- **Prompt (VI):** Một người họ hàng đến chúc Tết và dúi vào túi bạn một phong bao lì xì dày cộp.
- **Choices:**
  - **[`piggy_bank`] Lock it inside your piggy bank** (*Bỏ ngay vào ống heo tiết kiệm*)
    - w=100: Your parents matched half of what you saved to encourage good habits! / Bố mẹ thấy bạn biết tiết kiệm nên thưởng thêm một nửa số tiền vào quỹ riêng! [Effects: Happiness +5, Smarts +4, Cash +$180 USD]
  - **[`toys`] Spend it immediately on snacks and toys** (*Mua ngay đồ chơi và bánh kẹo*)
    - w=100: You threw an unforgettable afternoon feast for the neighborhood kids. / Bạn khao cả xóm một bữa bánh kẹo linh đình đáng nhớ. [Effects: Happiness +10, Cash +$40 USD]

### 7. `child_piano_discovery` — The Dusty Keyboard / Chiếc Đàn Phím Bụi Phủ
- **Source / Pool:** `src/data/events.ts` · Legacy / Ordinary (`childhood`)
- **Ages:** 4–7 | **Conditions:** None
- **Stages:** 1
- **Prompt (EN):** You discover an old electronic keyboard tucked in the corner and start pressing keys.
- **Prompt (VI):** Bạn tìm thấy chiếc đàn organ cũ trong góc nhà và bắt đầu bấm thử từng phím.
- **Choices:**
  - **[`practice`] Try to copy melodies by ear** (*Tự dò giai điệu bài hát yêu thích*)
    - w=100: You picked up a surprising sense of rhythm and pitch. / Bạn phát hiện mình có khả năng cảm âm và bắt nhịp khá nhạy bén. [Effects: Happiness +5, Smarts +6]
  - **[`ignore`] Run back outside to chase butterflies** (*Chạy ra sân đuổi bướm cho vui*)
    - w=100: Fresh sunlight and grass stains made for a joyful afternoon. / Nắng gió ngoài sân mang lại một buổi chiều chạy nhảy sảng khoái. [Effects: Happiness +6, Health +4]

### 8. `child_tooth_fairy` — Wobbly Front Tooth / Chiếc Răng Sữa Lung Lay
- **Source / Pool:** `src/data/events.ts` · Legacy / Ordinary (`childhood`)
- **Ages:** 5–7 | **Conditions:** None
- **Stages:** 1
- **Prompt (EN):** Your front tooth is hanging by a thread just before picture day.
- **Prompt (VI):** Chiếc răng cửa của bạn lung lay sắp rụng ngay trước ngày chụp ảnh lớp.
- **Choices:**
  - **[`apple`] Bite into a crisp apple** (*Cắn mạnh một quả táo giòn*)
    - w=100: Pop! Out it came cleanly—and you got a shiny gift under your pillow. / Tách! Răng rụng êm ru—và tối đó dưới gối có ngay một món tiền nhỏ. [Effects: Happiness +6, Health +2, Cash +$25 USD]
  - **[`leave_it`] Leave it alone until it falls out** (*Để yên chờ tự rụng*)
    - w=100: It fell out gently during breakfast with zero drama. / Chiếc răng tự rụng nhẹ nhàng vào sáng hôm sau chẳng hề đau đớn. [Effects: Happiness +3]

### 9. `school_bully_lunch` — Cafeteria Shakedown / Bị Bắt Nạt Ở Căng-Tin
- **Source / Pool:** `src/data/events.ts` · Legacy / Ordinary (`school`)
- **Ages:** 7–12 | **Conditions:** None
- **Stages:** 1
- **Prompt (EN):** An older kid corners your classmate in the hallway and demands their lunch money.
- **Prompt (VI):** Một học sinh lớp trên dồn bạn cùng lớp vào góc hành lang để trấn lột tiền ăn trưa.
- **Choices:**
  - **[`stand_up`] Step in and tell the bully to back off** (*Đứng ra bênh vực bạn mình*)
    - w=55: Your confidence startled the bully into backing down. You made a lifelong friend! / Sự dứt khoát của bạn khiến kẻ bắt nạt chùn bước. Bạn có thêm một người bạn thân! [Effects: Happiness +8, Looks +3 | Add Friend]
    - w=45: You got shoved into a locker, though a teacher arrived right away. / Bạn bị xô ngã dúi dụi vào tủ đồ, may sao thầy giáo đi ngang qua kịp lúc. [Effects: Happiness +2, Health -7]
  - **[`teacher`] Sprint to alert the hall monitor teacher** (*Chạy ngay đi báo thầy cô giám thị*)
    - w=100: The teacher intervened immediately and commended your quick thinking. / Thầy giám thị xử lý ngay lập tức và khen bạn biết cách ứng biến thông minh. [Effects: Happiness +4, Smarts +5]
  - **[`walk_away`] Keep your head down and walk away** (*Cúi đầu lặng lẽ bỏ đi*)
    - w=100: You stayed safe, though guilt lingered for the rest of the day. / Bạn bình an vô sự nhưng cứ thấy áy náy suốt cả buổi chiều. [Effects: Happiness -6]

### 10. `school_science_fair` — Science Fair Finals / Chung Kết Hội Chợ Khoa Học
- **Source / Pool:** `src/data/events.ts` · Legacy / Ordinary (`school`)
- **Ages:** 8–12 | **Conditions:** None
- **Stages:** 1
- **Prompt (EN):** Your solar-powered water filter is ready for the regional school fair, but a rival team has flashy neon LEDs.
- **Prompt (VI):** Mô hình lọc nước năng lượng mặt trời của bạn đã sẵn sàng dự thi, nhưng đội đối thủ lại có mô hình gắn đèn LED cực bắt mắt.
- **Choices:**
  - **[`demonstrate_data`] Present real water-clarity test data** (*Thuyết trình bằng số liệu đo đạc thực tế*)
    - w=80: The judges loved your rigor and awarded you 1st Place plus a cash prize! / Ban giám khảo ấn tượng với tính thực tiễn và trao giải Nhất cùng tiền thưởng! [Effects: Happiness +10, Smarts +9, Cash +$250 USD]
    - w=20: A hose leaked onto the table, costing you top spot, yet you learned plenty. / Ống dẫn bị rò nước ra bàn khiến bạn lỡ giải Nhất, nhưng học được nhiều kinh nghiệm. [Effects: Happiness -2, Smarts +5]
  - **[`add_flash`] Stay up late adding glowing effects** (*Thức khuya gắn thêm hiệu ứng ánh sáng*)
    - w=50: Both substance and style won over the crowd for an honorable mention. / Sự kết hợp hài hòa giúp bạn giành giải Khuyến khích trước sự cổ vũ nồng nhiệt. [Effects: Happiness +6, Health -2, Smarts +4]
    - w=50: You short-circuited the battery pack right before judging! / Bạn đấu nhầm dây làm chập pin ngay trước giờ chấm điểm! [Effects: Happiness -7, Smarts +2]

### 11. `school_spelling_bee` — Stage Fright at the Mic / Đứng Trước Micro Cuộc Thi Chữ
- **Source / Pool:** `src/data/events.ts` · Legacy / Ordinary (`school`)
- **Ages:** 7–11 | **Conditions:** None
- **Stages:** 1
- **Prompt (EN):** In the final round of the school language contest, you draw an unexpectedly tricky word.
- **Prompt (VI):** Ở vòng chung kết cuộc thi ngôn ngữ của trường, bạn bốc trúng một từ cực kỳ hóc búa.
- **Choices:**
  - **[`root_words`] Break down the word roots calmly** (*Bình tĩnh phân tích gốc từ*)
    - w=75: Nailed it! The auditorium erupted in applause. / Chính xác tuyệt đối! Cả hội trường vỡ òa tiếng vỗ tay. [Effects: Happiness +9, Smarts +8]
    - w=25: Off by one vowel, but you walked off proud as runner-up. / Sai đúng một nguyên âm, nhưng bạn vẫn tự hào với giải Nhì chung cuộc. [Effects: Happiness +3, Smarts +5]
  - **[`guess_fast`] Blurted out your first instinct** (*Đọc bừa ngay theo phản xạ đầu tiên*)
    - w=30: Against all odds, your gut instinct was spot-on! / Thật khó tin, trực giác của bạn lại đúng từng chữ cái! [Effects: Happiness +8, Smarts +3]
    - w=70: The buzzer rang immediately. Lesson learned: slow down. / Tiếng chuông báo sai vang lên ngay lập tức. Một bài học về sự vội vàng. [Effects: Happiness -5]

### 12. `school_coding_club` — After-School Coding Lab / Câu Lạc Bộ Lập Trình
- **Source / Pool:** `src/data/events.ts` · Legacy / Ordinary (`school`)
- **Ages:** 9–13 | **Conditions:** None
- **Stages:** 1
- **Prompt (EN):** A teacher invites students to stay late and build a tiny browser game from scratch.
- **Prompt (VI):** Thầy tin học rủ vài bạn ở lại sau giờ học để tự lập trình một trò chơi nhỏ.
- **Choices:**
  - **[`join_lab`] Join the lab and build a maze game** (*Tham gia và tự tay viết game mê cung*)
    - w=100: Seeing your character move on screen sparked a deep love for problem solving. / Khoảnh khắc nhân vật tự di chuyển trên màn hình khơi dậy niềm đam mê công nghệ. [Effects: Happiness +6, Smarts +10]
  - **[`soccer`] Head to the field for street soccer instead** (*Ra sân đá bóng với tụi bạn*)
    - w=100: You scored a volley at sunset and went home exhausted and happy. / Bạn ghi một bàn thắng tuyệt đẹp lúc hoàng hôn và về nhà đầy sảng khoái. [Effects: Happiness +7, Health +7]

### 13. `school_found_wallet` — Wallet on the Bus Seat / Chiếc Ví Rơi Trên Xe Buýt
- **Source / Pool:** `src/data/events.ts` · Legacy / Ordinary (`dilemma`)
- **Ages:** 8–14 | **Conditions:** None
- **Stages:** 1
- **Prompt (EN):** On your ride home from school, you spot a leather wallet stuffed with cash tucked under the seat.
- **Prompt (VI):** Trên chuyến xe buýt tan học, bạn nhặt được một chiếc ví da kẹp đầy tiền rơi dưới gầm ghế.
- **Choices:**
  - **[`return_owner`] Hand it to the driver and contact the owner** (*Giao cho tài xế và liên hệ trả lại chủ nhân*)
    - w=85: The grateful owner rewarded your honesty with cash and heartfelt praise. / Chủ nhân chiếc ví xúc động cảm ơn và gửi tặng bạn một khoản tiền hậu tạ. [Effects: Happiness +10, Smarts +2, Cash +$120 USD]
    - w=15: The owner barely muttered thanks, yet you slept peacefully knowing you did right. / Người nhận lại ví hơi vội vàng không nói nhiều, nhưng bạn thấy lòng nhẹ nhõm. [Effects: Happiness +4]
  - **[`pocket_cash`] Keep the cash and toss the wallet** (*Lấy toàn bộ tiền rồi bỏ lại ví*)
    - w=70: Nobody saw you take it, though your conscience felt weirdly heavy. / Không ai nhìn thấy cả, nhưng bạn cứ thấy bứt rứt không yên. [Effects: Happiness -5, Cash +$320 USD]
    - w=30: The bus security camera caught everything! Your parents had to apologize. / Camera trên xe buýt quay lại hết! Bố mẹ phải dắt bạn lên xin lỗi tận nơi. [Effects: Happiness -12, Smarts -2]

### 14. `school_class_president` — Class Representative Vote / Bầu Cử Lớp Trưởng
- **Source / Pool:** `src/data/events.ts` · Legacy / Ordinary (`school`)
- **Ages:** 10–13 | **Conditions:** None
- **Stages:** 1
- **Prompt (EN):** Your homeroom is electing a new class representative for the year.
- **Prompt (VI):** Lớp bạn đang tổ chức bầu lớp trưởng mới cho cả năm học.
- **Choices:**
  - **[`run_campaign`] Give an honest, funny speech** (*Phát biểu tranh cử chân thành và hài hước*)
    - w=65: Landslide victory! You learned how to rally classmates and organize events. / Thắng áp đảo! Bạn học được kỹ năng lãnh đạo và kết nối cả tập thể. [Effects: Happiness +9, Smarts +6, Looks +3]
    - w=35: You lost by two votes, but earned respect for speaking in front of everyone. / Bạn thua sát nút 2 phiếu, nhưng nhận được sự tôn trọng từ cả lớp. [Effects: Happiness +2, Smarts +4]
  - **[`skip_run`] Vote for a friend and enjoy free time** (*Bầu cho đứa bạn thân rồi nghỉ cho khỏe*)
    - w=100: Zero extra meetings, more afternoons to unwind. / Không phải họp hành vất vả, có thêm thời gian rảnh rỗi buổi chiều. [Effects: Happiness +4]

### 15. `school_summer_camp` — Midnight Campfire Story / Trại Hè Đêm Lửa Trại
- **Source / Pool:** `src/data/events.ts` · Legacy / Ordinary (`childhood`)
- **Ages:** 9–13 | **Conditions:** None
- **Stages:** 1
- **Prompt (EN):** During summer camp in the pine hills, older counselors organize a night treasure hunt.
- **Prompt (VI):** Trong chuyến trại hè trên đồi thông, các anh chị phụ trách tổ chức trò chơi tìm kho báu ban đêm.
- **Choices:**
  - **[`lead_team`] Grab the flashlight and lead your squad** (*Cầm đèn pin dẫn đầu cả đội*)
    - w=80: Your team decoded every compass clue and won the golden marshmallow trophy! / Đội bạn giải mã hết các mật thư và giành giải Nhất rực rỡ! [Effects: Happiness +9, Health +4, Smarts +5 | Add Friend]
    - w=20: You tripped over a tree root in the dark and twisted your ankle slightly. / Bạn vấp rễ cây trong bóng tối và bị trẹo cổ chân nhẹ. [Effects: Happiness -2, Health -5]
  - **[`stay_campfire`] Stay by the fire roasting sweet potatoes** (*Ở lại bên bếp lửa nướng khoai lang*)
    - w=100: Warm stories and roasted sweet potatoes made it the coziest night of the year. / Khoai nướng thơm lừng cùng những câu chuyện vui tạo nên một đêm thật ấm áp. [Effects: Happiness +8, Health +2]

### 16. `school_glasses_check` — Blurry Chalkboard / Bảng Đen Bỗng Mờ Nhòe
- **Source / Pool:** `src/data/events.ts` · Legacy / Ordinary (`health`)
- **Ages:** 8–14 | **Conditions:** None
- **Stages:** 1
- **Prompt (EN):** You have been squinting from the back row for weeks trying to read math equations.
- **Prompt (VI):** Mấy tuần nay ngồi bàn cuối bạn phải nheo mắt mới nhìn thấy chữ trên bảng.
- **Choices:**
  - **[`get_glasses`] Tell your parents and get stylish glasses** (*Nói với bố mẹ đi đo mắt và cắt kính*)
    - w=100: The world snapped back into razor-sharp 4K clarity—and the frames suit your face! / Thế giới bỗng nét căng như 4K—và gọng kính mới trông cực kỳ hợp mặt bạn! [Effects: Health +4, Smarts +5, Looks +4, Cash -$60 USD]
  - **[`squint_on`] Keep squinting and sit silently** (*Cố nheo mắt chịu đựng không nói gì*)
    - w=100: Constant eye strain gave you headaches and hurt your quiz scores. / Mỏi mắt kéo dài khiến bạn hay đau đầu và tụt điểm kiểm tra. [Effects: Happiness -4, Health -6, Smarts -4]

### 17. `school_stray_dog` — The Limping Puppy / Chú Cún Con Bị Đau Chân
- **Source / Pool:** `src/data/events.ts` · Legacy / Ordinary (`childhood`)
- **Ages:** 7–12 | **Conditions:** None
- **Stages:** 1
- **Prompt (EN):** Outside the school gate, a friendly puppy is limping near a busy intersection.
- **Prompt (VI):** Ngay cổng trường, một chú cún con thân thiện đang đi khập khiễng gần ngã tư đông xe.
- **Choices:**
  - **[`rescue_vet`] Carry it to safety and get a bandage** (*Bế chú cún vào lề đường và băng bó giúp*)
    - w=100: A local vet clinic treated the paw for free after seeing how caring you were. / Phòng khám thú y gần đó cảm kích tấm lòng của bạn nên chữa miễn phí cho chú cún. [Effects: Happiness +9, Smarts +2]
  - **[`alert_guard`] Call the school security guard to help** (*Gọi chú bảo vệ trường ra hỗ trợ*)
    - w=100: The guard gently scooped up the pup and reunited it with its owner nearby. / Chú bảo vệ bế chú cún vào phòng và tìm được chủ nhân ngay gần đó. [Effects: Happiness +6, Smarts +3]

### 18. `school_music_recital` — Annual Talent Show / Hội Diễn Văn Nghệ Trường
- **Source / Pool:** `src/data/events.ts` · Legacy / Ordinary (`school`)
- **Ages:** 8–13 | **Conditions:** None
- **Stages:** 1
- **Prompt (EN):** Your teacher asks if you want a solo spot in the spring talent show.
- **Prompt (VI):** Cô giáo hỏi bạn có muốn đăng ký một tiết mục đơn ca hoặc biểu diễn trong hội diễn không.
- **Choices:**
  - **[`perform`] Rehearse hard and take the spotlight** (*Tập luyện nghiêm túc và bước lên sân khấu*)
    - w=70: Standing ovation! Even seniors cheered your confidence. / Cả khán đài đứng dậy vỗ tay! Ngay cả các anh chị khóa trên cũng trầm trồ. [Effects: Happiness +11, Smarts +3, Looks +4]
    - w=30: Your voice cracked mid-chorus, turning into a funny memory with friends. / Bạn lỡ vỡ giọng ngay đoạn điệp khúc, nhưng lại thành kỷ niệm cười ra nước mắt. [Effects: Happiness -2, Smarts +2]
  - **[`backstage`] Run the sound & lighting desk backstage** (*Xung phong phụ trách âm thanh ánh sáng*)
    - w=100: You nailed every spotlight cue without a single glitch. / Bạn điều phối từng hiệu ứng ánh sáng mượt mà không một lỗi nhỏ. [Effects: Happiness +5, Smarts +6]

### 19. `school_broken_window` — Shattered Classroom Glass / Cửa Kính Lớp Học Vỡ Tan
- **Source / Pool:** `src/data/events.ts` · Legacy / Ordinary (`dilemma`)
- **Ages:** 8–13 | **Conditions:** None
- **Stages:** 1
- **Prompt (EN):** An errant kick from your soccer ball shattered a classroom window during recess. No adults saw it.
- **Prompt (VI):** Cú sút mạnh tay của bạn làm vỡ toang ô kính cửa sổ lớp học giờ ra chơi. Không thầy cô nào nhìn thấy.
- **Choices:**
  - **[`confess`] Admit it immediately to the principal** (*Thẳng thắn lên nhận lỗi với ban giám hiệu*)
    - w=100: The principal appreciated your honesty and waived punishment if you swept the yard. / Thầy hiệu trưởng đánh giá cao sự trung thực và chỉ phạt bạn quét sân trường. [Effects: Happiness +3, Smarts +4, Cash -$40 USD]
  - **[`sneak`] Hide the ball and blend into the crowd** (*Giấu bóng đi và lẩn vào đám đông*)
    - w=45: You got away with it, though everyone had to sit through a lecture. / Bạn thoát tội trót lọt, dù cả khối phải nghe nhắc nhở suốt buổi chào cờ. [Effects: Happiness -3]
    - w=55: Your name was written right on the ball! Detention for a week. / Tên bạn ghi to đùng ngay trên quả bóng! Bạn bị ghi sổ đầu bài cả tuần. [Effects: Happiness -10, Cash -$80 USD]

### 20. `school_comic_business` — Recess Sticker Hustle / Khởi Nghiệp Bán Sticker
- **Source / Pool:** `src/data/events.ts` · Legacy / Ordinary (`wealth`)
- **Ages:** 10–14 | **Conditions:** None
- **Stages:** 1
- **Prompt (EN):** Your hand-drawn stickers are suddenly the hottest collectible in class.
- **Prompt (VI):** Những miếng dán tự vẽ của bạn bỗng trở thành món đồ sưu tầm hot nhất lớp.
- **Choices:**
  - **[`sell_packs`] Print packs and sell them at recess** (*In thành bộ và bán vào giờ ra chơi*)
    - w=75: You sold out three batches before the school bell even rang! / Bạn bán sạch ba đợt hàng trước khi hết giờ ra chơi! [Effects: Happiness +8, Smarts +6, Cash +$190 USD]
    - w=25: The teacher confiscated your inventory for running a mini-market in class. / Cô giáo tịch thu hàng vì mở sạp kinh doanh trong giờ học. [Effects: Happiness -5, Smarts +3]
  - **[`trade_free`] Trade them freely to make friends** (*Tặng miễn phí để kết thân bạn bè*)
    - w=100: Your locker became the most popular hangout spot at school. / Bạn trở thành người bạn được yêu mến nhất lớp. [Effects: Happiness +9 | Add Friend]

### 21. `teen_first_crush` — Rainy Afternoon Umbrella / Chiếc Ô Dưới Cơn Mưa Tan Trường
- **Source / Pool:** `src/data/events.ts` · Legacy / Ordinary (`romance`)
- **Ages:** 13–17 | **Conditions:** None
- **Stages:** 1
- **Prompt (EN):** A sudden downpour traps your crush under the school awning without an umbrella.
- **Prompt (VI):** Cơn mưa rào bất chợt khiến người bạn thầm thương bị kẹt ở cổng trường không có ô.
- **Choices:**
  - **[`share_umbrella`] Offer to share your umbrella and walk together** (*Ngỏ lời che chung ô và đi bộ cùng nhau*)
    - w=75: Sparks flew over warm milk tea at the corner shop. You started dating! / Hai bạn trò chuyện rôm rả bên quán trà sữa đầu ngõ và chính thức hẹn hò! [Effects: Happiness +14, Looks +3 | Add Partner]
    - w=25: Their parent pulled up in a car two seconds later—still a sweet moment. / Hai giây sau bố mẹ bạn ấy lái xe tới đón—dù sao cũng là một khoảnh khắc đáng yêu. [Effects: Happiness +4]
  - **[`give_umbrella`] Hand over your umbrella and sprint home** (*Đưa luôn ô cho bạn ấy rồi đội mưa chạy về*)
    - w=60: Total rom-com move! They texted you that night, though you caught a tiny sniffle. / Chuẩn phim ngôn tình! Tối đó bạn ấy nhắn tin cảm ơn ríu rít, dù bạn hơi cảm nhẹ. [Effects: Happiness +10, Health -4 | Add Partner]
    - w=40: You got drenched and caught a cold before they even noticed who gave it. / Bạn ướt như chuột lột và bị cảm lạnh mà bạn ấy còn chưa kịp nhớ tên. [Effects: Happiness -4, Health -7]

### 22. `teen_viral_video` — Overnight Viral Clip / Clip Bỗng Dưng Lên Xu Hướng
- **Source / Pool:** `src/data/events.ts` · Legacy / Ordinary (`viral`)
- **Ages:** 13–18 | **Conditions:** None
- **Stages:** 1
- **Prompt (EN):** A funny 15-second clip you filmed with your friends just crossed 400,000 views overnight!
- **Prompt (VI):** Đoạn video hài hước dài 15 giây bạn quay cùng nhóm bạn bỗng đạt 400.000 lượt xem chỉ sau một đêm!
- **Choices:**
  - **[`monetize`] Post a follow-up series and accept brand sponsorships** (*Quay thêm phần tiếp theo và nhận tài trợ*)
    - w=70: Your channel exploded to 100k followers and earned your first creator payout! / Kênh của bạn cán mốc 100k người theo dõi và nhận khoản thu nhập đầu tay! [Effects: Happiness +12, Looks +4, Cash +$1,400 USD]
    - w=30: Internet commenters roasted your editing relentlessly for a week. / Cư dân mạng chê bai kịch bản của bạn suốt cả tuần lễ. [Effects: Happiness -9, Smarts +2]
  - **[`stay_lowkey`] Enjoy the laugh and turn off notifications** (*Cười vui rồi tắt thông báo tập trung học*)
    - w=100: You kept your peace of mind while still enjoying local fame at school. / Bạn giữ được sự bình yên mà vẫn được bạn bè trong trường nhắc đến đầy thích thú. [Effects: Happiness +6, Smarts +4]

### 23. `teen_exam_cheat` — Leaked Exam Paper / Đề Thi Bị Lộ Trước Giờ G
- **Source / Pool:** `src/data/events.ts` · Legacy / Ordinary (`school`)
- **Ages:** 14–17 | **Conditions:** None
- **Stages:** 1
- **Prompt (EN):** Someone drops photos of tomorrow’s final math exam into the class group chat at midnight.
- **Prompt (VI):** Nửa đêm có người tung ảnh chụp đề thi cuối kỳ môn Toán vào nhóm chat của lớp.
- **Choices:**
  - **[`delete_study`] Mute the chat and study your own notes** (*Tắt thông báo nhóm và tự ôn bài của mình*)
    - w=100: The teacher swapped the exam paper at the last minute! Your genuine prep saved you. / Thầy giáo đổi đề vào phút chót! Nhờ tự học mà bạn làm bài ngon ơ trong khi cả lớp ngỡ ngàng. [Effects: Happiness +8, Smarts +10]
  - **[`memorize_leak`] Memorize every answer from the leaked photo** (*Học thuộc lòng đáp án từ ảnh lộ đề*)
    - w=40: The paper was real and you scored top marks—though it felt hollow. / Đề thi trúng phóc và bạn được điểm cao, dù cảm giác hơi trống rỗng. [Effects: Happiness +2, Smarts -2]
    - w=60: The school traced the group chat and gave everyone involved a zero! / Nhà trường truy ra nhóm chat và hủy điểm toàn bộ những người tham gia! [Effects: Happiness -12, Smarts -8]

### 24. `teen_scooter_test` — First Road License Test / Ngày Thi Bằng Lái Đầu Tiên
- **Source / Pool:** `src/data/events.ts` · Legacy / Ordinary (`teen`)
- **Ages:** 16–18 | **Conditions:** None
- **Stages:** 1
- **Prompt (EN):** Your hands sweat slightly at the starting line of the practical driving test.
- **Prompt (VI):** Tay bạn hơi rịn mồ hôi tại vạch xuất phát của kỳ thi sát hạch lái xe thực hành.
- **Choices:**
  - **[`focus_steady`] Breathe deep and take the figure-eight slow** (*Hít sâu và đi thật chậm, chắc tay lái*)
    - w=85: 100/100 score! Freedom on two or four wheels is officially yours. / Đạt điểm tuyệt đối 100/100! Tự do trên mọi cung đường chính thức thuộc về bạn. [Effects: Happiness +11, Smarts +3]
    - w=15: Your tire barely grazed the white line on the final turn. Retake next month. / Bánh xe chạm nhẹ vạch trắng ở khúc cua cuối. Hẹn tháng sau thi lại. [Effects: Happiness -6, Cash -$45 USD]

### 25. `teen_thrift_flip` — Vintage Jacket Find / Chiếc Áo Khoác Vintage Giá Hời
- **Source / Pool:** `src/data/events.ts` · Legacy / Ordinary (`wealth`)
- **Ages:** 14–18 | **Conditions:** None
- **Stages:** 1
- **Prompt (EN):** At a weekend flea market, you spot a rare limited-edition jacket priced at just {usd:15}.
- **Prompt (VI):** Ở chợ đồ cũ cuối tuần, bạn phát hiện một chiếc áo khoác phiên bản giới hạn giá chỉ bằng bữa ăn sáng.
- **Choices:**
  - **[`resell`] Buy, wash, and resell it to collectors online** (*Mua về giặt sạch rồi bán lại cho dân sưu tầm*)
    - w=80: A collector snapped it up within two hours for 20x what you paid! / Một nhà sưu tầm chốt đơn chỉ sau hai giờ với giá gấp 20 lần! [Effects: Happiness +8, Smarts +4, Cash +$285 USD]
    - w=20: Turned out to be a clever replica—still looks great on you though. / Hóa ra là hàng nhái cao cấp—nhưng mặc lên vẫn cực kỳ phong cách. [Effects: Looks +4, Cash -$15 USD]
  - **[`wear_it`] Keep it and rock the new street style** (*Giữ lại mặc nâng tầm phong cách*)
    - w=100: Everyone at school asked where you scored that jacket. / Cả trường xuýt xoa hỏi bạn mua chiếc áo đó ở đâu. [Effects: Happiness +6, Looks +7, Cash -$15 USD]

### 26. `teen_all_nighter` — 3 AM Energy Drink Trap / Cái Bẫy Thức Trắng 3 Giờ Sáng
- **Source / Pool:** `src/data/events.ts` · Legacy / Ordinary (`health`)
- **Ages:** 15–18 | **Conditions:** None
- **Stages:** 1
- **Prompt (EN):** A huge esports tournament finals and an important essay deadline collide on the same night.
- **Prompt (VI):** Giải đấu game đỉnh cao và hạn nộp bài luận quan trọng rơi vào đúng cùng một đêm.
- **Choices:**
  - **[`sleep_first`] Finish the essay early and sleep 8 hours** (*Làm xong bài luận sớm rồi đi ngủ đủ giấc*)
    - w=100: You aced the essay rested and watched the highlights over breakfast. / Bạn đạt điểm cao bài luận với tinh thần minh mẫn và xem lại highlight lúc ăn sáng. [Effects: Happiness +4, Health +6, Smarts +6]
  - **[`grind_all`] Chug caffeine and pull a full all-nighter** (*Nốc cà phê thức trắng đêm chiến cả hai*)
    - w=50: You clutched the tournament win AND submitted at 7:59 AM, though your heart raced. / Bạn vô địch giải đấu VÀ nộp bài kịp phút chót 7:59 sáng, dù tim đập thình thịch. [Effects: Happiness +7, Health -8, Cash +$150 USD]
    - w=50: You passed out on your keyboard and missed the morning bell. / Bạn gục luôn trên bàn phím và lỡ mất buổi học sáng. [Effects: Happiness -6, Health -9, Smarts -4]

### 27. `teen_gym_start` — Morning Track Invite / Lời Rủ Chạy Bộ Sáng Sớm
- **Source / Pool:** `src/data/events.ts` · Legacy / Ordinary (`health`)
- **Ages:** 14–18 | **Conditions:** None
- **Stages:** 1
- **Prompt (EN):** A track athlete in your class invites you to train at 6 AM every morning this month.
- **Prompt (VI):** Một bạn trong đội điền kinh rủ bạn dậy từ 6 giờ sáng tập chạy cùng suốt cả tháng.
- **Choices:**
  - **[`commit_run`] Set the alarm and commit for 30 days** (*Đặt báo thức và kiên trì suốt 30 ngày*)
    - w=100: Your stamina, posture, and confidence transformed noticeably. / Thể lực, vóc dáng và sự tự tin của bạn thay đổi rõ rệt. [Effects: Happiness +6, Health +10, Looks +7]
  - **[`snooze`] Hit snooze and stay under the blanket** (*Tắt báo thức ngủ nướng tiếp*)
    - w=100: Cozy mornings, zero sweat. / Ngủ nướng ấm áp, chẳng tốn giọt mồ hôi nào. [Effects: Happiness +3, Health -2]

### 28. `teen_parttime_offer` — Neighborhood Cafe Rush / Ca Làm Thêm Cuối Tuần Bận Rộn
- **Source / Pool:** `src/data/events.ts` · Legacy / Ordinary (`career`)
- **Ages:** 15–18 | **Conditions:** None
- **Stages:** 1
- **Prompt (EN):** A popular neighborhood cafe needs someone immediately to handle a sudden weekend tourist rush.
- **Prompt (VI):** Quán cà phê đầu phố đang thiếu người gấp vì lượng khách cuối tuần tăng đột biến.
- **Choices:**
  - **[`step_in`] Put on an apron and hustle hard** (*Đeo tạp dề vào phụ quán hết mình*)
    - w=100: The owner was amazed by your speed and paid double wages plus generous tips! / Chủ quán ấn tượng với sự nhanh nhẹn nên trả lương gấp đôi kèm tiền boa hậu hĩnh! [Effects: Happiness +7, Smarts +3, Cash +$240 USD]
  - **[`pass`] Spend the weekend relaxing instead** (*Từ chối để dành cuối tuần nghỉ ngơi*)
    - w=100: You enjoyed a quiet weekend reading and recharging. / Bạn có hai ngày cuối tuần thảnh thơi đọc sách và nạp lại năng lượng. [Effects: Happiness +5, Health +2]

### 29. `teen_concert_tickets` — Sold-Out Stadium Tour / Vé Hòa Nhạc Cháy Hàng
- **Source / Pool:** `src/data/events.ts` · Legacy / Ordinary (`teen`)
- **Ages:** 15–19 | **Conditions:** None
- **Stages:** 1
- **Prompt (EN):** Your favorite artist announced one surprise show in town, but ticket scalpers want steep prices.
- **Prompt (VI):** Thần tượng của bạn bất ngờ tổ chức một đêm diễn duy nhất trong thành phố, nhưng vé chợ đen đang bị thổi giá rất cao.
- **Choices:**
  - **[`buy_ticket`] Splurge on the ticket anyway** (*Chịu chi mua vé đi quẩy hết mình*)
    - w=80: Singing under confetti with 30,000 fans gave you chills for weeks! / Hòa giọng dưới cơn mưa pháo giấy cùng 30.000 khán giả là ký ức khó quên! [Effects: Happiness +14, Cash -$180 USD]
    - w=20: The QR code turned out to be fake at the gate! Lesson learned the hard way. / Mã vé QR bị giả ngay trước cổng soát vé! Một bài học nhớ đời. [Effects: Happiness -12, Cash -$180 USD]
  - **[`livestream`] Watch the official livestream with snacks** (*Ở nhà xem livestream chính thức và ăn vặt*)
    - w=100: Front-row sound quality from your sofa with zero crowds. / Nghe nhạc cực nét ngay trên ghế sofa mà chẳng cần chen chúc. [Effects: Happiness +6, Cash -$12 USD]

### 30. `adult_startup_equity` — Late-Night Startup Pitch / Lời Mời Gia Nhập Startup
- **Source / Pool:** `src/data/events.ts` · Legacy / Ordinary (`career`)
- **Ages:** 21–42 | **Conditions:** None
- **Stages:** 1
- **Prompt (EN):** Two college acquaintances offer you a founding seat at their new AI logistics startup—lower salary, high equity.
- **Prompt (VI):** Hai người bạn cũ mời bạn làm đồng sáng lập một startup công nghệ mới—lương thấp hơn nhưng cổ phần hấp dẫn.
- **Choices:**
  - **[`take_equity`] Bet on yourself and buy in for {usd:4000}** (*Đặt cược vào bản thân và góp vốn {usd:4000}*)
    - w=42: An enterprise buyer acquired the startup 14 months later—massive windfall! / Một tập đoàn lớn mua lại startup sau 14 tháng—bạn thu về khoản lợi nhuận khổng lồ! [Effects: Happiness +18, Smarts +6, Cash +$48,000 USD]
    - w=58: The product ran out of runway, though the network you built opened better doors. / Startup hết vốn vận hành, nhưng những mối quan hệ có được rất đáng giá. [Effects: Happiness -6, Smarts +7, Cash -$4,000 USD]
  - **[`decline_safe`] Wish them luck and protect your savings** (*Chúc họ may mắn và giữ an toàn tiền tiết kiệm*)
    - w=100: You kept your finances steady and focused on your own lane. / Bạn bảo toàn tài chính ổn định và tập trung vào lộ trình riêng. [Effects: Happiness +3, Smarts +2]

### 31. `adult_credit_stolen` — Stolen Presentation Credit / Đồng Nghiệp Cướp Công Báo Cáo
- **Source / Pool:** `src/data/events.ts` · Legacy / Ordinary (`career`)
- **Ages:** 20–55 | **Conditions:** Employed
- **Stages:** 1
- **Prompt (EN):** Right before the quarterly review, a teammate presents your two-week analysis with their name on the cover slide.
- **Prompt (VI):** Ngay trước buổi họp quý, một đồng nghiệp trình bày bản phân tích hai tuần của bạn nhưng lại để tên họ trên trang bìa.
- **Choices:**
  - **[`show_proof`] Calmly walk through the live spreadsheet formulas** (*Bình tĩnh mở file gốc giải thích chi tiết công thức*)
    - w=85: Your mastery made it obvious who built the work. Management awarded you a bonus! / Sự am hiểu sâu sắc cho thấy ngay ai là tác giả thực sự. Sếp thưởng nóng cho bạn! [Effects: Happiness +10, Smarts +4, Cash +$1,800 USD]
    - w=15: The room got awkward, though your boss noted your contribution privately. / Không khí phòng họp hơi căng thẳng, nhưng sếp đã ghi nhận công sức của bạn. [Effects: Happiness +2]
  - **[`confront_loudly`] Call them out angrily across the table** (*Lớn tiếng vạch mặt ngay giữa cuộc họp*)
    - w=35: They apologized on the spot, though HR reminded everyone about meeting etiquette. / Người kia phải xin lỗi tại chỗ, nhưng nhân sự cũng nhắc nhở bạn về thái độ. [Effects: Happiness +2]
    - w=65: The outburst backfired and cost you your year-end performance bonus. / Sự nóng nảy phản tác dụng khiến bạn bị cắt khoản thưởng cuối năm. [Effects: Happiness -10, Cash -$600 USD]

### 32. `adult_coffee_ceo` — Espresso Collision in the Lobby / Va Phải Lãnh Đạo Ở Sảnh
- **Source / Pool:** `src/data/events.ts` · Legacy / Ordinary (`career`)
- **Ages:** 19–50 | **Conditions:** None
- **Stages:** 1
- **Prompt (EN):** Rushing through the revolving doors, you accidentally bump into a sharply dressed executive holding iced coffee.
- **Prompt (VI):** Đang vội chạy qua cửa xoay, bạn vô tình đụng trúng một vị giám đốc làm đổ ly cà phê sữa đá.
- **Choices:**
  - **[`apologize_help`] Offer tissues, pay dry cleaning, and crack a warm joke** (*Đưa khăn giấy, nhận trả tiền giặt ủi và cười xòa thân thiện*)
    - w=70: Impressed by your composure, they handed you their card and a consulting gig! / Ấn tượng trước cách xử lý lịch thiệp, họ đưa danh thiếp và mời bạn hợp tác dự án! [Effects: Happiness +9, Smarts +3, Cash +$2,200 USD]
    - w=30: You paid {usd:45} for the shirt cleaning and parted politely. / Bạn gửi {usd:45} tiền giặt áo và hai bên chào nhau lịch sự. [Effects: Happiness +1, Cash -$45 USD]
  - **[`bolt`] Mutter sorry and dash into the elevator** (*Lắp bắp xin lỗi rồi chui tọt vào thang máy*)
    - w=100: Awkward silence in the elevator for ten straight floors. / Không khí ngại ngùng bao trùm suốt mười tầng thang máy. [Effects: Happiness -4]

### 33. `adult_street_interview` — Street Mic Challenge / Phỏng Vấn Nhanh Trên Phố
- **Source / Pool:** `src/data/events.ts` · Legacy / Ordinary (`viral`)
- **Ages:** 18–45 | **Conditions:** None
- **Stages:** 1
- **Prompt (EN):** A popular street interviewer thrusts a microphone toward you: "Give one piece of life advice or win {usd:500} trivia!"
- **Prompt (VI):** Một YouTuber phỏng vấn dạo giơ micro hỏi bạn: "Chia sẻ một lời khuyên cuộc sống hoặc trả lời đố vui nhận {usd:500}!"
- **Choices:**
  - **[`trivia`] Take the {usd:500} rapid-fire trivia** (*Chọn thử thách đố nhanh {usd:500}*)
    - w=65: Five questions, five clean answers—plus the reel hit 2 million views! / Năm câu hỏi trả lời gọn lẹ—video còn đạt 2 triệu lượt xem! [Effects: Happiness +11, Smarts +3, Cash +$500 USD]
    - w=35: You blanked on the capital of Australia on camera. Meme status unlocked. / Bạn quên béng thủ đô nước Úc ngay trước ống kính. Thành meme khắp mạng. [Effects: Happiness -6]
  - **[`wisdom`] Share heartfelt wisdom about kindness** (*Chia sẻ một lời khuyên chân thành về lòng tốt*)
    - w=100: Thousands of viewers commented that your words brightened their week. / Hàng nghìn bình luận khen lời nói của bạn tiếp thêm năng lượng tích cực cho họ. [Effects: Happiness +9, Looks +3]

### 34. `adult_crypto_cousin` — Cousin’s "Sure-Thing" Token / Kèo Coin "Chắc Thắng" Của Người Quen
- **Source / Pool:** `src/data/events.ts` · Legacy / Ordinary (`wealth`)
- **Ages:** 20–55 | **Conditions:** None
- **Stages:** 1
- **Prompt (EN):** Your cousin swears a brand-new dog-themed digital token will 10x before Friday.
- **Prompt (VI):** Người anh họ thề rằng một đồng coin hình chú chó sắp tăng gấp 10 lần ngay thứ Sáu này.
- **Choices:**
  - **[`ape_in`] Put in {usd:2500} just in case** (*Thử vận may vào {usd:2500}*)
    - w=28: Somehow it actually surged—and you sold cleanly right at the peak! / Không thể tin nổi, nó tăng dựng đứng thật—và bạn chốt lời đúng đỉnh! [Effects: Happiness +15, Cash +$14,500 USD]
    - w=72: Liquidity vanished overnight. Classic rug pull. / Thanh khoản bốc hơi chỉ sau một đêm. Mất trắng khoản vốn. [Effects: Happiness -11, Smarts +3, Cash -$2,500 USD]
  - **[`pass_etf`] Politely decline and stick to fundamentals** (*Khéo léo từ chối và giữ nguyên tắc đầu tư*)
    - w=100: Three days later the token crashed 99%. You dodged a bullet. / Ba ngày sau đồng coin chia 100 lần. Bạn né được một cú lừa ngoạn mục. [Effects: Happiness +6, Smarts +5]

### 35. `adult_mystery_briefcase` — Unattended Metal Briefcase / Chiếc Vali Nhôm Bỏ Quên
- **Source / Pool:** `src/data/events.ts` · Legacy / Ordinary (`dilemma`)
- **Ages:** 20–65 | **Conditions:** None
- **Stages:** 1
- **Prompt (EN):** Late at night near a quiet train platform, you notice an unlocked briefcase containing stacked bills.
- **Prompt (VI):** Đêm muộn tại sân ga vắng người, bạn thấy một chiếc vali nhôm hé mở bên trong xếp đầy tiền mặt.
- **Choices:**
  - **[`police`] Call station security immediately** (*Báo ngay cho bảo vệ nhà ga và công an*)
    - w=100: Authorities recovered missing payroll funds and awarded you a civic commendation! / Cơ quan chức năng thu hồi số tiền bị thất lạc và trao giấy khen cùng tiền thưởng! [Effects: Happiness +10, Smarts +3, Cash +$1,200 USD]
  - **[`take_briefcase`] Grab the cash and vanish into an alley** (*Ôm tiền chuồn lẹ vào ngõ tối*)
    - w=40: No tracking chip, no witnesses. Your heart pounded all week, richer by {usd:18000}. / Không thiết bị định vị, không nhân chứng. Bạn hồi hộp cả tuần nhưng có thêm {usd:18000}. [Effects: Happiness +5, Cash +$18,000 USD]
    - w=60: It was a police sting operation! You were arrested on the spot. / Đó là chuyên án giăng bẫy của cảnh sát! Bạn bị bắt giữ ngay tại trận. [Effects: Happiness -20, Cash -$1,500 USD | Prison +2y]

### 36. `adult_street_food_gamble` — 2 AM Street Cart Temptation / Xe Đồ Ăn Đêm Lúc 2 Giờ Sáng
- **Source / Pool:** `src/data/events.ts` · Legacy / Ordinary (`health`)
- **Ages:** 18–70 | **Conditions:** None
- **Stages:** 1
- **Prompt (EN):** Walking home hungry at 2 AM, you smell sizzling skewers from a cart with questionable hygiene.
- **Prompt (VI):** Đi bộ về nhà lúc 2 giờ sáng với cái bụng đói meo, bạn thấy mùi xiên nướng thơm lừng từ một xe đẩy khá sơ sài.
- **Choices:**
  - **[`eat_skewers`] Order three skewers with extra chili** (*Gọi ngay ba xiên nướng thật cay*)
    - w=55: Heavenly midnight snack! Best {usd:4} you spent all month. / Món ăn đêm đỉnh cao! Khoản chi {usd:4} xứng đáng nhất cả tháng. [Effects: Happiness +7, Cash -$4 USD]
    - w=45: Brutal food poisoning kept you glued to the bathroom for 48 hours. / Ngộ độc thực phẩm khiến bạn nằm bẹp suốt 48 tiếng đồng hồ. [Effects: Happiness -9, Health -12, Cash -$120 USD]
  - **[`cook_home`] Wait ten minutes and scramble eggs at home** (*Nhịn thêm mười phút về nhà tự chiên trứng*)
    - w=100: Clean, hot, and easy on the stomach. / Nóng hổi, sạch sẽ và êm bụng tuyệt đối. [Effects: Happiness +3, Health +3]

### 37. `adult_blind_date` — Rooftop Blind Date / Buổi Hẹn Giấu Mặt Trên Sân Thượng
- **Source / Pool:** `src/data/events.ts` · Legacy / Ordinary (`romance`)
- **Ages:** 19–50 | **Conditions:** None
- **Stages:** 1
- **Prompt (EN):** A close friend insists on setting you up with someone charming at a cozy rooftop bistro.
- **Prompt (VI):** Đứa bạn thân nhất quyết mai mối cho bạn một buổi hẹn tại quán bistro sân thượng ấm cúng.
- **Choices:**
  - **[`go_date`] Dress sharp and show up with an open mind** (*Ăn mặc chỉn chu và đến hẹn với tâm thế cởi mở*)
    - w=70: You talked for four hours straight until the waiters stacked the chairs! / Hai bạn trò chuyện say sưa suốt bốn tiếng đến tận lúc quán dọn bàn! [Effects: Happiness +13, Looks +2, Cash -$65 USD | Add Partner]
    - w=30: They spent the whole dinner pitching an MLM wellness powder. Polite exit. / Đối phương dành cả bữa tối để rủ bạn bán hàng đa cấp. Bạn xin phép về sớm. [Effects: Happiness -4, Cash -$45 USD]
  - **[`cancel_date`] Cancel and enjoy a solo movie night** (*Hủy kèo để ở nhà xem phim một mình*)
    - w=100: Peaceful night, zero social battery drained. / Một buổi tối yên tĩnh, chẳng tốn chút năng lượng xã giao nào. [Effects: Happiness +4]

### 38. `adult_marathon_dare` — City Half-Marathon / Giải Chạy Bán Marathon Thành Phố
- **Source / Pool:** `src/data/events.ts` · Legacy / Ordinary (`health`)
- **Ages:** 19–55 | **Conditions:** None
- **Stages:** 1
- **Prompt (EN):** Coworkers signed up for a charity 21km race this Sunday and challenge you to join.
- **Prompt (VI):** Đồng nghiệp rủ nhau đăng ký giải chạy thiện nguyện 21km vào Chủ nhật và thách bạn tham gia.
- **Choices:**
  - **[`run_race`] Lace up and run all 21 kilometers** (*Xỏ giày vào chạy trọn 21 cây số*)
    - w=75: Crossing the finish arch gave you a runner’s high and a shiny finisher medal! / Khoảnh khắc băng qua vạch đích khiến bạn vỡ òa hạnh phúc cùng tấm huy chương! [Effects: Happiness +11, Health +12, Looks +4, Cash -$35 USD]
    - w=25: You cramped up badly at kilometer 16 and limped for three days. / Bạn bị chuột rút nặng ở km thứ 16 và đi tập tễnh mất ba hôm. [Effects: Happiness -3, Health -6, Cash -$35 USD]
  - **[`volunteer_water`] Volunteer at the hydration booth instead** (*Xung phong đứng trạm tiếp nước cổ vũ*)
    - w=100: High-fiving hundreds of runners made your Sunday morning electric. / Đập tay tiếp sức cho hàng trăm vận động viên giúp buổi sáng của bạn tràn đầy năng lượng. [Effects: Happiness +7, Health +2]

### 39. `adult_tax_refund` — Accounting Surprise / Bất Ngờ Từ Quyết Toán Thuế
- **Source / Pool:** `src/data/events.ts` · Legacy / Ordinary (`wealth`)
- **Ages:** 21–65 | **Conditions:** None
- **Stages:** 1
- **Prompt (EN):** An official envelope from the revenue office lands in your mailbox.
- **Prompt (VI):** Một phong thư chính thức từ cơ quan thuế vừa được gửi tới hòm thư nhà bạn.
- **Choices:**
  - **[`open_letter`] Open the envelope right away** (*Mở thư ra xem ngay lập tức*)
    - w=65: Overpaid withholdings! You received a tidy refund check. / Bạn đã nộp thừa thuế trước đó! Nhà nước hoàn lại một khoản kha khá. [Effects: Happiness +9, Cash +$1,650 USD]
    - w=35: An overlooked freelance invoice triggered a back-tax bill. / Một hóa đơn làm thêm bị sót khiến bạn phải đóng bổ sung tiền thuế. [Effects: Happiness -6, Cash -$950 USD]

### 40. `adult_whistleblower` — Shredded Safety Logs / Hồ Sơ An Toàn Bị Tiêu Hủy
- **Source / Pool:** `src/data/events.ts` · Legacy / Ordinary (`dilemma`)
- **Ages:** 22–58 | **Conditions:** Employed
- **Stages:** 1
- **Prompt (EN):** Late at the office, you discover a senior manager quietly falsifying product safety inspection logs.
- **Prompt (VI):** Ở lại văn phòng muộn, bạn vô tình phát hiện một quản lý cấp cao đang lén sửa số liệu kiểm định an toàn.
- **Choices:**
  - **[`report_ethics`] Report the anomaly to regulators** (*Báo cáo sự việc lên thanh tra độc lập*)
    - w=70: Regulators intervened, praised your integrity, and awarded a whistleblower grant! / Thanh tra vào cuộc kịp thời, bảo vệ người tiêu dùng và thưởng cho sự chính trực của bạn! [Effects: Happiness +11, Smarts +5, Cash +$5,500 USD]
    - w=30: The investigation dragged on and office politics turned icy for months. / Cuộc điều tra kéo dài khiến bầu không khí công ty căng thẳng suốt nhiều tháng. [Effects: Happiness -8, Smarts +4]
  - **[`look_away`] Pretend you saw nothing and go home** (*Làm ngơ như chưa thấy gì và đi về*)
    - w=100: You kept your quiet routine, though the headline weeks later haunted you. / Bạn giữ được sự yên ổn trước mắt, nhưng cứ day dứt khi đọc tin tức sau đó. [Effects: Happiness -9]

### 41. `adult_lottery_scratch` — Corner Store Scratch-Off / Tờ Vé Số Cào Cuối Quầy
- **Source / Pool:** `src/data/events.ts` · Legacy / Ordinary (`wealth`)
- **Ages:** 18–85 | **Conditions:** None
- **Stages:** 1
- **Prompt (EN):** While paying for groceries, the cashier notes there is one last {usd:10} golden scratch ticket left.
- **Prompt (VI):** Lúc tính tiền siêu thị, thu ngân chỉ vào tờ vé số cào {usd:10} cuối cùng còn lại trên quầy.
- **Choices:**
  - **[`scratch_it`] Buy it and scratch right there** (*Mua luôn và cào thử tại chỗ*)
    - w=22: Three matching crowns! You walked out grinning ear to ear. / Trúng ba biểu tượng vương miện! Bạn cười tít mắt bước ra khỏi cửa hàng. [Effects: Happiness +13, Cash +$3,200 USD]
    - w=78: Not even a single matching pair. Better luck next time. / Trật lất không trúng cặp nào. Chúc bạn may mắn lần sau. [Effects: Happiness -1, Cash -$10 USD]
  - **[`skip_ticket`] Keep your {usd:10} in your pocket** (*Giữ lại {usd:10} trong ví cho chắc*)
    - w=100: Smart discipline. You bought fresh fruit instead. / Kỷ luật tài chính vững vàng. Bạn mua thêm ít hoa quả tươi mang về. [Effects: Health +2, Smarts +1]

### 42. `adult_antique_vase` — Garage Sale Porcelain / Chiếc Bình Gốm Trong Kho Cũ
- **Source / Pool:** `src/data/events.ts` · Legacy / Ordinary (`wealth`)
- **Ages:** 24–75 | **Conditions:** None
- **Stages:** 1
- **Prompt (EN):** You spot a dusty hand-painted porcelain vase marked {usd:35} at a neighborhood estate sale.
- **Prompt (VI):** Bạn bắt gặp một chiếc bình gốm vẽ tay bám bụi được rao bán chỉ {usd:35} tại phiên thanh lý đồ cũ.
- **Choices:**
  - **[`appraise`] Buy it and take it to an antique appraiser** (*Mua ngay rồi mang đi thẩm định cổ vật*)
    - w=35: Jackpot! It turned out to be an authentic 19th-century kiln piece! / Trúng đậm! Chuyên gia xác nhận đây là bình gốm cổ thế kỷ 19 cực hiếm! [Effects: Happiness +16, Smarts +4, Cash +$19,500 USD]
    - w=65: Just a 1990s decorative souvenir—pretty for flowers on your dining table though. / Chỉ là đồ trang trí thập niên 90—nhưng cắm hoa lên bàn ăn trông vẫn rất trang nhã. [Effects: Happiness +3, Cash -$35 USD]
  - **[`leave_vase`] Walk past without buying clutter** (*Đi qua để tránh tha thêm đồ chật nhà*)
    - w=100: Your minimalist living room remains clutter-free. / Phòng khách tối giản của bạn tiếp tục gọn gàng ngăn nắp. [Effects: Happiness +2]

### 43. `adult_toxic_boss` — 9 PM Weekend Email / Email Giao Việc Lúc 9 Giờ Tối Thứ Bảy
- **Source / Pool:** `src/data/events.ts` · Legacy / Ordinary (`career`)
- **Ages:** 21–58 | **Conditions:** Employed
- **Stages:** 1
- **Prompt (EN):** Your manager sends a non-urgent slide deck request at 9 PM on Saturday demanding edits by Sunday sunrise.
- **Prompt (VI):** Sếp gửi email yêu cầu sửa một bộ slide không gấp vào lúc 9 giờ tối thứ Bảy, đòi sáng Chủ nhật phải có.
- **Choices:**
  - **[`boundary`] Set a polite boundary for Monday morning** (*Khéo léo hẹn xử lý vào đầu giờ sáng thứ Hai*)
    - w=70: Your manager respected your professionalism and backed off. / Sếp tôn trọng ranh giới làm việc của bạn và đồng ý chờ đến thứ Hai. [Effects: Happiness +8, Health +3]
    - w=30: They grumbled passively in Monday’s standup, though you enjoyed your weekend. / Sếp hơi cằn nhằn trong buổi họp đầu tuần, nhưng bù lại bạn có cuối tuần trọn vẹn. [Effects: Happiness +3]
  - **[`do_now`] Cancel plans and finish it tonight** (*Hủy hẹn cuối tuần để làm cho xong ngay tối nay*)
    - w=100: You earned a quick thank-you sticker and extra stress. / Bạn nhận được một câu cảm ơn ngắn ngủi cùng cảm giác kiệt sức nhẹ. [Effects: Happiness -7, Health -4, Cash +$250 USD]

### 44. `adult_lost_dog_reward` — Missing Shiba Poster / Tờ Rơi Tìm Chó Lạc
- **Source / Pool:** `src/data/events.ts` · Legacy / Ordinary (`dilemma`)
- **Ages:** 18–75 | **Conditions:** None
- **Stages:** 1
- **Prompt (EN):** You recognize a chubby Shiba Inu sniffing around a bakery from a "{usd:1000} Reward" poster down the block.
- **Prompt (VI):** Bạn nhận ra chú chó Shiba mũm mĩm đang ngửi mùi bánh mì chính là chú chó trên tờ rơi "Hậu tạ {usd:1000}".
- **Choices:**
  - **[`reunite`] Keep the pup safe with water and call the owner** (*Cho cún uống nước và gọi ngay cho chủ nhân*)
    - w=100: Tears of joy! The relieved family insisted you take the full reward. / Cuộc hội ngộ đầy nước mắt hạnh phúc! Gia đình chủ chó gửi trọn phần thưởng cảm ơn. [Effects: Happiness +14, Cash +$1,000 USD]

### 45. `adult_roommate_rent` — Late Rent Excuse / Bạn Cùng Phòng Khất Tiền Nhà
- **Source / Pool:** `src/data/events.ts` · Legacy / Ordinary (`dilemma`)
- **Ages:** 19–34 | **Conditions:** None
- **Stages:** 1
- **Prompt (EN):** Your roommate asks to spot their half of the rent this month while they wait on a delayed paycheck.
- **Prompt (VI):** Bạn cùng phòng hỏi mượn tạm nửa tiền nhà tháng này vì công ty họ đang chậm lương.
- **Choices:**
  - **[`help_out`] Cover their half ({usd:550}) for two weeks** (*Ứng trước giúp họ {usd:550} trong hai tuần*)
    - w=70: They paid back every cent on time plus treated you to hotpot! / Họ trả đủ từng đồng đúng hẹn và còn khao bạn một bữa lẩu thịnh soạn! [Effects: Happiness +8 | Add Friend]
    - w=30: They moved out quietly leaving only half the money. / Họ dọn đi lặng lẽ và chỉ trả lại được một nửa số tiền. [Effects: Happiness -9, Cash -$275 USD]
  - **[`decline_rent`] Explain you cannot afford to cover it** (*Thẳng thắn từ chối vì tài chính của bạn cũng eo hẹp*)
    - w=100: They borrowed from family instead and things stayed civil. / Họ xoay xở vay gia đình và mối quan hệ hai bên vẫn bình thường. [Effects: Smarts +2]

### 46. `adult_dentist_ache` — Throbbing Wisdom Tooth / Cơn Đau Răng Khôn Bất Ngờ
- **Source / Pool:** `src/data/events.ts` · Legacy / Ordinary (`health`)
- **Ages:** 18–75 | **Conditions:** None
- **Stages:** 1
- **Prompt (EN):** A wisdom tooth begins throbbing right before a big week.
- **Prompt (VI):** Chiếc răng khôn bỗng dưng sưng nhức dữ dội ngay trước một tuần bận rộn.
- **Choices:**
  - **[`visit_dentist`] Book an extraction right away ({usd:320})** (*Đi nha sĩ nhổ dứt điểm ngay ({usd:320})*)
    - w=100: Smooth procedure, swift recovery, and zero future flare-ups! / Tiểu phẫu nhẹ nhàng, hồi phục nhanh chóng và hết đau triệt để! [Effects: Happiness +5, Health +7, Cash -$320 USD]
  - **[`painkillers`] Wait it out with ice packs** (*Chườm đá chịu đựng cho đỡ tốn tiền*)
    - w=100: Infection set in, forcing an emergency clinic visit that cost triple. / Răng bị nhiễm trùng nặng khiến bạn phải cấp cứu tốn gấp ba lần. [Effects: Happiness -9, Health -10, Cash -$960 USD]

### 47. `adult_viral_cooking` — Midnight Noodle Recipe / Công Thức Mì Trộn Nửa Đêm
- **Source / Pool:** `src/data/events.ts` · Legacy / Ordinary (`viral`)
- **Ages:** 20–65 | **Conditions:** None
- **Stages:** 1
- **Prompt (EN):** You improvised a sizzling garlic-chili noodle sauce and snapped a short video.
- **Prompt (VI):** Bạn ngẫu hứng chế ra món nước sốt mì trộn tỏi ớt thơm nức và quay lại một đoạn clip ngắn.
- **Choices:**
  - **[`share_recipe`] Post the full step-by-step recipe online** (*Đăng công thức chi tiết lên mạng xã hội*)
    - w=75: Food blogs featured your dish! A condiment brand sent a sponsorship check. / Các trang ẩm thực chia sẻ rầm rộ! Một nhãn hàng gia vị còn gửi hợp đồng tài trợ. [Effects: Happiness +12, Smarts +3, Cash +$2,600 USD]
    - w=25: It got 500 likes from friends and neighbors—tasty dinner either way. / Đạt 500 lượt thích từ bạn bè và hàng xóm—dù sao cũng có bữa tối ngon tuyệt. [Effects: Happiness +6]

### 48. `adult_rescue_flood` — Flooded Street Crossing / Ngã Tư Ngập Nước Sau Bão
- **Source / Pool:** `src/data/events.ts` · Legacy / Ordinary (`dilemma`)
- **Ages:** 18–60 | **Conditions:** None
- **Stages:** 1
- **Prompt (EN):** After a heavy storm, an elderly neighbor’s stalled scooter is stuck in knee-deep water.
- **Prompt (VI):** Sau trận mưa bão lớn, xe máy của một bác hàng xóm lớn tuổi bị chết máy giữa đoạn đường ngập sâu.
- **Choices:**
  - **[`push_scooter`] Wade in and help push it to dry ground** (*Lội nước ra đẩy xe giúp bác lên chỗ khô ráo*)
    - w=85: A passerby filmed the rescue and the whole neighborhood praised your kindness. / Người đi đường ghi lại khoảnh khắc đẹp và cả khu phố đều quý mến tấm lòng của bạn. [Effects: Happiness +12, Health +2 | Add Friend]
    - w=15: You helped the neighbor safely, though soaked shoes gave you a brief chill. / Bạn giúp bác an toàn, dù ngâm nước lạnh làm bạn hơi cảm nhẹ. [Effects: Happiness +7, Health -4]

### 49. `adult_mentor_coffee` — Industry Veteran Advice / Lời Khuyên Từ Bậc Tiền Bối
- **Source / Pool:** `src/data/events.ts` · Legacy / Ordinary (`career`)
- **Ages:** 21–55 | **Conditions:** None
- **Stages:** 1
- **Prompt (EN):** An accomplished director offers 30 minutes of candid mentorship over coffee.
- **Prompt (VI):** Một giám đốc kỳ cựu dành 30 phút uống cà phê chia sẻ kinh nghiệm thực chiến cho bạn.
- **Choices:**
  - **[`listen_notes`] Bring a notebook and ask sharp questions** (*Mang sổ tay ghi chép và hỏi những câu sắc sảo*)
    - w=100: Their frameworks leveled up your career strategy immediately. / Những bài học đắt giá giúp tư duy nghề nghiệp của bạn nâng tầm rõ rệt. [Effects: Happiness +6, Smarts +8, Cash -$12 USD]
  - **[`brag`] Spend the time talking about your own achievements** (*Kể lể suốt buổi về thành tích của bản thân*)
    - w=100: They checked their watch twice and wrapped up after ten minutes. / Họ nhìn đồng hồ hai lần rồi cáo bận rời đi chỉ sau mười phút. [Effects: Happiness -4, Smarts -2]

### 50. `adult_anniversary_trip` — Relationship Milestone / Ngày Kỷ Niệm Đặc Biệt
- **Source / Pool:** `src/data/events.ts` · Legacy / Ordinary (`romance`)
- **Ages:** 20–75 | **Conditions:** Partner/Spouse
- **Stages:** 1
- **Prompt (EN):** Your anniversary is tomorrow and {partner} has dropped subtle hints all week.
- **Prompt (VI):** Ngày mai là kỷ niệm đặc biệt và {partner} đã nhắc khéo suốt cả tuần nay.
- **Choices:**
  - **[`candlelight`] Book a candlelit dinner and handwritten letter ({usd:220})** (*Đặt bữa tối lãng mạn kèm lá thư viết tay ({usd:220})*)
    - w=100: {partner} teared up reading your letter—unforgettable evening! / {partner} rưng rưng xúc động khi đọc lá thư—một buổi tối tuyệt vời! [Effects: Happiness +14, Cash -$220 USD]
  - **[`home_cooked`] Cook a favorite meal at home for {partner} with flowers ({usd:45})** (*Tự tay nấu món {partner} thích và mua bó hoa ({usd:45})*)
    - w=100: Warm, personal, and delicious—your bond grew even stronger. / Ấm áp, chân thành và ngon miệng—hai bạn càng thêm gắn bó. [Effects: Happiness +11, Cash -$45 USD]

### 51. `adult_inheritance_letter` — Great-Aunt’s Envelope / Di Vật Từ Người Bà Phương Xa
- **Source / Pool:** `src/data/events.ts` · Legacy / Ordinary (`wealth`)
- **Ages:** 26–70 | **Conditions:** None
- **Stages:** 1
- **Prompt (EN):** A solicitor contacts you about a modest estate left behind by a distant great-aunt you met once as a child.
- **Prompt (VI):** Một văn phòng luật sư liên hệ báo tin người bà họ xa từng gặp bạn hồi nhỏ có để lại một phần tài sản.
- **Choices:**
  - **[`claim`] Sign the legal release paperwork** (*Ký xác nhận nhận thừa kế hợp pháp*)
    - w=75: After fees, you inherited a clean {usd:14000} savings bond! / Sau khi trừ lệ phí, bạn nhận được khoản thừa kế {usd:14000}! [Effects: Happiness +14, Cash +$14,000 USD]
    - w=25: Instead of cash, you received an oil painting and a handwritten recipe book. / Thay vì tiền mặt, bạn nhận được một bức tranh sơn dầu và cuốn sổ tay gia truyền. [Effects: Happiness +6, Smarts +3]

### 52. `adult_side_hustle` — Weekend Consulting Offer / Dự Án Tư Vấn Cuối Tuần
- **Source / Pool:** `src/data/events.ts` · Legacy / Ordinary (`wealth`)
- **Ages:** 22–55 | **Conditions:** None
- **Stages:** 1
- **Prompt (EN):** A small business owner offers {usd:3500} if you overhaul their workflow over three weekends.
- **Prompt (VI):** Một chủ doanh nghiệp nhỏ đề nghị trả {usd:3500} nếu bạn tối ưu quy trình giúp họ trong ba ngày cuối tuần.
- **Choices:**
  - **[`accept_gig`] Take the contract and deliver fast** (*Nhận hợp đồng và hoàn thành xuất sắc*)
    - w=85: Delivered ahead of schedule! They paid in full and referred two more clients. / Bàn giao vượt tiến độ! Khách trả đủ tiền và giới thiệu thêm khách mới. [Effects: Happiness +8, Health -3, Smarts +5, Cash +$3,500 USD]
    - w=15: Endless scope creep burned out your weekends, though you still got paid. / Khách sửa yêu cầu liên tục khiến bạn kiệt sức, nhưng vẫn thu đủ thù lao. [Effects: Happiness -5, Health -7, Cash +$3,500 USD]
  - **[`rest_instead`] Protect your rest and decline** (*Từ chối để ưu tiên nghỉ ngơi*)
    - w=100: You slept deeply and returned to Monday feeling renewed. / Bạn ngủ sâu giấc và bước vào tuần mới đầy sảng khoái. [Effects: Happiness +5, Health +5]

### 53. `adult_old_flame` — Coffee Shop Reunion / Tình Cờ Gặp Lại Người Cũ
- **Source / Pool:** `src/data/events.ts` · Legacy / Ordinary (`romance`)
- **Ages:** 24–62 | **Conditions:** None
- **Stages:** 1
- **Prompt (EN):** While waiting for your latte, someone you once admired from years ago smiles and says hello.
- **Prompt (VI):** Trong lúc chờ ly cà phê sáng, một người cũ từng khiến bạn rung động năm xưa mỉm cười chào bạn.
- **Choices:**
  - **[`catch_up`] Sit down and catch up for an hour** (*Ngồi xuống trò chuyện hàn huyên một tiếng*)
    - w=60: Old sparks felt brand new—you swapped numbers warmly. / Cảm xúc xưa bỗng ùa về—hai bạn trao đổi lại số điện thoại đầy ấm áp. [Effects: Happiness +10 | Add Partner]
    - w=40: Pleasant catch-up that gave both of you warm closure. / Cuộc trò chuyện nhẹ nhàng khép lại quá khứ bằng một nụ cười. [Effects: Happiness +5]
  - **[`wave_go`] Smile politely and head to your meeting** (*Mỉm cười xã giao rồi đi tiếp cho kịp việc*)
    - w=100: Clean, composed, and focused on your present. / Nhẹ nhàng, điềm tĩnh và tập trung cho hiện tại. [Effects: Smarts +2]

### 54. `adult_hoa_feud` — Mango Tree Overhang / Cành Xoài Vươn Sang Nhà Hàng Xóm
- **Source / Pool:** `src/data/events.ts` · Legacy / Ordinary (`dilemma`)
- **Ages:** 28–70 | **Conditions:** None
- **Stages:** 1
- **Prompt (EN):** A neighbor complains that branches from your yard are dropping leaves onto their driveway.
- **Prompt (VI):** Hàng xóm phàn nàn cành cây từ sân nhà bạn rụng lá sang lối đi nhà họ.
- **Choices:**
  - **[`trim_share`] Trim the branches and bring over a basket of mangoes** (*Cắt tỉa gọn gàng và biếu hàng xóm giỏ xoài chín*)
    - w=100: Your neighbor melted instantly and invited you over for weekend tea! / Hàng xóm vui vẻ hẳn lên và còn mời bạn sang uống trà cuối tuần! [Effects: Happiness +9, Cash -$40 USD | Add Friend]
  - **[`argue_property`] Argue about property lines** (*Tranh cãi gay gắt về ranh giới đất*)
    - w=100: Months of cold stares and a {usd:250} municipal trimming fine. / Cả hai bên mặt lạnh nhiều tháng liền và bạn còn bị phạt {usd:250} phí vệ sinh. [Effects: Happiness -10, Cash -$250 USD]

### 55. `adult_health_scare` — Annual Blood Panel Alert / Cảnh Báo Từ Xét Nghiệm Tổng Quát
- **Source / Pool:** `src/data/events.ts` · Legacy / Ordinary (`health`)
- **Ages:** 32–72 | **Conditions:** None
- **Stages:** 1
- **Prompt (EN):** Your doctor flags elevated blood pressure and urges immediate lifestyle changes.
- **Prompt (VI):** Bác sĩ cảnh báo chỉ số huyết áp của bạn tăng cao và khuyên thay đổi lối sống ngay.
- **Choices:**
  - **[`overhaul_diet`] Cut sodium, join a swim club, and follow treatment ({usd:280})** (*Ăn nhạt lại, đi bơi đều và uống thuốc theo đơn ({usd:280})*)
    - w=100: Within six months your numbers returned to textbook healthy! / Sau sáu tháng, mọi chỉ số sức khỏe của bạn quay về mức lý tưởng! [Effects: Happiness +6, Health +14, Cash -$280 USD]
  - **[`ignore_warning`] Shrug it off—you feel fine right now** (*Tặc lưỡi bỏ qua vì thấy vẫn khỏe re*)
    - w=100: Silent strain wore down your cardiovascular health over the year. / Áp lực âm thầm bào mòn sức khỏe tim mạch của bạn suốt cả năm. [Effects: Happiness -4, Health -14]

### 56. `adult_art_gallery` — Indie Art Exhibition / Triển Lãm Tranh Đương Đại
- **Source / Pool:** `src/data/events.ts` · Legacy / Ordinary (`wealth`)
- **Ages:** 23–68 | **Conditions:** None
- **Stages:** 1
- **Prompt (EN):** At a tiny pop-up gallery, an unknown painter’s canvas captivates you for {usd:600}.
- **Prompt (VI):** Tại một phòng tranh nhỏ, tác phẩm của một họa sĩ trẻ vô danh khiến bạn mê mẩn với giá {usd:600}.
- **Choices:**
  - **[`buy_canvas`] Support the artist and buy the painting ({usd:600})** (*Ủng hộ họa sĩ trẻ và mua bức tranh ({usd:600})*)
    - w=45: The artist blew up globally! Collectors offered 12x for your original piece. / Họa sĩ bỗng nổi tiếng toàn cầu! Giới sưu tầm trả giá gấp 12 lần cho bức tranh của bạn. [Effects: Happiness +14, Smarts +3, Cash +$6,600 USD]
    - w=55: It hangs warmly in your living room, sparking conversation with every guest. / Bức tranh treo trang trọng trong phòng khách, vị khách nào tới chơi cũng khen đẹp. [Effects: Happiness +8, Cash -$600 USD]
  - **[`just_admire`] Take a photo and applaud their talent** (*Chụp ảnh lưu niệm và khen ngợi tài năng*)
    - w=100: A cultured afternoon that cost nothing. / Một buổi chiều thưởng thức nghệ thuật nhẹ nhàng không tốn kém. [Effects: Happiness +4, Smarts +2]

### 57. `adult_corporate_fraud_tempt` — Glitch in Expense Reimbursements / Lỗ Hổng Trong Hệ Thống Thanh Toán
- **Source / Pool:** `src/data/events.ts` · Legacy / Ordinary (`dilemma`)
- **Ages:** 25–60 | **Conditions:** Employed
- **Stages:** 1
- **Prompt (EN):** You accidentally discover the company expense portal approves duplicate travel receipts without review.
- **Prompt (VI):** Bạn vô tình phát hiện cổng thanh toán công ty tự động duyệt các hóa đơn công tác trùng lặp mà không kiểm tra.
- **Choices:**
  - **[`alert_it`] Report the bug to Finance & IT immediately** (*Báo ngay lỗ hổng cho bộ phận Tài chính và IT*)
    - w=100: Leadership thanked you with an ethics award and a {usd:1500} spot bonus! / Ban giám đốc biểu dương tinh thần liêm chính và thưởng nóng {usd:1500}! [Effects: Happiness +10, Smarts +4, Cash +$1,500 USD]
  - **[`exploit`] Submit fake receipts for {usd:9000}** (*Tạo hóa đơn khống rút ruột {usd:9000}*)
    - w=35: Somehow the audit missed it—though paranoia kept you awake. / Đợt kiểm toán tạm thời bỏ sót—nhưng bạn lúc nào cũng nơm nớp lo sợ. [Effects: Happiness -6, Cash +$9,000 USD]
    - w=65: Quarterly audit flagged the duplicate hashes! Fired and sentenced. / Kiểm toán quý phát hiện mã hóa đơn trùng! Bạn bị sa thải và lĩnh án tù. [Effects: Happiness -22, Cash -$3,000 USD | Prison +2y]

### 58. `midlife_motorbike_itch` — Midlife Adventure Craving / Cơn Thèm Phượt Tuổi Trung Niên
- **Source / Pool:** `src/data/events.ts` · Legacy / Ordinary (`wealth`)
- **Ages:** 38–62 | **Conditions:** None
- **Stages:** 1
- **Prompt (EN):** Watching touring bikes cruise up the mountain pass gives you a sudden itch for adventure.
- **Prompt (VI):** Nhìn đoàn xe mô-tô đường trường băng qua đèo núi khiến máu phiêu lưu trong bạn trỗi dậy.
- **Choices:**
  - **[`road_trip`] Rent a touring bike for a coastal weekend ({usd:450})** (*Thuê xe đi phượt cung đường biển cuối tuần ({usd:450})*)
    - w=100: Ocean breeze and winding cliffs made you feel twenty years younger! / Gió biển và những khúc cua ven vách đá khiến bạn thấy mình trẻ lại hai mươi tuổi! [Effects: Happiness +15, Health +3, Cash -$450 USD]
  - **[`invest_instead`] Stay grounded and put {usd:450} toward health checkups** (*Ở nhà dưỡng sức và dành tiền khám sức khỏe*)
    - w=100: Prudent, calm, and zero road rash. / Thực tế, điềm đạm và an toàn tuyệt đối. [Effects: Health +5, Smarts +2]

### 59. `midlife_charity_gala` — Community Library Fundraiser / Gây Quỹ Thư Viện Cộng Đồng
- **Source / Pool:** `src/data/events.ts` · Legacy / Ordinary (`dilemma`)
- **Ages:** 35–75 | **Conditions:** None
- **Stages:** 1
- **Prompt (EN):** Your local neighborhood library needs urgent funding to keep free children’s programs open.
- **Prompt (VI):** Thư viện cộng đồng gần nhà đang kêu gọi đóng góp khẩn cấp để duy trì lớp đọc sách miễn phí cho trẻ em.
- **Choices:**
  - **[`donate_big`] Donate {usd:1000} and sponsor a reading corner** (*Quyên góp {usd:1000} tài trợ hẳn một góc đọc sách*)
    - w=100: Your name was engraved on a brass plaque and local kids sent thank-you drawings! / Tên bạn được khắc lên bảng tri ân và các em nhỏ gửi tặng đầy tranh vẽ cảm ơn! [Effects: Happiness +16, Cash -$1,000 USD]
  - **[`volunteer_time`] Volunteer your Saturday sorting books** (*Đến làm tình nguyện sắp xếp lại kho sách*)
    - w=100: A deeply rewarding weekend surrounded by paperbacks and grateful neighbors. / Một cuối tuần ý nghĩa bên những giá sách thơm mùi giấy và hàng xóm thân thiện. [Effects: Happiness +10, Smarts +3]

### 60. `elder_taichi_club` — Dawn Park Tai Chi Circle / Hội Dưỡng Sinh Công Viên Sáng Sớm
- **Source / Pool:** `src/data/events.ts` · Legacy / Ordinary (`elder`)
- **Ages:** 60–100 | **Conditions:** None
- **Stages:** 1
- **Prompt (EN):** Every morning at 5:30 AM, a lively group of seniors practices graceful tai chi by the lake.
- **Prompt (VI):** Sáng nào lúc 5 giờ 30, nhóm các cụ hưu trí cũng tập dưỡng sinh thái cực quyền rất đều bên bờ hồ.
- **Choices:**
  - **[`join_circle`] Join the morning circle and learn the forms** (*Gia nhập hội tập mỗi sáng cùng mọi người*)
    - w=100: Your balance, joints, and social circle flourished wonderfully! / Khớp gối dẻo dai hơn hẳn, tinh thần sảng khoái và có thêm bao bạn già tri kỷ! [Effects: Happiness +12, Health +12 | Add Friend]
  - **[`sleep_in`] Enjoy slow mornings with tea and newspapers** (*Thong thả ngủ thêm rồi pha trà đọc báo*)
    - w=100: Quiet morning comfort in your favorite armchair. / Buổi sáng thanh bình bên ấm trà nóng và tờ báo mới. [Effects: Happiness +6]

### 61. `elder_memoir` — Writing Your Memoirs / Chấp Bút Cuốn Hồi Ký Cuộc Đời
- **Source / Pool:** `src/data/events.ts` · Legacy / Ordinary (`elder`)
- **Ages:** 62–105 | **Conditions:** None
- **Stages:** 1
- **Prompt (EN):** Younger relatives beg you to write down the wild stories from your youth before they fade.
- **Prompt (VI):** Con cháu nài nỉ bạn viết lại những câu chuyện thời trẻ đầy thăng trầm thành một cuốn hồi ký.
- **Choices:**
  - **[`publish_book`] Spend six months writing and self-publish ({usd:300})** (*Dành nửa năm viết và tự in sách kỷ niệm ({usd:300})*)
    - w=60: A regional publisher picked it up! Readers loved your humor and honesty. / Một nhà xuất bản mua lại bản quyền! Độc giả vô cùng yêu thích giọng văn chân thật của bạn. [Effects: Happiness +16, Smarts +6, Cash +$4,200 USD]
    - w=40: Every family member treasured their signed hardcover copy. / Mỗi thành viên trong gia đình đều nâng niu cuốn sách có chữ ký của bạn. [Effects: Happiness +12, Smarts +4, Cash -$300 USD]
  - **[`oral_stories`] Share stories over Sunday family dinners instead** (*Kể chuyện trực tiếp bên mâm cơm Chủ nhật*)
    - w=100: Laughter echoed around the dining table every weekend. / Tiếng cười vang rộn khắp bàn ăn mỗi dịp cuối tuần sum họp. [Effects: Happiness +10]

### 62. `elder_scam_call` — Suspicious "Bank Security" Call / Cuộc Gọi Mạo Danh Ngân Hàng
- **Source / Pool:** `src/data/events.ts` · Legacy / Ordinary (`elder`)
- **Ages:** 58–105 | **Conditions:** None
- **Stages:** 1
- **Prompt (EN):** An urgent caller claims your bank account was hacked and demands your one-time verification code.
- **Prompt (VI):** Một giọng nói khẩn trương tự xưng nhân viên ngân hàng báo tài khoản của bạn sắp bị khóa và đòi đọc mã OTP.
- **Choices:**
  - **[`hang_up`] Hang up immediately and call the official branch** (*Cúp máy ngay và gọi số hotline chính thức*)
    - w=100: Total scam! The bank confirmed your accounts are completely untouched. / Đúng là lừa đảo! Ngân hàng xác nhận tài khoản của bạn hoàn toàn an toàn. [Effects: Happiness +6, Smarts +5]
  - **[`read_code`] Panic and read them the verification digits** (*Hoảng hốt đọc luôn dãy số xác nhận*)
    - w=100: They drained {usd:4500} before the fraud team froze the transfer! / Kẻ gian rút mất {usd:4500} trước khi hệ thống kịp khóa giao dịch! [Effects: Happiness -16, Cash -$4,500 USD]

### 63. `elder_knee_surgery` — Stubborn Knee Pain / Cơn Đau Khớp Gối Kéo Dài
- **Source / Pool:** `src/data/events.ts` · Legacy / Ordinary (`health`)
- **Ages:** 64–105 | **Conditions:** None
- **Stages:** 1
- **Prompt (EN):** Stairs have become a daily obstacle. Your orthopedic surgeon recommends physical therapy or minor arthroscopy.
- **Prompt (VI):** Leo cầu thang trở nên khó nhọc. Bác sĩ chỉnh hình khuyên tập vật lý trị liệu hoặc nội soi khớp gối.
- **Choices:**
  - **[`rehab`] Commit to guided physical therapy ({usd:480})** (*Kiên trì tập vật lý trị liệu chuyên sâu ({usd:480})*)
    - w=85: Steady rehab restored smooth mobility without invasive surgery! / Quá trình phục hồi chức năng giúp bạn đi lại nhẹ nhàng không cần mổ! [Effects: Happiness +9, Health +12, Cash -$480 USD]
    - w=15: Recovery took longer than expected, leaving mild stiffness. / Quá trình hồi phục hơi chậm, khớp vẫn còn hơi mỏi khi trở trời. [Effects: Health +3, Cash -$480 USD]
  - **[`cane`] Buy a carved wooden cane and take it slow** (*Mua một chiếc gậy gỗ chạm khắc và đi chậm lại*)
    - w=100: Distinguished look, though long walks remain tiring. / Trông rất phong thái, dù đi bộ đường dài vẫn hơi mỏi. [Effects: Health -3, Looks +2, Cash -$60 USD]

### 64. `elder_cruise_mystery` — Sunset River Cruise Bingo / Đêm Bingo Trên Du Thuyền Sông
- **Source / Pool:** `src/data/events.ts` · Legacy / Ordinary (`elder`)
- **Ages:** 60–98 | **Conditions:** None
- **Stages:** 1
- **Prompt (EN):** You are down to one final number in the grand jackpot round on a scenic evening cruise.
- **Prompt (VI):** Bạn chỉ còn thiếu đúng một con số cuối cùng để thắng giải độc đắc trò chơi trên du thuyền ngắm hoàng hôn.
- **Choices:**
  - **[`shout_bingo`] Hold your lucky charm and watch the wheel** (*Nắm chặt bùa may mắn và chờ vòng quay*)
    - w=45: BINGO!! You won the cruise jackpot and danced on deck! / TRÚNG ĐỘC ĐẮC!! Bạn thắng trọn giải thưởng và nhảy múa tưng bừng trên boong tàu! [Effects: Happiness +16, Cash +$2,800 USD]
    - w=55: Someone two tables away yelled first—still a joyful night under the stars. / Một bác ở bàn bên hô trúng trước một giây—dù sao vẫn là một đêm ngắm sao tuyệt đẹp. [Effects: Happiness +6]

### 65. `elder_attic_map` — Tin Box in the Attic / Chiếc Hộp Thiếc Trên Gác Mái
- **Source / Pool:** `src/data/events.ts` · Legacy / Ordinary (`elder`)
- **Ages:** 65–105 | **Conditions:** None
- **Stages:** 1
- **Prompt (EN):** Clearing out an old closet, you pry open a forgotten tin box packed with vintage stamps and silver coins.
- **Prompt (VI):** Dọn dẹp tủ đồ cũ, bạn mở ra một chiếc hộp thiếc bị lãng quên chứa đầy tem cổ và đồng xu bạc.
- **Choices:**
  - **[`auction`] Auction the collection to collectors** (*Mang bộ sưu tập đi đấu giá*)
    - w=100: Collectors bid fiercely for three rare stamps, netting a tidy sum! / Giới sưu tầm tranh nhau trả giá cho ba con tem hiếm, mang về khoản tiền bất ngờ! [Effects: Happiness +12, Cash +$6,200 USD]
  - **[`gift_family`] Pass it down to your youngest relative** (*Tặng lại làm kỷ vật cho cháu nhỏ trong nhà*)
    - w=100: Their eyes lit up like treasure hunters—priceless joy. / Đôi mắt đứa nhỏ sáng rực như tìm thấy kho báu—niềm vui vô giá. [Effects: Happiness +15]

### 66. `var_piano_busker` — Public Station Piano / Cây Đàn Piano Công Cộng Ở Nhà Ga
- **Source / Pool:** `src/data/events.ts` · Legacy / Ordinary (`viral`)
- **Ages:** 16–65 | **Conditions:** None
- **Stages:** 1
- **Prompt (EN):** A grand piano sits open in the concourse with commuters hurrying past.
- **Prompt (VI):** Một cây đàn piano đặt giữa sảnh ga tấp nập người qua lại.
- **Choices:**
  - **[`play_piece`] Sit down and play an expressive ballad** (*Ngồi xuống dạo một bản nhạc đầy cảm xúc*)
    - w=70: Dozens of commuters stopped to listen, applaud, and tip in your hat! / Hàng chục hành khách dừng chân lắng nghe, vỗ tay và gửi tặng tiền thưởng! [Effects: Happiness +12, Looks +2, Cash +$185 USD]
    - w=30: You hit three sour notes early and grinned awkwardly before bowing out. / Bạn bấm nhầm mấy nốt đầu nên cười trừ đứng dậy nhường chỗ. [Effects: Happiness -3]
  - **[`keep_walking`] Listen to another player as you walk by** (*Lắng nghe người khác đàn trên đường đi*)
    - w=100: The melody lifted your mood for the entire commute. / Giai điệu êm ái giúp tâm trạng bạn thư thái suốt quãng đường. [Effects: Happiness +4]

### 67. `var_food_truck_pitch` — Banh Mi & Taco Pop-Up / Hùn Vốn Xe Đồ Ăn Lưu Động
- **Source / Pool:** `src/data/events.ts` · Legacy / Ordinary (`wealth`)
- **Ages:** 22–55 | **Conditions:** None
- **Stages:** 1
- **Prompt (EN):** A chef friend invites you to co-fund a weekend fusion food cart near the night market ({usd:2000}).
- **Prompt (VI):** Một người bạn đầu bếp rủ bạn góp {usd:2000000000}ở xe đồ ăn fusion bán cuối tuần gần chợ đêm.
- **Choices:**
  - **[`invest_cart`] Co-fund the cart ({usd:2000})** (*Góp vốn {usd:2000} cùng bạn*)
    - w=60: Lines wrapped around the block! You earned back double in two months. / Khách xếp hàng dài dằng dặc! Bạn thu hồi gấp đôi vốn chỉ sau hai tháng. [Effects: Happiness +12, Cash +$4,400 USD]
    - w=40: Rainy weekends hurt foot traffic and the cart shut down. / Mưa bão liên miên cuối tuần khiến xe vắng khách và phải đóng cửa. [Effects: Happiness -7, Cash -$1,400 USD]
  - **[`taste_tester`] Be their free taste-tester instead** (*Chỉ xin làm khách thử món miễn phí thôi*)
    - w=100: Free crispy sandwiches and zero financial risk! / Được ăn bánh mì giòn rụm miễn phí mà chẳng lo rủi ro tài chính! [Effects: Happiness +6]

### 68. `var_meditation_retreat` — Silent Mountain Retreat / Khóa Thiền Tĩnh Tâm Trên Núi
- **Source / Pool:** `src/data/events.ts` · Legacy / Ordinary (`health`)
- **Ages:** 20–80 | **Conditions:** None
- **Stages:** 1
- **Prompt (EN):** You have an opportunity to spend four days without phones at a misty hillside sanctuary.
- **Prompt (VI):** Bạn có cơ hội dành bốn ngày hoàn toàn không điện thoại tại một thiền viện mờ sương trên đồi.
- **Choices:**
  - **[`go_retreat`] Unplug completely for four days ({usd:240})** (*Ngắt kết nối hoàn toàn bốn ngày ({usd:240})*)
    - w=100: Your mind cleared like glass. Stress melted right off your shoulders. / Tâm trí sáng trong như gương, mọi căng thẳng tan biến hoàn toàn. [Effects: Happiness +14, Health +9, Smarts +3, Cash -$240 USD]
  - **[`stay_connected`] Stay in town—too many notifications to answer** (*Ở lại thành phố vì còn quá nhiều việc phải trả lời*)
    - w=100: Endless scrolling left your eyes dry by Sunday night. / Lướt điện thoại suốt cuối tuần khiến mắt bạn mỏi nhừ. [Effects: Happiness -3, Health -2]

### 69. `var_karaoke_night` — Company Karaoke Showstopper / Đại Chiến Karaoke Cuối Năm
- **Source / Pool:** `src/data/events.ts` · Legacy / Ordinary (`viral`)
- **Ages:** 18–65 | **Conditions:** None
- **Stages:** 1
- **Prompt (EN):** Someone puts your name down for a high-note power ballad at the party.
- **Prompt (VI):** Ai đó vừa bấm sẵn tên bạn lên màn hình với một bản hit có nốt cao chót vót.
- **Choices:**
  - **[`belt_it`] Grab the mic and belt every note!** (*Cầm micro lên phiêu hết mình luôn!*)
    - w=70: You nailed the chorus! Everyone cheered and dubbed you party legend. / Bạn lên nốt cao mượt mà! Cả phòng hò reo phong bạn làm huyền thoại tiệc tùng. [Effects: Happiness +12, Looks +2 | Add Friend]
    - w=30: Off-key from start to finish, yet the room laughed with pure joy. / Lệch tông từ đầu đến cuối nhưng cả phòng cười nghiêng ngả đầy vui vẻ. [Effects: Happiness +5]

### 70. `var_stray_rain_umbrella` — Elder at the Crosswalk / Cụ Già Qua Đường Dưới Mưa
- **Source / Pool:** `src/data/events.ts` · Legacy / Ordinary (`dilemma`)
- **Ages:** 16–80 | **Conditions:** None
- **Stages:** 1
- **Prompt (EN):** An elderly pedestrian drops a heavy bag of oranges across a busy crosswalk right as the signal counts down.
- **Prompt (VI):** Một cụ già làm rơi túi cam lăn khắp vạch qua đường đúng lúc đèn xanh chỉ còn vài giây.
- **Choices:**
  - **[`gather_oranges`] Rush out and gather every orange safely** (*Chạy ra nhặt giúp cụ từng quả cam an toàn*)
    - w=100: Drivers waited patiently and the elder blessed you with warm smiles and two sweet oranges. / Các xe đều kiên nhẫn dừng chờ và cụ cảm ơn rối rít tặng bạn hai quả cam ngọt lịm. [Effects: Happiness +11, Health +2]

### 71. `var_speed_trap` — Flashing Sirens Behind You / Tiếng Còi Giao Thông Phía Sau
- **Source / Pool:** `src/data/events.ts` · Legacy / Ordinary (`dilemma`)
- **Ages:** 18–75 | **Conditions:** None
- **Stages:** 1
- **Prompt (EN):** You drifted 15 km/h above the limit on an open boulevard and traffic police wave you over.
- **Prompt (VI):** Bạn lỡ chạy quá tốc độ 15 km/h trên đại lộ vắng và cảnh sát giao thông ra hiệu dừng xe.
- **Choices:**
  - **[`polite_ticket`] Accept responsibility politely ({usd:160} fine)** (*Nhận lỗi lịch sự và nộp phạt theo quy định ({usd:160})*)
    - w=100: Clean interaction—you drove calmly home. / Làm việc đúng quy trình—bạn chạy xe điềm đạm hơn hẳn. [Effects: Happiness -4, Cash -$160 USD]
  - **[`bribe_try`] Try to slip cash quietly** (*Thử kẹp tiền xin bỏ qua*)
    - w=25: You got off with a stern warning, though your hands shook. / Bạn thoát phạt biên bản nhưng tim đập chân run. [Effects: Happiness -3, Cash -$80 USD]
    - w=75: Bodycam was rolling! Bribery charge doubled your trouble. / Camera giám sát đang quay! Tội đưa hối lộ khiến bạn bị phạt nặng gấp bội. [Effects: Happiness -16, Cash -$1,200 USD | Prison +1y]

### 72. `var_book_club` — Sunday Book Salon / Câu Lạc Bộ Sách Chủ Nhật
- **Source / Pool:** `src/data/events.ts` · Legacy / Ordinary (`health`)
- **Ages:** 18–90 | **Conditions:** None
- **Stages:** 1
- **Prompt (EN):** A cozy indie bookstore invites locals to debate classic philosophy over pour-over coffee.
- **Prompt (VI):** Một hiệu sách nhỏ ấm cúng mời mọi người tới thảo luận về triết học và văn học bên ly cà phê.
- **Choices:**
  - **[`attend_salon`] Attend and share your perspective** (*Tham gia và chia sẻ góc nhìn của bạn*)
    - w=100: You sharpened your thinking and left with a thoughtful new friend. / Bạn mở mang thêm nhiều góc nhìn sâu sắc và kết thân với một người bạn mới. [Effects: Happiness +8, Smarts +7, Cash -$15 USD | Add Friend]

### 73. `var_hackathon` — 48-Hour City Hackathon / Cuộc Thi Hackathon 48 Giờ
- **Source / Pool:** `src/data/events.ts` · Legacy / Ordinary (`career`)
- **Ages:** 17–42 | **Conditions:** None
- **Stages:** 1
- **Prompt (EN):** Teams around the city are building transit-improvement prototypes for a {usd:5000} grand prize.
- **Prompt (VI):** Các đội khắp thành phố đang tranh tài 48 giờ xây dựng giải pháp giao thông thông minh tranh giải {usd:5000}.
- **Choices:**
  - **[`build_proto`] Team up and build an ambitious live demo** (*Lập đội và dựng sản phẩm chạy thử ngay*)
    - w=50: Your team swept Best Product and split the {usd:5000} prize! / Đội bạn giành giải Xuất sắc nhất và chia nhau phần thưởng {usd:5000}! [Effects: Happiness +14, Health -3, Smarts +8, Cash +$2,500 USD]
    - w=50: The demo crashed on stage, yet recruiters loved your grit. / Bản demo gặp lỗi ngay trên sân khấu, nhưng nhà tuyển dụng rất ấn tượng với tinh thần của bạn. [Effects: Happiness +2, Health -3, Smarts +5]

### 74. `var_dental_whitening` — Smile Glow-Up Offer / Ưu Đãi Chăm Sóc Nụ Cười
- **Source / Pool:** `src/data/events.ts` · Legacy / Ordinary (`health`)
- **Ages:** 18–65 | **Conditions:** None
- **Stages:** 1
- **Prompt (EN):** A reputable dental studio offers a safe enamel-care whitening package for {usd:260}.
- **Prompt (VI):** Phòng khám nha khoa uy tín có gói làm sáng men răng an toàn với giá {usd:260}.
- **Choices:**
  - **[`whiten`] Book the session ({usd:260})** (*Đặt lịch chăm sóc răng ({usd:260})*)
    - w=100: Your bright smile lit up every photo for months. / Nụ cười rạng rỡ giúp bạn tự tin hẳn trong mọi khung hình. [Effects: Happiness +6, Looks +8, Cash -$260 USD]
  - **[`skip_whiten`] Stick to regular brushing and flossing** (*Cứ đánh răng và dùng chỉ nha khoa đều đặn là đủ*)
    - w=100: Healthy habits kept your smile natural and your wallet intact. / Thói quen vệ sinh đều đặn giữ răng chắc khỏe và ví tiền nguyên vẹn. [Effects: Health +2]

### 75. `var_charity_concert` — VIP Backstage Pass / Tấm Vé Hậu Trường VIP
- **Source / Pool:** `src/data/events.ts` · Legacy / Ordinary (`dilemma`)
- **Ages:** 18–70 | **Conditions:** None
- **Stages:** 1
- **Prompt (EN):** A friend hands you an extra VIP backstage wristband right before the encore.
- **Prompt (VI):** Một người bạn đưa cho bạn chiếc vòng tay vào khu vực hậu trường VIP ngay trước phần biểu diễn cuối.
- **Choices:**
  - **[`go_backstage`] Head backstage and mingle with the crew** (*Vào hậu trường giao lưu cùng ban nhạc*)
    - w=100: You snapped selfies with the lead guitarist and made unforgettable memories! / Bạn chụp ảnh kỷ niệm cùng nghệ sĩ chính và có một đêm đáng nhớ! [Effects: Happiness +12, Looks +2]

### 76. `var_bike_commute` — Bike-to-Work Challenge / Thử Thách Đạp Xe Đi Làm
- **Source / Pool:** `src/data/events.ts` · Legacy / Ordinary (`health`)
- **Ages:** 15–65 | **Conditions:** None
- **Stages:** 1
- **Prompt (EN):** Your neighborhood launches a clean-air challenge rewarding people who commute by bicycle.
- **Prompt (VI):** Khu phố phát động tuần lễ không khí sạch, khuyến khích mọi người đạp xe đi học và đi làm.
- **Choices:**
  - **[`pedal`] Pedal every day this season** (*Đạp xe suốt mùa nắng đẹp này*)
    - w=100: You saved on fuel, shed stress, and boosted lung capacity! / Vừa tiết kiệm tiền xăng, vừa giảm căng thẳng và tăng sức bền hô hấp! [Effects: Happiness +7, Health +9, Cash +$140 USD]

### 77. `var_lost_ring` — Diamond Ring in the Park / Chiếc Nhẫn Kim Cương Ở Công Viên
- **Source / Pool:** `src/data/events.ts` · Legacy / Ordinary (`dilemma`)
- **Ages:** 18–85 | **Conditions:** None
- **Stages:** 1
- **Prompt (EN):** Glinting near a park bench, you pick up a delicate diamond engagement ring.
- **Prompt (VI):** Lấp lánh dưới chân ghế đá công viên, bạn nhặt được một chiếc nhẫn đính hôn gắn kim cương.
- **Choices:**
  - **[`post_lost_found`] Post in local community groups to verify the rightful owner** (*Đăng tin tìm chủ nhân đúng mô tả khắc bên trong nhẫn*)
    - w=100: A panicked fiancé verified the engraving and rewarded you warmly! / Chàng trai hớt hải đọc đúng dòng chữ khắc trong lòng nhẫn và gửi quà cảm ơn hậu hĩnh! [Effects: Happiness +14, Cash +$650 USD]
  - **[`pawn_ring`] Quietly take it to a pawn shop** (*Lén mang ra tiệm cầm đồ bán lấy tiền*)
    - w=50: You pocketed {usd:1800}, though guilt followed you past that bench. / Bạn bán được {usd:1800}, nhưng lần nào đi qua chiếc ghế đá cũng thấy cắn rứt. [Effects: Happiness -9, Cash +$1,800 USD]
    - w=50: The serial number was registered as lost property! Police cited you. / Mã số trên nhẫn đã được báo mất! Cảnh sát mời bạn lên làm việc. [Effects: Happiness -16, Cash -$600 USD | Prison +1y]

### 78. `var_sleep_clinic` — Midnight Insomnia Streak / Chuỗi Ngày Mất Ngủ Triền Miên
- **Source / Pool:** `src/data/events.ts` · Legacy / Ordinary (`health`)
- **Ages:** 25–85 | **Conditions:** None
- **Stages:** 1
- **Prompt (EN):** You have been staring at the ceiling until 2 AM for two weeks straight.
- **Prompt (VI):** Suốt hai tuần liền, đêm nào bạn cũng trằn trọc nhìn trần nhà đến tận 2 giờ sáng.
- **Choices:**
  - **[`sleep_hygiene`] Ban screens before bed and drink chamomile tea** (*Bỏ điện thoại trước khi ngủ và uống trà hoa cúc*)
    - w=100: Deep REM sleep returned within days, lifting your mood and focus. / Giấc ngủ sâu quay trở lại chỉ sau vài ngày, giúp tinh thần minh mẫn hẳn. [Effects: Happiness +8, Health +8, Smarts +3]

### 79. `var_neighborhood_cookoff` — Street Block Cook-Off / Hội Thi Nấu Ăn Khu Phố
- **Source / Pool:** `src/data/events.ts` · Legacy / Ordinary (`dilemma`)
- **Ages:** 18–85 | **Conditions:** None
- **Stages:** 1
- **Prompt (EN):** Your street is hosting a friendly weekend cook-off with a {usd:400} golden ladle prize.
- **Prompt (VI):** Khu phố tổ chức hội thi nấu ăn cuối tuần với giải thưởng chiếc muôi vàng trị giá {usd:400}.
- **Choices:**
  - **[`enter_dish`] Enter your signature slow-braised dish** (*Dự thi bằng món kho gia truyền tâm đắc*)
    - w=60: Judges went back for thirds! First place is yours. / Ban giám khảo ăn liền ba bát! Giải Nhất gọi tên bạn. [Effects: Happiness +12, Cash +$400 USD]
    - w=40: A touch too salty, yet everyone finished the pot smiling. / Hơi mặn một xíu nhưng hàng xóm vẫn ăn sạch nồi đầy vui vẻ. [Effects: Happiness +5, Cash -$35 USD]

### 80. `var_skill_workshop` — Public Speaking Bootcamp / Khóa Huấn Luyện Thuyết Trình
- **Source / Pool:** `src/data/events.ts` · Legacy / Ordinary (`career`)
- **Ages:** 18–70 | **Conditions:** None
- **Stages:** 1
- **Prompt (EN):** A weekend public speaking workshop promises to cure stage fright for {usd:190}.
- **Prompt (VI):** Một khóa học thuyết trình cuối tuần giúp xóa tan nỗi sợ đám đông với học phí {usd:190}.
- **Choices:**
  - **[`join_bootcamp`] Enroll and deliver three practice speeches ({usd:190})** (*Đăng ký học và luyện nói trước đám đông ({usd:190})*)
    - w=100: Your voice steadied and your executive presence sharpened noticeably. / Giọng nói của bạn vang ấm, tự tin và cuốn hút hơn hẳn. [Effects: Happiness +6, Smarts +7, Looks +3, Cash -$190 USD]

### 81. `var_flash_flood_help` — Roof Leak During Monsoon / Mái Nhà Dột Giữa Mùa Mưa
- **Source / Pool:** `src/data/events.ts` · Legacy / Ordinary (`dilemma`)
- **Ages:** 20–75 | **Conditions:** None
- **Stages:** 1
- **Prompt (EN):** Heavy monsoon rain found a hairline crack above your bedroom ceiling.
- **Prompt (VI):** Trận mưa lớn kéo dài làm nước bắt đầu rỉ qua khe nứt trên trần phòng ngủ.
- **Choices:**
  - **[`seal_pro`] Hire waterproof contractors right away ({usd:380})** (*Thuê thợ chống thấm xử lý triệt để ngay ({usd:380})*)
    - w=100: Sealed tight! Dry, cozy, and mold-free. / Chống thấm kín mít! Nhà cửa khô ráo, sạch sẽ không lo ẩm mốc. [Effects: Happiness +4, Health +3, Cash -$380 USD]
  - **[`bucket_it`] Put a plastic bucket underneath and wait** (*Đặt tạm cái xô hứng nước chờ hết mùa mưa*)
    - w=100: Damp plaster collapsed two weeks later—costing {usd:1100} to repair. / Mảng vữa ngấm nước sập xuống hai tuần sau—tốn tận {usd:1100} để sửa lại. [Effects: Happiness -9, Health -3, Cash -$1,100 USD]

### 82. `var_vintage_camera` — Film Photography Walk / Dạo Phố Chụp Ảnh Phim
- **Source / Pool:** `src/data/events.ts` · Legacy / Ordinary (`dilemma`)
- **Ages:** 16–75 | **Conditions:** None
- **Stages:** 1
- **Prompt (EN):** A friend lends you a classic 35mm film camera with one fresh roll of 36 exposures.
- **Prompt (VI):** Một người bạn cho bạn mượn chiếc máy ảnh phim 35mm cổ điển kèm một cuộn phim 36 kiểu.
- **Choices:**
  - **[`shoot_roll`] Spend Sunday capturing candid street portraits** (*Dành Chủ nhật dạo phố ghi lại khoảnh khắc đời thường*)
    - w=100: Several frames came back breathtaking—creative soul nourished! / Vài tấm ảnh rửa ra đẹp xuất thần—tâm hồn nghệ sĩ được nuôi dưỡng trọn vẹn! [Effects: Happiness +10, Smarts +3, Cash -$25 USD]

### 83. `var_blood_donation` — Mobile Blood Drive / Ngày Hội Hiến Máu Nhân Đạo
- **Source / Pool:** `src/data/events.ts` · Legacy / Ordinary (`health`)
- **Ages:** 18–62 | **Conditions:** None
- **Stages:** 1
- **Prompt (EN):** A mobile blood donation bus parks outside your office plaza.
- **Prompt (VI):** Xe hiến máu nhân đạo đỗ ngay trước quảng trường nơi bạn đi qua.
- **Choices:**
  - **[`donate_blood`] Roll up your sleeve and donate** (*Xắn tay áo lên tham gia hiến máu*)
    - w=100: You received orange juice, a thank-you badge, and deep pride knowing you helped save lives. / Bạn nhận hộp sữa, giấy chứng nhận và niềm tự hào vì đã góp phần cứu người. [Effects: Happiness +11, Health +2]

### 84. `var_neighbor_cat_sit` — Weekend Pet-Sitting Gig / Nhận Trông Thú Cưng Cuối Tuần
- **Source / Pool:** `src/data/events.ts` · Legacy / Ordinary (`wealth`)
- **Ages:** 14–85 | **Conditions:** None
- **Stages:** 1
- **Prompt (EN):** Neighbors flying out for a wedding offer {usd:180} if you feed and walk their corgi for three days.
- **Prompt (VI):** Hàng xóm đi ăn cưới xa đề nghị trả {usd:180} nhờ bạn cho ăn và dắt bé Corgi đi dạo ba ngày.
- **Choices:**
  - **[`watch_corgi`] Say yes to corgi duty!** (*Nhận lời trông bé Corgi ngay!*)
    - w=100: Best weekend job ever—tail wags, fresh park air, and {usd:180} richer! / Công việc cuối tuần tuyệt nhất quả đất—vừa được nựng cún, đi dạo công viên lại có thêm {usd:180}! [Effects: Happiness +9, Health +3, Cash +$180 USD]

### 85. `var_stock_rumor` — Whispered Insider Tip / Tin Đồn Nội Bộ Trên Bàn Tiệc
- **Source / Pool:** `src/data/events.ts` · Legacy / Ordinary (`wealth`)
- **Ages:** 22–70 | **Conditions:** None
- **Stages:** 1
- **Prompt (EN):** At a dinner party, an acquaintance hints that a local tech supplier is about to announce a merger.
- **Prompt (VI):** Trên bàn tiệc, một người quen úp mở rằng một công ty công nghệ sắp công bố thương vụ sáp nhập lớn.
- **Choices:**
  - **[`buy_rumor`] Speculate with {usd:3000}** (*Đánh cược {usd:3000} theo tin đồn*)
    - w=45: The deal closed and the stock jumped 80%! / Thương vụ thành công và cổ phiếu tăng vọt 80%! [Effects: Happiness +10, Cash +$2,400 USD]
    - w=55: The rumor was false—earnings missed and shares plunged. / Tin đồn thất thiệt—báo cáo lỗ khiến cổ phiếu lao dốc không phanh. [Effects: Happiness -9, Cash -$1,800 USD]
  - **[`ignore_rumor`] Stay clear of shady tips** (*Tránh xa các tin đồn thiếu kiểm chứng*)
    - w=100: Peace of mind and clean compliance. / An tâm tuyệt đối và giữ vững kỷ luật tài chính. [Effects: Smarts +4]

### 86. `var_mystery_package` — Misdelivered Gourmet Hamper / Giỏ Quà Giao Nhầm Địa Chỉ
- **Source / Pool:** `src/data/events.ts` · Legacy / Ordinary (`dilemma`)
- **Ages:** 18–85 | **Conditions:** None
- **Stages:** 1
- **Prompt (EN):** A luxury basket of imported chocolates and tea was mistakenly left on your doorstep for apartment 4B (you are 4A).
- **Prompt (VI):** Một giỏ quà cao cấp gồm socola và trà thượng hạng bị shipper giao nhầm trước cửa nhà bạn (địa chỉ đúng là phòng bên cạnh).
- **Choices:**
  - **[`walk_next_door`] Carry it over to apartment 4B** (*Mang sang trả tận tay hàng xóm phòng bên*)
    - w=100: Your neighbor insisted you keep half the truffles and became a warm ally! / Hàng xóm cảm kích chia ngay cho bạn một nửa hộp socola và trở nên rất thân thiết! [Effects: Happiness +9 | Add Friend]

### 87. `var_flu_season` — Seasonal Flu Wave / Đợt Cúm Mùa Lan Rộng
- **Source / Pool:** `src/data/events.ts` · Legacy / Ordinary (`health`)
- **Ages:** 10–95 | **Conditions:** None
- **Stages:** 1
- **Prompt (EN):** Everyone around town seems to be sneezing this winter.
- **Prompt (VI):** Mùa lạnh năm nay đi đâu cũng thấy mọi người sụt sùi cảm cúm.
- **Choices:**
  - **[`flu_shot`] Get a seasonal flu shot and stock up on ginger tea ({usd:35})** (*Đi tiêm phòng cúm và uống trà gừng giữ ấm ({usd:35})*)
    - w=100: You sailed through winter without a single fever! / Bạn vượt qua cả mùa đông khỏe mạnh không hề sốt một ngày nào! [Effects: Happiness +3, Health +6, Cash -$35 USD]
  - **[`tough_out`] Skip the shot and hope for the best** (*Thôi khỏi tiêm, hy vọng sức đề kháng tự lo*)
    - w=60: Caught a rough week-long flu with soup and tissues. / Bạn dính cúm nằm bẹp mất một tuần với cháo nóng và khăn giấy. [Effects: Happiness -6, Health -8]
    - w=40: Your immune system held strong! / Hệ miễn dịch của bạn trụ vững ngoạn mục! [Effects: Health +2]

### 88. `var_piano_duet_child` — Rainy Board Game Marathon / Cuối Tuần Chơi Cờ Tỷ Phú Dưới Mưa
- **Source / Pool:** `src/data/events.ts` · Legacy / Ordinary (`dilemma`)
- **Ages:** 30–75 | **Conditions:** None
- **Stages:** 1
- **Prompt (EN):** A thunderstorm knocks out Wi-Fi across the neighborhood on Sunday afternoon.
- **Prompt (VI):** Cơn dông chiều Chủ nhật làm mất kết nối Wi-Fi khắp cả khu phố.
- **Choices:**
  - **[`board_games`] Light candles and host a board game marathon** (*Thắp nến lên và rủ mọi người chơi cờ tỷ phú*)
    - w=100: Zero screens, playful rivalries, and hours of genuine laughter. / Không màn hình điện thoại, chỉ có tiếng cười rộn rã suốt cả buổi chiều. [Effects: Happiness +11, Smarts +2]

### 89. `var_unexpected_bonus` — Client Appreciation Award / Thưởng Tri Ân Từ Khách Hàng Lớn
- **Source / Pool:** `src/data/events.ts` · Legacy / Ordinary (`career`)
- **Ages:** 21–62 | **Conditions:** Employed
- **Stages:** 1
- **Prompt (EN):** A major client wrote directly to your CEO praising your calm problem-solving.
- **Prompt (VI):** Một khách hàng lớn vừa gửi thư trực tiếp cho tổng giám đốc khen ngợi sự tận tâm của bạn.
- **Choices:**
  - **[`celebrate_team`] Accept the spot bonus and share snacks with your team** (*Nhận thưởng nóng và khao trà sữa cả nhóm*)
    - w=100: You pocketed {usd:1200} net and became everyone’s favorite colleague! / Bạn bỏ túi {usd:1200} tiền thưởng và được cả phòng quý mến hết mực! [Effects: Happiness +12, Cash +$1,200 USD]

### 90. `var_gym_pr` — Personal Record Attempt / Thử Thách Phá Kỷ Lục Cá Nhân
- **Source / Pool:** `src/data/events.ts` · Legacy / Ordinary (`health`)
- **Ages:** 16–68 | **Conditions:** None
- **Stages:** 1
- **Prompt (EN):** At the gym, you feel strong enough to attempt a new personal record lift.
- **Prompt (VI):** Tại phòng tập hôm nay, bạn thấy cơ thể sung sức muốn thử mức tạ kỷ lục mới.
- **Choices:**
  - **[`ask_spotter`] Ask a trainer to spot you and focus on form** (*Nhờ huấn luyện viên hỗ trợ giữ kỹ thuật chuẩn*)
    - w=90: Clean lift! New PR unlocked safely. / Nâng tạ chuẩn xác! Phá kỷ lục cá nhân an toàn tuyệt đối. [Effects: Happiness +8, Health +7, Looks +5]
    - w=10: Mild shoulder soreness reminded you to warm up longer. / Hơi mỏi vai nhẹ nhắc bạn lần sau nhớ khởi động kỹ hơn. [Effects: Happiness +2, Health -2]
  - **[`ego_lift`] Load extra plates without a spotter** (*Lắp thêm tạ nặng tự đẩy một mình*)
    - w=30: Pulled it off, though your lower back protested loudly. / Đẩy qua được nhưng lưng dưới ê ẩm suốt mấy ngày. [Effects: Health -4, Looks +4]
    - w=70: Tweaked your lower back—two weeks on the couch with ice. / Căng cơ lưng dưới—nằm nghỉ chườm đá mất hai tuần. [Effects: Happiness -8, Health -11]

### 91. `var_language_exchange` — Bilingual Coffee Meetup / Buổi Giao Lưu Ngôn Ngữ Cuối Tuần
- **Source / Pool:** `src/data/events.ts` · Legacy / Ordinary (`school`)
- **Ages:** 16–75 | **Conditions:** None
- **Stages:** 1
- **Prompt (EN):** Travelers and locals gather downtown to practice English and Vietnamese over iced coffee.
- **Prompt (VI):** Du khách quốc tế và người bản địa tụ họp tại quán cà phê trung tâm để giao lưu tiếng Anh và tiếng Việt.
- **Choices:**
  - **[`join_meetup`] Pull up a chair and join the conversation** (*Kéo ghế ngồi xuống trò chuyện ngay*)
    - w=100: Your fluency jumped and you made a cross-cultural friend! / Khả năng ngoại ngữ tiến bộ hẳn và bạn có thêm một người bạn quốc tế! [Effects: Happiness +9, Smarts +6, Cash -$10 USD | Add Friend]

### 92. `var_street_portrait` — Charcoal Street Artist / Họa Sĩ Vẽ Chân Dung Phố Đi Bộ
- **Source / Pool:** `src/data/events.ts` · Legacy / Ordinary (`dilemma`)
- **Ages:** 16–75 | **Conditions:** None
- **Stages:** 1
- **Prompt (EN):** A skilled portrait artist along the walking street offers to sketch you in charcoal for {usd:30}.
- **Prompt (VI):** Một họa sĩ tài hoa trên phố đi bộ ngỏ lời ký họa chân dung bằng bút than cho bạn với giá {usd:30}.
- **Choices:**
  - **[`sit_portrait`] Sit for 15 minutes ({usd:30})** (*Ngồi làm mẫu 15 phút ({usd:30})*)
    - w=100: The likeness was uncanny—everyone complimented the framed sketch! / Bức ký họa có thần thái y hệt—ai nhìn thấy cũng trầm trồ khen ngợi! [Effects: Happiness +8, Looks +2, Cash -$30 USD]

### 93. `var_rainy_bookstore` — Hidden Secondhand Bookshop / Tiệm Sách Cũ Trong Con Hẻm Nhỏ
- **Source / Pool:** `src/data/events.ts` · Legacy / Ordinary (`school`)
- **Ages:** 12–88 | **Conditions:** None
- **Stages:** 1
- **Prompt (EN):** Ducking out of the rain, you stumble into a narrow alley bookshop smelling of cedar and old paper.
- **Prompt (VI):** Chạy trú mưa, bạn tình cờ lạc vào một hiệu sách cũ thơm mùi gỗ tuyết tùng và giấy ngả màu.
- **Choices:**
  - **[`buy_books`] Pick up two intriguing paperbacks ({usd:22})** (*Chọn mua hai cuốn sách hay ({usd:22})*)
    - w=100: Inside one book, you found an encouraging handwritten note from a previous reader. / Kẹp giữa trang sách là một mẩu giấy nhắn đầy động lực từ người đọc trước. [Effects: Happiness +8, Smarts +6, Cash -$22 USD]

### 94. `var_sunset_hike` — Golden Hour Ridge Trail / Chinh Phục Đỉnh Đồi Hoàng Hôn
- **Source / Pool:** `src/data/events.ts` · Legacy / Ordinary (`health`)
- **Ages:** 14–80 | **Conditions:** None
- **Stages:** 1
- **Prompt (EN):** Friends invite you on an impromptu late-afternoon hike up the coastal ridge.
- **Prompt (VI):** Nhóm bạn rủ bạn leo lên đỉnh đồi ven biển đón ánh hoàng hôn.
- **Choices:**
  - **[`hike_up`] Climb to the summit** (*Leo thẳng lên đỉnh đồi*)
    - w=100: Watching the crimson sun dip into the sea refreshed your soul completely. / Khoảnh khắc mặt trời đỏ rực lặn xuống biển khiến tâm hồn bạn nhẹ bẫng. [Effects: Happiness +10, Health +6]

### 95. `var_neighbor_piano` — Midnight Violin Neighbor / Hàng Xóm Kéo Đàn Lúc Nửa Đêm
- **Source / Pool:** `src/data/events.ts` · Legacy / Ordinary (`dilemma`)
- **Ages:** 18–85 | **Conditions:** None
- **Stages:** 1
- **Prompt (EN):** Your upstairs neighbor has been practicing scales at 11:30 PM all week.
- **Prompt (VI):** Hàng xóm tầng trên cứ 11 giờ rưỡi đêm lại lôi đàn ra kéo suốt cả tuần nay.
- **Choices:**
  - **[`friendly_note`] Leave a friendly note asking for quiet after 10 PM** (*Gửi mẩu giấy lịch sự xin giữ yên tĩnh sau 10 giờ tối*)
    - w=100: They apologized with homemade pastries and switched to daytime practice! / Họ xin lỗi kèm hộp bánh tự làm và chuyển sang tập đàn vào ban ngày! [Effects: Happiness +8, Health +4]
  - **[`bang_ceiling`] Bang a broomstick against the ceiling** (*Lấy cán chổi gõ rầm rầm lên trần nhà*)
    - w=100: They played louder out of spite and nobody slept well. / Họ tức mình kéo đàn to hơn khiến cả hai nhà đều mất ngủ. [Effects: Happiness -8, Health -4]

### 96. `var_unexpected_refund` — Forgotten Winter Coat Pocket / Chiếc Áo Khoác Mùa Đông Năm Ngoái
- **Source / Pool:** `src/data/events.ts` · Legacy / Ordinary (`wealth`)
- **Ages:** 18–85 | **Conditions:** None
- **Stages:** 1
- **Prompt (EN):** Pulling out a coat from the back of the closet, your fingers brush crisp folded bills in the lining.
- **Prompt (VI):** Lôi chiếc áo khoác cũ từ sâu trong tủ ra mặc, tay bạn chạm trúng một xấp tiền gấp gọn trong túi áo.
- **Choices:**
  - **[`keep_find`] Celebrate past-you’s accidental savings!** (*Ăn mừng khoản "tiết kiệm ngoài ý muốn" của chính mình!*)
    - w=100: Finding {usd:140} in your own coat pocket never gets old. / Cảm giác tự nhặt được {usd:140} trong túi áo mình lúc nào cũng sướng rơn. [Effects: Happiness +9, Cash +$140 USD]

### 97. `var_school_scholarship_quiz` — Surprise Academic Olympiad / Kỳ Thi Học Sinh Giỏi Bất Ngờ
- **Source / Pool:** `src/data/events.ts` · Legacy / Ordinary (`school`)
- **Ages:** 15–21 | **Conditions:** In School
- **Stages:** 1
- **Prompt (EN):** Your advisor nominates you on short notice for a regional academic quiz bowl.
- **Prompt (VI):** Thầy cố vấn bất ngờ đề cử bạn tham gia đội tuyển thi đấu kiến thức liên trường.
- **Choices:**
  - **[`compete_quiz`] Accept the challenge and cram smartly** (*Nhận lời thử sức và ôn tập trọng tâm*)
    - w=70: You buzzed in on the tie-breaker and won a {usd:600} academic stipend! / Bạn bấm chuông chính xác ở câu phụ quyết định và giành học bổng {usd:600}! [Effects: Happiness +11, Smarts +9, Cash +$600 USD]
    - w=30: Tough competition, yet you gained sharp analytical confidence. / Đối thủ rất mạnh, nhưng bạn rèn được bản lĩnh thi đấu vững vàng. [Effects: Happiness +2, Smarts +5]

### 98. `var_gym_smoothie` — Green Detox Challenge / Thử Thách 14 Ngày Nước Ép Xanh
- **Source / Pool:** `src/data/events.ts` · Legacy / Ordinary (`health`)
- **Ages:** 16–65 | **Conditions:** None
- **Stages:** 1
- **Prompt (EN):** You decide whether to swap sugary afternoon sodas for fresh fruit & greens for two weeks.
- **Prompt (VI):** Bạn cân nhắc đổi thói quen uống nước ngọt buổi chiều sang nước ép rau củ tươi trong hai tuần.
- **Choices:**
  - **[`go_green`] Make the two-week healthy swap ({usd:30})** (*Thay đổi thói quen suốt hai tuần ({usd:30})*)
    - w=100: Afternoon energy crashes vanished and your skin cleared up! / Không còn buồn ngủ buổi chiều và làn da trông tươi tắn hẳn ra! [Effects: Happiness +4, Health +8, Looks +5, Cash -$30 USD]

### 99. `var_midnight_astronomy` — Perseid Meteor Shower / Đêm Mưa Sao Băng Rực Rỡ
- **Source / Pool:** `src/data/events.ts` · Legacy / Ordinary (`dilemma`)
- **Ages:** 8–95 | **Conditions:** None
- **Stages:** 1
- **Prompt (EN):** Clear skies tonight promise the brightest meteor shower of the decade around 1 AM.
- **Prompt (VI):** Bầu trời đêm nay quang đãng hứa hẹn trận mưa sao băng đẹp nhất thập kỷ vào lúc 1 giờ sáng.
- **Choices:**
  - **[`stargaze`] Climb to the rooftop with a blanket** (*Mang chăn lên sân thượng ngắm sao trời*)
    - w=100: You counted seventeen shooting stars streaking across the Milky Way. / Bạn đếm được mười bảy vệt sao băng rực sáng vắt ngang dải Ngân Hà. [Effects: Happiness +11, Smarts +2]

### 100. `var_career_language_bonus` — International Delegation Visit / Đón Đoàn Đối Tác Quốc Tế
- **Source / Pool:** `src/data/events.ts` · Legacy / Ordinary (`career`)
- **Ages:** 21–60 | **Conditions:** Employed
- **Stages:** 1
- **Prompt (EN):** Overseas partners arrive unexpectedly and need someone to lead the product tour.
- **Prompt (VI):** Đoàn đối tác nước ngoài ghé thăm đột xuất và công ty cần người dẫn dắt buổi giới thiệu.
- **Choices:**
  - **[`lead_tour`] Step forward and host the tour smoothly** (*Tự tin bước ra chủ trì buổi tiếp đón*)
    - w=80: The partners signed a multi-year deal! Management rewarded you handsomely. / Đối tác ký hợp đồng dài hạn ngay sau đó! Công ty thưởng lớn cho bạn. [Effects: Happiness +12, Smarts +4, Cash +$2,400 USD]
    - w=20: You stumbled on a technical term, yet the guests appreciated your warmth. / Bạn hơi vấp một thuật ngữ chuyên ngành, nhưng khách vẫn khen sự hiếu khách. [Effects: Happiness +4, Smarts +3]

### 101. `var_elder_garden_prize` — Balcony Orchid Bloom / Chậu Lan Ban Công Nở Rộ
- **Source / Pool:** `src/data/events.ts` · Legacy / Ordinary (`elder`)
- **Ages:** 55–105 | **Conditions:** None
- **Stages:** 1
- **Prompt (EN):** An orchid you tended patiently for three years finally opens twelve snowy blossoms at once.
- **Prompt (VI):** Giò lan bạn kiên nhẫn chăm suốt ba năm cuối cùng nở rộ mười hai bông trắng muốt cùng lúc.
- **Choices:**
  - **[`enter_flower_show`] Bring it to the neighborhood flower show** (*Mang đi trưng bày tại hội hoa xuân khu phố*)
    - w=100: Won Best Home Garden ribbon and {usd:350} prize! / Giành giải Vườn Nhà Đẹp Nhất kèm phần thưởng {usd:350}! [Effects: Happiness +14, Cash +$350 USD]

### 102. `var_elder_chess_park` — Park Bench Chess Master / Cao Thủ Cờ Tướng Ghế Đá
- **Source / Pool:** `src/data/events.ts` · Legacy / Ordinary (`elder`)
- **Ages:** 50–105 | **Conditions:** None
- **Stages:** 1
- **Prompt (EN):** A sharp-eyed regular at the park challenges you to a friendly {usd:50} chess match.
- **Prompt (VI):** Một cao thủ quen mặt ở công viên thách bạn đấu một ván cờ giao hữu {usd:50}.
- **Choices:**
  - **[`play_chess`] Accept the match and play your sharpest opening** (*Nhận kèo và tung thế trận tủ ra đấu*)
    - w=60: Checkmate in 28 moves! Crowd nodded in admiration. / Chiếu bí sau 28 nước! Cả bàn cờ vây quanh gật gù thán phục. [Effects: Happiness +10, Smarts +5, Cash +$50 USD]
    - w=40: Outplayed by a sneaky knight fork, yet you learned a brilliant trap. / Bị dính bẫy mã ngọa tào, nhưng bạn học thêm được một nước biến cực hay. [Effects: Happiness +2, Smarts +4, Cash -$50 USD]

### 103. `var_teen_debate_finals` — City Debate Semi-Finals / Bán Kết Giải Tranh Biện Thành Phố
- **Source / Pool:** `src/data/events.ts` · Legacy / Ordinary (`school`)
- **Ages:** 14–18 | **Conditions:** None
- **Stages:** 1
- **Prompt (EN):** Your team must argue whether cities should ban private cars from downtown cores.
- **Prompt (VI):** Đội bạn phải bảo vệ quan điểm về việc hạn chế xe cá nhân vào khu vực trung tâm thành phố.
- **Choices:**
  - **[`cite_transit`] Anchor your speech on public transit data** (*Dẫn chứng số liệu giao thông công cộng thuyết phục*)
    - w=80: Crisp rebuttals carried your team straight to the championship trophy! / Màn phản biện sắc bén đưa đội bạn tiến thẳng tới chiếc cúp vô địch! [Effects: Happiness +11, Smarts +8, Cash +$200 USD]
    - w=20: Close 2-1 split decision—valuable stage experience. / Thua sát nút 1-2 trước đội đương kim vô địch—trải nghiệm sân khấu cực quý. [Effects: Happiness +3, Smarts +5]

### 104. `var_adult_karaoke_viral` — Photobombed News Broadcast / Vô Tình Lọt Sóng Truyền Hình
- **Source / Pool:** `src/data/events.ts` · Legacy / Ordinary (`viral`)
- **Ages:** 20–50 | **Conditions:** None
- **Stages:** 1
- **Prompt (EN):** During a live street weather report, your cheerful umbrella rescue of a stray cat goes out live to millions.
- **Prompt (VI):** Giữa bản tin thời tiết truyền hình trực tiếp, khoảnh khắc bạn nhường ô cho chú mèo ướt lọt thẳng lên sóng quốc gia.
- **Choices:**
  - **[`wave_smile`] Smile warmly and carry on** (*Mỉm cười hiền hòa rồi bước tiếp*)
    - w=100: Social media dubbed you "The Kind Stranger" and a local cafe gifted you free coffee for a year! / Cộng đồng mạng gọi bạn là "Người hùng áo mưa" và một chuỗi cà phê tặng bạn thẻ uống miễn phí cả năm! [Effects: Happiness +14, Looks +4, Cash +$400 USD]

### 105. `var_adult_bike_crash_avoid` — Wet Leaves on the Curve / Khúc Cua Trơn Trượt Sau Mưa
- **Source / Pool:** `src/data/events.ts` · Legacy / Ordinary (`health`)
- **Ages:** 18–68 | **Conditions:** None
- **Stages:** 1
- **Prompt (EN):** Cruising down a tree-lined avenue, a delivery van swerves suddenly into your lane.
- **Prompt (VI):** Đang chạy trên đại lộ rợp bóng cây, một chiếc xe tải giao hàng bỗng đánh lái gắt tạt ngang đầu xe bạn.
- **Choices:**
  - **[`brake_controlled`] Squeeze both brakes evenly and steer clear** (*Phanh đều cả hai bánh và đánh lái né bình tĩnh*)
    - w=85: Heart-stopping save! You avoided collision without a scratch. / Pha xử lý thót tim! Bạn tránh va chạm thành công không một vết xước. [Effects: Happiness +4, Smarts +3]
    - w=15: Your front wheel slid out slightly, leaving minor scrapes and a clinic bill. / Bánh trước hơi trượt nhẹ khiến bạn trầy xước tay chân và tốn tiền băng bó. [Effects: Happiness -6, Health -9, Cash -$180 USD]

### 106. `var_adult_investment_windfall` — Dividend Reinvestment Bonus / Cổ Tức Đặc Biệt Cuối Năm
- **Source / Pool:** `src/data/events.ts` · Legacy / Ordinary (`wealth`)
- **Ages:** 24–75 | **Conditions:** None
- **Stages:** 1
- **Prompt (EN):** A blue-chip company you researched years ago announces a surprise special shareholder payout.
- **Prompt (VI):** Một doanh nghiệp đầu ngành bạn từng tìm hiểu công bố chia cổ tức tiền mặt đặc biệt.
- **Choices:**
  - **[`collect_div`] Claim your payout ({usd:850})** (*Nhận ngay cổ tức ({usd:850})*)
    - w=100: Compound patience paid off cleanly. / Sự kiên nhẫn đầu tư đã mang lại trái ngọt. [Effects: Happiness +9, Smarts +2, Cash +$850 USD]

### 107. `var_adult_wedding_toast` — Best Friend’s Wedding Toast / Lời Chúc Trong Đám Cưới Bạn Thân
- **Source / Pool:** `src/data/events.ts` · Legacy / Ordinary (`romance`)
- **Ages:** 22–65 | **Conditions:** None
- **Stages:** 1
- **Prompt (EN):** Your best friend hands you the microphone before 200 guests to deliver the wedding toast.
- **Prompt (VI):** Người bạn thân nhất trao cho bạn micro trước 200 quan khách để phát biểu chúc mừng ngày cưới.
- **Choices:**
  - **[`heartfelt_toast`] Tell one funny memory and one heartfelt blessing** (*Kể một kỷ niệm hài hước rồi chúc phúc chân thành*)
    - w=100: Not a dry eye or quiet table in the banquet hall! / Cả khán phòng vừa cười rộ vừa rưng rưng xúc động vỗ tay rào rào! [Effects: Happiness +12, Looks +2]

### 108. `var_child_lost_mall` — Toy Aisle Detour / Lạc Ở Quầy Đồ Chơi Siêu Thị
- **Source / Pool:** `src/data/events.ts` · Legacy / Ordinary (`childhood`)
- **Ages:** 4–7 | **Conditions:** None
- **Stages:** 1
- **Prompt (EN):** Staring at miniature trains in the department store, you turn around and realize your parents walked ahead.
- **Prompt (VI):** Mải mê ngắm đoàn tàu đồ chơi trong siêu thị, bạn quay lại thì thấy bố mẹ đã đi mất.
- **Choices:**
  - **[`stay_counter`] Walk straight to the uniformed cashier desk** (*Đi thẳng tới quầy thu ngân nhờ cô nhân viên gọi loa*)
    - w=100: Your parents rushed over two minutes later in tears of relief—and praised how calm you stayed. / Hai phút sau bố mẹ chạy tới ôm chầm lấy bạn và khen con bình tĩnh xử lý quá giỏi. [Effects: Happiness +5, Smarts +6]

### 109. `var_school_gardening` — Classroom Sprout Project / Dự Án Trồng Đậu Nảy Mầm
- **Source / Pool:** `src/data/events.ts` · Legacy / Ordinary (`school`)
- **Ages:** 7–12 | **Conditions:** None
- **Stages:** 1
- **Prompt (EN):** Everyone receives three bean seeds to sprout on the sunny classroom windowsill.
- **Prompt (VI):** Mỗi học sinh được phát ba hạt đậu để chăm sóc nảy mầm trên bậu cửa sổ lớp học.
- **Choices:**
  - **[`measure_daily`] Water carefully and log daily millimeter growth** (*Tưới nước vừa đủ và ghi chép độ cao mỗi ngày*)
    - w=100: Your sprout grew tallest in class and bloomed tiny white flowers! / Chậu cây của bạn cao nhất lớp và còn nở hoa trắng xinh xắn! [Effects: Happiness +7, Smarts +5]

### 110. `var_elder_grandchild_pitch` — Youthful Coffee Shop Dream / Ước Mơ Mở Quán Cà Phê Của Cháu
- **Source / Pool:** `src/data/events.ts` · Legacy / Ordinary (`elder`)
- **Ages:** 62–105 | **Conditions:** None
- **Stages:** 1
- **Prompt (EN):** A bright young relative shows you their business plan for a specialty roastery and asks for {usd:2500} seed backing.
- **Prompt (VI):** Một người cháu năng động mang bản kế hoạch mở quán cà phê rang xay đến xin bạn góp {usd:2500} vốn khởi đầu.
- **Choices:**
  - **[`back_dream`] Invest {usd:2500} and share your life wisdom** (*Đầu tư {usd:2500} và truyền lại kinh nghiệm sống*)
    - w=70: The roastery became a neighborhood hit! They paid back {usd:5000} in gratitude. / Quán cà phê đông khách nườm nượp! Cháu gửi biếu lại bạn {usd:5000} đầy tự hào. [Effects: Happiness +15, Cash +$2,500 USD]
    - w=30: Margins were tight, yet the joy of mentoring them was worth every penny. / Lợi nhuận khiêm tốn nhưng niềm vui được tiếp sức cho thế hệ trẻ thật đáng giá. [Effects: Happiness +8, Cash -$2,500 USD]
  - **[`advise_only`] Give free business feedback without risking savings** (*Chỉ góp ý chỉnh sửa kế hoạch chứ không xuất tiền*)
    - w=100: Your sharp critique helped them trim costs before opening. / Những góp ý sắc sảo giúp cháu cắt giảm được nhiều chi phí lãng phí. [Effects: Happiness +5, Smarts +3]

### 111. `extra_child_lemonade` — Sidewalk Iced Tea Stand / Quầy Trà Chanh Vỉa Hè
- **Source / Pool:** `src/data/events.ts` · Legacy / Ordinary (`childhood`)
- **Ages:** 6–11 | **Conditions:** None
- **Stages:** 1
- **Prompt (EN):** On a scorching Saturday afternoon, you set up a pitcher of iced lemon tea outside your front gate.
- **Prompt (VI):** Vào buổi trưa thứ Bảy nắng gắt, bạn bày một bình trà chanh mát lạnh ra bán ngay trước cổng nhà.
- **Choices:**
  - **[`sell_cups`] Wave at cyclists and sell fresh cups** (*Vẫy chào người đi đường và mời uống trà mát*)
    - w=100: Neighborhood joggers bought every single cup! First taste of entrepreneurship. / Các cô chú tập thể dục mua sạch veo cả bình! Bài học kinh doanh đầu đời quá vui. [Effects: Happiness +8, Smarts +4, Cash +$55 USD]

### 112. `extra_teen_art_poster` — Festival Poster Design / Thiết Kế Áp Phích Lễ Hội Trường
- **Source / Pool:** `src/data/events.ts` · Legacy / Ordinary (`school`)
- **Ages:** 13–18 | **Conditions:** None
- **Stages:** 1
- **Prompt (EN):** The student council needs an eye-catching poster for the spring cultural festival by tomorrow.
- **Prompt (VI):** Ban chấp hành đoàn trường cần gấp một tấm áp phích thật ấn tượng cho ngày hội văn hóa mùa xuân.
- **Choices:**
  - **[`design_poster`] Sketch a bold custom illustration overnight** (*Thức khuya tự vẽ minh họa cực chất*)
    - w=100: Your poster hung on every bulletin board and earned a {usd:120} design prize! / Áp phích của bạn được treo khắp sân trường và nhận giải thưởng thiết kế {usd:120}! [Effects: Happiness +9, Smarts +5, Looks +2, Cash +$120 USD]

### 113. `extra_adult_podcast` — Guest Mic on a Hit Podcast / Khách Mời Podcast Triệu Lượt Nghe
- **Source / Pool:** `src/data/events.ts` · Legacy / Ordinary (`viral`)
- **Ages:** 22–52 | **Conditions:** None
- **Stages:** 1
- **Prompt (EN):** A popular career podcast invites you to share unfiltered stories about your industry.
- **Prompt (VI):** Một kênh podcast nổi tiếng mời bạn làm khách mời chia sẻ chuyện hậu trường nghề nghiệp.
- **Choices:**
  - **[`speak_candidly`] Share candid lessons and practical tips** (*Chia sẻ chân thật những bài học xương máu*)
    - w=100: The episode trended in the Top 10! Recruiters and peers flooded your inbox. / Tập phát sóng lọt Top 10 thịnh hành! Hàng loạt đối tác nhắn tin kết nối với bạn. [Effects: Happiness +12, Smarts +4, Cash +$900 USD]

### 114. `extra_adult_freelance_scam` — Too-Good-To-Be-True Client / Vị Khách Hàng Trả Giá Cao Bất Thường
- **Source / Pool:** `src/data/events.ts` · Legacy / Ordinary (`dilemma`)
- **Ages:** 20–55 | **Conditions:** None
- **Stages:** 1
- **Prompt (EN):** An overseas stranger offers {usd:8000} upfront if you cash a check and wire half to their "supplier".
- **Prompt (VI):** Một người lạ nhắn tin đề nghị trả công {usd:8000} nếu bạn nhận hộ tấm séc rồi chuyển lại một nửa cho "nhà cung cấp".
- **Choices:**
  - **[`block_scammer`] Spot the money-laundering trap and block immediately** (*Nhận diện bẫy rửa tiền và chặn liên hệ ngay*)
    - w=100: Classic check-bounce scam avoided completely! / Bạn né được cái bẫy lừa đảo chuyển khoản kinh điển một cách ngoạn mục! [Effects: Happiness +5, Smarts +6]
  - **[`wire_back`] Accept and wire the "supplier" portion** (*Tin lời và chuyển khoản lại một nửa*)
    - w=100: The check bounced three days later! You lost {usd:4000}. / Tấm séc bị ngân hàng từ chối ba ngày sau! Bạn mất trắng {usd:4000}. [Effects: Happiness -15, Cash -$4,000 USD]

### 115. `extra_midlife_cooking` — Artisan Sourdough & Pho Workshop / Lớp Học Nấu Ăn Cuối Tuần
- **Source / Pool:** `src/data/events.ts` · Legacy / Ordinary (`health`)
- **Ages:** 30–70 | **Conditions:** None
- **Stages:** 1
- **Prompt (EN):** A weekend culinary masterclass teaches slow-simmered broths and fresh baking for {usd:150}.
- **Prompt (VI):** Một lớp học nấu ăn chuyên sâu dạy bí quyết hầm nước dùng và nướng bánh thủ công giá {usd:150}.
- **Choices:**
  - **[`enroll_cook`] Tie on an apron and learn ({usd:150})** (*Đeo tạp dề vào bếp học ngay ({usd:150})*)
    - w=100: Your home kitchen now rivals neighborhood restaurants! / Tay nghề bếp núc của bạn giờ sánh ngang nhà hàng thực thụ! [Effects: Happiness +11, Health +4, Smarts +3, Cash -$150 USD]

### 116. `extra_elder_penpal` — Postcard From an Old Classmate / Tấm Bưu Thiếp Của Bạn Học Cũ
- **Source / Pool:** `src/data/events.ts` · Legacy / Ordinary (`elder`)
- **Ages:** 60–105 | **Conditions:** None
- **Stages:** 1
- **Prompt (EN):** An old high school classmate you lost touch with decades ago sends a postcard inviting you for tea.
- **Prompt (VI):** Một người bạn học thời cấp ba thất lạc hàng chục năm bất ngờ gửi bưu thiếp mời bạn đi uống trà.
- **Choices:**
  - **[`meet_tea`] Meet at the lakeside tea house** (*Đến quán trà ven hồ gặp lại cố nhân*)
    - w=100: You laughed over faded yearbook stories for three joyful hours! / Hai người cười nghiêng ngả ôn lại chuyện thời áo trắng suốt ba tiếng đồng hồ! [Effects: Happiness +14 | Add Friend]

### 117. `extra_teen_curfew` — Midnight Milk Tea Run / Kèo Trà Sữa Đêm Muộn
- **Source / Pool:** `src/data/events.ts` · Legacy / Ordinary (`teen`)
- **Ages:** 15–18 | **Conditions:** None
- **Stages:** 1
- **Prompt (EN):** Friends invite you to sneak out at 11:45 PM for night-market snacks past curfew.
- **Prompt (VI):** Hội bạn rủ bạn trốn ra ngoài lúc 11 giờ 45 đêm đi ăn vặt chợ đêm quá giờ giới nghiêm.
- **Choices:**
  - **[`sneak_out`] Tiploe out the back gate** (*Rón rén chuồn ra cửa sau*)
    - w=60: Crispy fried rice cakes under neon signs and back in bed undetected! / Bánh gạo chiên giòn rụm giữa phố đêm rồi về giường ngủ ngon lành không ai hay! [Effects: Happiness +10, Cash -$15 USD]
    - w=40: Your father was waiting on the porch with arms crossed. Grounded for two weeks! / Bố đứng khoanh tay chờ sẵn ngoài hiên. Bạn bị cấm túc hai tuần liền! [Effects: Happiness -9]
  - **[`stay_home_teen`] Pass and catch up on sleep** (*Ở nhà ngủ cho khỏe thân*)
    - w=100: Woke up refreshed at 7 AM with zero drama. / Sáng hôm sau tỉnh dậy lúc 7 giờ đầy sảng khoái không chút rắc rối. [Effects: Happiness +2, Health +4]

### 118. `extra_adult_volunteer_teach` — Weekend Literacy Volunteer / Dạy Học Thiện Nguyện Cuối Tuần
- **Source / Pool:** `src/data/events.ts` · Legacy / Ordinary (`dilemma`)
- **Ages:** 20–75 | **Conditions:** None
- **Stages:** 1
- **Prompt (EN):** A community center seeks volunteers to teach basic math and digital skills to underserved youth.
- **Prompt (VI):** Trung tâm cộng đồng tìm tình nguyện viên dạy kỹ năng tin học cơ bản cho các em nhỏ khó khăn.
- **Choices:**
  - **[`teach_class`] Spend Sunday morning teaching** (*Dành sáng Chủ nhật đứng lớp giảng dạy*)
    - w=100: Seeing students light up when they built their first document filled you with purpose. / Ánh mắt rạng rỡ của các em nhỏ khi tự tay gõ văn bản khiến bạn thấy cuộc đời thật ý nghĩa. [Effects: Happiness +13, Smarts +4]

### 119. `hardship_broken_roof` — Sudden Utility & Repair Bill / Hóa Đơn Sửa Chữa Bất Ngờ
- **Source / Pool:** `src/data/events.ts` · Legacy / Ordinary (`dilemma`)
- **Ages:** 10–70 | **Conditions:** Middle Class or Below; Hardship Event
- **Stages:** 1
- **Prompt (EN):** Heavy monsoon rain damaged the wiring and roof tiles at home, leaving an urgent repair bill that stretches the household budget.
- **Prompt (VI):** Cơn mưa bão lớn làm hư hỏng đường dây điện và mái nhà, để lại khoản chi phí sửa chữa cấp bách đè nặng lên ngân sách.
- **Choices:**
  - **[`pay_repair`] Pay for emergency repairs immediately** (*Vay mượn xoay xở trả tiền sửa ngay*)
    - w=100: The roof is safe again, though your wallet feels noticeably lighter. / Mái nhà đã an toàn trở lại, dù túi tiền của bạn bị thâm hụt đáng kể. [Effects: Happiness -6, Health +2, Cash -$350 USD]
  - **[`diy_patch`] Patch it yourself with secondhand tarps** (*Tự vá tạm bằng bạt cũ để tiết kiệm*)
    - w=60: Your makeshift fix held up through the week and saved cash! / Cách xử lý tạm thời khá hiệu quả, giúp bạn giữ lại được khoản tiền quý giá! [Effects: Happiness -2, Smarts +3]
    - w=40: Damp air lingered inside and gave you a stubborn cold. / Hơi ẩm đọng lại khiến bạn bị cảm lạnh kéo dài. [Effects: Happiness -6, Health -8]

### 120. `hardship_grocery_crunch` — Tight Month at the Market / Tháng Chật Vật Chi Tiêu
- **Source / Pool:** `src/data/events.ts` · Legacy / Ordinary (`dilemma`)
- **Ages:** 14–65 | **Conditions:** Middle Class or Below; Hardship Event
- **Stages:** 1
- **Prompt (EN):** Rising prices have squeezed every penny this season. A neighbor offers extra late-night shifts unloading crates for cash.
- **Prompt (VI):** Vật giá leo thang khiến chi tiêu trong tháng trở nên eo hẹp. Hàng xóm rủ bạn làm thêm ca đêm bốc xếp hàng lấy tiền mặt.
- **Choices:**
  - **[`take_night_shift`] Grind through the extra night shifts** (*Nhận làm thêm ca đêm kiếm thu nhập*)
    - w=100: Your back aches, but the extra cash kept bills paid on time. / Tuy hơi mỏi lưng nhưng khoản tiền công thêm giúp bạn trang trải kịp các hóa đơn. [Effects: Happiness -3, Health -4, Cash +$260 USD]
  - **[`skip_shift`] Rest and cut back on non-essentials** (*Nghỉ ngơi và thắt chặt chi tiêu*)
    - w=100: You cooked simple meals at home and stretched every dollar. / Bạn tự nấu những bữa cơm đạm bạc tại nhà và tiết kiệm từng đồng. [Effects: Happiness -4, Health +2, Cash -$80 USD]

### 121. `hardship_commute_breakdown` — Unexpected Transit Crunch / Sự Cố Đi Lại Bất Ngờ
- **Source / Pool:** `src/data/events.ts` · Legacy / Ordinary (`dilemma`)
- **Ages:** 16–60 | **Conditions:** Middle Class or Below; Hardship Event
- **Stages:** 1
- **Prompt (EN):** Your daily bicycle/motorbike broke a transmission chain right before an important week.
- **Prompt (VI):** Chiếc xe đi lại hằng ngày bất ngờ hỏng nặng ngay trước tuần làm việc quan trọng.
- **Choices:**
  - **[`mechanic_fix`] Pay a neighborhood mechanic** (*Mang ra tiệm sửa ngay*)
    - w=100: Paid out of pocket to get rolling smoothly again. / Bạn phải rút ví trả phí sửa xe để kịp lịch trình. [Effects: Happiness -3, Cash -$180 USD]
  - **[`walk_miles`] Walk every day until payday** (*Đi bộ mỗi ngày chờ đến kỳ lương*)
    - w=100: Your legs got stronger even though commutes took an extra hour. / Đôi chân thêm dẻo dai dù bạn phải dậy sớm hơn một tiếng mỗi ngày. [Effects: Happiness -5, Health +4]

### 122. `landlord_plumbing_repair` — Tenant Requests Plumbing Repair / Khách Thuê Báo Hỏng Ống Nước
- **Source / Pool:** `src/data/events.ts` · Legacy / Ordinary (`wealth`)
- **Ages:** 18–105 | **Conditions:** Owns Rented Property
- **Stages:** 1
- **Prompt (EN):** Your tenant called about a burst pipe under the kitchen sink and asked for urgent repairs.
- **Prompt (VI):** Khách thuê nhà gọi báo đường ống nước dưới bồn rửa bếp bị rò rỉ và yêu cầu sửa chữa gấp.
- **Choices:**
  - **[`hire_pro_plumber`] Hire a certified plumber promptly** (*Gọi thợ chuyên nghiệp sửa ngay*)
    - w=100: Fixed within hours! Your tenant appreciated the swift care and stayed loyal. / Ống nước được sửa trong vài giờ! Khách thuê rất hài lòng và yên tâm gắn bó lâu dài. [Effects: Happiness +5, Cash -$480 USD]
  - **[`delay_plumber`] Ask tenant to handle it themselves** (*Bảo khách thuê tự xử lý tạm*)
    - w=45: They patched it cheaply without extra complaint. / Khách thuê tự mua đồ sửa tạm và không phàn nàn thêm. [Effects: Happiness -1]
    - w=55: Water leaked onto the floorboards and forced an expensive emergency bill! / Nước tràn thấm sàn gỗ khiến bạn phải đền bù chi phí khắc phục lớn hơn nhiều! [Effects: Happiness -8, Cash -$1,450 USD]

### 123. `landlord_lease_renewal` — Reliable Tenant Renews Lease (+10% Rent) / Khách Uy Tín Gia Hạn Hợp Đồng (+10% Giá Thuê)
- **Source / Pool:** `src/data/events.ts` · Legacy / Ordinary (`wealth`)
- **Ages:** 18–105 | **Conditions:** Owns Rented Property
- **Stages:** 1
- **Prompt (EN):** Your spotless, punctual tenant loves living in your property and proposes signing a multi-year lease renewal at +10% rent!
- **Prompt (VI):** Người thuê nhà giữ gìn tài sản sạch đẹp và thanh toán đúng hạn muốn ký gia hạn hợp đồng nhiều năm với mức tăng +10% tiền thuê!
- **Choices:**
  - **[`sign_renewal`] Sign the +10% lease renewal** (*Ký gia hạn hợp đồng tăng +10%*)
    - w=100: Signed! You pocketed a lease-signing bonus and secured stronger rental income. / Đã ký kết! Bạn nhận thêm khoản thưởng giữ chỗ và nâng cao lợi suất cho thuê. [Effects: Happiness +9, Cash +$950 USD]
  - **[`keep_flat_rent`] Keep current rent as goodwill** (*Giữ nguyên giá thuê để tri ân*)
    - w=100: Your generosity earned glowing word-of-mouth and zero vacancy headaches. / Sự hào phóng giúp bạn giữ được khách thuê tuyệt vời suốt nhiều năm tới. [Effects: Happiness +8]

### 124. `landlord_skipped_rent` — Tenant Skipped Rent! / Khách Thuê Bùng Tiền Nhà!
- **Source / Pool:** `src/data/events.ts` · Legacy / Ordinary (`wealth`)
- **Ages:** 18–105 | **Conditions:** Owns Rented Property
- **Stages:** 1
- **Prompt (EN):** One of your tenants vanished overnight leaving an unpaid utility bill and overdue rent behind.
- **Prompt (VI):** Một khách thuê bất ngờ dọn đi trong đêm, để lại tiền thuê quá hạn và hóa đơn điện nước chưa thanh toán.
- **Choices:**
  - **[`pursue_deposit`] Claim security deposit & re-list quickly** (*Khấu trừ tiền cọc và đăng cho thuê lại*)
    - w=70: The security deposit covered most losses and a new tenant moved in right away. / Tiền cọc bù đắp được phần lớn thiệt hại và bạn nhanh chóng tìm được khách mới. [Effects: Happiness -4, Cash -$320 USD]
    - w=30: Cleanup and arrears cost more than expected this quarter. / Chi phí dọn dẹp và tiền nợ đọng khiến quý này bạn hao hụt một khoản. [Effects: Happiness -9, Cash -$980 USD]
  - **[`hire_agency`] Hire a property manager to screen future tenants** (*Thuê đơn vị quản lý sàng lọc khách mới*)
    - w=100: It cost a management fee, but reliable verified tenants moved in safely. / Tốn một khoản phí môi giới nhưng bạn đã có khách thuê được thẩm định kỹ lưỡng. [Effects: Happiness +2, Cash -$650 USD]

### 125. `ceo_supply_chain_crisis` — Global Supply Chain Bottleneck / Khủng Hoảng Chuỗi Cung Ứng
- **Source / Pool:** `src/data/events.ts` · Legacy / Ordinary (`career`)
- **Ages:** 24–90 | **Conditions:** CEO
- **Stages:** 1
- **Prompt (EN):** Port congestion has delayed critical components for six weeks, threatening quarterly shipments.
- **Prompt (VI):** Tắc nghẽn cảng biển khiến linh kiện quan trọng bị chậm 6 tuần, đe dọa đơn hàng quý này.
- **Choices:**
  - **[`air_freight_reroute`] Pay for emergency air-freight rerouting** (*Chi tiền quỹ thuê vận tải hàng không khẩn cấp*)
    - w=100: Costly logistics, yet clients praised your reliability and stayed loyal! / Chi phí vận chuyển cao nhưng khách hàng cực kỳ hài lòng với tiến độ giao hàng! [Effects: Happiness +3]
  - **[`absorb_delay`] Wait for sea freight to clear and issue apologies** (*Chờ tàu biển thông quan và xin lỗi khách hàng*)
    - w=100: You preserved corporate cash, though several accounts trimmed orders. / Bạn bảo toàn được tiền mặt nhưng vài khách hàng lớn đã giảm đơn đặt hàng. [Effects: Happiness -4]

### 126. `ceo_price_war` — Rival Launches Aggressive Price War / Đối Thủ Phát Động Cuộc Chiến Giá
- **Source / Pool:** `src/data/events.ts` · Legacy / Ordinary (`career`)
- **Ages:** 24–90 | **Conditions:** CEO
- **Stages:** 1
- **Prompt (EN):** Your biggest competitor just slashed prices by 25% across flagship tiers to poach enterprise accounts.
- **Prompt (VI):** Đối thủ lớn nhất bất ngờ giảm giá 25% trên các gói chủ lực để lôi kéo khách hàng doanh nghiệp.
- **Choices:**
  - **[`match_discounts`] Match the 20% promotional discount to defend share** (*Giảm giá 20% để giữ thị phần*)
    - w=100: Margins tightened, yet your Market Share climbed past the rival! / Biên lợi nhuận thu hẹp nhưng Thị phần của công ty bạn đã vượt lên! [Effects: Smarts +2]
  - **[`double_down_quality`] Hold pricing and pitch premium quality** (*Giữ nguyên giá và nhấn mạnh chất lượng vượt trội*)
    - w=70: Enterprise clients stuck with your reliability—brand prestige rose! / Các tập đoàn lớn vẫn tin tưởng chất lượng của bạn—uy tín thương hiệu tăng cao! [Effects: Happiness +4]
    - w=30: Budget-conscious buyers migrated away this quarter. / Nhóm khách hàng nhạy cảm về giá đã chuyển sang đối thủ trong quý này. [Effects: Happiness -3]

### 127. `ceo_viral_hit` — Flagship Product Goes Viral! / Sản Phẩm Chủ Lực Bùng Nổ Doanh Số!
- **Source / Pool:** `src/data/events.ts` · Legacy / Ordinary (`viral`)
- **Ages:** 24–90 | **Conditions:** CEO
- **Stages:** 1
- **Prompt (EN):** A major tech showcase spotlighted your flagship release—waitlists jumped 400% overnight!
- **Prompt (VI):** Một sự kiện lớn đã đưa sản phẩm chủ lực của công ty bạn lên xu hướng—đơn đặt hàng tăng vọt 400% chỉ sau một đêm!
- **Choices:**
  - **[`scale_servers_fast`] Authorize overtime & cloud scaling immediately** (*Duyệt tăng ca và mở rộng hạ tầng tức thì*)
    - w=100: Zero downtime! Revenue and Market Share surged on global buzz. / Hệ thống chạy mượt mà! Doanh thu và Thị phần tăng vọt ngoạn mục. [Effects: Happiness +8]
  - **[`controlled_rollout`] Keep an invite-only waitlist to protect staff** (*Mở bán giới hạn để bảo vệ sức khỏe nhân viên*)
    - w=100: Steady, sustainable growth—your team loved the balanced leadership! / Tăng trưởng bền vững và đội ngũ nhân sự cực kỳ trân trọng sự quan tâm của bạn! [Effects: Happiness +6]

### 128. `ceo_regulatory_fine` — Regulatory Compliance Audit / Thanh Tra Tuân Thủ Pháp Lý
- **Source / Pool:** `src/data/events.ts` · Legacy / Ordinary (`dilemma`)
- **Ages:** 24–90 | **Conditions:** CEO
- **Stages:** 1
- **Prompt (EN):** Regulators flagged outdated data-privacy disclosures in one subsidiary and demanded immediate remediation.
- **Prompt (VI):** Cơ quan quản lý phát hiện thiếu sót về quy trình bảo mật dữ liệu ở một công ty con và yêu cầu khắc phục ngay.
- **Choices:**
  - **[`settle_and_upgrade`] Pay compliance fine and overhaul security** (*Nộp phạt và nâng cấp toàn bộ hệ thống bảo mật*)
    - w=100: Regulators closed the file cleanly and praised your swift transparency. / Cơ quan chức năng khép hồ sơ êm đẹp và đánh giá cao tinh thần minh bạch. [Effects: Smarts +2]
  - **[`contest_audit`] Hire aggressive lobbyists to fight the ruling** (*Thuê luật sư tranh tụng kéo dài vụ việc*)
    - w=40: Your legal team reduced the penalty to a minor warning. / Đội ngũ pháp chế giúp giảm mức phạt xuống chỉ còn nhắc nhở. [Effects: Happiness +2]
    - w=60: Press leaks triggered public backlash and a steeper penalty! / Tin tức rò rỉ gây phản ứng dữ dội từ dư luận và án phạt tăng nặng! [Effects: Happiness -7]

### 129. `ceo_activist_investor` — Activist Investor Pressure / Áp Lực Từ Cổ Đông Chiến Lược
- **Source / Pool:** `src/data/events.ts` · Legacy / Ordinary (`dilemma`)
- **Ages:** 25–90 | **Conditions:** CEO
- **Stages:** 1
- **Prompt (EN):** A major institutional investor demands sharper cost-cutting and immediate margin expansion before next quarter.
- **Prompt (VI):** Một quỹ đầu tư lớn gây sức ép yêu cầu bạn cắt giảm mạnh chi phí và tăng biên lợi nhuận ngay trong quý tới.
- **Choices:**
  - **[`trim_overhead`] Freeze non-essential travel & optimize ops** (*Cắt giảm chi phí vận hành dư thừa*)
    - w=100: Leaner operations pleased the board while sparing core staff. / Bộ máy tinh gọn giúp Hội đồng quản trị hài lòng mà không phải sa thải nhân sự. [Effects: Smarts +2]
  - **[`defend_longterm_vision`] Defend long-term R&D investments to the board** (*Bảo vệ tầm nhìn đầu tư R&D dài hạn trước HĐQT*)
    - w=70: Your compelling roadmap won the room—morale and brand surged! / Bài thuyết trình chiến lược đầy thuyết phục giúp nhân viên và thương hiệu thăng hoa! [Effects: Happiness +5]
    - w=30: The activist fund grumbled and trimmed their board support. / Quỹ đầu tư vẫn tỏ ra hoài nghi và giảm bớt mức độ ủng hộ. [Effects: Happiness -3]

### 130. `chain_rain_stranger` — Stranded Tycoon in the Downpour / Người Lạ Đứng Dưới Cơn Mưa Tầm Tã
- **Source / Pool:** `src/data/events.ts` · Legacy / Ordinary (`dilemma`)
- **Ages:** 18–34 | **Conditions:** Forbidden Story Flag: helped_stranger
- **Stages:** 1
- **Prompt (EN):** A drenched older traveler outside a coffee shop drops their briefcase in a puddle and asks to borrow {usd:120} cash for an urgent ride.
- **Prompt (VI):** Một vị khách lớn tuổi ướt sũng làm rơi cặp da ngoài quán cà phê và ngỏ ý mượn gấp {usd:120} bắt xe ra sân bay.
- **Choices:**
  - **[`help_stranger`] Hand them {usd:120} and your dry coat** (*Cho mượn ngay {usd:120} và đưa thêm áo khoác*)
    - w=100: They scribbled your name on a crumpled receipt and vanished into the rain. Felt good to help! / Ông ấy ghi vội tên bạn vào tờ biên lai rồi biến mất trong màn mưa. Bạn thấy lòng ấm áp! [Effects: Happiness +8, Karma +12, Cash -$120 USD | Flag: helped_stranger]
  - **[`ignore_stranger`] Walk away—sounds like a street scam** (*Bước đi thẳng—trông giống chiêu lừa đảo*)
    - w=100: You kept your wallet tight and walked on without looking back. / Bạn giữ chặt ví tiền và tiếp tục đi về nhà. [Effects: Smarts +1, Karma -3]

### 131. `chain_stranger_returns` — The Mysterious Black Limousine / Chiếc Limousine Đen Bí Ẩn Trước Cửa
- **Source / Pool:** `src/data/events.ts` · Legacy / Ordinary (`wealth`)
- **Ages:** 28–75 | **Conditions:** Requires Story Flag: helped_stranger; Forbidden Story Flag: stranger_repaid
- **Stages:** 1
- **Prompt (EN):** Remember that stranded traveler you lent {usd:120} to years ago? They turned out to be a reclusive shipping billionaire—and just tracked you down!
- **Prompt (VI):** Nhớ người lạ mặt bạn từng cho mượn {usd:120} nhiều năm trước không? Ông ấy hóa ra là tỷ phú hàng hải ẩn danh—và vừa tìm đến tận nhà bạn!
- **Choices:**
  - **[`accept_gratitude`] Accept their gratitude & founder check** (*Nhận tấm séc tri ân từ vị tỷ phú*)
    - w=100: "Kindness in the rain deserves a mountain of gold!" They wired you {usd:180000} on the spot! / "Tấm lòng trong cơn mưa đáng giá cả núi vàng!" Ông ấy chuyển thẳng cho bạn {usd:180000}! [Effects: Happiness +22, Karma +5, Cash +$180,000 USD | Flag: stranger_repaid]
  - **[`ask_mentorship`] Ask for career wisdom & a modest gift** (*Xin lời khuyên thương trường và nhận một phần nhỏ*)
    - w=100: Impressed by your humility, they mentored you for hours and gifted {usd:60000}! / Ấn tượng trước sự khiêm tốn, ông ấy truyền bí quyết kinh doanh và tặng bạn {usd:60000}! [Effects: Happiness +15, Smarts +12, Cash +$60,000 USD | Flag: stranger_repaid]

### 132. `chain_crypto_bro_1` — Shady Guy Pitching "MoonPho Coin" / Thanh Niên Rủ Đầu Tư "MoonPho Coin"
- **Source / Pool:** `src/data/events.ts` · Legacy / Ordinary (`wealth`)
- **Ages:** 19–45 | **Conditions:** Forbidden Story Flag: crypto_bro_met
- **Stages:** 1
- **Prompt (EN):** An old acquaintance wearing neon sunglasses corners you at a café, whispering about a guaranteed 100x memecoin launching tonight.
- **Prompt (VI):** Một người quen cũ đeo kính râm rủ bạn ghé tai thì thầm về đồng coin "MoonPho" sắp X100 ngay trong đêm nay.
- **Choices:**
  - **[`buy_moonpho`] Toss {usd:800} into MoonPho Coin for the thrill** (*Xuống tiền {usd:800} thử vận may*)
    - w=35: You sold right before the rug-pull and walked away with {usd:3400}! / Bạn chốt lời ngay trước khi sập sàn và bỏ túi {usd:3400}! [Effects: Happiness +10, Cash +$2,600 USD | Flag: crypto_bro_met]
    - w=65: The liquidity pool vanished in 11 minutes. Your {usd:800} became digital dust. / Thanh khoản bốc hơi sau đúng 11 phút. {usd:800} của bạn thành mây khói. [Effects: Happiness -9, Cash -$800 USD | Flag: crypto_bro_met]
  - **[`laugh_it_off`] Politely roast his pitch and drink your iced coffee** (*Cười trừ từ chối và nhâm nhi ly cà phê sữa*)
    - w=100: You kept your money safe while he frantically checked charts. / Bạn giữ chặt ví tiền trong khi anh ta cuống cuồng nhìn biểu đồ đỏ rực. [Effects: Happiness +3, Smarts +4 | Flag: crypto_bro_met]

### 133. `chain_crypto_bro_2` — Crypto Bro Returns in a Trench Coat / Thanh Niên Tiền Ảo Tái Xuất
- **Source / Pool:** `src/data/events.ts` · Legacy / Ordinary (`dilemma`)
- **Ages:** 24–65 | **Conditions:** Requires Story Flag: crypto_bro_met; Forbidden Story Flag: crypto_bro_done
- **Stages:** 1
- **Prompt (EN):** Your MoonPho acquaintance reappears outside your building—now pitching a "Quantum AI Lobster NFT" syndicate and asking for {usd:5000}.
- **Prompt (VI):** Gã quen cũ từng rủ chơi MoonPho lại xuất hiện với áo khoác dài—lần này chào mời dự án "NFT Tôm Hùm AI Lượng Tử" giá {usd:5000}.
- **Choices:**
  - **[`report_scammer`] Tip off financial fraud investigators** (*Báo ngay cho cơ quan phòng chống lừa đảo*)
    - w=100: Investigators busted a massive Ponzi ring and gave you a whistleblower reward! / Cơ quan chức năng triệt phá đường dây đa cấp và thưởng nóng cho bạn! [Effects: Happiness +8, Smarts +5, Karma +10, Cash +$4,500 USD | Flag: crypto_bro_done]
  - **[`double_down_nft`] Wire {usd:5000} for the Golden Lobster NFT** (*Chuyển {usd:5000000000}úc luôn NFT Tôm Hùm Vàng*)
    - w=25: A celebrity somehow retweeted the lobster! You flipped it for {usd:42000}! / Một ngôi sao bất ngờ chia sẻ bức ảnh tôm hùm! Bạn bán sang tay kiếm {usd:42000}! [Effects: Happiness +16, Cash +$37,000 USD | Flag: crypto_bro_done]
    - w=75: He blocked your number before the JPEG even finished minting. / Hắn chặn số bạn ngay trước khi tấm ảnh JPEG kịp tải xong. [Effects: Happiness -14, Cash -$5,000 USD | Flag: crypto_bro_done]

### 134. `chain_viral_street` — Chaotic Street Interview Meme / Phỏng Vấn Đường Phố Bỗng Thành Meme
- **Source / Pool:** `src/data/events.ts` · Legacy / Ordinary (`viral`)
- **Ages:** 16–45 | **Conditions:** Forbidden Story Flag: viral_meme_star
- **Stages:** 1
- **Prompt (EN):** A street YouTuber shoves a mic in your face asking: "Would you rather fight 100 duck-sized CEOs or 1 CEO-sized duck?"
- **Prompt (VI):** Một TikToker dí micro hỏi bạn: "Bạn chọn đấu 100 sếp nhỏ bằng con vịt hay 1 con vịt to bằng ông sếp?"
- **Choices:**
  - **[`iconic_answer`] Drop an absurd deadpan philosophy monologue** (*Diễn sâu một bài triết lý cực kỳ nghiêm túc*)
    - w=100: 8 million views overnight! Your deadpan face is now a nationwide sticker pack! / 8 triệu lượt xem sau một đêm! Gương mặt tỉnh bơ của bạn thành bộ sticker quốc dân! [Effects: Happiness +12, Looks +4, Cash +$2,800 USD | Flag: viral_meme_star]
  - **[`sprint_away`] Cover your face and sprint into a convenience store** (*Che mặt chạy thẳng vào cửa hàng tiện lợi*)
    - w=100: Even your dramatic sprint got remixed to techno music for 900k views! / Ngay cả cú chạy trốn của bạn cũng bị ghép nhạc remix đạt 900k view! [Effects: Happiness +5, Health +2 | Flag: viral_meme_star]

### 135. `chain_reality_show` — Prime-Time Reality TV Invitation / Lời Mời Tham Gia Gameshow Thực Tế
- **Source / Pool:** `src/data/events.ts` · Legacy / Ordinary (`viral`)
- **Ages:** 20–65 | **Conditions:** Requires Story Flag: viral_meme_star; Forbidden Story Flag: reality_show_done
- **Stages:** 1
- **Prompt (EN):** Producers remembered your viral street meme and invited you onto "Island Survival Millionaire" for a huge appearance fee!
- **Prompt (VI):** Đài truyền hình nhớ tới meme đình đám của bạn và mời tham gia show "Sinh Tồn Đảo Hoang" với cát-xê khủng!
- **Choices:**
  - **[`go_all_out`] Join the show and stir up dramatic alliances** (*Tham gia hết mình và tạo drama liên minh*)
    - w=60: You outlasted every rival and won the {usd:65000} grand finale prize! / Bạn vượt qua toàn bộ đối thủ và ẵm trọn giải Quán quân {usd:65000}! [Effects: Happiness +18, Health -4, Cash +$65,000 USD | Flag: reality_show_done]
    - w=40: You got voted off in episode 2 for eating the camp coconuts, still pocketing {usd:8000}. / Bạn bị loại ở tập 2 vì lỡ ăn hết dừa của đội, vẫn bỏ túi {usd:8000} cát-xê. [Effects: Happiness +4, Cash +$8,000 USD | Flag: reality_show_done]
  - **[`decline_gracefully`] Sell merchandise rights instead of going** (*Bán bản quyền hình ảnh thay vì đi quay*)
    - w=100: Easy licensing royalties with zero mosquito bites! / Thu tiền bản quyền nhẹ nhàng mà chẳng tốn giọt mồ hôi nào! [Effects: Happiness +6, Smarts +3, Cash +$12,000 USD | Flag: reality_show_done]

### 136. `chain_neighbor_feud` — Midnight Karaoke War Next Door / Cuộc Chiến Loa Kéo Lúc Nửa Đêm
- **Source / Pool:** `src/data/events.ts` · Legacy / Ordinary (`dilemma`)
- **Ages:** 21–70 | **Conditions:** Forbidden Story Flag: neighbor_feud_started
- **Stages:** 1
- **Prompt (EN):** Your next-door neighbor bought a concert-grade speaker and has been belting tragic ballads at 1:30 AM every Tuesday.
- **Prompt (VI):** Hàng xóm sát vách vừa tậu dàn loa kẹo kéo công suất lớn và gào thét nhạc sầu lúc 1 giờ 30 sáng.
- **Choices:**
  - **[`bring_snacks_talk`] Knock politely with late-night snacks and ask nicely** (*Mang đồ ăn nhẹ sang gõ cửa nói chuyện khéo léo*)
    - w=65: They felt embarrassed, turned down the bass, and invited you to weekend BBQ! / Họ ngại ngùng vặn nhỏ âm lượng ngay và còn mời bạn cuối tuần sang ăn nướng! [Effects: Happiness +7, Karma +6 | Add Friend]
    - w=35: They slammed the door and cranked the reverb even louder! / Họ sập cửa cái rầm rồi vặn tiếng vang to gấp đôi! [Effects: Happiness -9 | Flag: neighbor_feud_started]
  - **[`blast_opera_back`] Point speakers at their wall and blast 6 AM opera** (*Chĩa loa sang tường nhà họ bật nhạc opera lúc 6h sáng*)
    - w=100: The petty acoustic war has officially begun. Neither side slept a wink. / Chiến tranh âm thanh chính thức nổ ra. Cả hai nhà đều mất ngủ trắng đêm. [Effects: Happiness +3, Health -4, Karma -6 | Flag: neighbor_feud_started]

### 137. `chain_neighbor_escalation` — The Great Trash-Bin Blockade / Trận Chiến Thùng Rác Trước Ngõ
- **Source / Pool:** `src/data/events.ts` · Legacy / Ordinary (`dilemma`)
- **Ages:** 23–80 | **Conditions:** Requires Story Flag: neighbor_feud_started; Forbidden Story Flag: neighbor_feud_resolved
- **Stages:** 1
- **Prompt (EN):** Your feuding neighbor parked three giant potted palms blocking your driveway in retaliation.
- **Prompt (VI):** Ông hàng xóm thù dai vừa kê ba chậu cây cảnh khổng lồ chắn ngay lối ra vào nhà bạn để trả đũa.
- **Choices:**
  - **[`call_mediators`] Document it and get the neighborhood committee to mediate** (*Chụp ảnh báo tổ dân phố / ban quản lý hòa giải*)
    - w=100: Officials ordered them to clear the lane and pay a nuisance fine. Peace restored! / Tổ dân phố lập biên bản buộc dọn chậu cây và phạt hành chính. Hòa bình lặp lại! [Effects: Happiness +10, Smarts +3 | Flag: neighbor_feud_resolved]
  - **[`relocate_night`] Hire a forklift at 3 AM to place them on their roof** (*Thuê xe nâng lúc 3h sáng cẩu cả 3 chậu lên mái nhà họ*)
    - w=50: Legendary petty victory! They were too baffled to retaliate. / Pha trả đũa đi vào huyền thoại! Nhà họ ngơ ngác không dám ho he thêm lời nào. [Effects: Happiness +14, Karma -10, Cash -$450 USD | Flag: neighbor_feud_resolved]
    - w=50: A porch camera caught you! You paid {usd:1600} in fines and damages. / Camera hiên nhà quay trúng mặt bạn! Bạn mất {usd:1600} tiền bồi thường. [Effects: Happiness -10, Cash -$1,600 USD | Flag: neighbor_feud_resolved]

### 138. `cultural_tet_interrogation` — Holiday Auntie Interrogation / Màn Hỏi Thăm "Bao Giờ Lấy Chồng/Vợ?"
- **Source / Pool:** `src/data/events.ts` · Legacy / Ordinary (`dilemma`)
- **Ages:** 23–38 | **Conditions:** None
- **Stages:** 1
- **Prompt (EN):** At the big family dinner table, three aunties lock eyes on you and ask loudly: "So when are you buying a house and getting married?"
- **Prompt (VI):** Giữa mâm cơm sum họp đầu năm, ba cô dì đồng loạt quay sang hỏi to: "Thế bao giờ mới mua nhà, cưới vợ/chồng đây cháu?"
- **Choices:**
  - **[`flex_career`] Share your latest achievements with a warm smile** (*Mỉm cười tự tin khoe thành tựu công việc gần đây*)
    - w=80: They nodded in awe and slipped you a bonus lucky envelope! / Các cô dì gật gù nể phục và dúi thêm cho bạn phong bao lì xì lấy lộc! [Effects: Happiness +8, Cash +$250 USD]
    - w=20: They compared you to your cousin who "just became a VP at 24." / Họ vẫn kịp so sánh bạn với "con nhà người ta mới 24 tuổi đã làm phó giám đốc". [Effects: Happiness -7]
  - **[`deflect_humor`] Joke "I’m married to my bank account" and pass snacks** (*Đùa vui "Cháu đang bận làm giàu" rồi gắp thức ăn mời các bác*)
    - w=100: The whole table burst into laughter and moved on peacefully. / Cả bàn tiệc cười vang vui vẻ và chuyển sang chủ đề khác. [Effects: Happiness +6, Smarts +2]

### 139. `workplace_betrayal` — Rival Stole Your Slide Deck! / Đồng Nghiệp Chơi Xấu Cướp Công!
- **Source / Pool:** `src/data/events.ts` · Legacy / Ordinary (`career`)
- **Ages:** 21–62 | **Conditions:** Employed
- **Stages:** 1
- **Prompt (EN):** Five minutes before the executive review, you discover a slick coworker swapped your name off the winning proposal and presented it as theirs!
- **Prompt (VI):** Năm phút trước cuộc họp ban giám đốc, bạn phát hiện đồng nghiệp đã xóa tên bạn khỏi bản đề án tâm huyết để nhận công!
- **Choices:**
  - **[`expose_git_history`] Calmly open version history & raw data live** (*Bình tĩnh mở lịch sử chỉnh sửa file & số liệu gốc tại chỗ*)
    - w=85: Busted! Leadership praised your composure and gave you a spot bonus! / Bắt tại trận! Ban lãnh đạo khen sự sắc bén của bạn và thưởng nóng ngay lập tức! [Effects: Happiness +10, Smarts +4, Cash +$1,800 USD]
    - w=15: The VP hated public drama and scolded both of you. / Phó tổng giám đốc khó chịu vì tranh cãi công khai và khiển trách cả hai. [Effects: Happiness -8]
  - **[`ask_hard_question`] Ask them a deep technical question they cannot answer** (*Đặt một câu hỏi chuyên môn hóc búa ngay phần hỏi đáp*)
    - w=100: They froze on stage for 20 awkward seconds while you stepped in seamlessly! / Kẻ cướp công đứng hình 20 giây trước cả phòng trong khi bạn giải đáp trôi chảy! [Effects: Happiness +9, Smarts +6]

### 140. `cultural_tra_chanh_pitch` — Sidewalk Iced-Tea Startup Pitch / Ý Tưởng Khởi Nghiệp Quán Trà Chanh
- **Source / Pool:** `src/data/events.ts` · Legacy / Ordinary (`wealth`)
- **Ages:** 18–36 | **Conditions:** None
- **Stages:** 1
- **Prompt (EN):** While sitting on tiny plastic stools drinking lemon iced tea, two energetic friends pitch opening a trendy street beverage kiosk together.
- **Prompt (VI):** Ngồi ghế nhựa vỉa hè uống trà chanh, hai người bạn rủ bạn hùn vốn {usd:1500000000}ở chuỗi ki-ốt đồ uống bắt trend.
- **Choices:**
  - **[`invest_kiosk`] Chip in {usd:1500} as seed partner** (*Góp {usd:1500} làm cổ đông sáng lập*)
    - w=55: Lines wrapped around the block! Your share paid back {usd:7200} in profits! / Khách xếp hàng dài kín vỉa hè! Bạn thu về {usd:7200} tiền lời chia cổ tức! [Effects: Happiness +12, Cash +$5,700 USD]
    - w=45: Heavy rain and high rent sank the kiosk after two months. / Mưa bão kéo dài và tiền mặt bằng cao khiến quán phải đóng cửa sau 2 tháng. [Effects: Happiness -7, Cash -$1,500 USD]
  - **[`just_cheer`] Offer free branding advice and wish them luck** (*Góp ý miễn phí về thương hiệu và chúc họ may mắn*)
    - w=100: They appreciated your sharp tips and treated you to free tea all summer. / Họ cảm kích những góp ý sắc sảo và bao bạn uống trà chanh miễn phí cả mùa hè. [Effects: Happiness +5, Smarts +3]

### 141. `dramatic_subway_standoff` — Lost Suitcase at Rush Hour / Chiếc Vali Bí Ẩn Ở Nhà Ga Giờ Cao Điểm
- **Source / Pool:** `src/data/events.ts` · Legacy / Ordinary (`dilemma`)
- **Ages:** 18–70 | **Conditions:** None
- **Stages:** 1
- **Prompt (EN):** Rushing through a packed transit station, you see a panicked tourist realizing their passport backpack just stayed inside the departing train.
- **Prompt (VI):** Giữa giờ cao điểm tại nhà ga đông đúc, một du khách hốt hoảng nhận ra ba lô hộ chiếu vừa bị kẹt lại trên chuyến tàu sắp đóng cửa.
- **Choices:**
  - **[`hold_door_hero`] Sprint and alert the conductor just in time** (*Chạy nước rút báo nhân viên ga kịp thời*)
    - w=100: The conductor retrieved the bag! The relieved tourist bought you dinner and tipped {usd:300}! / Nhân viên kịp lấy lại ba lô! Vị du khách cảm ơn rối rít và hậu tạ {usd:300}! [Effects: Happiness +11, Karma +10, Cash +$300 USD]
  - **[`stay_schedule`] Keep walking so you do not miss your own transfer** (*Đi tiếp kẻo lỡ chuyến xe của bản thân*)
    - w=100: You made your train on time, though their panicked face lingered in memory. / Bạn bắt kịp chuyến tàu đúng giờ, nhưng ánh mắt hoảng hốt ấy cứ vương vấn mãi. [Effects: Happiness -3, Karma -2]

### 142. `dramatic_office_syndicate` — The Office Lottery Syndicate / Hội Mua Chung Vé Số Công Ty
- **Source / Pool:** `src/data/events.ts` · Legacy / Ordinary (`wealth`)
- **Ages:** 20–65 | **Conditions:** Employed
- **Stages:** 1
- **Prompt (EN):** Your entire department is pooling {usd:100} each for a record {usd:400000000} rollover jackpot ticket. Everyone is staring at you.
- **Prompt (VI):** Cả phòng ban rủ nhau góp mỗi người {usd:100} mua vé số giải độc đắc kỷ lục. Ai cũng đang nhìn xem bạn có tham gia không.
- **Choices:**
  - **[`join_pool`] Throw {usd:100} into the envelope** (*Góp {usd:100} chung vui cùng đồng nghiệp*)
    - w=15: WAIT—YOUR GROUP HIT FIVE NUMBERS! Your share came out to {usd:95000}! / TRỜI ƠI—NHÓM BẠN TRÚNG GIẢI LỚN! Phần chia của bạn lên tới {usd:95000}! [Effects: Happiness +25, Cash +$95,000 USD]
    - w=85: Not a single number matched, though the office banter was priceless. / Không trúng số nào cả, nhưng cả phòng có một buổi trưa hò reo cực vui. [Effects: Happiness +4, Cash -$100 USD]
  - **[`skip_pool`] Skip it—keep your {usd:100}** (*Không góp—giữ lại {usd:100} cho chắc*)
    - w=90: They lost cleanly, making you look like the sole financial genius in the room. / Cả phòng trượt sạch sẽ, khiến bạn trông như thiên tài tài chính duy nhất. [Effects: Happiness +3, Smarts +2]
    - w=10: They won {usd:18000} each and bought matching watches. Pain. / Cả phòng trúng mỗi người {usd:18000} và rủ nhau đi mua đồng hồ. Đau lòng thật sự. [Effects: Happiness -16]

### 143. `dramatic_heartbreak_betrayal` — Secret Text at Midnight / Tin Nhắn Lạ Lúc Nửa Đêm
- **Source / Pool:** `src/data/events.ts` · Legacy / Ordinary (`romance`)
- **Ages:** 18–60 | **Conditions:** Partner/Spouse
- **Stages:** 1
- **Prompt (EN):** While charging {partner}’s phone, an incoming message pops up with three heart emojis from "Backup Plan 💋".
- **Prompt (VI):** Khi cắm sạc điện thoại giúp {partner}, màn hình hiện tin nhắn đầy icon trái tim từ "Phương Án Dự Phòng 💋".
- **Choices:**
  - **[`confront_calmly`] Wake them up and demand the truth right now** (*Đánh thức dậy hỏi rõ trắng đen ngay lập tức*)
    - w=55: Turns out it was their chaotic sibling trolling their contact list—false alarm! / Hóa ra là đứa em nghịch ngợm đổi tên danh bạ để trêu chọc—hú vía một phen! [Effects: Happiness +4]
    - w=45: They stammered a guilty confession. Your heart sank to the floor. / Họ ấp úng thú nhận tất cả. Trái tim bạn như vỡ vụn trong đêm. [Effects: Happiness -22]
  - **[`investigate_quietly`] Sleep on it and check calmly in the morning** (*Kiềm chế bình tĩnh chờ sáng mai nói chuyện*)
    - w=100: A tense morning talk revealed miscommunication, though trust took a small hit. / Cuộc nói chuyện căng thẳng sáng hôm sau hóa giải hiểu lầm nhưng lòng tin có chút rạn nứt. [Effects: Happiness -6, Smarts +3]

### 144. `dramatic_midnight_alley` — Freak Monsoon Signboard Crash / Biển Quảng Cáo Rơi Trong Bão Lớn
- **Source / Pool:** `src/data/events.ts` · Legacy / Ordinary (`health`)
- **Ages:** 18–75 | **Conditions:** None
- **Stages:** 1
- **Prompt (EN):** Walking home in fierce gale winds, a metallic shop sign creaks violently directly above your head!
- **Prompt (VI):** Đang đi bộ về trong cơn giông lốc dữ dội, một tấm biển quảng cáo bằng sắt bỗng gãy chốt ngay trên đầu bạn!
- **Choices:**
  - **[`dive_forward`] Dive forward into a storefront alcove** (*Lao người về phía trước vào mái hiên*)
    - w=80: Inches to spare! Adrenaline surged as the steel crashed right behind your heels. / Chỉ cách đúng vài centimet! Khung sắt đập xuống ngay sau gót chân bạn. [Effects: Happiness +5, Health +2]
    - w=20: Debris clipped your shoulder, sending you to urgent care. / Mảnh vỡ quẹt trúng vai khiến bạn phải vào phòng cấp cứu. [Effects: Happiness -10, Health -16, Cash -$450 USD]
  - **[`pull_elder_back`] Yank a nearby pedestrian out of the danger zone** (*Kéo vội người đi đường bên cạnh lùi lại*)
    - w=100: You saved both of you! Local news praised your split-second heroism! / Bạn cứu cả hai thoát nạn trong gang tấc! Báo địa phương ca ngợi hành động dũng cảm! [Effects: Happiness +14, Karma +15, Cash +$500 USD]

### 145. `mutant_awakening_child` — Glowing Eyes & Floating Spoons / Đôi Mắt Phát Sáng & Thìa Tự Bay
- **Source / Pool:** `src/data/events.ts` · Legacy / Ordinary (`mutant`)
- **Ages:** 5–11 | **Conditions:** Mutant
- **Stages:** 1
- **Prompt (EN):** While staring angrily at your homework, every metal spoon in the kitchen suddenly lifts into mid-air and begins spinning!
- **Prompt (VI):** Khi bạn nhìn chằm chằm vào bài tập về nhà trong cơn bực bội, toàn bộ thìa inox trong bếp bỗng bay lơ lửng và xoay tròn!
- **Choices:**
  - **[`focus_powers`] Practice controlling the kinetic pulse in secret** (*Lén tập luyện kiểm soát luồng năng lượng*)
    - w=100: Your mind expanded beyond ordinary human limits—though whispers echo in your skull. / Tâm trí bạn vượt qua giới hạn người thường—dù những tiếng thì thầm bắt đầu vang vọng. [Effects: Happiness +4, Smarts +12]
  - **[`suppress_powers`] Drop them quickly and hide under the blanket** (*Thả rơi xuống ngay và trùm chăn che giấu*)
    - w=100: You calmed the storm inside, preserving a shred of normal childhood. / Bạn kìm nén được cơn bão bên trong để giữ lấy tuổi thơ bình yên. [Effects: Happiness -2]

### 146. `mutant_school_whispers` — A Thousand Thoughts at Once / Hàng Nghìn Suy Nghĩ Vang Lên Cùng Lúc
- **Source / Pool:** `src/data/events.ts` · Legacy / Ordinary (`mutant`)
- **Ages:** 12–18 | **Conditions:** Mutant
- **Stages:** 1
- **Prompt (EN):** During a crowded school assembly, your telepathy accidentally unlocks—flooding your brain with every classmate’s raw insecurities and mockery.
- **Prompt (VI):** Giữa buổi chào cờ đông đúc, năng lực ngoại cảm bỗng bùng phát—tràn ngập đầu bạn là mọi suy nghĩ phán xét của cả sân trường.
- **Choices:**
  - **[`embrace_void`] Let the dark psychic static wash over you** (*Mặc kệ làn sóng tâm linh đen tối tràn qua*)
    - w=100: Lights flickered across the auditorium. You realized humanity feels small and fragile. / Đèn hội trường chớp tắt liên hồi. Bạn nhận ra nhân loại thật nhỏ bé và mong manh. [Effects: Happiness -10, Smarts +6]
  - **[`shield_mind`] Breathe slowly and build a mental firewall** (*Hít thở sâu dựng tường chắn tâm trí*)
    - w=100: The noise faded into silence, leaving only a lingering migraine. / Tiếng ồn dần lắng xuống, chỉ còn lại cơn đau đầu âm ỉ. [Effects: Health -3]

### 147. `mutant_containment_agents` — Black Vans Outside Your Door / Những Chiếc Xe Đen Trước Cửa
- **Source / Pool:** `src/data/events.ts` · Legacy / Ordinary (`mutant`)
- **Ages:** 19–70 | **Conditions:** Mutant
- **Stages:** 1
- **Prompt (EN):** Agents from a covert bio-containment bureau detected your anomalous brainwaves and offered "protective custody" or a {usd:50000} silence stipend.
- **Prompt (VI):** Đặc vụ từ cục kiểm soát dị nhân phát hiện sóng não bất thường của bạn và đề nghị "bảo hộ đặc biệt" hoặc gói im lặng {usd:50000}.
- **Choices:**
  - **[`warp_their_minds`] Rewrite their memories & take their briefcase cash** (*Xóa ký ức đám đặc vụ và lấy vali tiền mặt*)
    - w=100: They saluted a streetlight and drove away—while your grip on reality cracked further. / Chúng chào cột đèn rồi lái xe đi—còn lý trí của bạn rạn nứt thêm một mảng lớn. [Effects: Karma -12, Cash +$65,000 USD]
  - **[`cooperate_test`] Submit to harmless scans for the {usd:50000} stipend** (*Chấp nhận kiểm tra sinh học để nhận {usd:50000}*)
    - w=100: Cold needles and bright lamps rattled your nerves, yet you left richer. / Những mũi kim lạnh và đèn pha làm bạn căng thẳng tột độ, nhưng túi tiền dày lên. [Effects: Health -6, Cash +$50,000 USD]

### 148. `nepo_anti_corruption_raid` — Special Anti-Corruption Investigation / Thanh tra Đặc biệt Phòng chống Tham nhũng
- **Source / Pool:** `src/data/events.ts` · Legacy / Ordinary (`dilemma`)
- **Ages:** 16–95 | **Conditions:** None
- **Stages:** 1
- **Prompt (EN):** Whistleblowers leaked offshore ledgers linking your name to missing public tax funds! Central investigators just froze your doors for questioning.
- **Prompt (VI):** Người tố giác đã tung ra sổ sách bí mật nối tên bạn với hàng loạt khoản tiền thuế thất thoát! Đoàn Thanh tra Trung ương vừa ập đến niêm phong hồ sơ.
- **Choices:**
  - **[`nepo_bribe_inspectors`] Pay a massive cash bribe to bury the file (-35% cash)** (*Chi đậm tiền mặt để ém nhẹm hồ sơ (-35% tiền mặt)*)
    - w=68: Envelopes changed hands in a dark garage. The audit report mysteriously vanished. / Những chiếc vali tiền mặt đã đổi chủ trong hầm xe. Hồ sơ thanh tra bỗng dưng biến mất. [Effects: Happiness +4, Karma -14]
    - w=32: The lead inspector recorded your bribe attempt! You lost the cash AND took a 3-year sentence. / Trưởng đoàn thanh tra đã ghi âm lại hành vi hối lộ! Bạn mất trắng tiền và lĩnh án 3 năm tù. [Effects: Happiness -25, Karma -18 | Prison +3y]
  - **[`nepo_scapegoat`] Pin every forged signature on a junior assistant** (*Đổ toàn bộ tội ký khống lên đầu cấp dưới làm vật tế thần*)
    - w=60: Your assistant took the fall while your family connections shielded your name. / Cấp dưới gánh toàn bộ án thay bạn nhờ thế lực gia đình đứng sau che chắn. [Effects: Happiness -2, Karma -22]
    - w=40: The assistant handed over text messages proving your guilt! 40% of your cash was seized. / Cấp dưới tung toàn bộ tin nhắn chỉ đạo của bạn! 40% tiền mặt bị tịch thu và bạn ngồi tù. [Effects: Happiness -22, Karma -15 | Prison +2y]
  - **[`nepo_flee_abroad`] Board a midnight private flight & flee abroad with your wealth** (*Lên chuyến bay đêm trốn ra nước ngoài cùng khối tài sản*)
    - w=100: You slipped across the border hours before the warrant hit, sacrificing your local career to keep your fortune. / Bạn tẩu thoát qua biên giới ngay trước khi có lệnh bắt, bỏ lại chức vụ trong nước nhưng giữ được tài sản. [Effects: Happiness -8, Karma -16]
  - **[`nepo_face_audit`] Surrender & let the court seize illicit funds** (*Ra trình diện và nộp lại tiền khắc phục hậu quả*)
    - w=100: Authorities confiscated 65% of your cash reserves and handed down a prison sentence. / Cơ quan chức năng tịch thu 65% tiền mặt của bạn và tuyên án tù giam. [Effects: Happiness -20, Karma +6 | Prison +2y]

### 149. `nepo_media_leak_scandal` — Investigative Journalists Exposed Your Lifestyle / Báo chí Phanh phui Khối tài sản Bất minh
- **Source / Pool:** `src/data/events.ts` · Legacy / Ordinary (`dilemma`)
- **Ages:** 16–95 | **Conditions:** None
- **Stages:** 1
- **Prompt (EN):** Viral photos of your luxury spending triggered public outrage demanding an audit into your family’s government contracts.
- **Prompt (VI):** Loạt ảnh ăn chơi xa hoa của bạn bị phát tán gây phẫn nộ dư luận, kéo theo làn sóng đòi thanh tra các dự án công của gia đình.
- **Choices:**
  - **[`nepo_suppress_press`] Use family connections to pull the story offline** (*Dùng quan hệ chỉ đạo gỡ bài và bịt miệng truyền thông*)
    - w=65: The articles vanished overnight, though inspectors are quietly watching closer. / Các bài báo bị gỡ sạch chỉ sau một đêm, nhưng thanh tra bắt đầu để mắt kỹ hơn. [Effects: Happiness +2, Karma -10]
    - w=35: Censoring the story backfired into an even bigger scandal! / Hành động bịt miệng phản tác dụng khiến bê bối bùng nổ dữ dội hơn! [Effects: Happiness -12, Karma -12]
  - **[`nepo_donate_pr`] Stage a charity gala & pay off PR spin (-15% cash)** (*Tổ chức từ thiện đánh bóng tên tuổi (-15% tiền mặt)*)
    - w=100: Front-page charity photos cooled down public anger and lowered audit pressure. / Hình ảnh làm từ thiện ngập tràn mặt báo giúp hạ nhiệt dư luận và giảm áp lực thanh tra. [Effects: Happiness +3, Karma +4]

### 150. `model_scout_discovery` — Scouted by a Modeling Agency! / Được Chuyên Gia Tuyển Mẫu Phát Hiện!
- **Source / Pool:** `src/data/events.ts` · Legacy / Ordinary (`career`)
- **Ages:** 16–38 | **Conditions:** Min Looks >= 71; Exclude Career: model
- **Stages:** 1
- **Prompt (EN):** While walking through a bustling downtown avenue, a sharp-eyed fashion scout stops you and hands over an embossed agency card. Impressed by your striking presence, they invite you to sign on as an Ordinary Model and climb all the way to Supermodel!
- **Prompt (VI):** Khi đang dạo bước trên đại lộ trung tâm, một chuyên gia tuyển chọn người mẫu tinh mắt bước tới trao danh thiếp của công ty quản lý thời trang. Ấn tượng trước ngoại hình nổi bật của bạn, họ mời bạn ký hợp đồng khởi đầu ở vị trí Người mẫu Thường và phát triển lên tới Siêu mẫu Quốc tế!
- **Choices:**
  - **[`accept_model_contract`] Accept the contract & start as an Ordinary Model** (*Nhận lời mời & khởi đầu ở vị trí Người mẫu Thường*)
    - w=100: You signed with the agency, shot your debut comp-card portfolio, and stepped onto the runway ladder as an Ordinary Model! / Bạn chính thức ký hợp đồng cùng công ty quản lý, chụp bộ ảnh hồ sơ đầu tay và bước vào con đường Người mẫu Thường! [Effects: Happiness +14, Looks +3, Cash +$1,200 USD | Flag: model_scout_accepted | Start Career: model]
  - **[`negotiate_model_bonus`] Negotiate for a stronger agency portfolio & signing bonus** (*Đàm phán để nhận gói chụp ảnh hồ sơ & thưởng ký hợp đồng cao hơn*)
    - w=70: The scout admired your poise and upgraded your starter contract with a bigger signing advance! You debuted as an Ordinary Model. / Chuyên gia tuyển mẫu ấn tượng với sự tự tin của bạn và nâng mức thưởng ký hợp đồng! Bạn chính thức ra mắt với vai trò Người mẫu Thường. [Effects: Happiness +16, Smarts +2, Looks +4, Cash +$2,600 USD | Flag: model_scout_accepted | Start Career: model]
    - w=30: The agency stuck to standard rookie terms, yet still welcomed you aboard as an Ordinary Model. / Công ty giữ nguyên đãi ngộ tiêu chuẩn cho tân binh nhưng vẫn vui vẻ đón bạn gia nhập đội ngũ Người mẫu Thường. [Effects: Happiness +10, Looks +2, Cash +$900 USD | Flag: model_scout_accepted | Start Career: model]
  - **[`decline_model_scout`] Politely decline and stay on your current path** (*Lịch sự từ chối và tiếp tục con đường hiện tại*)
    - w=100: You thanked the scout for the compliment and kept walking with a confident smile. / Bạn cảm ơn lời khen của chuyên gia tuyển mẫu và tiếp tục hành trình với nụ cười tự tin. [Effects: Happiness +6, Looks +1]

---

## 2. Model Scout Special Discovery (`MODEL_SCOUT_EVENT`) (1)

### 1. `model_scout_discovery` — Scouted by a Modeling Agency! / Được Chuyên Gia Tuyển Mẫu Phát Hiện!
- **Source / Pool:** `src/data/events.ts` · Legacy / Special Discovery (`career`)
- **Ages:** 16–38 | **Conditions:** Min Looks >= 71; Exclude Career: model
- **Stages:** 1
- **Prompt (EN):** While walking through a bustling downtown avenue, a sharp-eyed fashion scout stops you and hands over an embossed agency card. Impressed by your striking presence, they invite you to sign on as an Ordinary Model and climb all the way to Supermodel!
- **Prompt (VI):** Khi đang dạo bước trên đại lộ trung tâm, một chuyên gia tuyển chọn người mẫu tinh mắt bước tới trao danh thiếp của công ty quản lý thời trang. Ấn tượng trước ngoại hình nổi bật của bạn, họ mời bạn ký hợp đồng khởi đầu ở vị trí Người mẫu Thường và phát triển lên tới Siêu mẫu Quốc tế!
- **Choices:**
  - **[`accept_model_contract`] Accept the contract & start as an Ordinary Model** (*Nhận lời mời & khởi đầu ở vị trí Người mẫu Thường*)
    - w=100: You signed with the agency, shot your debut comp-card portfolio, and stepped onto the runway ladder as an Ordinary Model! / Bạn chính thức ký hợp đồng cùng công ty quản lý, chụp bộ ảnh hồ sơ đầu tay và bước vào con đường Người mẫu Thường! [Effects: Happiness +14, Looks +3, Cash +$1,200 USD | Flag: model_scout_accepted | Start Career: model]
  - **[`negotiate_model_bonus`] Negotiate for a stronger agency portfolio & signing bonus** (*Đàm phán để nhận gói chụp ảnh hồ sơ & thưởng ký hợp đồng cao hơn*)
    - w=70: The scout admired your poise and upgraded your starter contract with a bigger signing advance! You debuted as an Ordinary Model. / Chuyên gia tuyển mẫu ấn tượng với sự tự tin của bạn và nâng mức thưởng ký hợp đồng! Bạn chính thức ra mắt với vai trò Người mẫu Thường. [Effects: Happiness +16, Smarts +2, Looks +4, Cash +$2,600 USD | Flag: model_scout_accepted | Start Career: model]
    - w=30: The agency stuck to standard rookie terms, yet still welcomed you aboard as an Ordinary Model. / Công ty giữ nguyên đãi ngộ tiêu chuẩn cho tân binh nhưng vẫn vui vẻ đón bạn gia nhập đội ngũ Người mẫu Thường. [Effects: Happiness +10, Looks +2, Cash +$900 USD | Flag: model_scout_accepted | Start Career: model]
  - **[`decline_model_scout`] Politely decline and stay on your current path** (*Lịch sự từ chối và tiếp tục con đường hiện tại*)
    - w=100: You thanked the scout for the compliment and kept walking with a confident smile. / Bạn cảm ơn lời khen của chuyên gia tuyển mẫu và tiếp tục hành trình với nụ cười tự tin. [Effects: Happiness +6, Looks +1]

---

## 3. Rare & Extreme Special Encounters (`ENCOUNTER_MULTI_STAGE_EVENTS`) (13)

### 1. `para_hallway_footsteps` — 3:00 AM Hallway Footsteps / Tiếng Bước Chân Lúc 3 Giờ Sáng
- **Source / Pool:** `src/data/encounterEvents.ts` · Rare Encounter (`paranormal`)
- **Ages:** 16–95 | **Conditions:** Owned or Rented Home | **Danger Cue:** `ghost`
- **Stages:** 3 (6 nodes, entry: `s1`)
- **Stage 1 (`s1`):**
  - **Prompt (EN):** At exactly 3:07 AM inside {property}, slow, measured footsteps pace along the empty upper hallway. Your breath fogs in the sudden chill, and a framed photograph slides off the mantel without a draft.
  - **Prompt (VI):** Đúng 3 giờ 07 phút sáng trong {property}, những bước chân chậm rãi vang lên dọc hành lang tầng trên vốn không một bóng người. Hơi thở bạn bỗng hóa thành làn sương lạnh, và một khung ảnh trượt khỏi kệ dù cửa sổ đóng kín.
  - **[`investigate_alone`] Step into the hallway with a flashlight** (*Cầm đèn pin bước ra hành lang kiểm tra*) {Tag: high_health}
    - w=55: You steady your breathing and follow the frost trail toward the locked attic door. / Bạn giữ nhịp thở ổn định và lần theo vệt sương lạnh dẫn về phía cánh cửa gác mái khóa kín. [Effects: Stress +8 | -> Stage Node: s2_confront]
    - w=45: The flashlight flickers out as a translucent figure glides past the staircase landing. / Ánh đèn pin chập chờn rồi tắt lịm khi một bóng mờ lướt qua chiếu nghỉ cầu thang. [Effects: Happiness -6, Stress +14 | -> Stage Node: s2_confront]
  - **[`research_history`] Lock the door and research the property archive** (*Khóa cửa phòng và tra cứu hồ sơ lịch sử ngôi nhà*) {Tag: high_smarts}
    - w=70: Municipal records in {city} reveal a former owner vanished here decades ago, leaving behind an unsealed cellar compartment. / Hồ sơ địa chính tại {city} tiết lộ chủ cũ từng mất tích bí ẩn nhiều thập kỷ trước, để lại một ngăn hầm chưa từng được mở. [Effects: Smarts +2, Stress +5 | -> Stage Node: s2_archive]
    - w=30: The records are heavily redacted, yet three soft knocks echo directly on your bedroom door. / Hồ sơ bị xóa mờ nhiều đoạn, đúng lúc ba tiếng gõ nhẹ vang lên ngay ngoài cửa phòng ngủ của bạn. [Effects: Stress +10 | -> Stage Node: s2_confront]
  - **[`ignore_sleep`] Pull the blanket up and ignore the noise** (*Kéo chăn kín đầu và phớt lờ âm thanh*)
    - w=100: The footsteps pause outside your doorway. By morning, every clock in the house has stopped at 3:07. / Tiếng bước chân dừng lại ngay trước cửa. Sáng hôm sau, toàn bộ đồng hồ trong nhà đều đứng kim lúc 3 giờ 07. [Effects: Happiness -5, Stress +10 | -> Stage Node: s2_confront | Set Haunted]
- **Stage 2 (`s2_confront`):**
  - **Prompt (EN):** A pale silhouette stands motionless beside the stairwell, murmuring in a voice barely above static. The floorboards groan as the temperature plunges further.
  - **Prompt (VI):** Một bóng người nhợt nhạt đứng bất động bên cầu thang, thì thầm bằng giọng nói đứt quãng như sóng nhiễu. Sàn gỗ rên lên khi nhiệt độ tiếp tục hạ sâu.
  - **[`summon_exorcist`] Retreat until dawn and summon {exorcist}** (*Rút lui chờ trời sáng và mời {exorcist} đến làm lễ*) {Cost $1,800 USD}
    - w=100: You spend the rest of the night in a well-lit café and arrange a formal cleansing ceremony at sunrise. / Bạn thức trắng tại một quán cà phê sáng đèn và thu xếp nghi lễ thanh tẩy trang nghiêm ngay lúc bình minh. [Effects: Cash -$1,800 USD | -> Stage Node: s3_ritual]
  - **[`hold_seance`] Remain calm and ask what it wants** (*Giữ bình tĩnh và hỏi linh hồn đang tìm kiếm điều gì*) {Tag: high_karma}
    - w=60: The apparition points steadily toward a loose brick panel beneath the lower stairwell before fading. / Bóng mờ lặng lẽ chỉ về phía mảng gạch lỏng dưới gầm cầu thang rồi tan biến. [-> Stage Node: s3_archive_vault]
    - w=40: The air violently turns hostile; chairs overturn across the landing as an icy pressure grips your chest. / Bầu không khí lập tức trở nên thù địch; bàn ghế đổ rạp dọc hành lang trong khi luồng khí lạnh siết chặt lồng ngực bạn. [Effects: Health -8, Stress +15 | -> Stage Node: s3_cursed]
  - **[`mutant_banish`] Unleash psychic/mutant aura to consume the anomaly** (*Giải phóng năng lượng dị nhân để nuốt chửng thực thể*) {Tag: mutant_power, Mutant Only}
    - w=100: You channel raw mutant resonance across the hallway. The apparition shrieks once and collapses into drifting embers that strengthen your own aura. The house falls completely silent. / Bạn giải phóng luồng cộng hưởng dị nhân khắp hành lang. Thực thể rít lên một tiếng ngắn ngủi rồi tan thành tàn lửa bị bạn hấp thụ hoàn toàn. Ngôi nhà trở lại tĩnh lặng tuyệt đối. [Effects: Happiness +8, Stress -10 | Clear Haunted]
  - **[`god_banish`] Command the wandering spirit to depart into the void** (*Hạ lệnh trục xuất vong linh khỏi thực tại*) {Tag: god_power, God Only}
    - w=100: With a single spoken syllable, the spirit bows and dissolves into serene golden light, leaving the residence permanently sanctified. / Chỉ bằng một lời phán truyền, vong linh cúi đầu tan vào luồng sáng vàng thanh khiết, khiến ngôi nhà vĩnh viễn yên bình. [Effects: Happiness +10, Karma +5 | Clear Haunted]
- **Stage 2 (`s2_archive`):**
  - **Prompt (EN):** Armed with the municipal blueprints, you locate a false plaster wall behind the cellar stairs. A faint scratching sound emanates from the other side.
  - **Prompt (VI):** Dựa theo bản vẽ địa chính, bạn phát hiện một bức tường thạch cao giả sau cầu thang tầng hầm. Tiếng cào nhẹ vang lên từ phía bên kia.
  - **[`open_vault`] Pry open the hidden compartment carefully** (*Cẩn thận cậy mở ngăn tường bí mật*) {Tag: high_smarts}
    - w=100: Inside lies a rusted tin box alongside old personal letters waiting to be put to rest. / Bên trong là một hộp thiếc gỉ sét đặt cạnh xấp thư cũ chưa bao giờ được gửi đi. [-> Stage Node: s3_archive_vault]
  - **[`seal_and_exorcist`] Leave it sealed and bring in {exorcist}** (*Giữ nguyên hiện trạng và mời {exorcist} đến giải lễ*) {Cost $1,800 USD}
    - w=100: You step back and wait for {exorcist} to inspect the cellar with proper rites. / Bạn lùi lại chờ {exorcist} tiến hành nghi thức kiểm tra tầng hầm theo đúng lễ nghi. [Effects: Cash -$1,800 USD | -> Stage Node: s3_ritual]
  - **[`sell_discount`] List the residence immediately at a 25% discount** (*Bán gấp bất động sản ngay lập tức với giá giảm 25%*)
    - w=100: You accept a quick cash offer from a skeptical developer and hand over the keys before sunset, leaving the haunting behind. / Bạn chấp nhận lời mua nhanh bằng tiền mặt từ một nhà đầu tư và giao chìa khóa trước hoàng hôn, chấm dứt chuỗi đêm bất an. [Effects: Happiness -2, Stress -12 | Clear Haunted]
- **Stage 3 (`s3_ritual`):**
  - **Prompt (EN):** {exorcist} walks each room carrying incense and sacred texts. As the final chant reaches the upper landing, the hallway temperature abruptly rises back to normal.
  - **Prompt (VI):** {exorcist} đi qua từng căn phòng cùng hương trầm và kinh văn. Khi bài khấn cuối cùng vang lên tại chiếu nghỉ tầng trên, nhiệt độ hành lang đột ngột ấm trở lại.
  - **[`conclude_blessing`] Offer sincere gratitude and place the protective talisman** (*Thành tâm cảm tạ và an vị bùa bình an*)
    - w=82: The cleansing succeeds completely. The heavy atmosphere lifts from {property}, and you sleep peacefully for the first time in months. / Buổi lễ thanh tẩy thành công trọn vẹn. Bầu không khí nặng nề rời khỏi {property}, và bạn có giấc ngủ yên bình đầu tiên sau nhiều tháng. [Effects: Happiness +10, Karma +6, Stress -15 | Clear Haunted]
    - w=18: The ceremony calms the house, though {exorcist} warns the restless energy lingered slightly—requiring months of quiet vigilance. / Nghi lễ giúp ngôi nhà yên ổn hơn, nhưng {exorcist} cảnh báo tàn dư âm khí vẫn chưa dứt hẳn và cần giữ tâm thanh tịnh. [Effects: Happiness +2, Stress -5 | Curse 1y]
- **Stage 3 (`s3_archive_vault`):**
  - **Prompt (EN):** Beneath the loose masonry rests a pre-war cache containing tarnished gold bullion bars and an unmailed family testament.
  - **Prompt (VI):** Bên dưới lớp gạch lỏng là một hộc cất giấu từ thời trước chiến tranh gồm những thỏi vàng cổ và một bản di chúc chưa kịp trao tay.
  - **[`deliver_testament_keep_gold`] Deliver the letters to the descendants and claim the unclaimed bullion** (*Trao lại thư cho hậu duệ chủ cũ và giữ phần vàng vô chủ*) {Tag: high_karma}
    - w=100: The descendants weep with relief at receiving their ancestor’s final words and insist you keep the gold cache as a finder’s reward. The footsteps never return. / Hậu duệ chủ cũ xúc động khi nhận lại di bút của tổ tiên và nhất quyết để bạn giữ số vàng cổ làm hậu tạ. Tiếng bước chân không bao giờ xuất hiện nữa. [Effects: Happiness +14, Karma +10, Stress -14, Cash +$18,500 USD | Clear Haunted]
  - **[`keep_all_secretly`] Pocket the gold quietly and burn the old letters** (*Âm thầm giữ toàn bộ số vàng và đốt xấp thư cũ*)
    - w=100: You liquidate the gold discreetly for a substantial sum, yet a persistent chill follows you from room to room for the next three years. / Bạn bán kín số vàng thu về khoản tiền lớn, nhưng luồng khí lạnh u ám bám theo bạn suốt ba năm liền. [Effects: Happiness -6, Karma -14, Stress +12, Cash +$26,000 USD | Set Haunted | Curse 3y]
- **Stage 3 (`s3_cursed`):**
  - **Prompt (EN):** The stairwell shakes violently as a framed mirror shatters beside you. You must get out of the corridor immediately.
  - **Prompt (VI):** Cầu thang rung chuyển dữ dội khi tấm gương lớn vỡ tung ngay bên cạnh. Bạn buộc phải thoát khỏi hành lang ngay lập tức.
  - **[`flee_house`] Sprint outside and stay at a hotel overnight** (*Chạy ra ngoài và thuê khách sạn qua đêm*) {Cost $250 USD}
    - w=100: You escape the corridor shaken and exhausted. The haunting leaves lingering trauma and an active poltergeist curse on {property}. / Bạn thoát ra ngoài trong trạng thái hoảng loạn và kiệt sức. Biến cố để lại chấn thương tâm lý cùng lời nguyền vong linh bám theo {property}. [Effects: Happiness -10, Stress +16, Cash -$250 USD | Injury: psychological_trauma | Set Haunted | Curse 2y]
  - **[`stand_ground`] Hold your ground and recite a calm prayer for peace** (*Đứng vững tại chỗ và đọc lời cầu an bình tĩnh*) {Tag: high_karma}
    - w=60: Your steady voice breaks the frenzy. The wind dies down instantly, and the heavy presence withdraws without returning. / Giọng nói điềm tĩnh của bạn làm dịu cơn cuồng nộ. Gió lạnh lập tức ngừng thổi và sự hiện diện nặng nề tan biến hoàn toàn. [Effects: Happiness +6, Karma +8, Stress -8 | Clear Haunted]
    - w=40: A flying wooden chair clips your shoulder before the silence returns, leaving fractured ribs and deep unease. / Một chiếc ghế gỗ bay trúng vai bạn trước khi căn nhà im bặt, để lại vết rạn xương sườn và nỗi bất an sâu sắc. [Effects: Happiness -8, Health -12, Stress +14 | Injury: fractured_ribs | Curse 2y]

### 2. `para_ancestral_mirror` — The Ancestral House Mirror / Tấm Gương Cổ Trong Nhà Tổ
- **Source / Pool:** `src/data/encounterEvents.ts` · Rare Encounter (`paranormal`)
- **Ages:** 14–90 | **Conditions:** None | **Danger Cue:** `ghost`
- **Stages:** 3 (5 nodes, entry: `s1`)
- **Stage 1 (`s1`):**
  - **Prompt (EN):** While visiting an inherited ancestral townhouse in {city}, you wash your face before an antique teak-framed mirror. When you step back, your reflection lingers half a second too long.
  - **Prompt (VI):** Khi ghé thăm căn nhà cổ của dòng họ tại {city}, bạn rửa mặt trước tấm gương khung gỗ lim cũ. Khi bạn lùi lại, bóng phản chiếu trong gương chậm hơn nửa nhịp.
  - **[`inspect_frame`] Inspect the backing of the antique mirror** (*Kiểm tra mặt sau của khung gương cổ*) {Tag: high_smarts}
    - w=100: Tucked behind the tarnished silver glass are faded calligraphy warnings and an oxidized brass key. / Giấu sau lớp thủy bạc ố màu là mảnh giấy viết lời răn cổ và một chiếc chìa khóa đồng xanh rỉ. [Effects: Smarts +2, Stress +5 | -> Stage Node: s2_key]
  - **[`cover_cloth`] Drape a heavy linen sheet over the mirror** (*Phủ tấm vải lanh dày che kín mặt gương*)
    - w=100: Minutes later, the sheet slides smoothly onto the floor as a faint handprint mists across the glass. / Vài phút sau, tấm vải tự trượt xuống sàn để lộ dấu bàn tay mờ trên mặt kính lạnh. [Effects: Stress +9 | -> Stage Node: s2_whisper]
  - **[`shatter_glass`] Strike the mirror with a brass candlestick** (*Đập vỡ tấm gương bằng chân nến đồng*)
    - w=100: Glass bursts across the floorboards; a sharp shard grazes your forearm while a cold draft rushes through the parlor. / Mảnh kính văng khắp sàn gỗ; một mảnh sắc cứa vào cẳng tay bạn khi luồng gió lạnh tràn khắp phòng khách. [Effects: Health -6, Karma -4, Stress +12 | -> Stage Node: s2_whisper]
- **Stage 2 (`s2_key`):**
  - **Prompt (EN):** The brass key fits a narrow altar drawer upstairs. As you turn the lock, the room lights dim and an elderly whisper calls your family surname.
  - **Prompt (VI):** Chiếc chìa khóa đồng khớp với ngăn kéo bàn thờ cổ trên lầu. Khi bạn xoay khóa, ánh đèn mờ dần và giọng thì thầm già nua gọi đúng họ gia tộc bạn.
  - **[`light_incense`] Light incense respectfully before opening the drawer** (*Thắp hương thành kính trước khi mở ngăn kéo*) {Tag: high_karma}
    - w=100: Warmth returns to the room. The drawer yields an antique jade seal and historic property deeds. / Hơi ấm trở lại khắp căn phòng. Trong ngăn kéo là một ấn ngọc cổ và bộ giấy tờ tài sản lâu đời. [-> Stage Node: s3_blessing]
  - **[`grab_and_leave`] Snatch the contents immediately and hurry downstairs** (*Vơ vội đồ bên trong và chạy nhanh xuống lầu*)
    - w=100: The staircase railing shudders violently; you slip on the final steps while clutching the jade seal. / Lan can cầu thang rung mạnh; bạn trượt chân ở những bậc cuối trong khi vẫn ôm chặt ấn ngọc. [Effects: Health -8, Karma -6 | -> Stage Node: s3_curse_warning]
- **Stage 2 (`s2_whisper`):**
  - **Prompt (EN):** The room grows dead silent save for rhythmic tapping behind the glass. Every door latch in the ancestral parlor clicks shut simultaneously.
  - **Prompt (VI):** Căn phòng im phăng phắc chỉ còn tiếng gõ đều đặn từ sau mặt kính. Mọi chốt cửa trong gian phòng cổ đồng loạt sập xuống.
  - **[`call_exorcist_mirror`] Commission {exorcist} to consecrate the parlor** (*Mời {exorcist} đến trấn trạch và giải lễ gian phòng*) {Cost $1,400 USD}
    - w=100: By morning, {exorcist} removes the mirror safely and performs a formal memorial blessing. / Sáng hôm sau, {exorcist} tháo dỡ tấm gương an toàn và thực hiện lễ cầu siêu trang trọng. [Effects: Cash -$1,400 USD | -> Stage Node: s3_blessing]
  - **[`force_exit`] Force the balcony shutters open and leave immediately** (*Đẩy tung cửa ban công và rời khỏi nhà ngay lập tức*)
    - w=100: You escape into the street gasping for air, but recurring nightmares follow you home. / Bạn thoát ra đường thở dốc, nhưng những cơn ác mộng lặp đi lặp lại bám theo bạn về tận nhà. [-> Stage Node: s3_curse_warning]
  - **[`mutant_shatter_spirit`] Overwhelm the mirror resonance with Mutant willpower** (*Dùng ý chí Dị nhân áp chế hoàn toàn tà khí trong gương*) {Tag: mutant_power, Mutant Only}
    - w=100: Your aura fractures the spectral tether effortlessly. The parlor warms at once, leaving the estate completely free of anomalies. / Khí thế dị nhân của bạn cắt đứt sợi dây tâm linh dễ dàng. Gian phòng ấm trở lại ngay lập tức và vĩnh viễn thoát khỏi dị tượng. [Effects: Happiness +6, Stress -10 | Clear Haunted]
- **Stage 3 (`s3_blessing`):**
  - **Prompt (EN):** A museum appraiser confirms the antique jade heirloom discovered in the house carries genuine historical value, and the residence feels serene at last.
  - **Prompt (VI):** Chuyên gia giám định bảo tàng xác nhận ấn ngọc cổ trong ngôi nhà mang giá trị lịch sử cao, và không gian nhà cổ đã hoàn toàn thanh tịnh.
  - **[`auction_heirloom`] Sell the jade seal through a licensed auction house** (*Đấu giá ấn ngọc qua nhà đấu giá hợp pháp*)
    - w=100: Collectors bid briskly for the authentic heirloom, earning you a clean windfall while preserving family dignity. / Các nhà sưu tầm tranh mua cổ vật xác thực, mang về khoản tiền đáng kể trong sự tôn trọng dành cho gia tộc. [Effects: Happiness +10, Karma +4, Stress -10, Cash +$12,000 USD | Clear Haunted]
  - **[`donate_museum`] Donate the heirloom to the {city} History Museum** (*Hiến tặng cổ vật cho Bảo tàng Lịch sử {city}*)
    - w=100: Curators honor your family name on a permanent exhibition plaque, elevating both your Karma and public standing. / Bảo tàng khắc tên dòng họ bạn trên bảng vinh danh thường trực, nâng cao nhân phẩm và uy tín công chúng. [Effects: Happiness +12, Karma +15, Stress -12 | Clear Haunted | Popularity +8]
- **Stage 3 (`s3_curse_warning`):**
  - **Prompt (EN):** Days after leaving the ancestral house, mirrors around your own home fog up every evening at dusk.
  - **Prompt (VI):** Nhiều ngày sau khi rời nhà cổ, gương soi trong chính nhà bạn cứ đến chạng vạng lại phủ sương mờ.
  - **[`seek_therapy_blessing`] Donate to a local temple and seek calm rest** (*Công đức tại chùa/nhà thờ địa phương và nghỉ ngơi tĩnh tâm*) {Cost $600 USD}
    - w=100: After weeks of disciplined rest and quiet charity, the uneasy dreams finally subside. / Sau nhiều tuần nghỉ ngơi điều độ và làm việc thiện, những giấc mơ bất an cuối cùng cũng lắng xuống. [Effects: Karma +6, Stress -6, Cash -$600 USD]
  - **[`endure_alone`] Dismiss it as exhaustion and carry on** (*Cho rằng chỉ là kiệt sức và tiếp tục sinh hoạt bình thường*)
    - w=100: Sleepless nights take a steep toll, leaving you with lingering psychological strain and a two-year shadow of misfortune. / Những đêm mất ngủ bào mòn tinh thần nghiêm trọng, để lại tổn thương tâm lý và hai năm vận xui kéo dài. [Effects: Happiness -9, Health -5, Stress +15 | Injury: psychological_trauma | Curse 2y]

### 3. `para_mountain_lodge` — Cold Spot at the Rural Lodge / Điểm Lạnh Bất Thường Tại Nhà Nghỉ Núi
- **Source / Pool:** `src/data/encounterEvents.ts` · Rare Encounter (`paranormal`)
- **Ages:** 18–85 | **Conditions:** None | **Danger Cue:** `ghost`
- **Stages:** 3 (4 nodes, entry: `s1`)
- **Stage 1 (`s1`):**
  - **Prompt (EN):** A heavy storm strands your weekend retreat at an isolated wooden lodge near {landmark}. Around midnight, the padlocked cellar door begins rattling steadily despite zero wind inside.
  - **Prompt (VI):** Trận bão lớn khiến chuyến nghỉ cuối tuần của bạn bị mắc kẹt tại một nhà gỗ hẻo lánh gần {landmark}. Nửa đêm, cánh cửa hầm khóa chặt bỗng rung lắc đều đặn dù trong nhà không có gió.
  - **[`check_cellar`] Descend with a lantern to check the latch** (*Cầm đèn bão xuống kiểm tra chốt cửa hầm*) {Tag: high_health}
    - w=100: The padlock hangs ice-cold. Beyond the timber slats, a faint blue glow drifts beside an old mountaineer’s pack. / Ổ khóa sắt lạnh buốt. Qua khe gỗ, một vầng sáng xanh nhạt lập lòe cạnh chiếc ba lô leo núi cũ kỹ. [Effects: Stress +8 | -> Stage Node: s2_cellar]
  - **[`barricade_room`] Stay upstairs by the hearth and monitor the corridor** (*Ở lại tầng trên cạnh lò sưởi và quan sát hành lang*) {Tag: high_smarts}
    - w=100: A wet trail of bootprints appears across the pine floorboards leading toward the lodge guestbook. / Một hàng dấu giày ướt hiện ra trên sàn gỗ thông, dẫn thẳng về phía cuốn sổ lưu trú của nhà nghỉ. [Effects: Stress +7 | -> Stage Node: s2_guestbook]
  - **[`drive_storm`] Pack immediately and drive down the mountain road in the storm** (*Thu dọn đồ ngay và lái xe xuống núi giữa cơn bão*)
    - w=55: You white-knuckle the foggy hairpin bends and reach the highway safely before dawn, shaken but unharmed. / Bạn căng thẳng cầm lái qua những khúc cua mù sương và ra tới quốc lộ an toàn trước bình minh. [Effects: Happiness -2, Stress +10]
    - w=45: A fallen pine branch forces your car into a muddy ditch; your head strikes the window frame before rescue arrives. / Một cành thông gãy khiến xe trượt xuống rãnh bùn; đầu bạn va mạnh vào khung cửa trước khi đội cứu hộ tới. [Effects: Health -14, Stress +14, Cash -$950 USD | Injury: concussion]
- **Stage 2 (`s2_cellar`):**
  - **Prompt (EN):** Inside the cellar lies a decades-old mountaineer’s journal and silver compass beside a frost-covered wall. The air hums with quiet sorrow rather than malice.
  - **Prompt (VI):** Trong hầm là cuốn nhật ký leo núi hàng chục năm tuổi cùng chiếc la bàn bạc đặt bên bức tường đóng sương. Không khí mang cảm giác buồn bã hơn là ác ý.
  - **[`retrieve_journal`] Take the journal carefully to return it to the hiker’s family** (*Cẩn thận mang cuốn nhật ký về trao lại gia đình người leo núi*) {Tag: high_karma}
    - w=100: The blue glow fades gently as soon as you promise to bring their story home. / Vầng sáng xanh dịu đi và tan biến ngay khi bạn hứa sẽ đưa kỷ vật về với gia đình họ. [-> Stage Node: s3_closure]
  - **[`sell_compass`] Keep the silver compass and leave the journal behind** (*Giữ lại chiếc la bàn bạc và bỏ lại cuốn nhật ký*)
    - w=100: The cellar door slams shut behind you; frost bites your fingertips before you force the bolt open. / Cánh cửa hầm đóng sầm lại sau lưng; hơi lạnh buốt làm tê cóng tay trước khi bạn mở được chốt thoát ra. [Effects: Health -6, Karma -10, Stress +12, Cash +$1,600 USD | Curse 2y]
- **Stage 2 (`s2_guestbook`):**
  - **Prompt (EN):** The guestbook lies open to a 1984 page recording a missing surveyor whose body was never found near {landmark}. Beside the page sits a compass pointing north.
  - **Prompt (VI):** Cuốn sổ mở sẵn tại trang năm 1984 ghi nhận một kỹ sư trắc địa mất tích gần {landmark}. Cạnh trang sổ là chiếc la bàn chỉ thẳng hướng Bắc.
  - **[`notify_authorities`] Photograph the ledger and report the coordinates to {police}** (*Chụp lại sổ ghi chép và báo tọa độ cho {police}*) {Tag: high_smarts}
    - w=100: At daybreak, mountain rescue follows the ledger notes to recover the long-lost expedition pack. / Rạng sáng, đội cứu hộ núi lần theo ghi chú và tìm thấy hành trang của đoàn khảo sát mất tích năm xưa. [-> Stage Node: s3_closure]
  - **[`leave_quietly`] Close the book and leave at sunrise without getting involved** (*Đóng sổ lại và rời đi lúc bình minh không can dự*)
    - w=100: You return to {city} safely, though the memory of those wet bootprints lingers for weeks. / Bạn trở về {city} an toàn, nhưng ký ức về hàng dấu giày ướt còn ám ảnh nhiều tuần sau đó. [Effects: Stress +5]
- **Stage 3 (`s3_closure`):**
  - **Prompt (EN):** Weeks later, the mountaineer’s aging sister contacts you in tears after decades without closure, offering a grateful reward from the family trust.
  - **Prompt (VI):** Vài tuần sau, người em gái già yếu của nhà thám hiểm liên hệ với bạn trong nước mắt sau nhiều thập kỷ chờ đợi, ngỏ ý gửi khoản hậu tạ từ quỹ gia đình.
  - **[`accept_modest_reward`] Accept the gratitude reward respectfully** (*Trân trọng nhận khoản hậu tạ của gia đình*)
    - w=100: You receive a generous thank-you gift and quiet peace of mind knowing a decades-old mystery has finally been laid to rest. / Bạn nhận khoản hậu tạ trang trọng cùng cảm giác bình an khi giúp khép lại bí ẩn kéo dài nhiều thập kỷ. [Effects: Happiness +12, Karma +12, Stress -10, Cash +$6,500 USD]
  - **[`decline_for_memorial`] Decline the money and ask them to fund a trail safety marker** (*Từ chối tiền và đề nghị dùng để dựng biển cảnh báo an toàn đường núi*)
    - w=100: Local press praises your quiet integrity. The lodge owner reports the cold spot vanished completely the night the memorial was placed. / Báo chí địa phương ca ngợi tấm lòng tử tế của bạn. Chủ nhà nghỉ báo tin điểm lạnh kỳ lạ đã biến mất hoàn toàn từ đêm dựng bia tưởng niệm. [Effects: Happiness +14, Karma +18, Stress -12 | Popularity +6]

### 4. `para_abandoned_landmark` — The Sealed Lacquer Box / Chiếc Hộp Sơn Mài Niêm Phong
- **Source / Pool:** `src/data/encounterEvents.ts` · Rare Encounter (`paranormal`)
- **Ages:** 16–88 | **Conditions:** None | **Danger Cue:** `ghost`
- **Stages:** 3 (3 nodes, entry: `s1`)
- **Stage 1 (`s1`):**
  - **Prompt (EN):** At an estate clearance near {landmark}, an elderly vendor hands you an ornate black lacquer box bound with a faded vermilion seal for practically nothing, muttering that it refuses to stay sold.
  - **Prompt (VI):** Tại một phiên thanh lý đồ cổ gần {landmark}, một người bán hàng lớn tuổi để lại cho bạn chiếc hộp sơn mài đen dán bùa chu sa cũ với giá rất rẻ, lẩm bẩm rằng nó luôn quay về tay chủ cũ.
  - **[`buy_box`] Purchase the antique box out of curiosity** (*Mua chiếc hộp cổ vì tò mò*) {Cost $180 USD}
    - w=100: That very night, faint tapping rises from inside the lacquer box on your study desk. / Ngay đêm đó, tiếng gõ nhẹ vang lên từ bên trong chiếc hộp sơn mài đặt trên bàn làm việc của bạn. [Effects: Stress +7, Cash -$180 USD | -> Stage Node: s2_nightmares]
  - **[`inspect_seal`] Study the faded inscription before touching it** (*Đọc kỹ dòng chữ cổ trên niêm phong trước khi chạm vào*) {Tag: high_smarts}
    - w=75: You recognize classical containment script warning against breaking the seal and walk away wiser. / Bạn nhận ra nét chữ cổ cảnh báo không được phá niêm phong và chọn cách rời đi khôn ngoan. [Effects: Smarts +3, Karma +3]
    - w=25: The vendor presses the box into your bag anyway; by evening you find it resting inexplicably inside your hallway. / Người bán vẫn cố nhét nó vào túi; đến tối bạn kinh ngạc thấy chiếc hộp đã nằm sẵn ở hành lang nhà mình. [Effects: Stress +8 | -> Stage Node: s2_nightmares]
  - **[`decline_politely`] Decline politely and leave the market** (*Lịch sự từ chối và rời khỏi phiên chợ*)
    - w=100: You trust your instincts and leave the unsettling curio behind, enjoying a peaceful evening. / Bạn tin vào trực giác, bỏ lại món đồ kỳ lạ và tận hưởng một buổi tối bình yên. [Effects: Karma +2, Stress -3]
- **Stage 2 (`s2_nightmares`):**
  - **Prompt (EN):** For three consecutive nights, objects on your desk rearrange themselves into a neat circle around the lacquer box. The vermilion seal begins peeling on its own.
  - **Prompt (VI):** Suốt ba đêm liền, đồ đạc trên bàn tự sắp xếp thành vòng tròn quanh chiếc hộp sơn mài. Lá bùa chu sa bắt đầu tự bong mép.
  - **[`break_seal_open`] Break the vermilion seal and pry open the lid** (*Xé niêm phong chu sa và mở nắp hộp*)
    - w=100: Inside rests an antique gold ring worth thousands—accompanied by a freezing whisper that brushes past your ear. / Bên trong là chiếc nhẫn vàng cổ trị giá hàng nghìn đô la — đi kèm một lời thì thầm lạnh buốt lướt qua tai bạn. [-> Stage Node: s3_decision]
  - **[`deliver_monastery`] Deliver the sealed box to {exorcist} immediately** (*Mang chiếc hộp còn nguyên niêm phong giao cho {exorcist} ngay*) {Cost $500 USD}
    - w=100: {exorcist} locks the vessel inside a consecrated vault and praises your restraint. The nightmares cease immediately. / {exorcist} niêm cất chiếc hộp vào kho thờ tự và khen ngợi sự tỉnh táo của bạn. Ác mộng chấm dứt ngay trong đêm. [Effects: Happiness +5, Karma +10, Stress -10, Cash -$500 USD]
- **Stage 3 (`s3_decision`):**
  - **Prompt (EN):** The antique ring glints warmly under your desk lamp, yet the frost on your windowpane forms jagged streaks inward.
  - **Prompt (VI):** Chiếc nhẫn cổ lấp lánh dưới ánh đèn bàn, nhưng lớp sương giá trên cửa kính kết thành từng vệt sắc lạnh hướng vào trong.
  - **[`keep_cursed_ring`] Keep the gold ring and lock the empty box in a closet** (*Giữ chiếc nhẫn vàng và cất hộp rỗng vào tủ*)
    - w=100: You appraise the ring at {usd:9200}, but an ominous unease settles over your home. Something dormant has begun to wake. / Chiếc nhẫn được định giá {usd:9200}, nhưng cảm giác bất an lặng lẽ phủ lấy căn nhà. Một điều gì đó vừa bị đánh thức. [Effects: Karma -8, Stress +10, Cash +$9,200 USD | Flag: kept_cursed_antique | Schedule Arc: arc_cursed_antique (+1-3y)]
  - **[`donate_ring_bless`] Surrender both ring and box to {exorcist} for purification** (*Giao cả nhẫn lẫn hộp cho {exorcist} để hóa giải hoàn toàn*)
    - w=100: You refuse the tainted wealth. {exorcist} seals the relic safely, leaving you with clear conscience and calm sleep. / Bạn từ chối món tài sản bất minh. {exorcist} phong ấn cổ vật an toàn, trả lại cho bạn giấc ngủ yên bình và tâm thế nhẹ nhõm. [Effects: Happiness +8, Karma +14, Stress -12]

### 5. `rob_alley_mugging` — Late-Night Armed Mugging / Vụ Cướp Có Vũ Khí Đêm Khuya
- **Source / Pool:** `src/data/encounterEvents.ts` · Rare Encounter (`robbery`)
- **Ages:** 16–88 | **Conditions:** None | **Danger Cue:** `crime`
- **Stages:** 3 (5 nodes, entry: `s1`)
- **Stage 1 (`s1`):**
  - **Prompt (EN):** Walking back through a dimly lit shortcut in {district} at 11:40 PM, a masked figure steps out from behind a parked van brandishing a switchblade and demands your wallet and phone.
  - **Prompt (VI):** Trên đường đi bộ qua con hẻm thiếu sáng ở {district} lúc 23 giờ 40, một kẻ bịt mặt bước ra từ sau chiếc xe tải nhỏ, giơ dao bấm yêu cầu bạn giao ví và điện thoại.
  - **[`hand_over_calmly`] Keep your hands visible and hand over your wallet** (*Giơ tay chậm rãi và giao ví tiền để tránh đổ máu*)
    - w=70: The mugger snatches your cash and sprints toward the avenue. You report the incident to {police} unharmed. / Tên cướp giật lấy tiền mặt rồi chạy mất ra đại lộ. Bạn trình báo {police} mà không bị thương tích. [Effects: Happiness -6, Stress +10, Cash -$650 USD]
    - w=30: The mugger pockets the cash, then notices your watch and steps closer aggressively. / Tên cướp nhét tiền vào túi, nhưng liếc thấy chiếc đồng hồ của bạn và bước áp sát đầy đe dọa. [Effects: Stress +12, Cash -$650 USD | -> Stage Node: s2_standoff]
  - **[`martial_counter`] Deflect the blade wrist with disciplined Martial Arts** (*Áp dụng thế võ khóa cổ tay tước dao*) {Tag: martial_arts}
    - w=45: You pivot cleanly outside the knife arc, trapping the attacker’s wrist and forcing the switchblade to clatter onto the asphalt. / Bạn né gọn khỏi đường dao, khóa chặt cổ tay kẻ tấn công khiến con dao bấm văng xuống mặt đường. [-> Stage Node: s2_disarmed]
    - w=55: The attacker jerks backward and lunges wildly—closing the gap faster than expected. / Kẻ cướp giật lùi rồi lao tới đâm loạn xạ nhanh hơn dự tính. [Effects: Health -10, Stress +12 | -> Stage Node: s2_standoff]
  - **[`sprint_away`] Toss a decoy coin pouch and sprint toward the main avenue** (*Ném vật đánh lạc hướng rồi chạy thẳng ra trục đường lớn*) {Tag: high_health}
    - w=60: You burst into a full sprint toward a lit convenience store; the mugger curses and abandons the chase. / Bạn tăng tốc chạy thẳng tới cửa hàng tiện lợi sáng đèn; kẻ cướp chửi thề rồi bỏ cuộc. [Effects: Happiness +4, Stress +6 | Schedule Arc: arc_robber_revenge (+1-4y)]
    - w=40: Your foot slips on wet pavement; the mugger catches up to you halfway down the alley. / Bạn trượt chân trên mặt đường ướt; kẻ cướp đuổi kịp ngay giữa con hẻm. [Effects: Health -6, Stress +12 | -> Stage Node: s2_standoff]
  - **[`mutant_intimidate`] Flare your Mutant eyes and bend the streetlamp pole** (*Khởi phát dị năng làm cong trụ đèn đường để thị uy*) {Tag: mutant_power, Mutant Only}
    - w=100: The iron lamp post groans and warps with a metallic snap. The mugger drops the blade and bolts down the street in sheer terror. / Trụ đèn sắt vặn xoắn phát ra tiếng kêu rợn người. Tên cướp đánh rơi con dao và bỏ chạy tán loạn trong hoảng sợ. [Effects: Happiness +8, Stress -6]
- **Stage 2 (`s2_standoff`):**
  - **Prompt (EN):** Cornered beside the brick wall, the mugger lunges forward with the switchblade raised. You have a split second to react.
  - **Prompt (VI):** Bị dồn sát bức tường gạch, tên cướp lao tới với con dao giơ cao. Bạn chỉ còn đúng một tích tắc để phản ứng.
  - **[`use_weapon_force`] Use concealed self-defense weapon with lethal force** (*Dùng vũ khí phòng thân phản đòn ở mức sát thương cao*) {Tag: owned_weapon}
    - w=70: You neutralize the attacker immediately and call an ambulance, but {police} detain you for formal legal review over excessive force. / Bạn hạ gục kẻ tấn công ngay lập tức và gọi cấp cứu, nhưng {police} tạm giữ bạn để điều tra pháp lý về mức độ phòng vệ. [-> Stage Node: s3_legal_aftermath]
    - w=30: During the chaotic grapple, the blade slices deep across your ribs before bystanders intervene. / Trong lúc giằng co hỗn loạn, lưỡi dao rạch sâu vào mạn sườn bạn trước khi người đi đường kịp can thiệp. [Effects: Health -20, Stress +18 | -> Stage Node: s3_hospital_recovery | Injury: stab_wound]
  - **[`shield_vital_organs`] Tuck your chin, deflect the strike, and shout for witnesses** (*Che chắn vùng hiểm, gạt đòn và tri hô người xung quanh*) {Tag: high_health}
    - w=55: Two late-shift delivery riders rush into the alley at your shout, sending the mugger fleeing empty-handed. / Hai tài xế giao hàng ca đêm lao vào hẻm theo tiếng tri hô của bạn, khiến tên cướp bỏ chạy tay trắng. [Effects: Happiness +5, Health -5, Stress +8 | Schedule Arc: arc_robber_revenge (+1-3y)]
    - w=45: You absorb a painful blow to the ribs and a shallow cut before headlights sweep into the alley. / Bạn chịu một cú đấm mạnh vào sườn cùng vết rách trước khi ánh đèn ô tô rọi thẳng vào hẻm. [Effects: Health -16, Stress +15, Cash -$400 USD | -> Stage Node: s3_hospital_recovery | Injury: stab_wound]
- **Stage 2 (`s2_disarmed`):**
  - **Prompt (EN):** The mugger stumbles onto one knee, disarmed and breathless. Sirens are faint in the distance, while a passing pedestrian records on a phone.
  - **Prompt (VI):** Tên cướp khuỵu một gối xuống đất, mất vũ khí và thở dốc. Tiếng còi cảnh sát còn ở xa trong khi một người qua đường đang quay video.
  - **[`pin_for_police`] Hold the attacker safely in a lock until {police} arrive** (*Khống chế an toàn cho tới khi {police} có mặt*) {Tag: martial_arts}
    - w=100: Officers arrest a suspect wanted for six prior robberies in {city}. You receive a civic commendation and a crime-stopper reward. / Cảnh sát bắt giữ nghi phạm đang bị truy nã vì sáu vụ cướp trước đó tại {city}. Bạn nhận giấy khen công dân và khoản thưởng tố giác tội phạm. [Effects: Happiness +12, Karma +10, Stress -6, Cash +$2,500 USD | Popularity +6]
  - **[`let_flee`] Kick the knife into the storm drain and let them run** (*Đá con dao xuống cống và để kẻ đó bỏ chạy*)
    - w=100: The mugger scrambles away glaring back over one shoulder. You walk home intact, though they clearly remember your face. / Tên cướp lồm cồm bỏ chạy nhưng vẫn ngoái nhìn đầy hậm hực. Bạn về nhà an toàn nhưng kẻ đó đã ghi nhớ khuôn mặt bạn. [Effects: Happiness +4, Stress +4 | Schedule Arc: arc_robber_revenge (+1-4y)]
- **Stage 3 (`s3_legal_aftermath`):**
  - **Prompt (EN):** Prosecutors review security footage from the alley. Because lethal force was used with an unregistered item, the district office prepares charges.
  - **Prompt (VI):** Viện kiểm sát rà soát camera an ninh trong hẻm. Do mức độ sát thương cao bằng công cụ tự chế, cơ quan công tố lập hồ sơ khởi tố.
  - **[`face_court_defense`] Present full self-defense evidence before the court** (*Trình bày đầy đủ chứng cứ phòng vệ chính đáng trước tòa*)
    - w=100: You are summoned to stand trial to establish legitimate self-defense before a judge. / Bạn được triệu tập ra tòa để chứng minh hành vi phòng vệ chính đáng trước hội đồng xét xử. [Trial (moderate, $6,500 USD, 3y)]
- **Stage 3 (`s3_hospital_recovery`):**
  - **Prompt (EN):** Paramedics stabilize your wound at the emergency room. The attending physician advises follow-up surgery and careful rehabilitation.
  - **Prompt (VI):** Nhân viên cấp cứu xử lý vết thương tại bệnh viện. Bác sĩ trực khuyến cáo cần tiếp tục điều trị chuyên sâu để hồi phục hoàn toàn.
  - **[`sign_discharge`] File the police report and focus on recovery** (*Hoàn tất biên bản công an và tập trung dưỡng thương*)
    - w=100: You survive the mugging with a documented stab wound that requires hospital follow-up in Health & Mind. / Bạn sống sót sau vụ cướp nhưng mang vết thương do dao đâm cần tiếp tục điều trị tại mục Sức khỏe & Tinh thần. [Effects: Happiness -6, Cash -$850 USD]

### 6. `rob_carjacking` — Intersection Carjacking Ambush / Phục Kích Cướp Xe Tại Ngã Tư
- **Source / Pool:** `src/data/encounterEvents.ts` · Rare Encounter (`robbery`)
- **Ages:** 18–85 | **Conditions:** Luxury Vehicle | **Danger Cue:** `crime`
- **Stages:** 3 (5 nodes, entry: `s1`)
- **Stage 1 (`s1`):**
  - **Prompt (EN):** Stopped at a deserted red light in {city}, a matte-black sedan swerves diagonally across your bumper. Two hooded men leap out yanking at your locked driver’s door.
  - **Prompt (VI):** Đang dừng đèn đỏ tại một ngã tư vắng ở {city}, một chiếc sedan đen lao cắt chéo đầu xe bạn. Hai gã trùm mũ nhảy xuống giật mạnh cửa ghế lái.
  - **[`reverse_escape`] Shift into reverse and execute a sharp J-turn escape** (*Cài số lùi và đánh lái gắt thoát khỏi vòng vây*) {Tag: high_smarts}
    - w=68: Your tires screech cleanly across the tarmac, clipping their fender as you accelerate toward a staffed highway tollbooth. / Lốp xe rít mạnh trên mặt đường, sượt qua cản xe chúng trước khi bạn tăng tốc thẳng về trạm thu phí có nhân viên trực. [Effects: Happiness +6, Stress +10, Cash -$900 USD]
    - w=32: A concrete median blocks your reverse path; one attacker smashes the side window with a tire iron. / Dải phân cách bê tông chặn đường lùi; một tên vung tuýp sắt đập vỡ kính bên ghế lái. [Effects: Health -8, Stress +14 | -> Stage Node: s2_broken_window]
  - **[`surrender_keys`] Unlock the door calmly and step away with hands raised** (*Mở khóa bình tĩnh và bước ra xa với hai tay giơ cao*)
    - w=100: They speed off in your vehicle, leaving you shaken on the curb. GPS tracking lets {police} locate it hours later. / Chúng phóng xe bạn đi mất, để bạn đứng bàng hoàng bên vệ đường. Định vị GPS giúp {police} tìm thấy xe vài giờ sau đó. [-> Stage Node: s2_insurance_claim]
  - **[`step_out_fight`] Kick the door open into the nearest attacker and fight** (*Đạp tung cửa xe hất văng kẻ gần nhất rồi giao chiến*) {Tag: martial_arts}
    - w=50: The heavy door sends the first carjacker reeling; you disarm his partner with a clean elbow strike as oncoming headlights blare. / Cánh cửa nặng hất văng tên đầu tiên; bạn khóa tay hạ gục đồng bọn đúng lúc đèn pha nhiều xe phía sau rọi tới. [-> Stage Node: s3_heroic_arrest]
    - w=50: The second attacker swings a blunt iron bar across your ribs before both men scramble back into their sedan. / Tên thứ hai vung thanh sắt đánh trúng mạn sườn bạn trước khi cả hai tháo chạy về xe của chúng. [Effects: Health -16, Stress +16 | -> Stage Node: s3_recovery_car | Injury: fractured_ribs]
- **Stage 2 (`s2_broken_window`):**
  - **Prompt (EN):** Shattered safety glass sprays across your lap as an arm reaches inside for the steering wheel.
  - **Prompt (VI):** Kính vỡ văng đầy lên đùi bạn khi cánh tay kẻ cướp thò vào giằng vô lăng.
  - **[`floor_accelerator`] Floor the accelerator and push past their bumper** (*Đạp lút chân ga húc văng đầu xe chặn đường*)
    - w=100: The torque forces a narrow gap past their hood; you tear away with scratched paintwork and ringing ears. / Lực kéo mạnh mở ra khe hở sát mũi xe chúng; bạn thoát thân với thân xe trầy xước và đôi tai ù đặc. [Effects: Health -4, Stress +12, Cash -$2,400 USD]
  - **[`exit_and_comply`] Unbuckle and surrender the vehicle to avoid fatal injury** (*Tháo dây an toàn và nhường xe để bảo toàn tính mạng*)
    - w=100: You step out onto the curb bruised by shattered glass while they speed into the night. / Bạn bước xuống lề đường với vài vết xước kính trong khi chúng lao xe vào màn đêm. [Effects: Health -6, Stress +10 | -> Stage Node: s2_insurance_claim]
- **Stage 2 (`s2_insurance_claim`):**
  - **Prompt (EN):** {police} recover your vehicle stripped of electronics on the outskirts of {city}. Your insurer reviews the deductible and dashcam footage.
  - **Prompt (VI):** {police} tìm thấy xe bạn bị tháo trộm thiết bị ở vùng ven {city}. Công ty bảo hiểm xem xét mức khấu trừ và camera hành trình.
  - **[`file_comprehensive`] Submit full dashcam evidence and pay repair deductible** (*Nộp toàn bộ video camera hành trình và đóng phí khấu trừ sửa xe*)
    - w=100: Insurance covers the restoration after your deductible, and your dashcam helps detectives identify the carjacking crew. / Bảo hiểm chi trả phần lớn chi phí phục hồi sau mức khấu trừ, và camera hành trình giúp cảnh sát truy vết băng cướp. [Effects: Karma +4, Stress -4, Cash -$3,200 USD]
- **Stage 3 (`s3_heroic_arrest`):**
  - **Prompt (EN):** Passing motorists assist until patrol cruisers seal off the intersection. Local reporters arrive at the scene.
  - **Prompt (VI):** Người đi đường hỗ trợ giữ hiện trường cho tới khi xe tuần tra phong tỏa ngã tư. Phóng viên địa phương có mặt ghi nhận.
  - **[`give_calm_statement`] Give a measured witness statement to {police}** (*Cung cấp lời khai điềm tĩnh cho {police}*)
    - w=100: Detectives dismantle a regional luxury-car theft ring thanks to your intervention, earning you a public safety commendation and reward. / Cảnh sát triệt phá cả đường dây trộm siêu xe nhờ sự can thiệp của bạn, trao thưởng và tuyên dương trước công chúng. [Effects: Happiness +12, Karma +8, Stress -6, Cash +$4,500 USD | Popularity +7]
- **Stage 3 (`s3_recovery_car`):**
  - **Prompt (EN):** You kept your vehicle, but sharp pain shoots across your chest with every breath as paramedics wrap your torso.
  - **Prompt (VI):** Bạn giữ lại được chiếc xe, nhưng cơn đau nhói lan khắp lồng ngực mỗi nhịp thở khi nhân viên y tế băng cố định sườn.
  - **[`follow_medical_orders`] Accept emergency stabilization and arrange hospital follow-up** (*Tiếp nhận sơ cứu và hẹn lịch điều trị bệnh viện*)
    - w=100: Doctors confirm fractured ribs; you will need proper hospital treatment in Health & Mind to restore full vitality. / Bác sĩ xác nhận rạn xương sườn; bạn cần điều trị tại mục Sức khỏe & Tinh thần để phục hồi hoàn toàn. [Effects: Happiness -6, Cash -$1,100 USD]

### 7. `rob_midnight_invasion` — Midnight Home Invasion / Đột Nhập Nhà Riêng Lúc Nửa Đêm
- **Source / Pool:** `src/data/encounterEvents.ts` · Rare Encounter (`robbery`)
- **Ages:** 18–90 | **Conditions:** Owned or Rented Home | **Danger Cue:** `crime`
- **Stages:** 3 (5 nodes, entry: `s1`)
- **Stage 1 (`s1`):**
  - **Prompt (EN):** At 2:18 AM inside {property}, the sharp crack of a pried ground-floor window wakes you instantly. Heavy boots cross the kitchen tile while {family} sleeps down the hall.
  - **Prompt (VI):** Lúc 2 giờ 18 phút sáng tại {property}, tiếng cạy cửa kính tầng trệt làm bạn tỉnh giấc ngay lập tức. Tiếng bước chân nặng nề vang trên sàn bếp trong khi {family} đang ngủ ở cuối hành lang.
  - **[`trigger_alarm_lockdown`] Trigger silent panic alarm and barricade the bedroom corridor** (*Kích hoạt báo động im lặng và chốt chặn hành lang phòng ngủ*) {Tag: high_security}
    - w=65: Reinforced smart-locks engage automatically as silent dispatch alerts {police} to your exact address. / Hệ thống khóa gia cố tự động đóng chốt khi tín hiệu khẩn im lặng báo chính xác địa chỉ tới {police}. [-> Stage Node: s2_lockdown]
    - w=35: The intruder cuts the main breaker box, plunging the corridor into pitch darkness as footsteps climb the stairs. / Kẻ đột nhập ngắt cầu dao tổng, khiến cả hành lang chìm trong bóng tối khi tiếng bước chân bắt đầu lên cầu thang. [Effects: Stress +14 | -> Stage Node: s2_stairs_confront]
  - **[`confront_at_stairs`] Intercept the intruder silently at the top of the staircase** (*Chặn đầu kẻ đột nhập ngay đầu cầu thang*) {Tag: martial_arts}
    - w=52: Using the height advantage, you catch the masked burglar off balance before they reach the bedrooms. / Tận dụng lợi thế độ cao cầu thang, bạn tung đòn bất ngờ khiến kẻ trộm mất thăng bằng trước khi hắn tiếp cận phòng ngủ. [-> Stage Node: s2_subdue_intruder]
    - w=48: A second accomplice appears behind the first, swinging a heavy flashlight toward your temple. / Một tên đồng bọn bất ngờ xuất hiện phía sau, vung chiếc đèn pin kim loại nặng về phía thái dương bạn. [Effects: Health -14, Stress +16 | -> Stage Node: s2_stairs_confront | Injury: concussion]
  - **[`arm_yourself`] Retrieve self-defense weapon and issue a stern warning** (*Lấy vũ khí phòng thân và phát cảnh báo đanh thép*) {Tag: owned_weapon}
    - w=65: Hearing the unmistakable metallic click from the dark landing, the intruders bolt back through the kitchen window. / Nghe tiếng lên cò dứt khoát từ chiếu nghỉ tối om, những kẻ đột nhập lập tức tháo chạy ngược ra cửa bếp. [Effects: Happiness +6, Stress +8]
    - w=35: One intruder charges blindly up the stairs despite your warning, forcing a split-second life-or-death decision. / Một tên liều lĩnh lao thẳng lên cầu thang bất chấp cảnh báo, buộc bạn quyết định trong tích tắc. [-> Stage Node: s2_lethal_choice]
- **Stage 2 (`s2_lockdown`):**
  - **Prompt (EN):** From behind the reinforced upstairs door, you hear frantic prying downstairs followed by approaching red-and-blue sirens outside.
  - **Prompt (VI):** Từ sau cánh cửa gia cố trên lầu, bạn nghe tiếng lục lọi vội vã ở tầng dưới rồi tiếng còi xe cảnh sát vang lên ngay trước cổng.
  - **[`stay_put_until_clear`] Keep {family} calm until officers announce all clear** (*Giữ bình tĩnh cho {family} cho tới khi cảnh sát báo an toàn*)
    - w=100: {police} arrest the burglars on the lawn before a single heirloom is taken. Your calm leadership deepens family trust. / {police} bắt gọn nhóm đột nhập ngay ngoài sân trước khi chúng kịp lấy đi món đồ nào. Sự bình tĩnh của bạn khiến gia đình thêm gắn kết. [Effects: Happiness +10, Karma +6, Stress -8]
- **Stage 2 (`s2_stairs_confront`):**
  - **Prompt (EN):** An armed burglar reaches the upper hallway demanding the safe combination and household valuables.
  - **Prompt (VI):** Một tên trộm có vũ khí bước lên hành lang tầng trên, uy hiếp đòi mật khẩu két sắt và toàn bộ tiền mặt trong nhà.
  - **[`comply_protect_family`] Surrender household cash to guarantee {family} stays unharmed** (*Giao tiền mặt để bảo đảm {family} tuyệt đối an toàn*)
    - w=100: They sweep up cash and jewelry worth {usd:4200} and flee into the night. Everyone is shaken, yet completely uninjured. / Chúng vét số tiền mặt và trang sức trị giá {usd:4200} rồi tẩu thoát. Mọi người đều hoảng sợ nhưng hoàn toàn bình an vô sự. [Effects: Happiness -10, Stress +16, Cash -$4,200 USD | Injury: psychological_trauma]
  - **[`tackle_down_stairs`] Drive your shoulder forward to knock them down the stairs** (*Lao vai húc mạnh đẩy kẻ xâm nhập ngã xuống cầu thang*) {Tag: high_health}
    - w=60: The intruder tumbles down the stairwell and drops his crowbar, fleeing limping into the street while neighbors call {police}. / Tên trộm lăn xuống cầu thang đánh rơi xà beng rồi khập khiễng tháo chạy ra đường khi hàng xóm gọi {police}. [Effects: Happiness +6, Health -6, Stress +10]
    - w=40: A violent scuffle erupts; you suffer a deep stab wound before the intruder panics and runs. / Cuộc giằng co dữ dội nổ ra; bạn bị đâm trọng thương trước khi kẻ đột nhập hoảng loạn bỏ chạy. [Effects: Health -24, Stress +20, Cash -$1,500 USD | Injury: stab_wound]
- **Stage 2 (`s2_subdue_intruder`):**
  - **Prompt (EN):** The burglar lies winded at the base of the stairs while {family} dials emergency dispatch from upstairs.
  - **Prompt (VI):** Tên đột nhập nằm bất động ở chân cầu thang trong khi {family} gọi đường dây nóng cảnh sát từ trên lầu.
  - **[`hold_for_officers`] Maintain safe distance and hold the exit until {police} arrive** (*Giữ khoảng cách an toàn và chặn lối ra chờ {police}*)
    - w=100: Officers take the intruder into custody without further injury. Neighbors and family commend your composed courage. / Cảnh sát áp giải kẻ xâm nhập mà không có thêm thương tích. Gia đình và hàng xóm hết lời khen ngợi bản lĩnh điềm tĩnh của bạn. [Effects: Happiness +12, Karma +8, Stress -6 | Popularity +5]
- **Stage 2 (`s2_lethal_choice`):**
  - **Prompt (EN):** The intruder closes within two paces in the dark corridor, raising a metal crowbar overhead.
  - **Prompt (VI):** Kẻ xâm nhập áp sát chỉ còn cách hai bước chân trong hành lang tối, giơ cao thanh xà beng sắt.
  - **[`fire_defensively`] Neutralize the threat immediately to protect the household** (*Triệt hạ mối đe dọa ngay lập tức để bảo vệ gia đình*)
    - w=100: The household is saved, but because the weapon was unlicensed, prosecutors open a formal self-defense homicide inquiry. / Gia đình bạn được bảo vệ nguyên vẹn, nhưng do vũ khí chưa đăng ký, cơ quan công tố mở phiên xét xử thẩm định phòng vệ chính đáng. [Effects: Stress +18 | Trial (moderate, $9,000 USD, 4y)]
  - **[`mutant_instant_neutralize`] Knock both intruders unconscious with a silent kinetic pulse** (*Đánh ngất cả hai kẻ xâm nhập bằng xung chấn dị năng im lặng*) {Tag: mutant_power, Mutant Only}
    - w=100: A focused tremor slams both intruders into the hallway wall without waking a soul. You deposit them outside the gate for patrol officers. / Một luồng xung chấn tập trung quật ngất cả hai tên mà không làm ai thức giấc. Bạn ném chúng ra trước cổng để cảnh sát tuần tra xử lý. [Effects: Happiness +10, Stress -10]

### 8. `rob_atm_ambush` — Parking Garage Cash Ambush / Bị Theo Dõi & Chặn Cướp Tại Hầm Xe
- **Source / Pool:** `src/data/encounterEvents.ts` · Rare Encounter (`robbery`)
- **Ages:** 18–85 | **Conditions:** Cash >= $8,000 USD | **Danger Cue:** `crime`
- **Stages:** 3 (3 nodes, entry: `s1`)
- **Stage 1 (`s1`):**
  - **Prompt (EN):** After withdrawing a substantial cash envelope from a bank branch in {city}, you notice two men in matching windbreakers splitting up to flank you inside the underground parking garage.
  - **Prompt (VI):** Sau khi rút phong bì tiền mặt lớn tại ngân hàng ở {city}, bạn nhận ra hai gã mặc áo khoác giống nhau đang tách ra kẹp chặt lối đi trong hầm gửi xe.
  - **[`duck_security_booth`] Change direction calmly toward the staffed security booth** (*Điềm tĩnh đổi hướng đi thẳng về phía chốt bảo vệ có camera*) {Tag: high_smarts}
    - w=70: Spotting the security guard stepping out at your signal, the pair abort their approach and slip up the stairwell. / Thấy bảo vệ bước ra theo tín hiệu của bạn, hai gã lập tức hủy kế hoạch và rút nhanh lên cầu thang bộ. [Effects: Happiness +5, Smarts +2, Stress +4]
    - w=30: The booth is momentarily unattended; both men step out from behind a concrete pillar blocking the elevator lobby. / Chốt bảo vệ tạm thời trống người; cả hai bước ra từ sau cột bê tông chắn lối vào thang máy. [Effects: Stress +10 | -> Stage Node: s2_garage_corner]
  - **[`sprint_vehicle`] Trigger your panic keyfob alarm and bolt for the exit ramp** (*Bấm còi báo động khẩn và chạy vọt lên dốc thoát hiểm*) {Tag: high_health}
    - w=100: Ear-splitting horn blasts echo across the concrete deck, drawing eyes while one assailant lunges to cut you off. / Tiếng còi báo động vang dội khắp hầm bê tông thu hút sự chú ý, nhưng một tên vẫn lao tới chặn đầu bạn. [-> Stage Node: s2_garage_corner]
- **Stage 2 (`s2_garage_corner`):**
  - **Prompt (EN):** One robber grabs your coat lapel demanding the bank envelope while the second keeps watch near the exit lane.
  - **Prompt (VI):** Một tên túm cổ áo bạn đòi phong bì ngân hàng trong khi tên còn lại canh chừng lối ra.
  - **[`throw_decoy_envelope`] Toss a fake receipt envelope far away and sprint opposite** (*Ném phong bì biên lai giả ra xa rồi chạy hướng ngược lại*) {Tag: high_smarts}
    - w=72: Both robbers dive for the decoy packet as you sprint up the ramp into broad daylight with your real cash intact. / Cả hai lao về phía phong bì giả đúng lúc bạn chạy thoát lên mặt đường sáng đèn cùng số tiền nguyên vẹn. [Effects: Happiness +8, Stress +5]
    - w=28: The lookout catches on immediately and shoves you hard against a parked hood, cracking your head against the metal. / Tên canh chừng nhận ra ngay và xô mạnh khiến đầu bạn đập vào nắp ca-pô xe bên cạnh. [Effects: Health -14, Stress +16, Cash -$3,500 USD | -> Stage Node: s3_aftermath | Injury: concussion]
  - **[`surrender_envelope`] Release the cash envelope immediately to avoid injury** (*Giao ngay phong bì tiền mặt để tránh thương tích*)
    - w=100: They snatch {usd:3500} and speed away on a stolen motorbike. Garage cameras capture their jacket markings for {police}. / Chúng giật mất {usd:3500} rồi phóng xe máy trốn thoát. Camera tầng hầm ghi lại đặc điểm nhận dạng cho {police}. [Effects: Happiness -8, Stress +12, Cash -$3,500 USD]
  - **[`martial_takedown`] Break the lapel grip with a clean Martial Arts hip throw** (*Phá thế túm áo bằng đòn quật hông võ thuật*) {Tag: martial_arts}
    - w=58: The lead mugger hits the concrete breathless; his partner panics and flees as garage security rushes over. / Tên cầm đầu ngã mạnh xuống nền bê tông tắt thở tạm thời; đồng bọn hoảng sợ bỏ chạy khi bảo vệ chạy tới. [Effects: Happiness +10, Karma +6, Stress -4 | -> Stage Node: s3_aftermath]
    - w=42: The second robber blindsides you from the flank before escaping with part of the cash. / Tên thứ hai đánh úp từ bên hông trước khi tẩu thoát cùng một phần số tiền. [Effects: Health -15, Stress +15, Cash -$2,200 USD | -> Stage Node: s3_aftermath | Injury: fractured_ribs]
- **Stage 3 (`s3_aftermath`):**
  - **Prompt (EN):** Garage security seals the barrier gate while {police} detectives review CCTV clips of the ambush.
  - **Prompt (VI):** Bảo vệ tòa nhà hạ barie phong tỏa lối ra khi điều tra viên {police} trích xuất camera vụ phục kích.
  - **[`press_charges`] Sign a formal witness affidavit to prosecute the gang** (*Ký biên bản nhân chứng để truy tố băng nhóm cướp giật*)
    - w=100: Your detailed testimony helps {police} track down a recurring bank-following ring operating across {city}. / Lời khai chi tiết của bạn giúp {police} triệt phá băng nhóm chuyên theo dõi khách rút tiền ngân hàng tại {city}. [Effects: Happiness +4, Karma +8]

### 9. `rob_estate_heist` — Organized Residence Heist / Vụ Đột Nhập Có Tổ Chức Vào Tư Gia
- **Source / Pool:** `src/data/encounterEvents.ts` · Rare Encounter (`robbery`)
- **Ages:** 22–92 | **Conditions:** Owned Property; Cash >= $50,000 USD | **Danger Cue:** `crime`
- **Stages:** 3 (4 nodes, entry: `s1`)
- **Stage 1 (`s1`):**
  - **Prompt (EN):** Late on a rainy Thursday at {property}, your phone alerts you that perimeter cameras went offline simultaneously. Through the study window, a white utility van idles silently by the garden gate.
  - **Prompt (VI):** Tối thứ Năm mưa lớn tại {property}, điện thoại báo toàn bộ camera vòng ngoài đồng loạt mất tín hiệu. Qua cửa sổ phòng làm việc, một chiếc xe tải trắng đang đỗ im lìm bên cổng vườn.
  - **[`panic_room_dispatch`] Retreat to the fortified safe room and contact tactical {police}** (*Rút vào phòng an toàn gia cố và gọi lực lượng phản ứng nhanh {police}*) {Tag: high_security}
    - w=75: Backup cellular uplink bypasses their jammer; armed tactical units arrive within four minutes. / Đường truyền di động dự phòng vượt qua thiết bị phá sóng; cảnh sát cơ động có mặt chỉ sau bốn phút. [-> Stage Node: s2_siege_resolved]
    - w=25: Before the safe-room bolt engages, three masked professionals step into the study armed with suppressed pistols. / Trước khi chốt phòng an toàn kịp khóa, ba kẻ bịt mặt chuyên nghiệp bước vào phòng làm việc cùng vũ khí giảm thanh. [Effects: Stress +18 | -> Stage Node: s2_vault_standoff]
  - **[`negotiate_calmly`] Step into the foyer calmly to buy time while discreetly alerting neighbors** (*Bình tĩnh bước ra sảnh câu giờ trong lúc gửi tín hiệu cầu cứu ngầm*) {Tag: high_smarts}
    - w=100: The crew leader eyes your calm demeanor warily and orders you toward the wall safe. / Tên cầm đầu quan sát thái độ điềm tĩnh của bạn đầy cảnh giác rồi ra lệnh dẫn tới két tường. [-> Stage Node: s2_vault_standoff]
  - **[`god_vaporize_threat`] Freeze time in the hallway and disarm the entire crew** (*Ngưng đọng không gian hành lang và tước vũ khí toàn bộ nhóm trộm*) {Tag: god_power, God Only}
    - w=100: Reality stills for three heartbeats. When motion resumes, the crew finds themselves neatly bound beside their van as patrol lights turn the corner. / Thực tại ngừng trôi trong ba nhịp tim. Khi thời gian tiếp tục, cả băng cướp kinh hoàng thấy mình đã bị trói gọn bên xe đúng lúc xe tuần tra rẽ vào phố. [Effects: Happiness +10, Stress -15]
- **Stage 2 (`s2_siege_resolved`):**
  - **Prompt (EN):** Red-and-blue floodlights sweep the courtyard as officers surround the utility van. The crew drops their tools and surrenders without firing a shot.
  - **Prompt (VI):** Đèn pha cảnh sát quét khắp sân vườn khi lực lượng chức năng bao vây chiếc xe tải. Nhóm đột nhập buông dụng cụ đầu hàng không nổ một phát súng.
  - **[`upgrade_security_praise`] Thank the responding officers and reinforce perimeter sensors** (*Cảm ơn lực lượng chức năng và nâng cấp cảm biến vòng ngoài*) {Cost $2,500 USD}
    - w=100: Your home and assets remain completely untouched, and your estate security protocols become virtually impenetrable. / Tài sản và tư gia được bảo toàn nguyên vẹn, đồng thời hệ thống an ninh của bạn được củng cố vững chắc. [Effects: Happiness +10, Stress -10, Cash -$2,500 USD]
- **Stage 2 (`s2_vault_standoff`):**
  - **Prompt (EN):** The crew leader holds a suppressed pistol steady at your chest, demanding {usd:18000} in liquid reserves from the study safe within thirty seconds.
  - **Prompt (VI):** Tên cầm đầu chĩa khẩu súng gắn giảm thanh vào ngực bạn, yêu cầu mở két sắt giao {usd:18000} tiền mặt dự trữ trong vòng ba mươi giây.
  - **[`open_safe_comply`] Open the safe without sudden movements to preserve everyone’s life** (*Mở két chậm rãi, không manh động để bảo toàn tính mạng*)
    - w=100: They empty {usd:18000} into a duffel bag and vanish into the rain. You survive physically intact, though shaken by the precision of the raid. / Chúng gom {usd:18000} vào túi vải rồi biến mất trong màn mưa. Bạn thoát nạn nguyên vẹn nhưng chịu cú sốc tinh thần nặng nề. [Effects: Happiness -12, Stress +18, Cash -$18,000 USD | Injury: psychological_trauma]
  - **[`fight_gunman`] Deflect the barrel and counterattack at point-blank range** (*Gạt nòng súng và phản công ở cự ly gần*) {Tag: martial_arts}
    - w=42: You wrench the pistol clear as the shot embeds into the ceiling plaster; stunned by the noise, the crew flees empty-handed. / Bạn gạt phăng nòng súng khiến phát đạn găm lên trần nhà; bất ngờ trước tiếng nổ, cả nhóm tháo chạy tay trắng. [Effects: Happiness +12, Stress +10 | Popularity +8]
    - w=58: A suppressed round tears through your shoulder before sirens scatter the crew into the rainy night. / Một viên đạn giảm thanh xuyên qua vai bạn trước khi tiếng còi cảnh sát khiến nhóm cướp tán loạn tháo chạy. [Effects: Health -32, Stress +22, Cash -$6,000 USD | -> Stage Node: s3_trauma_ward | Injury: gunshot_trauma]
  - **[`mutant_shatter_weapons`] Crush their firearms simultaneously with Mutant force** (*Bóp nát toàn bộ vũ khí của chúng cùng lúc bằng sức mạnh Dị nhân*) {Tag: mutant_power, Mutant Only}
    - w=100: Steel barrels crumple like paper in their palms. The seasoned thieves collapse to their knees begging for mercy before you send them running. / Những nòng súng thép bẹp dúm như giấy ngay trong tay chúng. Băng cướp chuyên nghiệp khuỵu gối xin tha trước khi tháo chạy bán sống bán chết. [Effects: Happiness +10, Stress -12]
- **Stage 3 (`s3_trauma_ward`):**
  - **Prompt (EN):** Surgeons extract the bullet fragment at the trauma center. Recovery will require dedicated hospital rehabilitation.
  - **Prompt (VI):** Các bác sĩ phẫu thuật gắp mảnh đạn tại trung tâm chấn thương. Bạn cần tiếp tục điều trị hồi phục chuyên sâu tại bệnh viện.
  - **[`begin_rehab`] Commit to full medical recovery and cooperate with detectives** (*Tập trung điều trị y tế và phối hợp điều tra với cảnh sát*)
    - w=100: You pull through surgery with severe gunshot trauma logged on your medical chart. Visit Health & Mind to treat the injury. / Bạn vượt qua ca phẫu thuật nhưng mang chấn thương do đạn bắn. Hãy tới mục Sức khỏe & Tinh thần để điều trị dứt điểm. [Effects: Happiness -8, Cash -$2,800 USD]

### 10. `stalk_cipher_killer` — The Cipher Killer Alert / Báo Động Sát Nhân Mật Mã
- **Source / Pool:** `src/data/encounterEvents.ts` · Rare Encounter (`stalker`)
- **Ages:** 16–85 | **Conditions:** None | **Danger Cue:** `killer`
- **Stages:** 3 (4 nodes, entry: `s1`)
- **Stage 1 (`s1`):**
  - **Prompt (EN):** {city} has been gripped by a city-wide serial killer alert for three weeks. Returning home at dusk, you discover a folded grey envelope taped to your mailbox containing the exact geometric cipher shown on {police} news bulletins.
  - **Prompt (VI):** {city} đang rúng động suốt ba tuần vì cảnh báo sát nhân hàng loạt. Trở về nhà lúc chạng vạng, bạn phát hiện một phong bì xám dán trên hộp thư chứa đúng ký hiệu hình học từng xuất hiện trên bản tin truy nã của {police}.
  - **[`report_police_trap`] Preserve fingerprints and immediately contact {police} Homicide** (*Giữ nguyên dấu vân tay và báo ngay cho Đội Trọng án {police}*) {Tag: high_smarts}
    - w=100: Detectives take the cipher seriously and place plainclothes officers along your commute near {station}. / Đội trọng án đánh giá nghiêm trọng mật mã này và bố trí trinh sát mặc thường phục dọc lộ trình gần {station}. [-> Stage Node: s2_station_shadow]
  - **[`decode_note_yourself`] Analyze the paper watermark and cipher pattern yourself** (*Tự phân tích hoa văn giấy và quy luật mật mã*) {Tag: high_smarts}
    - w=65: You recognize the timestamp refers to the empty overpass beside {station} tonight—giving you crucial lead time to coordinate with {police}. / Bạn giải ra dãy số chỉ cầu vượt vắng bên cạnh {station} vào tối nay — giúp bạn chủ động phối hợp trước với {police}. [Effects: Smarts +3 | -> Stage Node: s2_station_shadow]
    - w=35: While you study the note alone, your landline rings with quiet breathing on the other end—someone is watching your street right now. / Khi bạn đang tự giải mã, điện thoại bàn đổ chuông với tiếng thở đều đặn ở đầu dây bên kia — kẻ đó đang quan sát ngay ngoài phố. [Effects: Stress +15 | -> Stage Node: s2_deadly_pursuit]
  - **[`dismiss_prank`] Crumple the note as a cruel prank and head out for evening errands** (*Vò nát lá thư vì nghĩ là trò đùa ác ý rồi đi ra ngoài như thường lệ*)
    - w=100: Two blocks from {station}, a tall figure in a dark raincoat matches your exact stride in the rain. / Cách {station} hai dãy phố, một bóng người cao lớn mặc áo mưa tối màu bước đều ngay sau lưng bạn dưới trời mưa. [Effects: Stress +14 | -> Stage Node: s2_deadly_pursuit]
- **Stage 2 (`s2_station_shadow`):**
  - **Prompt (EN):** Under the sodium lamps near {station}, the suspect steps into view carrying a concealed surgical kit, unaware detectives are closing in two hundred meters back.
  - **Prompt (VI):** Dưới ánh đèn vàng gần {station}, nghi phạm xuất hiện với túi dụng cụ sắc nhọn giấu trong áo, không hay biết trinh sát đang khép vòng vây cách đó hai trăm mét.
  - **[`lure_to_cameras`] Stay under brightly lit station cameras and stall calmly for 20 seconds** (*Đứng đúng vùng sáng camera nhà ga và bình tĩnh câu giờ 20 giây*) {Tag: high_smarts}
    - w=82: Plainclothes officers tackle the Cipher Killer cleanly beneath the station archway before they can draw a blade. / Các trinh sát lao tới khống chế gọn Sát Nhân Mật Mã ngay dưới mái vòm nhà ga trước khi hắn kịp rút hung khí. [-> Stage Node: s3_testimony_reward]
    - w=18: Sensing the trap at the last second, the killer lunges desperately across the walkway toward you! / Đánh hơi thấy cái bẫy vào giây cuối, tên sát nhân điên cuồng lao thẳng về phía bạn! [-> Stage Node: s2_deadly_pursuit]
  - **[`mutant_counter_killer`] Step into the shadow and turn the hunter into the prey** (*Bước vào bóng tối và biến kẻ săn mồi thành con mồi*) {Tag: mutant_power, Mutant Only}
    - w=100: You catch the killer’s blade effortlessly between two fingers and leave him unconscious beneath a streetlight with his cipher notes pinned neatly beside him. / Bạn kẹp gọn lưỡi dao bằng hai ngón tay rồi đánh ngất tên sát nhân ngay dưới cột đèn cùng xấp mật mã đặt gọn bên cạnh. [Effects: Happiness +12, Karma +10, Stress -12, Cash +$15,000 USD | Popularity +14]
- **Stage 2 (`s2_deadly_pursuit`):**
  - **Prompt (EN):** The stairwell exit at {station} is deserted. The Cipher Killer blocks the landing with cold, unblinking composure and raises a gleaming scalpel.
  - **Prompt (VI):** Lối cầu thang bộ tại {station} không một bóng người. Sát Nhân Mật Mã chặn kín chiếu nghỉ với ánh mắt lạnh lẽo và giơ cao lưỡi dao sắc lẹm.
  - **[`desperate_fight_back`] Commit everything to a disciplined Martial Arts / physical counter** (*Dồn toàn lực tung đòn võ thuật và thể lực phản kích*) {Tag: martial_arts}
    - w=55: You smash the attacker’s wrist against the concrete handrail, disarming him and sprinting out to alert transit officers. / Bạn đập mạnh cổ tay hắn vào lan can bê tông, tước hung khí rồi lao ra ngoài báo cảnh sát nhà ga. [-> Stage Node: s3_testimony_reward]
    - w=30: You wrench free after a brutal struggle, collapsing outside the station doors with a deep stab wound as commuters rush to help. / Bạn giằng thoát được sau màn vật lộn khốc liệt, gục xuống cửa nhà ga với vết đâm sâu đúng lúc hành khách chạy tới cứu. [Effects: Health -28, Stress +22 | Injury: stab_wound]
    - w=15: Your foot slips on the rain-slick stairs. The city mourns another victim of the Cipher Killer before dawn. / Bạn trượt chân trên bậc thang trơn nước mưa. Thành phố bàng hoàng ghi nhận thêm một nạn nhân của Sát Nhân Mật Mã trước bình minh. [Lethal (Murdered by the infamous Cipher Killer near the transit station / Bị Sát Nhân Mật Mã sát hại tại cầu thang bộ nhà ga)]
  - **[`pull_fire_alarm_bolt`] Smash the stairwell fire alarm glass and vault the lower railing** (*Đập vỡ hộp báo cháy cầu thang và nhảy qua lan can tầng dưới*) {Tag: high_health}
    - w=72: Blaring fire bells flood the stairwell with commuters; the killer vanishes into the rain while you land bruised but alive. / Chuông báo cháy inh ỏi kéo hàng chục hành khách ùa vào; tên sát nhân lẩn mất trong màn mưa còn bạn tiếp đất bầm dập nhưng sống sót. [Effects: Health -10, Stress +16 | Injury: fractured_ribs]
    - w=28: The killer intercepts you before your hand reaches the alarm box. The stairwell falls tragically silent. / Tên sát nhân kịp áp sát trước khi tay bạn chạm tới nút báo cháy. Cầu thang chìm vào im lặng tang thương. [Lethal (Fell victim to the Cipher Killer during a late-night pursuit / Thiệt mạng trong cuộc truy đuổi của Sát Nhân Mật Mã vào đêm khuya)]
  - **[`god_smite_killer`] Utter a divine judgment that shatters the killer’s mind** (*Tuyên phán thần lực khiến tâm trí tên sát nhân sụp đổ tại chỗ*) {Tag: god_power, God Only}
    - w=100: The killer drops to his knees weeping in terror and confesses every crime to the nearest police precinct. / Tên sát nhân quỳ sụp xuống khóc lóc trong kinh hoàng và tự thú toàn bộ tội ác tại đồn cảnh sát gần nhất. [Effects: Happiness +14, Karma +15, Cash +$20,000 USD | Popularity +15]
- **Stage 3 (`s3_testimony_reward`):**
  - **Prompt (EN):** Your testimony closes the highest-profile serial investigation in {city} history. The municipal council awards a {usd:15000} citizen bounty and press outlets request an interview.
  - **Prompt (VI):** Lời khai của bạn khép lại chuyên án sát nhân hàng loạt lớn nhất lịch sử {city}. Hội đồng thành phố trao thưởng công dân {usd:15000} và báo chí xin phỏng vấn.
  - **[`accept_public_honor`] Accept the reward and speak calmly about public vigilance** (*Nhận tiền thưởng và chia sẻ điềm tĩnh về cảnh giác cộng đồng*)
    - w=100: Citizens across {city} hail your courage. Your Popularity surges alongside a generous civic reward. / Người dân khắp {city} ca ngợi bản lĩnh của bạn. Độ nổi tiếng tăng vọt cùng khoản tiền thưởng xứng đáng. [Effects: Happiness +15, Karma +12, Stress -10, Cash +$15,000 USD | Popularity +14]

### 11. `stalk_night_rideshare` — Late-Night Rideshare Deviation / Chuyến Xe Công Nghệ Lệch Lộ Trình Đêm Khuya
- **Source / Pool:** `src/data/encounterEvents.ts` · Rare Encounter (`stalker`)
- **Ages:** 16–82 | **Conditions:** None | **Danger Cue:** `killer`
- **Stages:** 3 (3 nodes, entry: `s1`)
- **Stage 1 (`s1`):**
  - **Prompt (EN):** Heading home from {district} past midnight, you realize the rideshare driver has quietly cancelled the trip inside the app, engaged the child-safety door locks, and turned off the highway toward the deserted industrial docks.
  - **Prompt (VI):** Trên đường về từ {district} sau nửa đêm, bạn phát hiện tài xế xe công nghệ đã âm thầm hủy chuyến trên ứng dụng, bật chốt khóa trẻ em và rẽ khỏi quốc lộ hướng về khu cảng công nghiệp hoang vắng.
  - **[`silent_gps_sos`] Stay composed and silently share live GPS coordinates with {police}** (*Giữ vẻ bình tĩnh và âm thầm gửi tọa độ GPS trực tiếp tới {police}*) {Tag: high_smarts}
    - w=100: You dim your phone screen to minimum brightness and transmit an emergency silent text with the license plate and live route. / Bạn giảm độ sáng màn hình xuống mức thấp nhất và gửi tin nhắn khẩn im lặng kèm biển số xe cùng định vị trực tiếp. [-> Stage Node: s2_warehouse_approach]
  - **[`demand_stop_now`] Confront the driver immediately and grab the door handle** (*Chất vấn tài xế ngay lập tức và giật tay nắm cửa*)
    - w=100: The rear doors do not budge; the driver speeds up sharply and turns down an unlit warehouse lane. / Cửa sau bị khóa chặt; tài xế đạp ga tăng tốc rẽ thẳng vào con đường nhà kho không đèn. [Effects: Stress +14 | -> Stage Node: s2_warehouse_approach]
- **Stage 2 (`s2_warehouse_approach`):**
  - **Prompt (EN):** The car slows to 35 km/h over a cracked railway crossing before the abandoned pier. The driver reaches down beside his seat for a roll of duct tape and a heavy wrench.
  - **Prompt (VI):** Chiếc xe giảm tốc còn khoảng 35 km/h khi băng qua đoạn đường ray nứt trước bến cảng hoang. Tài xế cúi tay xuống cạnh ghế lấy cuộn băng keo và chiếc cờ-lê nặng.
  - **[`headrest_strike`] Detach the headrest prong and force the driver off the road** (*Rút thanh tựa đầu và khống chế buộc tài xế dừng xe*) {Tag: martial_arts}
    - w=68: You hook the driver’s shoulder and yank the handbrake as the sedan skids into a chain-link fence right as patrol sirens close in! / Bạn khóa chặt vai tài xế và giật phanh tay khiến xe trượt sát hàng rào lưới thép đúng lúc tiếng còi xe tuần tra áp sát! [-> Stage Node: s3_survivor_testimony]
    - w=32: The car jolts violently into a concrete bollard; you climb out of the cracked front window with fractured ribs while the driver flees. / Chiếc xe đâm mạnh vào trụ bê tông; bạn chui qua kính trước thoát thân với vết rạn xương sườn khi tài xế bỏ chạy. [Effects: Health -16, Stress +16 | Injury: fractured_ribs]
  - **[`climb_front_bail`] Climb over the front console, pop the unlocked front door, and roll out** (*Trèo lên khoang trước, mở cửa không khóa và lăn người thoát ra ngoài*) {Tag: high_health}
    - w=70: You tuck your shoulder and tumble onto the gravel shoulder, sprinting to a lit security checkpoint bruised but alive. / Bạn thu vai lăn gọn xuống lề đường sỏi rồi chạy thẳng tới trạm gác sáng đèn — trầy xước nhưng sống sót hoàn toàn. [Effects: Health -10, Stress +12 | Injury: concussion]
    - w=30: The driver slams on the brakes and lunges over the console with the wrench before you can clear the doorway. / Tài xế phanh gấp và vung cờ-lê tấn công ngay trước khi bạn kịp thoát khỏi cánh cửa. [Lethal (Abducted and killed by a predatory fake rideshare driver near the industrial docks / Bị kẻ giả mạo tài xế xe công nghệ sát hại gần khu cảng công nghiệp)]
  - **[`mutant_rip_door`] Tear the locked rear door clean off its hinges** (*Xé toạc cánh cửa sau đang khóa khỏi bản lề bằng dị năng*) {Tag: mutant_power, Mutant Only}
    - w=100: Screaming hinges snap like twigs. The horrified abductor slams the brakes and surrenders instantly as patrol lights pull up behind you. / Bản lề thép gãy vụn như cành khô. Kẻ bắt cóc kinh hãi phanh gấp và đầu hàng ngay tại chỗ khi xe cảnh sát vừa kịp tới. [Effects: Happiness +10, Karma +8, Stress -10, Cash +$6,000 USD | Popularity +8]
- **Stage 3 (`s3_survivor_testimony`):**
  - **Prompt (EN):** {police} arrest the fake driver—linking him to three unsolved disappearances in {city}. The rideshare platform offers a formal safety settlement and public commendation.
  - **Prompt (VI):** {police} bắt giữ tên tài xế giả mạo — thủ phạm của ba vụ mất tích chưa có lời giải tại {city}. Nền tảng đặt xe gửi khoản bồi thường an toàn cùng lời tuyên dương.
  - **[`accept_safety_settlement`] Accept the settlement and advocate for stronger passenger SOS checks** (*Nhận khoản bồi thường và kêu gọi siết chặt kiểm tra an toàn hành khách*)
    - w=100: Your quick thinking prevented a tragedy and saved future passengers. You receive {usd:8500} and widespread public respect. / Sự nhanh trí của bạn đã ngăn chặn thảm kịch và bảo vệ nhiều hành khách khác. Bạn nhận {usd:8500} cùng sự trân trọng từ công chúng. [Effects: Happiness +12, Karma +10, Stress -8, Cash +$8,500 USD | Popularity +10]

### 12. `stalk_obsessive_fan` — The Obsessive Stalker / Kẻ Rình Rập Ám Ảnh
- **Source / Pool:** `src/data/encounterEvents.ts` · Rare Encounter (`stalker`)
- **Ages:** 18–78 | **Conditions:** High Looks or Fame | **Danger Cue:** `killer`
- **Stages:** 3 (3 nodes, entry: `s1`)
- **Stage 1 (`s1`):**
  - **Prompt (EN):** For two weeks, unaddressed bouquets and telephoto prints showing you inside your own living room have been slipped under your door in {city}. Tonight, the lobby concierge whispers that someone matching the sender’s description just rode up the service elevator.
  - **Prompt (VI):** Suốt hai tuần liền, những bó hoa không đề tên và ảnh chụp lén bạn qua cửa sổ phòng khách liên tục bị nhét dưới khe cửa tại {city}. Tối nay, lễ tân báo khẽ rằng một kẻ khớp mô tả vừa đi lên bằng thang máy kỹ thuật.
  - **[`alert_security_police`] Stay inside the concierge security desk and summon {police}** (*Ở lại ngay quầy an ninh tầng trệt và báo {police}*) {Tag: high_smarts}
    - w=100: Building guards lock down the elevator bank, but the stalker triggers the stairwell exit and confronts you near the lobby glass. / Bảo vệ tòa nhà khóa thang máy, nhưng kẻ rình rập thoát theo cầu thang bộ và bất ngờ áp sát khu vực sảnh kính. [-> Stage Node: s2_lobby_confront]
  - **[`hire_private_detail`] Pay for an immediate private security sweep and legal restraining order** (*Thuê đội vệ sĩ rà soát khẩn cấp và xin lệnh cấm tiếp cận pháp lý*) {Cost $2,400 USD, Tag: high_wealth}
    - w=100: Licensed security specialists intercept the stalker on the mezzanine floor without incident and hand full evidence to {police}. / Đội vệ sĩ chuyên nghiệp chặn gọn kẻ rình rập ngay tầng lửng không gây xô xát và bàn giao đầy đủ chứng cứ cho {police}. [Effects: Cash -$2,400 USD | -> Stage Node: s3_restraining_order]
- **Stage 2 (`s2_lobby_confront`):**
  - **Prompt (EN):** Eyes wide and clutching a handwritten notebook filled with your daily schedule, the stalker steps in front of you insisting the two of you were destined to be together.
  - **Prompt (VI):** Đôi mắt trừng lớn, tay ôm cuốn sổ ghi kín lịch trình hằng ngày của bạn, kẻ rình rập chắn lối và khăng khăng hai người sinh ra để thuộc về nhau.
  - **[`deescalate_calmly`] Keep your voice level and steer toward the sunlit street entrance** (*Giữ giọng nói điềm đạm và lùi dần về phía cửa chính đông người*) {Tag: high_smarts}
    - w=72: Your steady tone keeps the stalker talking long enough for patrol officers to step through the revolving doors and take him safely into custody. / Giọng nói điềm tĩnh của bạn giữ chân hắn vừa đủ lâu để cảnh sát tuần tra bước qua cửa xoay và áp giải an toàn. [-> Stage Node: s3_restraining_order]
    - w=28: The stalker erupts in rage and slashes wildly with a hidden box-cutter before guards tackle him to the marble floor. / Kẻ rình rập bỗng nổi điên vung dao rọc giấy chém loạn xạ trước khi bảo vệ kịp quật ngã hắn xuống sàn đá. [Effects: Happiness -12, Health -16, Stress +18 | -> Stage Node: s3_restraining_order | Injury: psychological_trauma]
  - **[`martial_restrain`] Neutralize the lunge cleanly with a Martial Arts wrist lock** (*Khóa tay khống chế gọn gàng bằng kỹ thuật Võ thuật*) {Tag: martial_arts}
    - w=75: You pin the stalker smoothly until building security applies restraints, preventing any injury to bystanders. / Bạn khống chế gọn kẻ quá khích cho tới khi bảo vệ kịp khóa tay, không để bất kỳ ai bị thương. [Effects: Happiness +6, Stress +4 | -> Stage Node: s3_restraining_order | Popularity +6]
    - w=25: A frantic scuffle leaves you bruised and deeply shaken before officers separate you. / Cuộc giằng co hỗn loạn khiến bạn bầm dập và sang chấn tâm lý trước khi cảnh sát kịp can thiệp. [Effects: Health -10, Stress +16 | -> Stage Node: s3_restraining_order | Injury: psychological_trauma]
  - **[`mutant_psychic_wipe`] Use Mutant psychic pressure to permanently shatter their obsession** (*Dùng áp lực tâm linh Dị nhân xóa sạch nỗi ám ảnh của kẻ rình rập*) {Tag: mutant_power, Mutant Only}
    - w=100: Your gaze locks onto theirs; the notebook slips from trembling fingers and the stalker turns silently away, never daring to approach you again. / Ánh mắt bạn ghim chặt lấy hắn; cuốn sổ rơi khỏi bàn tay run rẩy và kẻ rình rập lặng lẽ quay lưng rời đi, không bao giờ dám bén mảng nữa. [Effects: Happiness +8, Stress -12]
- **Stage 3 (`s3_restraining_order`):**
  - **Prompt (EN):** A magistrate grants a permanent restraining order and remands the stalker for psychiatric custody. Media outlets cover your composed handling of the ordeal.
  - **Prompt (VI):** Tòa án ban hành lệnh cấm tiếp cận vĩnh viễn và đưa kẻ rình rập đi giám định cưỡng chế. Truyền thông đưa tin về cách xử lý bình tĩnh của bạn.
  - **[`close_chapter`] Change building keycodes and reclaim your peace of mind** (*Thay đổi mã khóa căn hộ và lấy lại sự bình yên*)
    - w=100: Security protocols are tightened and the ordeal concludes cleanly, boosting sympathy and public admiration. / An ninh được thắt chặt và sự việc khép lại an toàn, mang lại sự đồng cảm và kính trọng từ công chúng. [Effects: Happiness +8, Stress -8 | Popularity +7]

### 13. `stalk_basement_escape` — The Locked Cellar Abduction / Cuộc Trốn Thoát Khỏi Căn Hầm Khóa Kín
- **Source / Pool:** `src/data/encounterEvents.ts` · Rare Encounter (`stalker`)
- **Ages:** 18–80 | **Conditions:** None | **Danger Cue:** `killer`
- **Stages:** 3 (3 nodes, entry: `s1`)
- **Stage 1 (`s1`):**
  - **Prompt (EN):** You wake with a throbbing headache inside an unfamiliar concrete cellar outside {city}, your wrists bound with plastic zip-ties after stopping to help a staged roadside breakdown. Faint footsteps pace on the wooden floor directly overhead.
  - **Prompt (VI):** Bạn tỉnh dậy với cơn đau đầu dữ dội trong một căn hầm bê tông lạ ở ngoại ô {city}, cổ tay bị trói bằng dây rút nhựa sau khi dừng xe giúp một vụ hỏng xe dàn dựng. Tiếng bước chân khẽ vang ngay trên sàn gỗ phía trên.
  - **[`scan_room_quietly`] Control your breathing and scan the cellar for sharp edges or tools** (*Điều hòa nhịp thở và quan sát căn hầm tìm cạnh sắc hoặc dụng cụ*) {Tag: high_smarts}
    - w=100: Beside a rusted boiler pipe lies a jagged copper bracket—enough to saw through the plastic zip-tie silently before the cellar latch clicks. / Cạnh ống lò hơi cũ có một thanh đồng sắc cạnh — vừa đủ để bạn âm thầm cưa đứt dây rút nhựa trước khi chốt cửa hầm bật mở. [Effects: Smarts +2 | -> Stage Node: s2_cellar_stairs]
  - **[`strain_bindings`] Snap the zip-tie by slamming your wrists sharply over your hip** (*Dồn sức giật mạnh cổ tay ngang hông để bứt đứt dây rút*) {Tag: high_health}
    - w=65: The plastic ratchet snaps cleanly on the second jolt, freeing your hands just as the basement bulb flickers on. / Khớp khóa nhựa bung đứt ở cú giật thứ hai, giải phóng đôi tay bạn đúng lúc bóng đèn tầng hầm bật sáng. [-> Stage Node: s2_cellar_stairs]
    - w=35: The noise alerts your captor; heavy boots descend the wooden stairs immediately. / Tiếng động làm kẻ bắt cóc chú ý; tiếng giày nặng lập tức bước xuống cầu thang gỗ. [Effects: Health -6, Stress +15 | -> Stage Node: s2_cellar_stairs]
  - **[`mutant_shatter_cellar`] Shatter the restraints and blast the cellar door off its frame** (*Phá tan dây trói và thổi bay cánh cửa hầm bằng sức mạnh Dị nhân*) {Tag: mutant_power, Mutant Only}
    - w=100: Splintered oak explodes upward into the cabin. You subdue the stunned abductor effortlessly and guide {police} to the hideout, ending a multi-year abduction case. / Cánh cửa gỗ sồi nổ tung lên tầng trên. Bạn khống chế gọn kẻ bắt cóc đang chết lặng và dẫn {police} tới sào huyệt, khép lại vụ án mất tích nhiều năm. [Effects: Happiness +14, Karma +12, Stress -14, Cash +$18,000 USD | Popularity +15]
- **Stage 2 (`s2_cellar_stairs`):**
  - **Prompt (EN):** The captor descends halfway down the stairs carrying a flashlight and a heavy rope, squinting into the dim corner where you pretend to remain bound.
  - **Prompt (VI):** Kẻ bắt cóc bước xuống nửa cầu thang, tay cầm đèn pin và dây thừng, nheo mắt nhìn vào góc tối nơi bạn đang giả vờ vẫn bị trói.
  - **[`ambush_and_bolt`] Strike the captor’s knee as they step down and bolt for the highway** (*Đánh gục đầu gối kẻ bắt cóc khi hắn bước xuống rồi chạy thẳng ra quốc lộ*) {Tag: martial_arts}
    - w=68: You sweep the captor’s leg cleanly, lock the cellar bolt from the outside, and flag down a passing highway patrol car! / Bạn quét chân quật ngã hắn, cài chốt khóa cửa hầm từ bên ngoài và chặn được xe tuần tra quốc lộ đi ngang! [-> Stage Node: s3_rescue_hero]
    - w=20: You take a brutal blow to the ribs during the scramble but manage to smash through a ground window and reach the road bleeding. / Bạn lĩnh cú đánh mạnh vào mạn sườn lúc giằng co nhưng vẫn đập vỡ cửa sổ tầng trệt và lê ra tới đường lớn. [Effects: Health -24, Stress +20 | -> Stage Node: s3_rescue_hero | Injury: fractured_ribs]
    - w=12: The captor anticipates your feint on the stairs. Days later, search teams find only your abandoned car on the shoulder. / Kẻ bắt cóc phát hiện đòn đánh lừa của bạn ngay trên cầu thang. Nhiều ngày sau, đội tìm kiếm chỉ thấy chiếc xe bỏ không bên lề đường. [Lethal (Did not survive a roadside abduction outside the city / Thiệt mạng trong vụ bắt cóc dàn dựng ở vùng ngoại ô)]
  - **[`climb_vent_shaft`] Slip quietly through the high coal-chute window while distracted** (*Lách nhanh qua ô cửa thông gió cao trong lúc hắn sơ hở*) {Tag: high_smarts}
    - w=78: You squeeze silently out into the pine woods and reach a rural service station where the attendant immediately calls {police}. / Bạn lách êm ra khu rừng thông và chạy tới trạm xăng nông thôn nơi nhân viên lập tức gọi {police}. [Effects: Health -6, Stress +12 | -> Stage Node: s3_rescue_hero]
    - w=22: Loose brick gives way under your boot; the fall leaves you with a severe concussion before you crawl to the highway. / Viên gạch lỏng trượt dưới chân khiến bạn ngã chấn động não trước khi cố bò ra tới quốc lộ. [Effects: Health -18, Stress +18 | -> Stage Node: s3_rescue_hero | Injury: concussion]
- **Stage 3 (`s3_rescue_hero`):**
  - **Prompt (EN):** Emergency paramedics wrap you in a thermal blanket as {police} raid the cabin and arrest a serial abductor wanted across three provinces.
  - **Prompt (VI):** Nhân viên cấp cứu đắp chăn giữ nhiệt cho bạn khi {police} đột kích căn nhà gỗ và bắt giữ kẻ bắt cóc hàng loạt bị truy nã khắp nhiều tỉnh.
  - **[`give_key_testimony`] Provide vital courtroom testimony and accept the citizen bounty** (*Cung cấp lời khai then chốt trước tòa và nhận khoản thưởng công dân*)
    - w=100: Your extraordinary composure under pressure earns national admiration, a {usd:16000} reward, and lasting resilience. / Bản lĩnh phi thường trong hoàn cảnh sinh tử mang lại sự ngưỡng mộ trên toàn quốc cùng khoản thưởng {usd:16000}. [Effects: Happiness +14, Karma +12, Stress -8, Cash +$16,000 USD | Popularity +15]

---

## 4. School Life Multi-Stage Events (`SCHOOL_LIFE_EVENTS`) (14)

### 1. `school_primary_report_card` — Forgotten Homework & Report Card / Sổ Liên Lạc & Quên Bài Tập
- **Source / Pool:** `src/data/schoolLifeEvents.ts` · Daily / Ordinary (School) (`school_life`)
- **Ages:** 6–10 | **Conditions:** School Band: primary
- **Stages:** 2 (3 nodes, entry: `stage1`)
- **Stage 1 (`stage1`):**
  - **Prompt (EN):** Your homeroom teacher at {school} hands back your midterm report card with a red note about two unfinished workbooks. A parent signature is required by tomorrow morning.
  - **Prompt (VI):** Giáo viên chủ nhiệm tại {school} trả lại sổ liên lạc giữa kỳ kèm lời phê mực đỏ vì hai lần quên làm bài tập về nhà. Sáng mai bạn phải nộp lại có chữ ký của phụ huynh.
  - **[`confess_parents`] Show the report card honestly to {parent} tonight** (*Thẳng thắn đưa sổ liên lạc cho {parent} ký vào tối nay*) {Tag: high_karma}
    - w=70: {parent} looks stern at first, then appreciates your honesty and sits down to help you review the missed exercises. / {parent} ban đầu tỏ ra nghiêm khắc, nhưng sau đó trân trọng sự trung thực của bạn và ngồi kèm bạn làm lại các bài tập còn thiếu. [Effects: Happiness +2, Smarts +3, Karma +4 | -> Stage Node: stage2_honest]
    - w=30: {parent} delivers a strict lecture and cuts your weekend screen time in half until the workbook is complete. / {parent} nghiêm khắc nhắc nhở và cắt giảm một nửa thời gian giải trí cuối tuần cho đến khi bạn hoàn thành toàn bộ bài tập. [Effects: Happiness -3, Smarts +2, Karma +2 | -> Stage Node: stage2_honest]
  - **[`finish_first_then_tell`] Complete every missed page neatly before showing {parent}** (*Hoàn thành sạch đẹp toàn bộ bài còn thiếu trước khi trình {parent}*) {Tag: high_smarts}
    - w=80: You stay focused after school and finish every worksheet carefully before placing both the workbook and report card on the dining table. / Bạn tập trung làm xong toàn bộ bài tập ngay sau giờ học rồi đặt cả vở lẫn sổ liên lạc ngay ngắn lên bàn ăn. [Effects: Smarts +4, Karma +3, Stress +3 | -> Stage Node: stage2_honest]
    - w=20: You rush through the pages and make several careless errors, though {parent} acknowledges the effort. / Bạn làm hơi vội nên còn vài lỗi nhỏ, nhưng {parent} vẫn ghi nhận tinh thần tự giác của bạn. [Effects: Smarts +2, Stress +4 | -> Stage Node: stage2_honest]
  - **[`forge_signature`] Attempt to imitate {parent}’s signature in the back of the bus** (*Tự tập bắt chước chữ ký của {parent} để khỏi bị mắng*)
    - w=35: The teacher barely glances at the signature line, though the knot in your stomach lasts all week. / Cô giáo chỉ lướt qua dòng chữ ký mà không nghi ngờ, nhưng bạn mang cảm giác bất an suốt cả tuần. [Effects: Karma -5, Stress +6 | -> Stage Node: stage2_forged]
    - w=65: Your homeroom teacher immediately notices the shaky handwriting and phones {parent} before recess. / Giáo viên chủ nhiệm nhận ra ngay nét chữ run rẩy bất thường và gọi điện trao đổi thẳng với {parent} trước giờ ra chơi. [Effects: Happiness -6, Karma -8, Stress +8 | -> Stage Node: stage2_forged | GPA -0.2]
- **Stage 2 (`stage2_honest`):**
  - **Prompt (EN):** The following morning, your teacher checks your signed report card and asks whether you want to join the after-school study table for the next two weeks.
  - **Prompt (VI):** Sáng hôm sau, cô giáo kiểm tra sổ liên lạc đã ký và hỏi bạn có muốn tham gia nhóm ôn tập sau giờ học trong hai tuần tới không.
  - **[`join_study_table`] Join the after-school study table consistently** (*Tham gia đầy đủ nhóm ôn tập sau giờ học*)
    - w=100: Two weeks of structured review sharpen your fundamentals and raise your standing in class. / Hai tuần ôn tập bài bản giúp bạn củng cố kiến thức nền tảng và cải thiện rõ rệt kết quả học tập. [Effects: Happiness +3, Smarts +4, Karma +2 | GPA +0.25]
  - **[`study_home_checklist`] Keep a daily homework checklist at home instead** (*Tự lập bảng kiểm tra bài tập hằng ngày tại nhà*)
    - w=100: Your daily checklist keeps every assignment on schedule for the rest of the semester. / Bảng theo dõi bài tập hằng ngày giúp bạn hoàn thành đúng hạn mọi môn học trong phần còn lại của học kỳ. [Effects: Happiness +4, Smarts +2 | GPA +0.15]
- **Stage 2 (`stage2_forged`):**
  - **Prompt (EN):** A quiet classroom reflection period is assigned after class. You have a chance to reset your attitude before final marks are locked in.
  - **Prompt (VI):** Sau giờ học, bạn phải ở lại lớp viết bản tự kiểm điểm. Đây là cơ hội để bạn chấn chỉnh thái độ trước khi chốt điểm cuối kỳ.
  - **[`apologize_sincerely`] Write a sincere apology and submit extra practice sheets** (*Viết bản kiểm điểm chân thành và làm thêm bài tập bổ sung*)
    - w=100: Your teacher notes your genuine turnaround and restores your conduct standing before term end. / Giáo viên ghi nhận sự sửa sai nghiêm túc của bạn và khôi phục đánh giá hạnh kiểm trước khi kết thúc học kỳ. [Effects: Smarts +2, Karma +4, Stress -4 | GPA +0.1]
  - **[`brush_it_off`] Finish the minimum required lines and hurry home** (*Viết cho đủ dòng quy định rồi nhanh chóng ra về*)
    - w=100: The incident fades, though your teacher remains cautious about your classroom discipline. / Sự việc dần lắng xuống, nhưng giáo viên vẫn giữ thái độ dè dặt với tính kỷ luật của bạn. [Effects: Happiness -2, Karma -2 | GPA -0.1]

### 2. `school_primary_talent_day` — School Sports Day & Talent Contest / Hội Khỏe & Cuộc Thi Năng Khiếu
- **Source / Pool:** `src/data/schoolLifeEvents.ts` · Daily / Ordinary (School) (`school_life`)
- **Ages:** 6–10 | **Conditions:** School Band: primary
- **Stages:** 2 (2 nodes, entry: `stage1`)
- **Stage 1 (`stage1`):**
  - **Prompt (EN):** {school} is hosting its annual Sports Day and Student Talent Showcase. Your class still needs a representative, and {parent} offered to attend the finals.
  - **Prompt (VI):** {school} tổ chức Hội khỏe Phù Đổng và Cuộc thi Năng khiếu thường niên. Lớp bạn vẫn thiếu đại diện thi đấu và {parent} hứa sẽ đến cổ vũ vòng chung kết.
  - **[`enter_track_relay`] Train for the 100-meter sprint and relay race** (*Đăng ký luyện tập cho nội dung chạy tiếp sức*) {Tag: high_health}
    - w=70: Your steady morning warm-ups pay off—you qualify cleanly for the schoolwide championship heat. / Những buổi khởi động nghiêm túc mỗi sáng mang lại kết quả: bạn xuất sắc vượt qua vòng loại để vào chung kết toàn trường. [Effects: Happiness +5, Health +4 | -> Stage Node: stage2_finals]
    - w=30: You stumble briefly during practice but recover quickly enough to earn a reserve spot in the final race. / Bạn hơi vấp nhịp lúc chạy thử nhưng kịp giữ thăng bằng để giành suất thi đấu ở vòng chung kết. [Effects: Health +2, Stress +2 | -> Stage Node: stage2_finals]
  - **[`enter_art_music`] Prepare a drawing and recitation piece for the talent stage** (*Chuẩn bị tiết mục vẽ tranh và kể chuyện năng khiếu*) {Tag: high_smarts}
    - w=75: The judges admire your composure and clear storytelling during auditions, advancing you to the main assembly hall. / Ban giám khảo đánh giá cao sự tự tin và bố cục mạch lạc của bạn ở vòng sơ loại, chọn bạn vào biểu diễn tại hội trường chính. [Effects: Happiness +5, Smarts +3 | -> Stage Node: stage2_finals]
    - w=25: Stage nerves make your voice tremble at first, yet your teacher encourages you into the showcase lineup. / Hơi hồi hộp nên giọng bạn ban đầu còn nhỏ, nhưng giáo viên động viên và vẫn xếp bạn vào danh sách trình diễn. [Effects: Smarts +2, Stress +3 | -> Stage Node: stage2_finals]
  - **[`cheer_sidelines`] Volunteer as the class logistics and banner coordinator** (*Nhận nhiệm vụ hậu cần và chuẩn bị cổ vũ cho lớp*)
    - w=100: You organize water bottles and handmade class banners, earning warm thanks from classmates and teachers alike. / Bạn chuẩn bị nước uống và băng rôn cổ vũ chu đáo, nhận được nhiều lời cảm ơn từ bạn bè và thầy cô. [Effects: Happiness +4, Karma +4 | Popularity +4]
- **Stage 2 (`stage2_finals`):**
  - **Prompt (EN):** The assembly courtyard is packed with students and families. Right before your turn, a nervous teammate asks to switch order because they forgot part of their preparation.
  - **Prompt (VI):** Sân trường chật kín học sinh và phụ huynh. Ngay trước lượt thi, một người bạn cùng đội quá lo lắng nên xin đổi thứ tự vì chưa sẵn sàng.
  - **[`step_up_first`] Calm your teammate and take the opening slot yourself** (*Trấn an bạn và chủ động nhận thi mở màn trước*)
    - w=75: Your steady opening performance sets the tone for the entire team and wins the Primary Honor Ribbon along with a {usd:40} merit book voucher. / Màn mở đầu vững vàng của bạn tạo đà cho cả đội, giành giải thưởng Danh dự Tiểu học cùng phiếu sách khuyến học trị giá {usd:40}. [Effects: Happiness +8, Karma +5, Cash +$40 USD | Popularity +7 | GPA +0.15]
    - w=25: You finish just shy of the podium, yet your sportsmanship draws sustained applause from the faculty. / Bạn chỉ thiếu một chút để bước lên bục cao nhất, nhưng tinh thần đồng đội của bạn nhận được tràng pháo tay nồng nhiệt từ thầy cô. [Effects: Happiness +5, Karma +4]
  - **[`stick_to_plan`] Keep the original order to protect your own focus** (*Giữ nguyên thứ tự ban đầu để đảm bảo sự tập trung của mình*)
    - w=70: You deliver a disciplined, well-paced performance and bring home a second-place certificate. / Bạn hoàn thành phần thi đúng chiến thuật đã tập và mang về giấy khen giải Nhì. [Effects: Happiness +6, Smarts +2 | GPA +0.1]
    - w=30: Your teammate falters under pressure, leaving the class slightly behind in the overall tally. / Bạn cùng đội bị áp lực nên làm chưa trọn vẹn, khiến điểm tổng của lớp tụt lại đôi chút. [Effects: Happiness -2, Stress +2]

### 3. `school_primary_deskmate` — Classroom Deskmate Squabble / Xích Mích Với Bạn Cùng Bàn
- **Source / Pool:** `src/data/schoolLifeEvents.ts` · Daily / Ordinary (School) (`school_life`)
- **Ages:** 6–10 | **Conditions:** School Band: primary
- **Stages:** 2 (3 nodes, entry: `stage1`)
- **Stage 1 (`stage1`):**
  - **Prompt (EN):** Your deskmate accidentally spills ink across your neat notebook margin during class and insists your elbow crossed the desk divider line first.
  - **Prompt (VI):** Bạn cùng bàn vô tình làm đổ mực lem sang trang vở viết nắn nót của bạn trong giờ học rồi lại cho rằng khuỷu tay bạn lấn sang phần bàn của họ trước.
  - **[`share_blotting_paper`] Stay calm, blot the ink together, and split the desk neatly** (*Giữ bình tĩnh, cùng thấm vết mực và thống nhất lại chỗ ngồi gọn gàng*) {Tag: high_karma}
    - w=80: Your calm reaction disarms the tension immediately. Your deskmate apologizes and offers a fresh spare notebook from their satchel. / Cách ứng xử điềm tĩnh của bạn lập tức xoa dịu căng thẳng. Bạn cùng bàn xin lỗi và lấy tặng bạn một quyển vở mới dự phòng trong cặp. [Effects: Happiness +4, Karma +5 | -> Stage Node: stage2_bond]
    - w=20: Your deskmate mutters an awkward apology while wiping the desk before the bell rings. / Bạn cùng bàn lúng túng xin lỗi và cùng lau sạch mặt bàn trước khi trống báo hết tiết. [Effects: Karma +3 | -> Stage Node: stage2_bond]
  - **[`argue_loudly`] Draw a firm chalk line and argue until the teacher intervenes** (*Kẻ ranh giới rõ ràng và tranh luận gay gắt đến khi cô giáo nhắc nhở*)
    - w=100: The teacher separates both of you for the afternoon, and a chilly rivalry settles between your desks. / Giáo viên phải tách chỗ ngồi cả hai suốt buổi chiều, và bầu không khí đối đầu âm ỉ hình thành giữa hai người. [Effects: Happiness -4, Karma -3, Stress +4 | -> Stage Node: stage2_rival]
  - **[`report_quietly`] Raise your hand quietly and ask the teacher for a spare sheet** (*Giơ tay nhẹ nhàng xin giáo viên tờ giấy mới để chép lại bài*)
    - w=100: The teacher praises your composure and seats you beside the window where you can focus cleanly. / Giáo viên khen ngợi sự điềm đạm của bạn và chuyển bạn sang bàn gần cửa sổ để dễ tập trung. [Effects: Smarts +2, Karma +2 | GPA +0.1]
- **Stage 2 (`stage2_bond`):**
  - **Prompt (EN):** At lunch, your deskmate invites you to trade snacks and walk home along the same neighborhood street together.
  - **Prompt (VI):** Đến giờ nghỉ trưa, bạn cùng bàn rủ bạn chia sẻ đồ ăn nhẹ và cùng đi bộ về nhà trên cùng con đường.
  - **[`become_best_friends`] Accept warmly and become dependable study partners** (*Vui vẻ đồng ý và trở thành đôi bạn thân cùng tiến*)
    - w=100: A small classroom mishap turns into a lasting childhood best friendship that brightens every school year. / Một sự cố nhỏ trên bàn học lại khởi đầu cho tình bạn thân thiết gắn bó suốt những năm tháng tuổi thơ. [Effects: Happiness +8, Smarts +2, Karma +3 | Add Best Friend]
  - **[`stay_polite_acquaintance`] Keep things polite and focus on reading during lunch** (*Giữ mối quan hệ lịch sự và dành giờ nghỉ để đọc sách*)
    - w=100: You maintain a peaceful classroom partnership without distractions. / Bạn duy trì sự hòa nhã cần thiết trong lớp mà vẫn giữ nhịp học ổn định. [Effects: Happiness +2, Smarts +3]
- **Stage 2 (`stage2_rival`):**
  - **Prompt (EN):** Before the weekly spelling quiz, your former deskmate boasts they will outscore you on every test this term.
  - **Prompt (VI):** Trước giờ kiểm tra chính tả cuối tuần, bạn cùng bàn cũ tuyên bố sẽ đạt điểm cao hơn bạn trong mọi bài kiểm tra học kỳ này.
  - **[`accept_academic_rivalry`] Accept the challenge and outstudy them cleanly** (*Chấp nhận lời thách đấu và vượt qua họ bằng điểm số thực lực*)
    - w=100: A sharp academic rivalry takes root, pushing your test preparation to a higher level. / Một cuộc cạnh tranh học tập rõ rệt hình thành, thúc đẩy bạn ôn bài nghiêm túc hơn trước rất nhiều. [Effects: Smarts +4, Stress +3 | GPA +0.15 | Add School Rival]
  - **[`offer_peace_treaty`] Extend a handshake and call a truce before the quiz** (*Chủ động bắt tay giảng hòa trước khi bắt đầu giờ kiểm tra*)
    - w=100: The tension eases, leaving both of you focused on the exam sheet instead of each other. / Căng thẳng lắng dịu, cả hai tập trung hoàn toàn vào bài kiểm tra thay vì tranh cãi. [Effects: Happiness +3, Karma +3, Stress -3]

### 4. `school_secondary_olympiad` — Honors & Academic Olympiad Squad / Tuyển Chọn Đội Tuyển Học Sinh Giỏi
- **Source / Pool:** `src/data/schoolLifeEvents.ts` · Daily / Ordinary (School) (`school_life`)
- **Ages:** 11–14 | **Conditions:** School Band: secondary
- **Stages:** 3 (3 nodes, entry: `stage1`)
- **Stage 1 (`stage1`):**
  - **Prompt (EN):** The academic department at {school} invites top students to try out for the regional Olympiad squad. Training runs four evenings a week and requires specialized prep workbooks costing {usd:60}.
  - **Prompt (VI):** Tổ chuyên môn tại {school} mời các học sinh khá giỏi dự tuyển vào đội tuyển Học sinh Giỏi cấp quận. Lịch bồi dưỡng kéo dài bốn buổi tối mỗi tuần và cần bộ tài liệu ôn luyện trị giá {usd:60}.
  - **[`commit_full_prep`] Purchase the prep workbooks and commit to evening training** (*Mua trọn bộ tài liệu ôn luyện và tham gia bồi dưỡng đầy đủ*) {Cost $60 USD, Tag: high_smarts}
    - w=80: Your problem-solving speed climbs noticeably, securing a starting seat on the school Olympiad roster. / Tốc độ tư duy giải đề của bạn tiến bộ rõ rệt, giành được suất chính thức trong đội tuyển của trường. [Effects: Smarts +5, Stress +5, Cash -$60 USD | -> Stage Node: stage2_training]
    - w=20: The diagnostic test is grueling, yet your structured solutions earn you the final seat on the roster. / Đề tuyển chọn khá hóc búa, nhưng cách trình bày chặt chẽ giúp bạn giành suất cuối cùng vào đội tuyển. [Effects: Smarts +3, Stress +7, Cash -$60 USD | -> Stage Node: stage2_training]
  - **[`borrow_library_notes`] Self-study with borrowed senior notebooks from the school library** (*Tự ôn tập bằng tài liệu mượn của các anh chị khóa trước ở thư viện*)
    - w=65: Studying past competition papers at the library works—you pass the screening round without extra spending. / Việc tự nghiên cứu bộ đề các năm trước ở thư viện phát huy hiệu quả: bạn vượt qua vòng loại mà không tốn thêm chi phí. [Effects: Smarts +4, Stress +4 | -> Stage Node: stage2_training]
    - w=35: You narrowly miss the main squad cutoff, though the preparation still sharpens your regular coursework. / Bạn chỉ thiếu nửa điểm để vào đội chính thức, nhưng quá trình ôn tập vẫn giúp điểm môn chính tăng đáng kể. [Effects: Happiness -2, Smarts +3 | GPA +0.15]
  - **[`decline_olympiad`] Decline to preserve balanced sleep and regular class grades** (*Từ chối để giữ nhịp sinh hoạt cân bằng và tập trung môn học chính*)
    - w=100: You protect your health and keep steady grades across every subject without burning out. / Bạn giữ gìn tốt sức khỏe và duy trì điểm số đồng đều ở tất cả các môn mà không bị quá tải. [Effects: Happiness +3, Health +3, Stress -4 | GPA +0.1]
- **Stage 2 (`stage2_training`):**
  - **Prompt (EN):** One week before the regional Olympiad, fatigue sets in while your other class quizzes pile up. Your coach offers an intensive mock-exam weekend.
  - **Prompt (VI):** Một tuần trước kỳ thi Học sinh Giỏi cấp khu vực, áp lực bài vở các môn khác dồn lên khiến bạn khá mệt mỏi. Giáo viên bồi dưỡng mở thêm buổi thi thử cường độ cao cuối tuần.
  - **[`attend_mock_exam`] Complete the full mock exam and dissect every mistake** (*Tham gia đầy đủ kỳ thi thử và phân tích kỹ từng lỗi sai*)
    - w=100: The mock paper uncovers two subtle theorem traps you would have missed on exam day. / Đề thi thử giúp bạn phát hiện hai dạng bẫy lập luận tinh vi mà nếu không thử trước bạn rất dễ mắc phải. [Effects: Health -2, Smarts +4, Stress +5 | -> Stage Node: stage3_exam]
  - **[`rest_and_consolidate`] Prioritize eight hours of sleep and light formula review** (*Ưu tiên ngủ đủ giấc và chỉ hệ thống lại các công thức cốt lõi*)
    - w=100: You arrive at the examination hall clear-headed and calm, ready to think methodically. / Bạn bước vào phòng thi với tinh thần tỉnh táo, bình tĩnh và sẵn sàng phân tích đề bài mạch lạc. [Effects: Health +3, Smarts +2, Stress -4 | -> Stage Node: stage3_exam]
- **Stage 3 (`stage3_exam`):**
  - **Prompt (EN):** Thirty minutes remain in the Olympiad exam. The final high-value problem requires either a daring original proof or double-checking your earlier four answers.
  - **Prompt (VI):** Chỉ còn ba mươi phút làm bài thi Học sinh Giỏi. Câu cuối chiếm điểm cao nhất đòi hỏi bạn chọn giữa việc theo đuổi một hướng chứng minh mới hoặc rà soát kỹ bốn câu đầu.
  - **[`attempt_original_proof`] Tackle the final bonus problem with a structured proof** (*Tập trung chinh phục câu khó cuối cùng bằng lập luận chặt chẽ*) {Tag: high_smarts}
    - w=65: Your proof holds completely! You earn First Prize at the regional Olympiad along with a {usd:180} academic merit award. / Lời giải của bạn hoàn toàn chính xác! Bạn xuất sắc giành Giải Nhất kỳ thi Học sinh Giỏi cùng phần thưởng khuyến học {usd:180}. [Effects: Happiness +10, Smarts +6, Stress -5, Cash +$180 USD | Popularity +8 | GPA +0.35]
    - w=35: Time expires midway through the last proof, yet your partial credit still secures Third Prize and a {usd:75} commendation. / Hết giờ ngay giữa bước chứng minh cuối, nhưng điểm thành phần vẫn giúp bạn đoạt Giải Ba cùng phần thưởng {usd:75}. [Effects: Happiness +5, Smarts +4, Cash +$75 USD | GPA +0.2]
  - **[`verify_earlier_answers`] Audit your first four solutions to guarantee zero careless errors** (*Rà soát toàn bộ bốn câu đầu để đảm bảo không mất điểm đáng tiếc*)
    - w=100: You catch a sign error in Question 2 and secure a solid Second Prize with a {usd:120} scholastic stipend. / Bạn kịp sửa một lỗi dấu ở Câu 2 và vững vàng đoạt Giải Nhì kèm học bổng khuyến khích {usd:120}. [Effects: Happiness +7, Smarts +4, Stress -4, Cash +$120 USD | GPA +0.25]

### 5. `school_secondary_false_accusation` — Falsely Accused of Classroom Theft / Bị Đổ Oan Mất Đồ Trong Lớp
- **Source / Pool:** `src/data/schoolLifeEvents.ts` · Daily / Ordinary (School) (`school_life`)
- **Ages:** 11–14 | **Conditions:** School Band: secondary
- **Stages:** 2 (2 nodes, entry: `stage1`)
- **Stage 1 (`stage1`):**
  - **Prompt (EN):** After physical education period at {school}, a classmate reports a missing graphing calculator worth {usd:90}. Because you returned to the classroom early for water, two students point at your desk.
  - **Prompt (VI):** Sau tiết thể dục tại {school}, một bạn cùng lớp báo mất chiếc máy tính khoa học trị giá {usd:90}. Vì bạn quay lại lớp sớm hơn để lấy bình nước, hai bạn khác lập tức nghi ngờ hướng về phía bạn.
  - **[`open_bag_calmly`] Stay composed, empty your backpack in front of the teacher, and request a corridor check** (*Giữ bình tĩnh, chủ động mở cặp trước mặt giáo viên và đề nghị kiểm tra lại hành lang*) {Tag: high_smarts}
    - w=80: Your backpack is spotless, and you calmly note that the neighboring study room was still unlocked during gym class. / Cặp sách của bạn hoàn toàn trong sạch, đồng thời bạn chỉ ra phòng học kế bên vẫn mở cửa trong suốt tiết thể dục. [Effects: Karma +4, Stress -2 | -> Stage Node: stage2_inquiry]
    - w=20: Nothing is in your bag, yet whispered doubts linger while the discipline supervisor investigates. / Không có gì trong cặp của bạn, nhưng những lời xì xào vẫn kéo dài trong lúc giám thị xác minh sự việc. [Effects: Happiness -3, Stress +5 | -> Stage Node: stage2_inquiry]
  - **[`confront_accusers`] Confront the students spreading the accusation immediately** (*Lập tức chất vấn thẳng những bạn vừa đưa ra lời vu khống*)
    - w=50: Your firm rebuttal forces them to admit they never actually saw you touch anyone else’s desk. / Sự phản bác cứng rắn khiến họ phải thừa nhận thực chất chưa hề tận mắt thấy bạn chạm vào bàn của ai. [Effects: Happiness +2, Stress +4 | -> Stage Node: stage2_inquiry]
    - w=50: The heated argument escalates in front of the homeroom teacher, landing both sides in the guidance office. / Cuộc tranh cãi gay gắt bùng lên trước mặt giáo viên chủ nhiệm khiến cả hai bên phải lên phòng giám thị làm việc. [Effects: Happiness -5, Karma -2, Stress +7 | -> Stage Node: stage2_inquiry]
  - **[`stay_silent_wait`] Remain silent and ask for {parent} to be notified before any search** (*Giữ im lặng và yêu cầu mời {parent} đến chứng kiến trước khi xác minh*)
    - w=100: {parent} arrives promptly and ensures the school reviews the hallway camera footage fairly. / {parent} nhanh chóng có mặt và yêu cầu nhà trường trích xuất camera hành lang một cách minh bạch. [Effects: Karma +2, Stress +2 | -> Stage Node: stage2_inquiry]
- **Stage 2 (`stage2_inquiry`):**
  - **Prompt (EN):** The school custodian finds the calculator tucked under a locker bench near the gym exit—dropped by the owner before warm-ups. Your accuser approaches your desk looking embarrassed.
  - **Prompt (VI):** Bác bảo vệ tìm thấy chiếc máy tính bị rơi dưới ghế tủ đồ gần cửa nhà thể chất do chính chủ nhân đánh rơi. Người vừa nghi oan cho bạn ngại ngùng tiến lại gần bàn.
  - **[`accept_public_apology`] Ask for a clear apology in front of the class so your name is cleared** (*Yêu cầu một lời xin lỗi rõ ràng trước lớp để khôi phục danh dự*)
    - w=100: Your accuser apologizes openly before homeroom dismissal. Classmates respect your dignity and composure. / Bạn ấy công khai xin lỗi trước giờ tan lớp. Cả lớp thêm nể trọng sự đĩnh đạc và nguyên tắc của bạn. [Effects: Happiness +6, Karma +4, Stress -6 | Popularity +7]
  - **[`forgive_privately`] Accept the private apology and move on without holding a grudge** (*Chấp nhận lời xin lỗi riêng và bỏ qua chuyện cũ*)
    - w=100: Your quiet grace earns deep respect from your homeroom teacher and restores calm to the classroom. / Sự bao dung điềm đạm của bạn nhận được sự quý mến sâu sắc từ giáo viên chủ nhiệm và đưa lớp học trở lại yên ổn. [Effects: Happiness +5, Karma +7, Stress -5 | GPA +0.1]

### 6. `school_secondary_skip_class` — Skipping Class Peer Pressure / Rủ Nhau Trốn Tiết
- **Source / Pool:** `src/data/schoolLifeEvents.ts` · Daily / Ordinary (School) (`school_life`)
- **Ages:** 11–14 | **Conditions:** School Band: secondary
- **Stages:** 2 (3 nodes, entry: `stage1`)
- **Stage 1 (`stage1`):**
  - **Prompt (EN):** Before an afternoon review lecture at {school}, a popular group of classmates invites you to slip through the side gate to visit an arcade café nearby. They tease that only teachers’ pets stay inside.
  - **Prompt (VI):** Trước tiết ôn tập buổi chiều tại {school}, một nhóm bạn khá nổi trong trường rủ bạn lẻn qua cổng phụ ra quán trò chơi gần đó, trêu rằng chỉ có mọt sách mới ngồi lại lớp.
  - **[`decline_firmly`] Decline calmly and attend the afternoon review session** (*Từ chối dứt khoát và vào lớp nghe tiết ôn tập đầy đủ*) {Tag: high_karma}
    - w=100: The teacher happens to review three exact questions that appear on next week’s midterm—and conducts a surprise attendance check. / Giáo viên đúng hôm đó ôn trọng tâm ba câu hỏi xuất hiện trong bài kiểm tra tuần sau và còn điểm danh đột xuất. [Effects: Happiness +3, Smarts +4, Karma +4 | -> Stage Node: stage2_stayed | GPA +0.2]
  - **[`go_with_group`] Slip out through the side gate with the group** (*Lẻn ra cổng phụ đi cùng nhóm bạn cho vui*)
    - w=45: You spend {usd:15} on snacks and arcade tokens and slip back before dismissal without getting caught, though you missed key notes. / Bạn chi {usd:15} cho đồ ăn nhẹ và trò chơi rồi kịp quay về trước giờ tan học mà không bị phát hiện, nhưng lỡ mất phần kiến thức quan trọng. [Effects: Happiness +4, Smarts -2, Karma -4, Cash -$15 USD | -> Stage Node: stage2_skipped | Popularity +4 | GPA -0.15]
    - w=55: The vice principal spots the group outside the corner shop and takes down everyone’s student ID. / Thầy hiệu phó tình cờ bắt gặp cả nhóm ở góc phố gần trường và ghi lại sổ đầu bài tên của từng người. [Effects: Happiness -6, Karma -6, Stress +7 | -> Stage Node: stage2_skipped | GPA -0.25]
- **Stage 2 (`stage2_stayed`):**
  - **Prompt (EN):** The next morning, one of the classmates who skipped asks to borrow your review notes before the quiz.
  - **Prompt (VI):** Sáng hôm sau, một người bạn trong nhóm trốn tiết hôm qua nhờ mượn vở ghi chép ôn tập của bạn trước giờ kiểm tra.
  - **[`share_notes_kindly`] Share your clean notes and review key formulas together** (*Cho mượn vở ghi chép và chỉ lại các công thức trọng tâm*)
    - w=100: Helping explain the material reinforces your own memory and earns genuine respect without compromising your principles. / Việc giảng lại bài giúp bạn nhớ kiến thức sâu hơn và nhận được sự tôn trọng thật sự từ bạn bè. [Effects: Happiness +4, Smarts +3, Karma +4 | Popularity +5]
  - **[`decline_lending`] Keep your notebook for your own final review** (*Giữ vở lại để tự ôn kỹ phần của mình*)
    - w=100: You ace the quiz effortlessly and set clear personal boundaries at school. / Bạn hoàn thành xuất sắc bài kiểm tra và giữ vững nguyên tắc cá nhân tại trường. [Effects: Happiness +2, Smarts +3 | GPA +0.1]
- **Stage 2 (`stage2_skipped`):**
  - **Prompt (EN):** After the incident, the group invites you to skip again on Friday afternoon while {parent} asks how your week at {school} went.
  - **Prompt (VI):** Sau sự việc đó, nhóm bạn tiếp tục rủ bạn trốn tiết thêm lần nữa vào chiều thứ Sáu, trong khi {parent} hỏi thăm tình hình học tập tuần qua tại {school}.
  - **[`cut_off_truancy`] Distance yourself from truancy and catch up on missed assignments** (*Chấm dứt chuyện trốn học và tập trung chép bù bài đầy đủ*)
    - w=100: You rebuild your classroom habits promptly and keep the mistake from becoming a pattern. / Bạn nhanh chóng lấy lại nề nếp học tập và không để một lần nông nổi trở thành thói quen xấu. [Effects: Smarts +3, Karma +4, Stress -3 | GPA +0.1]
  - **[`keep_skipping`] Go along once more to protect your social standing in the group** (*Đi thêm một lần nữa để giữ thể diện với nhóm bạn*)
    - w=100: Your conduct mark drops and your homeroom teacher schedules a formal warning conference with {parent}. / Điểm hạnh kiểm của bạn bị hạ bậc và giáo viên chủ nhiệm mời {parent} lên trường làm việc chính thức. [Effects: Happiness -5, Karma -6, Stress +6 | GPA -0.25]

### 7. `school_hs_first_romance` — First High School Romance & Exam Pressure / Tình Đầu Tuổi Học Trò & Áp Lực Thi Cử
- **Source / Pool:** `src/data/schoolLifeEvents.ts` · Daily / Ordinary (School) (`school_life`)
- **Ages:** 15–17 | **Conditions:** School Band: high_school
- **Stages:** 3 (3 nodes, entry: `stage1`)
- **Stage 1 (`stage1`):**
  - **Prompt (EN):** After evening cram sessions at {school}, an attentive classmate hands you a handwritten note asking if you would like to study together—and perhaps start seeing each other. University entrance preparation is intensifying.
  - **Prompt (VI):** Sau buổi ôn thi chiều tại {school}, một người bạn cùng khối gửi bạn mảnh giấy viết tay ngỏ lời muốn cùng ôn bài và bắt đầu tìm hiểu nhau nghiêm túc, đúng lúc áp lực thi đại học đang tăng cao.
  - **[`accept_study_romance`] Accept warmly and set a disciplined study-date schedule together** (*Nhận lời và cùng nhau đặt lịch học nhóm kỷ luật*)
    - w=100: You begin dating while spending afternoons solving practice exams across the library table. / Hai bạn chính thức hẹn hò và dành nhiều buổi chiều cùng nhau giải đề ôn thi tại thư viện trường. [Effects: Happiness +8, Smarts +2 | -> Stage Node: stage2_balance | Add School Lover]
  - **[`prioritize_exams_only`] Explain respectfully that you want to focus strictly on entrance exams** (*Từ chối khéo léo để tập trung toàn lực cho kỳ thi đại học*)
    - w=100: Your classmate respects your honesty. With zero emotional distraction, your mock test scores climb steadily. / Người bạn ấy tôn trọng sự thẳng thắn của bạn. Không bị phân tâm, điểm thi thử của bạn tăng lên vững chắc. [Effects: Happiness -1, Smarts +5, Stress -2 | GPA +0.2]
- **Stage 2 (`stage2_balance`):**
  - **Prompt (EN):** Midterm rankings are posted on the bulletin board, and {parent} notices you staying out later after school. They ask calmly whether your relationship is helping or hurting your academic goals.
  - **Prompt (VI):** Bảng xếp hạng giữa kỳ vừa được niêm yết và {parent} nhận thấy bạn dạo này về nhà muộn hơn. Gia đình hỏi thẳng liệu chuyện tình cảm có ảnh hưởng tới mục tiêu học tập hay không.
  - **[`show_joint_study_plan`] Introduce {partner} transparently and prove your joint GPA progress** (*Thẳng thắn giới thiệu {partner} và chứng minh kết quả học tập cùng tiến bộ của cả hai*) {Tag: high_smarts}
    - w=80: {parent} is reassured by your maturity and steady scores, giving you room to manage your schedule responsibly. / {parent} yên tâm trước sự chững chạc cùng bảng điểm ổn định của bạn, cho phép bạn tự chủ thời gian biểu. [Effects: Happiness +5, Stress -4 | -> Stage Node: stage3_future]
    - w=20: {parent} still enforces an earlier evening curfew until mock exam marks rise another tier. / {parent} vẫn quy định giờ về nhà sớm hơn cho tới khi điểm thi thử của bạn tăng thêm một bậc. [Effects: Stress +4 | -> Stage Node: stage3_future]
  - **[`hide_relationship`] Keep the relationship secret and sneak out on weekends** (*Giấu gia đình và tranh thủ gặp nhau vào cuối tuần*)
    - w=50: You manage to keep things quiet for a while, though constant secrecy drains your concentration. / Bạn tạm thời giữ kín được chuyện này, nhưng việc phải che giấu liên tục khiến bạn giảm tập trung. [Effects: Happiness +2, Smarts -2, Stress +6 | -> Stage Node: stage3_future | GPA -0.1]
    - w=50: {parent} finds out through a family acquaintance, triggering a tense evening conversation at home. / {parent} vô tình biết chuyện qua người quen, dẫn đến cuộc nói chuyện khá căng thẳng trong gia đình. [Effects: Happiness -5, Stress +8 | -> Stage Node: stage3_future]
- **Stage 3 (`stage3_future`):**
  - **Prompt (EN):** As graduation nears, you and {partner} realize your preferred universities lie in different cities. You sit together on the quiet school courtyard bench to decide what comes next.
  - **Prompt (VI):** Kỳ tốt nghiệp đến gần, bạn và {partner} nhận ra hai trường đại học mục tiêu của cả hai nằm ở hai thành phố khác nhau. Hai người ngồi lại trên ghế đá sân trường để quyết định bước tiếp theo.
  - **[`commit_mutual_growth`] Promise to support each other’s top academic choices and stay committed** (*Cam kết ủng hộ lựa chọn học thuật tốt nhất của nhau và tiếp tục đồng hành*)
    - w=100: Mutual encouragement turns pre-exam anxiety into determination, strengthening both your bond and your grades. / Sự động viên chân thành biến áp lực thi cử thành động lực, giúp cả tình cảm lẫn thành tích học tập đều vững vàng. [Effects: Happiness +7, Smarts +4, Stress -4 | GPA +0.2]
  - **[`part_amicably`] Part amicably as friends to pursue separate paths without pressure** (*Chia tay nhẹ nhàng trong sự tôn trọng để mỗi người vững bước riêng*)
    - w=100: It aches at first, yet the respectful farewell leaves you with warm memories and complete focus for final exams. / Dù có chút hụt hẫng ban đầu, lời tạm biệt văn minh để lại ký ức đẹp và giúp bạn toàn tâm cho kỳ thi cuối cấp. [Effects: Happiness -3, Smarts +5, Karma +3 | GPA +0.25]

### 8. `school_hs_confession_rumor` — Anonymous School Confession & Rumor Drama / Drama Confession & Tin Đồn Trường Học
- **Source / Pool:** `src/data/schoolLifeEvents.ts` · Daily / Ordinary (School) (`school_life`)
- **Ages:** 15–17 | **Conditions:** School Band: high_school
- **Stages:** 2 (2 nodes, entry: `stage1`)
- **Stage 1 (`stage1`):**
  - **Prompt (EN):** An anonymous post on the {school} student confession page implies you copied a senior’s lab report to earn top marks. Within an hour, the thread has dozens of speculative comments.
  - **Prompt (VI):** Một bài đăng ẩn danh trên trang confession của {school} bóng gió rằng bạn chép báo cáo thực hành của khóa trên để lấy điểm cao. Chỉ sau một giờ, bài viết đã thu hút hàng chục bình luận suy đoán.
  - **[`publish_draft_history`] Share your timestamped draft notes calmly with the teacher and page admins** (*Gửi lịch sử bản nháp có dấu thời gian rõ ràng cho giáo viên và quản trị trang*) {Tag: high_smarts}
    - w=85: Your teacher verifies your original lab calculations immediately, and the page administrators remove the defamatory post with a correction notice. / Giáo viên lập tức xác nhận toàn bộ số liệu thực nghiệm do bạn tự làm, và quản trị trang gỡ bài sai sự thật kèm thông báo đính chính. [Effects: Happiness +4, Karma +4, Stress -4 | -> Stage Node: stage2_aftermath]
    - w=15: The post is removed by evening, though a handful of gossipers still whisper in the stairwell. / Bài đăng bị gỡ vào buổi tối, dù một vài người thích bàn tán vẫn còn xì xào ở hành lang. [Effects: Stress +3 | -> Stage Node: stage2_aftermath]
  - **[`ignore_dignified`] Refuse to engage online and let your classroom work speak for itself** (*Không đôi co trên mạng xã hội và để năng lực thực tế tự chứng minh*)
    - w=70: Without fuel, the rumor loses momentum in two days, and your next live lab presentation settles all doubt. / Không có tranh cãi tiếp sức, tin đồn nhanh chóng lắng xuống sau hai ngày và buổi thuyết trình trực tiếp kế tiếp xóa tan mọi nghi ngờ. [Effects: Smarts +2, Karma +3, Stress +2 | -> Stage Node: stage2_aftermath]
    - w=30: Silence leaves the rumor circulating longer than expected, dampening your popularity this semester. / Sự im lặng khiến tin đồn lan truyền lâu hơn dự kiến, ảnh hưởng đôi chút tới uy tín của bạn trong học kỳ. [Effects: Happiness -4, Stress +5 | -> Stage Node: stage2_aftermath | Popularity -6]
  - **[`fire_back_publicly`] Post a sharp public rebuttal accusing your academic rival** (*Đăng bài phản pháo gay gắt và chỉ đích danh đối thủ học tập*)
    - w=100: The online argument escalates into a wider disciplinary inquiry, earning a conduct warning from the student affairs office. / Cuộc đấu khẩu trên mạng lan rộng khiến ban nề nếp vào cuộc và gửi nhắc nhở hạnh kiểm cho cả hai bên. [Effects: Happiness -5, Karma -5, Stress +8 | -> Stage Node: stage2_aftermath | Add School Rival]
- **Stage 2 (`stage2_aftermath`):**
  - **Prompt (EN):** The student newspaper editor asks if you would like to help draft a digital etiquette charter for {school} student pages to prevent anonymous harassment.
  - **Prompt (VI):** Ban biên tập câu lạc bộ truyền thông hỏi bạn có muốn tham gia soạn thảo bộ quy tắc ứng xử trực tuyến cho các trang cộng đồng của {school} hay không.
  - **[`coauthor_charter`] Co-author the student digital ethics guideline** (*Đồng soạn thảo bộ quy tắc văn hóa trực tuyến cho học sinh*)
    - w=100: The principal endorses the charter schoolwide, turning a stressful rumor into respected student leadership. / Ban giám hiệu thông qua bộ quy tắc áp dụng toàn trường, biến sự cố tin đồn thành dấu ấn lãnh đạo đáng nể của bạn. [Effects: Happiness +6, Smarts +2, Karma +6, Stress -5 | Popularity +8]
  - **[`step_back_focus`] Politely decline and return your energy to coursework** (*Lịch sự từ chối để tập trung hoàn toàn vào việc học*)
    - w=100: You leave the drama behind cleanly and finish the term with steady academic poise. / Bạn khép lại hoàn toàn mọi ồn ào và hoàn thành học kỳ với kết quả vững vàng. [Effects: Smarts +2, Stress -4 | GPA +0.1]

### 9. `school_hs_class_fund` — Class Fund & Yearbook Committee Dispute / Quỹ Lớp & Lễ Bế Giảng / Kỷ Yếu
- **Source / Pool:** `src/data/schoolLifeEvents.ts` · Daily / Ordinary (School) (`school_life`)
- **Ages:** 15–17 | **Conditions:** School Band: high_school
- **Stages:** 2 (2 nodes, entry: `stage1`)
- **Stage 1 (`stage1`):**
  - **Prompt (EN):** Your homeroom is planning its yearbook photo session and end-of-year celebration. The committee proposes a premium package costing {usd:85} per student, sparking concern among classmates on tighter budgets.
  - **Prompt (VI):** Lớp bạn đang lên kế hoạch chụp kỷ yếu và tổ chức lễ bế giảng. Ban đại diện đề xuất gói dịch vụ cao cấp mức đóng {usd:85} mỗi học sinh, khiến nhiều bạn có hoàn cảnh tiết kiệm bày tỏ lo ngại.
  - **[`propose_transparent_budget`] Draft a transparent tiered budget that keeps core memories affordable ({usd:35})** (*Đề xuất bảng dự toán minh bạch với gói cơ bản tiết kiệm ({usd:35}) để ai cũng tham gia được*) {Cost $35 USD, Tag: high_smarts}
    - w=85: Your clear line-by-line spreadsheet wins an overwhelming class vote and eases financial pressure for every family. / Bảng dự toán rõ ràng từng hạng mục của bạn nhận được sự đồng thuận áp đảo của cả lớp và giảm gánh nặng cho nhiều gia đình. [Effects: Happiness +5, Karma +6, Cash -$35 USD | -> Stage Node: stage2_ceremony]
    - w=15: A few committee members grumble about scaling back decorations, yet the fair budget passes. / Một vài bạn trong ban tổ chức hơi tiếc phần trang trí cầu kỳ, nhưng phương án công bằng vẫn được thông qua. [Effects: Karma +4, Stress +2, Cash -$35 USD | -> Stage Node: stage2_ceremony]
  - **[`pay_premium_plus_sponsor`] Cover your share and quietly sponsor a classmate’s fee ({usd:170})** (*Đóng phần của mình và âm thầm hỗ trợ thêm suất cho một bạn khó khăn ({usd:170})*) {Cost $170 USD, Tag: high_wealth}
    - w=100: You arrange the extra payment discreetly through the homeroom teacher so nobody feels embarrassed or left out. / Bạn gửi khoản hỗ trợ kín đáo qua giáo viên chủ nhiệm để không bạn nào cảm thấy ngại ngùng hay bị bỏ lại phía sau. [Effects: Happiness +7, Karma +10, Cash -$170 USD | -> Stage Node: stage2_ceremony]
  - **[`support_premium_vote`] Vote for the premium package ({usd:85}) to get the best studio album** (*Ủng hộ gói cao cấp ({usd:85}) để có bộ ảnh kỷ yếu đẹp nhất*) {Cost $85 USD}
    - w=100: The premium package passes narrowly, though several classmates sit out the group shoot due to the cost. / Gói cao cấp được thông qua với tỷ lệ sát nút, nhưng một vài bạn trong lớp đành vắng mặt vì chi phí quá cao. [Effects: Happiness +1, Karma -3, Cash -$85 USD | -> Stage Node: stage2_ceremony]
- **Stage 2 (`stage2_ceremony`):**
  - **Prompt (EN):** On the afternoon of the photo shoot, sudden rain threatens the outdoor courtyard setup and the photographer asks whether to reschedule or improvise indoors.
  - **Prompt (VI):** Đúng chiều chụp ảnh kỷ yếu, cơn mưa bất chợt đổ xuống sân trường và nhiếp ảnh gia hỏi lớp muốn dời lịch hay chuyển vào hành lang lớp học.
  - **[`improvise_classroom_shoot`] Organize an intimate classroom and chalkboard portrait session** (*Tổ chức chụp ảnh kỷ niệm ấm cúng ngay tại phòng học và bảng đen*)
    - w=100: The candid chalkboard portraits turn out timeless and heartfelt, becoming everyone’s favorite page in the yearbook. / Những bức ảnh chân dung tự nhiên bên bảng đen hóa ra lại giàu cảm xúc nhất và trở thành trang kỷ yếu đáng nhớ của cả lớp. [Effects: Happiness +7, Karma +3 | Popularity +6]
  - **[`coordinate_reschedule`] Negotiate a free sunny-day reschedule with the studio** (*Thương lượng với studio dời sang một buổi nắng đẹp không phụ phí*)
    - w=100: Your calm negotiation secures a clear-sky reshoot the next weekend without extra fees. / Sự thương lượng khéo léo giúp lớp có buổi chụp bù trời trong xanh vào cuối tuần sau mà không phát sinh thêm chi phí. [Effects: Happiness +6, Smarts +2 | Popularity +5]

### 10. `school_hs_student_council` — Student Council & Club Presidency / Tranh Cử Hội Trưởng / Chủ Nhiệm CLB
- **Source / Pool:** `src/data/schoolLifeEvents.ts` · Daily / Ordinary (School) (`school_life`)
- **Ages:** 15–17 | **Conditions:** School Band: high_school
- **Stages:** 3 (3 nodes, entry: `stage1`)
- **Stage 1 (`stage1`):**
  - **Prompt (EN):** Nominations have opened for Student Council President and Academic Club Chair at {school}. Holding the office carries strong scholarship weight for university admissions.
  - **Prompt (VI):** Cuộc bầu cử Chủ tịch Hội Học sinh và Chủ nhiệm Câu lạc bộ Học thuật tại {school} vừa mở đơn ứng cử. Vị trí này mang lại điểm cộng rất lớn cho hồ sơ học bổng đại học.
  - **[`run_policy_platform`] Run on a practical platform: better library hours and transparent club funding** (*Ứng cử với cương lĩnh thiết thực: mở rộng giờ thư viện và minh bạch quỹ CLB*) {Tag: high_smarts}
    - w=80: Your grounded manifesto resonates with both teachers and students, earning you a spot in the final assembly debate. / Cương lĩnh thực tế của bạn thuyết phục được cả thầy cô lẫn học sinh, đưa bạn vào vòng tranh biện cuối tại hội trường. [Effects: Smarts +3, Stress +3 | -> Stage Node: stage2_debate]
    - w=20: You enter the final debate as an underdog against a charismatic senior. / Bạn bước vào vòng tranh biện với vị thế ít được chú ý hơn so với một anh chị khóa trên rất hoạt ngôn. [Effects: Stress +4 | -> Stage Node: stage2_debate]
  - **[`run_posters_event`] Fund printed flyers and a student feedback booth ({usd:45})** (*Tự đầu tư in tờ rơi và lập bàn lắng nghe ý kiến học sinh ({usd:45})*) {Cost $45 USD}
    - w=85: Students appreciate being listened to directly; your campaign gathers wide momentum heading into the debate. / Học sinh đánh giá cao việc được lắng nghe trực tiếp; chiến dịch của bạn thu hút sự ủng hộ rộng rãi trước vòng tranh biện. [Effects: Happiness +3, Karma +2, Cash -$45 USD | -> Stage Node: stage2_debate | Popularity +6]
    - w=15: Turnout at the booth is modest, though your prepared notes still qualify you for the final ballot. / Lượng người ghé bàn góp ý ở mức vừa phải, nhưng sự chuẩn bị nghiêm túc vẫn giúp bạn vào danh sách bầu cử chính thức. [Effects: Cash -$45 USD | -> Stage Node: stage2_debate]
  - **[`skip_election`] Serve quietly as a club member instead of campaigning** (*Đóng góp thầm lặng với tư cách thành viên CLB thay vì tranh cử*)
    - w=100: You avoid campaign stress while still logging steady club participation hours. / Bạn tránh được áp lực tranh cử mà vẫn tích lũy đều đặn điểm hoạt động ngoại khóa. [Effects: Happiness +2, Stress -3]
- **Stage 2 (`stage2_debate`):**
  - **Prompt (EN):** During the assembly Q&A, your rival challenges how you would balance student activities without lowering exam preparation standards.
  - **Prompt (VI):** Trong phần chất vấn tại hội trường, đối thủ đặt câu hỏi làm sao bạn có thể thúc đẩy phong trào mà không làm giảm chất lượng ôn thi của học sinh.
  - **[`answer_data_schedule`] Present a concrete calendar pairing quiet exam weeks with peer tutoring** (*Trình bày lịch trình cụ thể kết hợp tuần ôn thi yên tĩnh và nhóm kèm bài*)
    - w=80: Your clear, respectful answer wins applause across the auditorium and puts you ahead in the vote. / Câu trả lời rành mạch và tôn trọng của bạn nhận được tràng pháo tay khắp hội trường, giúp bạn bứt lên dẫn đầu. [Effects: Happiness +5, Smarts +3 | -> Stage Node: stage3_result]
    - w=20: The race remains razor-close as ballots are collected after homeroom. / Cuộc đua vẫn bám đuổi sát nút khi thùng phiếu được thu về sau giờ sinh hoạt. [Effects: Stress +3 | -> Stage Node: stage3_result]
  - **[`promise_extra_festivals`] Promise larger school festivals to rally student votes quickly** (*Hứa hẹn tổ chức thêm nhiều lễ hội lớn để thu hút phiếu bầu nhanh*)
    - w=55: Students cheer enthusiastically, though the faculty advisor looks skeptical about feasibility. / Nhiều học sinh hưởng ứng sôi nổi, nhưng cố vấn nhà trường tỏ vẻ băn khoăn về tính khả thi. [Effects: Happiness +3, Karma -2 | -> Stage Node: stage3_result]
    - w=45: Senior students question how the budget would cover extra events, narrowing your margin. / Học sinh khối trên đặt nghi vấn về ngân sách cho các sự kiện thêm, khiến tỷ lệ ủng hộ thu hẹp. [Effects: Stress +4 | -> Stage Node: stage3_result]
- **Stage 3 (`stage3_result`):**
  - **Prompt (EN):** Election results are announced on Friday morning. The faculty advisor invites you onto the stage to accept your mandate—or to join the cabinet as Vice Chair.
  - **Prompt (VI):** Kết quả bầu cử được công bố vào sáng thứ Sáu. Cố vấn nhà trường mời bạn lên khán đài nhận nhiệm vụ mới.
  - **[`accept_leadership_term`] Accept the mandate and launch your first student service initiative** (*Nhận nhiệm vụ và triển khai ngay sáng kiến phục vụ học sinh đầu tiên*)
    - w=75: Elected Student President! Your structured term earns a formal leadership commendation that strengthens future scholarship applications. / Bạn trúng cử Chủ tịch Hội Học sinh! Nhiệm kỳ bài bản mang về bằng khen lãnh đạo nổi bật, nâng tầm hồ sơ xét học bổng đại học. [Effects: Happiness +9, Smarts +3, Karma +5 | Popularity +12 | GPA +0.15]
    - w=25: You finish a close runner-up and serve ably as Vice Chair, still earning strong extracurricular recognition. / Bạn về nhì sát nút và đảm nhiệm vai trò Phó Chủ nhiệm đầy trách nhiệm, vẫn ghi nhận điểm ngoại khóa rất cao. [Effects: Happiness +5, Smarts +2, Karma +4 | Popularity +6]

### 11. `school_uni_dorm_friction` — Dormitory & Roommate Friction / Mâu Thuẫn Bạn Cùng Phòng Ký Túc Xá
- **Source / Pool:** `src/data/schoolLifeEvents.ts` · Daily / Ordinary (School) (`school_life`)
- **Ages:** 18–28 | **Conditions:** School Band: university
- **Stages:** 2 (3 nodes, entry: `stage1`)
- **Stage 1 (`stage1`):**
  - **Prompt (EN):** During midterm season at {school}, your roommate hosts loud voice-chat gaming sessions past 2:00 AM and repeatedly leaves shared utilities unpaid.
  - **Prompt (VI):** Giữa mùa thi giữa kỳ tại {school}, bạn cùng phòng thường xuyên mở mic chơi game ồn ào quá 2 giờ sáng và nhiều lần chậm đóng phần chi phí sinh hoạt chung.
  - **[`hold_room_meeting`] Propose a written quiet-hours and utility-split agreement calmly** (*Bình tĩnh đề xuất quy ước giờ yên tĩnh và chia hóa đơn minh bạch bằng văn bản*) {Tag: high_karma}
    - w=70: Your roommate admits they lost track of exam week, switches to headphones after 11:00 PM, and settles their utility balance. / Bạn cùng phòng thừa nhận đã thiếu để ý tuần thi, chuyển sang dùng tai nghe sau 23 giờ và thanh toán đầy đủ phần hóa đơn chung. [Effects: Happiness +5, Karma +3, Stress -5 | -> Stage Node: stage2_resolve]
    - w=30: Your roommate agrees reluctantly, though the peace holds only for a few nights before noise resumes. / Bạn cùng phòng miễn cưỡng gật đầu, nhưng sự yên tĩnh chỉ duy trì được vài đêm rồi tiếng ồn lại tiếp diễn. [Effects: Happiness -2, Stress +5 | -> Stage Node: stage2_escalate]
  - **[`request_dorm_transfer`] File a formal room-transfer request with housing administration ({usd:120})** (*Nộp đơn xin chuyển sang phòng học thuật yên tĩnh qua ban quản lý KTX ({usd:120})*) {Cost $120 USD}
    - w=100: Housing administration approves your transfer to a quiet upper-floor wing, restoring your sleep and study rhythm immediately. / Ban quản lý ký túc xá duyệt chuyển bạn sang khu phòng yên tĩnh hơn, khôi phục ngay giấc ngủ và nhịp học tập. [Effects: Happiness +4, Health +4, Stress -6, Cash -$120 USD | GPA +0.15]
  - **[`endure_silently`] Buy earplugs and study late at the 24-hour campus library instead** (*Mua nút bịt tai và chuyển sang ôn bài muộn tại thư viện trường*)
    - w=100: You avoid confrontation, though chronic sleep debt weighs on your energy through midterms. / Bạn tránh được va chạm trực tiếp, nhưng việc thiếu ngủ kéo dài ảnh hưởng đáng kể tới thể lực mùa thi. [Effects: Health -4, Smarts +2, Stress +6 | -> Stage Node: stage2_escalate]
- **Stage 2 (`stage2_resolve`):**
  - **Prompt (EN):** With clear ground rules in place, your roommate invites you to split bulk groceries and share lecture summaries before finals.
  - **Prompt (VI):** Khi nội quy phòng đã đi vào nề nếp, bạn cùng phòng rủ bạn góp chung mua thực phẩm tiết kiệm và trao đổi tài liệu ôn thi cuối kỳ.
  - **[`team_up_finals`] Accept—turn a rocky start into a supportive campus friendship** (*Đồng ý và biến khởi đầu trắc trở thành tình bạn sinh viên gắn bó*)
    - w=100: Splitting meal prep saves you {usd:140} over the semester and gives you a reliable ally on campus. / Việc nấu ăn chung giúp bạn tiết kiệm {usd:140} trong học kỳ và có thêm một người bạn đáng tin cậy nơi giảng đường. [Effects: Happiness +6, Smarts +2, Cash +$140 USD | GPA +0.15 | Add Best Friend]
  - **[`keep_polite_distance`] Keep schedules separate while maintaining respectful coexistence** (*Giữ sinh hoạt riêng tư và duy trì sự tôn trọng lịch sự*)
    - w=100: The remainder of the academic year passes peacefully and predictably. / Phần còn lại của năm học trôi qua yên ổn và gọn gàng. [Effects: Happiness +3, Stress -3]
- **Stage 2 (`stage2_escalate`):**
  - **Prompt (EN):** The dorm resident advisor visits after a neighbor files a noise complaint and asks for your honest account of the situation.
  - **Prompt (VI):** Quản lý ký túc xá tới kiểm tra sau khi phòng bên phản ánh tiếng ồn và hỏi bạn trình bày trung thực tình hình thực tế.
  - **[`report_factually`] Give a factual, unemotional summary so housing reassigns the room fairly** (*Trình bày khách quan, đúng sự thật để ban quản lý sắp xếp lại phòng hợp lý*)
    - w=100: The advisor reassigns your roommate at zero fee to you, giving you quiet evenings for the rest of the term. / Ban quản lý điều chuyển bạn cùng phòng mà bạn không phải tốn phí, trả lại không gian học tập yên tĩnh suốt kỳ học. [Effects: Happiness +4, Health +4, Stress -6 | GPA +0.15]
  - **[`cover_for_roommate`] Downplay the complaint to avoid making an enemy in the dorm** (*Nói giảm nhẹ sự việc để tránh căng thẳng trong ký túc xá*)
    - w=100: The advisor leaves with a mild warning, and the disrupted sleep costs you focus during final exams. / Quản lý chỉ nhắc nhở nhẹ, và tình trạng mất ngủ tiếp diễn khiến kết quả thi cuối kỳ bị ảnh hưởng. [Effects: Health -3, Stress +5 | GPA -0.15]

### 12. `school_uni_capstone_ghosting` — Capstone Group Project Ghosting / Đồng Đội "Bùng" Đồ Án Cuối Kỳ
- **Source / Pool:** `src/data/schoolLifeEvents.ts` · Daily / Ordinary (School) (`school_life`)
- **Ages:** 18–28 | **Conditions:** School Band: university
- **Stages:** 3 (3 nodes, entry: `stage1`)
- **Stage 1 (`stage1`):**
  - **Prompt (EN):** Forty-eight hours before your weighted capstone presentation at {school}, two of your four teammates stop answering messages and have uploaded zero slides or analysis.
  - **Prompt (VI):** Chỉ còn 48 giờ trước buổi bảo vệ đồ án môn học có hệ số cao tại {school}, hai trong bốn thành viên nhóm đột ngột mất liên lạc và chưa nộp bất kỳ phần phân tích hay slide nào.
  - **[`document_and_alert_prof`] Compile version-history logs and notify the professor immediately** (*Tổng hợp lịch sử đóng góp và báo cáo ngay cho giảng viên phụ trách*) {Tag: high_smarts}
    - w=85: The professor appreciates the early notice and authorizes individual contribution grading if the two teammates fail to deliver. / Giảng viên ghi nhận việc báo sớm có căn cứ và đồng ý chấm điểm riêng theo mức độ đóng góp thực tế nếu hai thành viên kia tiếp tục vắng mặt. [Effects: Karma +3, Stress -2 | -> Stage Node: stage2_sprint]
    - w=15: The professor reminds you that group management is part of the rubric, insisting the full deliverable must still stand. / Giảng viên nhắc rằng quản lý nhóm cũng nằm trong tiêu chí chấm điểm và yêu cầu đồ án vẫn phải hoàn chỉnh đúng hạn. [Effects: Stress +6 | -> Stage Node: stage2_sprint]
  - **[`carry_entire_project`] Pull two focused all-nighters with your remaining reliable teammate** (*Thức trắng hai đêm cùng người bạn có trách nhiệm còn lại để gánh toàn bộ đồ án*)
    - w=100: You divide the missing modules methodically and produce a coherent deck just before dawn. / Hai bạn chia lại phần việc bị bỏ trống một cách khoa học và hoàn thiện bài trình bày ngay trước rạng sáng. [Effects: Health -5, Smarts +5, Stress +8 | -> Stage Node: stage2_sprint]
- **Stage 2 (`stage2_sprint`):**
  - **Prompt (EN):** Ten minutes before the defense begins, the two missing teammates walk into the lecture hall asking to read the introduction slide so their names stay on the cover.
  - **Prompt (VI):** Mười phút trước giờ bảo vệ, hai thành viên mất liên lạc bất ngờ xuất hiện trong giảng đường, xin đọc phần mở đầu để giữ tên trên trang bìa.
  - **[`keep_honest_credits`] Submit the honest contribution breakdown and handle the technical defense yourself** (*Nộp bảng phân công thực tế trung thực và tự đảm nhận phần phản biện chuyên môn*)
    - w=100: You command every question from the grading panel with clarity while the free-riders cannot answer basic follow-ups. / Bạn trả lời rành mạch mọi câu hỏi từ hội đồng chấm điểm trong khi những người không làm bài hoàn toàn lúng túng. [Effects: Smarts +4, Karma +4, Stress -4 | -> Stage Node: stage3_grade]
  - **[`let_them_read_intro`] Let them present the opening slide to avoid conflict before the panel** (*Để họ đọc phần mở đầu nhằm tránh tranh cãi ngay trước hội đồng*)
    - w=60: They stumble slightly on the opening figures, forcing you to step in cleanly during Q&A to rescue the score. / Họ đọc hơi vấp ở phần số liệu mở đầu, buộc bạn phải khéo léo đứng ra giải trình toàn bộ ở phần hỏi đáp để cứu điểm. [Effects: Smarts +2, Stress +4 | -> Stage Node: stage3_grade]
    - w=40: Their unprepared opening lowers the panel’s initial impression despite your strong technical chapters. / Màn mở đầu thiếu chuẩn bị của họ làm giảm ấn tượng ban đầu của hội đồng dù phần chuyên môn của bạn rất tốt. [Effects: Happiness -4, Stress +5 | -> Stage Node: stage3_grade | GPA -0.15]
- **Stage 3 (`stage3_grade`):**
  - **Prompt (EN):** Grades are posted after the defense. Your professor asks to speak briefly with you in the corridor about the quality of your analytical work.
  - **Prompt (VI):** Điểm đồ án được công bố ngay sau buổi bảo vệ. Giảng viên gọi bạn lại hành lang trao đổi ngắn về chất lượng phần phân tích của bạn.
  - **[`receive_commendation`] Thank the professor and ask for feedback on refining the research paper** (*Cảm ơn giảng viên và xin góp ý để hoàn thiện sâu hơn bài nghiên cứu*)
    - w=100: You receive an A-grade distinction and a faculty recommendation note for your academic transcript. / Bạn đạt điểm A xuất sắc cùng lời nhận xét đánh giá cao từ giảng viên cho bảng điểm học thuật. [Effects: Happiness +8, Smarts +4, Stress -5 | GPA +0.3]

### 13. `school_uni_internship_fork` — Prestigious Unpaid Internship vs. Paid Shift / Thực Tập Danh Tiếng Hay Đi Làm Thêm
- **Source / Pool:** `src/data/schoolLifeEvents.ts` · Daily / Ordinary (School) (`school_life`)
- **Ages:** 18–28 | **Conditions:** School Band: university
- **Stages:** 2 (2 nodes, entry: `stage1`)
- **Stage 1 (`stage1`):**
  - **Prompt (EN):** Summer recess at {school} brings a difficult career fork: a respected firm in {city} offers an unpaid mentorship internship with senior directors, while a busy commercial outlet offers a paid shift earning {usd:2600} over the term.
  - **Prompt (VI):** Kỳ nghỉ hè tại {school} đặt bạn trước ngã rẽ quan trọng: một công ty danh tiếng ở {city} mời thực tập không lương dưới sự hướng dẫn trực tiếp của giám đốc chuyên môn, còn công việc làm thêm trả ngay {usd:2600} trong kỳ.
  - **[`take_prestigious_internship`] Accept the unpaid prestigious internship and absorb {usd:450} in commuting costs** (*Nhận suất thực tập danh tiếng không lương và tự lo {usd:450} chi phí đi lại*) {Cost $450 USD, Tag: high_smarts}
    - w=100: Your work ethic stands out during weekly briefings. A senior director personally reviews your portfolio. / Tác phong làm việc chuyên nghiệp của bạn nổi bật trong các buổi họp tuần và được giám đốc trực tiếp góp ý hồ sơ năng lực. [Effects: Smarts +5, Stress +4, Cash -$450 USD | -> Stage Node: stage2_intern]
  - **[`take_paid_shift`] Take the paid summer shift ({usd:2600}) to build immediate savings** (*Chọn công việc làm thêm hưởng lương ({usd:2600}) để tích lũy tài chính ngay*)
    - w=100: Long shifts keep your schedule tight, yet depositing {usd:2600} into your bank account brings welcome financial breathing room. / Ca làm dày đặc khiến lịch trình khá kín, nhưng khoản thu nhập {usd:2600} mang lại sự chủ động tài chính rõ rệt. [Effects: Happiness +4, Health -2, Stress +3, Cash +$2,600 USD]
  - **[`juggle_both`] Negotiate part-time hours at the internship plus weekend paid shifts** (*Thương lượng thực tập bán thời gian kết hợp đi làm thêm cuối tuần*) {Tag: high_health}
    - w=65: The schedule is demanding, yet you earn {usd:1200} while still impressing your internship supervisor. / Lịch trình rất căng nhưng bạn vẫn kiếm được {usd:1200} đồng thời tạo ấn tượng tốt với người hướng dẫn thực tập. [Effects: Health -4, Smarts +4, Stress +7, Cash +$1,200 USD | -> Stage Node: stage2_intern]
    - w=35: Exhaustion catches up by August, forcing you to step back from the internship early while keeping {usd:1100} from weekend shifts. / Sự kiệt sức đến vào tháng Tám khiến bạn phải dừng thực tập sớm, chỉ giữ lại {usd:1100} tiền công làm thêm cuối tuần. [Effects: Happiness -3, Health -6, Stress +8, Cash +$1,100 USD]
- **Stage 2 (`stage2_intern`):**
  - **Prompt (EN):** On your final day at the firm, the director asks you to deliver a five-minute summary of your recommendations to the leadership table.
  - **Prompt (VI):** Ngày thực tập cuối cùng, giám đốc đề nghị bạn trình bày tóm tắt năm phút các đề xuất cải tiến trước ban lãnh đạo.
  - **[`deliver_sharp_briefing`] Present concise data-backed insights and stay in touch with your mentor** (*Trình bày ngắn gọn có số liệu minh chứng và giữ liên hệ chuyên nghiệp với người hướng dẫn*)
    - w=100: The director commends your clarity and promises to keep your name on file when full-time openings emerge in the next few years. / Ban lãnh đạo đánh giá cao sự sắc bén của bạn và hứa sẽ trực tiếp giới thiệu khi có vị trí chính thức trong vài năm tới. [Effects: Happiness +7, Smarts +4, Stress -4 | Schedule Arc: arc_internship_referral (+2-3y) | GPA +0.2]

### 14. `arc_internship_referral` — Former Mentor’s Career Referral / Lời Giới Thiệu Từ Người Hướng Dẫn Thực Tập
- **Source / Pool:** `src/data/schoolLifeEvents.ts` · Daily / Ordinary (School) (`arc_followup`)
- **Ages:** 20–38 | **Conditions:** Scheduled Follow-up Story Arc
- **Stages:** 2 (2 nodes, entry: `stage1`)
- **Stage 1 (`stage1`):**
  - **Prompt (EN):** True to their word from your university internship, your former director in {city} reaches out with a private invitation to consult on a high-visibility client launch.
  - **Prompt (VI):** Giữ đúng lời hứa từ kỳ thực tập đại học năm nào, vị giám đốc hướng dẫn cũ tại {city} bất ngờ liên hệ mời bạn tham gia cố vấn cho một dự án ra mắt quan trọng.
  - **[`accept_consulting_referral`] Accept the referral assignment and deliver a thorough report** (*Nhận lời mời và hoàn thành bản báo cáo chuyên môn xuất sắc*) {Tag: high_smarts}
    - w=85: Your work impresses the executive board, earning a {usd:4200} consulting honorarium and opening an active referral line for your career. / Bản báo cáo của bạn thuyết phục hoàn toàn ban điều hành, mang về khoản thù lao tư vấn {usd:4200} cùng uy tín giới thiệu trực tiếp cho sự nghiệp. [Effects: Happiness +7, Smarts +3, Cash +$4,200 USD | -> Stage Node: stage2_network | Popularity +6]
    - w=15: Tight deadlines test your endurance, yet you still collect a {usd:2200} stipend and a warm reference letter. / Tiến độ gấp rút khá áp lực nhưng bạn vẫn hoàn thành trọn vẹn, nhận thù lao {usd:2200} cùng thư giới thiệu uy tín. [Effects: Smarts +2, Stress +4, Cash +$2,200 USD | -> Stage Node: stage2_network]
  - **[`thank_and_reconnect_only`] Thank them graciously over coffee and stay connected for future roles** (*Hẹn gặp cà phê cảm ơn trang trọng và giữ kết nối cho các cơ hội sau*)
    - w=100: The conversation strengthens a valuable professional mentorship without stretching your current schedule. / Buổi trò chuyện củng cố mối quan hệ cố vấn nghề nghiệp quý giá mà không làm xáo trộn lịch trình hiện tại của bạn. [Effects: Happiness +4, Karma +2]
- **Stage 2 (`stage2_network`):**
  - **Prompt (EN):** Your former mentor invites you to speak briefly at a campus career panel at your alma mater.
  - **Prompt (VI):** Người hướng dẫn cũ mời bạn tham dự chia sẻ ngắn tại tọa đàm hướng nghiệp ở trường đại học cũ.
  - **[`speak_at_panel`] Share practical advice with current students** (*Chia sẻ kinh nghiệm thực tế cho các sinh viên khóa sau*)
    - w=100: Students and faculty warmly applaud your candid guidance, elevating your professional reputation. / Sinh viên và giảng viên đánh giá cao những chia sẻ thực tế của bạn, giúp uy tín cá nhân ngày càng vững vàng. [Effects: Happiness +6, Karma +5 | Popularity +6]

---

## 5. Family Life Multi-Stage Events (`FAMILY_LIFE_EVENTS`) (15)

### 1. `family_dinner_comparison` — Family Dinner & Constant Comparison / Bữa Cơm Gia Đình & Áp Lực So Sánh
- **Source / Pool:** `src/data/familyLifeEvents.ts` · Daily / Ordinary (Family) (`family_life`)
- **Ages:** 12–28 | **Conditions:** Living Parent
- **Stages:** 2 (3 nodes, entry: `stage1`)
- **Stage 1 (`stage1`):**
  - **Prompt (EN):** Over a Sunday dinner at home, {parent} brings up a family friend’s child who supposedly won a major award or doubled their starting salary, then asks quietly when you will match that standard.
  - **Prompt (VI):** Trong bữa cơm gia đình tối Chủ nhật, {parent} lại nhắc tới con của người quen vừa đạt thành tích lớn hoặc thu nhập vượt trội, rồi nhẹ nhàng hỏi bao giờ bạn mới đạt được như vậy.
  - **[`respond_calm_boundaries`] Acknowledge their care while calmly explaining your own timeline and progress** (*Ghi nhận sự kỳ vọng của gia đình nhưng điềm tĩnh chia sẻ lộ trình riêng của bạn*) {Tag: high_karma}
    - w=75: {parent} pauses, softens their tone, and admits they only worry about your long-term security. / {parent} lắng nghe một lúc, dịu giọng lại và chia sẻ rằng gia đình chỉ lo lắng cho tương lai lâu dài của bạn. [Effects: Happiness +4, Karma +3, Stress -4 | -> Stage Node: stage2_bridge]
    - w=25: {parent} still insists comparisons are meant to motivate you, though the dinner remains respectful. / {parent} vẫn cho rằng so sánh chỉ để tạo động lực, nhưng không khí bữa cơm vẫn giữ được sự tôn trọng. [Effects: Stress +3 | -> Stage Node: stage2_bridge]
  - **[`argue_defensively`] Push back sharply and leave the dining table early** (*Phản ứng gay gắt và đứng dậy rời bàn ăn sớm*)
    - w=100: An uncomfortable silence settles over the house for several days after the abrupt exit. / Không khí lạnh nhạt bao trùm cả nhà suốt mấy ngày sau khi bạn rời bàn ăn trong bức xúc. [Effects: Happiness -5, Stress +6 | -> Stage Node: stage2_cool_down]
  - **[`channel_into_drive`] Stay silent at dinner and pour the frustration into late-night self-improvement** (*Im lặng lắng nghe rồi biến áp lực thành động lực tự học buổi tối*)
    - w=100: You keep peace at the table and channel your focus into measurable growth, though the unspoken weight lingers. / Bạn giữ hòa khí trong bữa ăn và dồn sức rèn luyện năng lực, dù áp lực trong lòng vẫn còn đọng lại. [Effects: Happiness -1, Smarts +4, Stress +4]
- **Stage 2 (`stage2_bridge`):**
  - **Prompt (EN):** Later that week, {parent} invites you for an evening tea and asks what concrete support would genuinely help your current goals.
  - **Prompt (VI):** Cuối tuần đó, {parent} pha trà mời bạn ngồi trò chuyện riêng và hỏi gia đình có thể hỗ trợ điều gì thiết thực nhất cho kế hoạch của bạn.
  - **[`share_concrete_plan`] Walk through your realistic milestones for the coming year** (*Chia sẻ cụ thể từng mục tiêu thực tế trong năm tới*)
    - w=100: Seeing your clear structure transforms nagging into steady encouragement at home. / Nhìn thấy kế hoạch rõ ràng của bạn, những lời thúc ép dần chuyển thành sự đồng hành và tin tưởng. [Effects: Happiness +6, Smarts +2, Stress -5]
- **Stage 2 (`stage2_cool_down`):**
  - **Prompt (EN):** Three days later, you cross paths with {parent} in the kitchen before breakfast. Neither of you has spoken much since Sunday.
  - **Prompt (VI):** Ba ngày sau, bạn chạm mặt {parent} trong bếp trước bữa sáng. Cả hai vẫn còn khá kiệm lời kể từ tối Chủ nhật.
  - **[`apologize_for_tone`] Apologize for raising your voice while reaffirming mutual respect** (*Xin lỗi vì đã nóng nảy nhưng vẫn bày tỏ mong muốn được tôn trọng*)
    - w=100: {parent} accepts the olive branch and promises to measure their words more carefully in the future. / {parent} đón nhận thiện chí của bạn và hứa sẽ tế nhị hơn khi góp ý trong tương lai. [Effects: Happiness +4, Karma +4, Stress -4]
  - **[`stay_distant`] Grab breakfast quietly and keep emotional distance** (*Ăn sáng nhanh gọn và tiếp tục giữ khoảng cách*)
    - w=100: Routine resumes, though the warmth between you and {parent} takes longer to mend. / Nhịp sinh hoạt trở lại bình thường nhưng sự gần gũi giữa bạn và {parent} vẫn còn khoảng lặng. [Effects: Happiness -2, Stress +2]

### 2. `family_holiday_reunion` — Holiday Reunion & Intrusive Relatives / Tết / Lễ Lớn & Câu Hỏi Kém Duyên
- **Source / Pool:** `src/data/familyLifeEvents.ts` · Daily / Ordinary (Family) (`family_life`)
- **Ages:** 16–65 | **Conditions:** Living Parent
- **Stages:** 2 (2 nodes, entry: `stage1`)
- **Stage 1 (`stage1`):**
  - **Prompt (EN):** The annual {holiday} gathering fills your family’s living room with relatives. Within ten minutes, an outspoken uncle loudly asks about your exact salary, relationship plans, and when you will buy property.
  - **Prompt (VI):** Dịp sum họp {holiday} đông kín họ hàng trong phòng khách. Chưa đầy mười phút, một người chú thẳng tính hỏi lớn giữa bàn về mức lương cụ thể, chuyện lập gia đình và kế hoạch mua nhà của bạn.
  - **[`deflect_with_grace`] Offer a composed, polite non-answer and redirect the table to family stories** (*Trả lời khéo léo, giữ phép lịch sự rồi chuyển câu chuyện sang kỷ niệm gia đình*) {Tag: high_smarts}
    - w=85: Your poise draws quiet admiration from the room, and {parent} smiles with visible pride at your maturity. / Cách ứng xử điềm đạm của bạn khiến cả bàn nể phục, còn {parent} mỉm cười tự hào trước sự chững chạc của bạn. [Effects: Happiness +5, Karma +4, Stress -3 | -> Stage Node: stage2_gifts]
    - w=15: The uncle chuckles and drops the topic, though another cousin mutters a comparison nearby. / Người chú cười xòa rồi đổi chủ đề, dù một người họ hàng khác vẫn kịp nói thêm vài câu so sánh. [Effects: Karma +2, Stress +2 | -> Stage Node: stage2_gifts]
  - **[`set_blunt_boundary`] State firmly that personal finances and life timelines are private matters** (*Nói thẳng rằng thu nhập và kế hoạch cá nhân là chuyện riêng tư*)
    - w=60: The table falls quiet for a beat, then moves on—nobody presses intrusive questions for the rest of {holiday}. / Cả bàn lặng đi một nhịp rồi chuyển chủ đề khác; suốt dịp {holiday} không ai còn hỏi những câu thiếu tế nhị nữa. [Effects: Happiness +3, Stress -2 | -> Stage Node: stage2_gifts]
    - w=40: The older relatives take offense at your bluntness, leaving {parent} smoothing things over afterward. / Mấy bậc lớn tuổi hơi phật lòng vì câu nói quá thẳng, khiến {parent} phải đứng ra dàn hòa sau đó. [Effects: Happiness -2, Stress +4 | -> Stage Node: stage2_gifts]
  - **[`host_generous_table`] Step into the host role and pick up the holiday specialty tray ({usd:180})** (*Chủ động đứng ra tiếp khách và biếu gia đình mâm quà đặc sản dịp lễ ({usd:180})*) {Cost $180 USD, Tag: high_wealth}
    - w=100: Your thoughtful generosity shifts the entire mood of {holiday} from interrogation to warm appreciation. / Sự chu đáo và rộng rãi của bạn lập tức xoay chuyển bầu không khí {holiday} từ dò hỏi sang sự trân quý ấm áp. [Effects: Happiness +7, Karma +6, Cash -$180 USD | -> Stage Node: stage2_gifts]
- **Stage 2 (`stage2_gifts`):**
  - **Prompt (EN):** Before relatives depart, traditional {holiday} gifts and lucky envelopes are exchanged, and younger cousins gather around looking up to you.
  - **Prompt (VI):** Trước khi họ hàng ra về, mọi người trao nhau quà chúc mừng và phong bao dịp {holiday}, còn các em nhỏ quây quần đầy hào hứng.
  - **[`share_thoughtful_envelopes`] Prepare modest holiday gifts or lucky envelopes for elders and kids ({usd:120})** (*Chuẩn bị quà biếu người lớn tuổi và lì xì nhỏ cho các em ({usd:120})*) {Cost $120 USD}
    - w=100: Your respectful gesture wins genuine warmth across generations and leaves {parent} beaming. / Cử chỉ lễ nghĩa của bạn mang lại niềm vui trọn vẹn cho nhiều thế hệ và khiến {parent} rất hài lòng. [Effects: Happiness +7, Karma +6, Cash -$120 USD]
  - **[`help_clean_and_chat`] Stay back to help {parent} clear the dining table and wash up** (*Ở lại phụ {parent} thu dọn bàn tiệc và trò chuyện cuối ngày*)
    - w=100: In the quiet kitchen after the guests leave, {parent} slips you a warm blessing and {usd:150} for the year ahead. / Trong căn bếp yên ắng sau khi khách về, {parent} gửi lời chúc bình an và biếu bạn {usd:150} lấy may cho năm mới. [Effects: Happiness +6, Karma +4, Cash +$150 USD]

### 3. `family_parent_layoff` — Parental Layoff & Household Squeeze / Biến Cố Tài Chính Gia Đình
- **Source / Pool:** `src/data/familyLifeEvents.ts` · Daily / Ordinary (Family) (`family_life`)
- **Ages:** 14–40 | **Conditions:** Living Parent; Middle Class or Below
- **Stages:** 2 (2 nodes, entry: `stage1`)
- **Stage 1 (`stage1`):**
  - **Prompt (EN):** {parent} calls a serious household meeting after their employer downsizes their department. Monthly household bills are tightening, and an immediate shortfall of {usd:1800} looms.
  - **Prompt (VI):** {parent} tổ chức cuộc họp gia đình nghiêm túc sau khi công ty nơi họ làm việc cắt giảm nhân sự. Chi phí sinh hoạt trong nhà đang rất căng và trước mắt thiếu hụt khoảng {usd:1800}.
  - **[`contribute_savings`] Contribute {usd:1800} from your own savings to stabilize the household** (*Góp {usd:1800} từ tiền tiết kiệm cá nhân để ổn định chi tiêu gia đình*) {Cost $1,800 USD, Tag: high_wealth}
    - w=100: Your steady support lifts an immense burden off {parent}’s shoulders and buys precious time for a calm job search. / Sự hỗ trợ kịp thời của bạn trút bỏ gánh nặng lớn cho {parent} và tạo khoảng đệm bình tĩnh tìm việc mới. [Effects: Happiness +5, Karma +10, Stress -2, Cash -$1,800 USD | -> Stage Node: stage2_recovery]
  - **[`cut_expenses_help_resume`] Trim personal spending and help {parent} reorganize resumes and budget sheets** (*Thắt chặt chi tiêu cá nhân và cùng {parent} rà soát ngân sách, chuẩn bị hồ sơ xin việc*) {Tag: high_smarts}
    - w=85: Together you cut unnecessary subscriptions and polish {parent}’s professional portfolio, bringing immediate order to the household. / Hai người cùng cắt gọn các khoản chi chưa cần thiết và chỉnh chu hồ sơ ứng tuyển, giúp kinh tế gia đình lập tức ổn định trở lại. [Effects: Smarts +3, Karma +6, Stress +2 | -> Stage Node: stage2_recovery]
    - w=15: Tightening the belt feels stressful for everyone, yet your willingness to stand alongside {parent} keeps morale intact. / Việc thắt lưng buộc bụng khiến cả nhà khá căng thẳng, nhưng sự đồng lòng của bạn giúp tinh thần gia đình không suy sụp. [Effects: Karma +4, Stress +5 | -> Stage Node: stage2_recovery]
  - **[`stay_uninvolved`] Keep your own finances strictly separate while things settle** (*Giữ tách bạch tài chính cá nhân để tránh bị cuốn vào khó khăn*)
    - w=100: {parent} shoulders the squeeze quietly on their own, though a subtle distance grows between you. / {parent} lặng lẽ tự xoay xở vượt qua giai đoạn khó khăn, nhưng giữa hai người hình thành một khoảng cách khó nói. [Effects: Happiness -3, Karma -5]
- **Stage 2 (`stage2_recovery`):**
  - **Prompt (EN):** Four months later, {parent} receives two offers: a steady modest role with dependable hours, or a higher-risk commission position. They ask for your perspective.
  - **Prompt (VI):** Bốn tháng sau, {parent} nhận được hai lời mời: một công việc ổn định với thu nhập vừa phải, hoặc vị trí kinh doanh ăn hoa hồng rủi ro cao hơn. {parent} hỏi ý kiến bạn.
  - **[`advise_steady_role`] Recommend the dependable role for long-term family stability** (*Khuyên chọn công việc ổn định để bảo đảm sự an tâm lâu dài*)
    - w=100: {parent} settles smoothly into the new team. Household finances recover steadily and family trust is stronger than ever. / {parent} hòa nhập nhanh với môi trường mới. Kinh tế gia đình phục hồi vững chắc và sự gắn kết thêm bền chặt. [Effects: Happiness +7, Karma +4, Stress -5]
  - **[`advise_commission_role`] Encourage the commission track if they feel energized for the upside** (*Ủng hộ hướng thu nhập theo hiệu quả nếu {parent} tự tin vào sức bật*)
    - w=60: The gamble pays off! {parent} exceeds quarterly targets and thanks you with a heartfelt {usd:900} family gift. / Lựa chọn táo bạo thành công! {parent} vượt chỉ tiêu quý và gửi tặng bạn {usd:900} để cảm ơn sự tin tưởng. [Effects: Happiness +8, Cash +$900 USD]
    - w=40: Early months prove uneven, forcing another careful budget reset before earnings stabilize. / Những tháng đầu khá bấp bênh, khiến gia đình phải tiếp tục chi tiêu dè sẻn trước khi thu nhập ổn định. [Effects: Happiness -2, Stress +4]

### 4. `family_relative_bailout` — Relative’s Urgent Emergency Bailout / Người Thân Gặp Rắc Rối Vay Tiền Gấp
- **Source / Pool:** `src/data/familyLifeEvents.ts` · Daily / Ordinary (Family) (`family_life`)
- **Ages:** 20–68 | **Conditions:** Living Family or Sibling; Middle Class or Below
- **Stages:** 2 (2 nodes, entry: `stage1`)
- **Stage 1 (`stage1`):**
  - **Prompt (EN):** A close relative arrives at your door late in the evening after a failed business venture left them facing overdue supplier debts. They ask urgently to borrow {usd:4500}, promising to repay within two years.
  - **Prompt (VI):** Một người thân trong gia đình tìm đến bạn vào tối muộn sau khi việc làm ăn thua lỗ khiến họ bị nhà cung cấp đòi nợ gấp. Họ tha thiết xin vay {usd:4500} và hứa hoàn trả trong hai năm.
  - **[`lend_full_with_terms`] Lend the full {usd:4500} with a clear written repayment timeline** (*Cho vay đủ {usd:4500} kèm giấy hẹn hoàn trả rõ ràng*) {Cost $4,500 USD, Tag: high_wealth}
    - w=100: You wire the funds and sign a straightforward schedule together. Your relative leaves deeply relieved. / Bạn chuyển khoản hỗ trợ và cùng ký giấy xác nhận lộ trình trả nợ rõ ràng. Người thân ra về trong sự nhẹ nhõm. [Effects: Karma +8, Cash -$4,500 USD | -> Stage Node: stage2_follow | Schedule Arc: arc_relative_bailout_payback (+2-3y)]
  - **[`offer_smaller_gift`] Give {usd:1000} you can afford to lose with zero repayment expectation** (*Hỗ trợ thẳng {usd:1000} trong khả năng và không tính chuyện vay nợ*) {Cost $1,000 USD}
    - w=100: Setting a clean limit protects both your savings and long-term family harmony. / Việc đặt giới hạn rõ ràng giúp bảo vệ cả tiền tiết kiệm lẫn tình cảm gia đình lâu dài. [Effects: Karma +6, Stress -2, Cash -$1,000 USD]
  - **[`decline_loan_firmly`] Decline politely and help them review formal bank restructuring options** (*Từ chối khéo và chỉ giúp họ cách làm việc giãn nợ với ngân hàng*)
    - w=100: Your relative feels stung by the refusal, though your own financial foundation remains completely intact. / Người thân hơi chạnh lòng trước lời từ chối, nhưng nền tảng tài chính của bạn được bảo toàn trọn vẹn. [Effects: Karma -1, Stress +2]
- **Stage 2 (`stage2_follow`):**
  - **Prompt (EN):** Six months later, you notice the relative posting photos from an upscale weekend resort while no first installment has been mentioned.
  - **Prompt (VI):** Sáu tháng sau, bạn tình cờ thấy người thân ấy đăng ảnh nghỉ dưỡng cuối tuần khá sang trọng trong khi vẫn chưa đả động gì đến kỳ trả nợ đầu tiên.
  - **[`send_polite_reminder`] Send a calm, factual message referencing your agreed schedule** (*Gửi tin nhắn điềm tĩnh nhắc lại đúng lịch hoàn trả đã thỏa thuận*)
    - w=100: They respond quickly explaining the trip was work-sponsored and reaffirm their repayment commitment. / Họ nhanh chóng phản hồi giải thích chuyến đi do đối tác tài trợ và xác nhận vẫn giữ đúng cam kết trả nợ. [Effects: Karma +2, Stress -2]
  - **[`wait_until_due_date`] Wait patiently until the agreed two-year mark before raising the topic** (*Kiên nhẫn chờ đến đúng thời hạn hai năm rồi mới trao đổi thẳng thắn*)
    - w=100: You preserve calm family dinners for now and decide to judge by their actions when the due date arrives. / Bạn giữ hòa khí trong các buổi họp mặt gia đình và chờ xem thiện chí thực sự của họ khi đến hạn. [Effects: Karma +3, Stress +2]

### 5. `family_aging_parent_health` — Aging Parent’s Health Crisis / Cha Mẹ Tuổi Cao Lâm Bệnh
- **Source / Pool:** `src/data/familyLifeEvents.ts` · Daily / Ordinary (Family) (`family_life`)
- **Ages:** 28–75 | **Conditions:** Parent Age >= 60; Middle Class or Below
- **Stages:** 3 (3 nodes, entry: `stage1`)
- **Stage 1 (`stage1`):**
  - **Prompt (EN):** A late-night call from the municipal hospital informs you that {parent} collapsed from a sudden cardiovascular episode and requires an immediate specialist procedure.
  - **Prompt (VI):** Cuộc gọi lúc đêm muộn từ bệnh viện báo tin {parent} vừa ngất do biến cố tim mạch đột ngột và cần tiến hành can thiệp chuyên khoa ngay.
  - **[`fund_top_specialist`] Authorize the top specialist surgical unit and private recovery suite ({usd:6500})** (*Đăng ký kíp chuyên gia đầu ngành cùng phòng hồi sức chuyên biệt ({usd:6500})*) {Cost $6,500 USD, Tag: high_wealth}
    - w=100: The specialist team operates smoothly before dawn. Doctors report strong vital signs and an encouraging recovery outlook. / Ê-kíp chuyên khoa tiến hành can thiệp thành công trước bình minh. Bác sĩ thông báo chỉ số sinh tồn ổn định và tiên lượng hồi phục rất tốt. [Effects: Happiness +5, Karma +10, Stress -4, Cash -$6,500 USD | -> Stage Node: stage2_recovery_care]
  - **[`coordinate_public_care`] Use standard hospital insurance ({usd:1800}) and stay by their bedside overnight** (*Điều trị theo tuyến bảo hiểm bệnh viện ({usd:1800}) và túc trực chăm sóc suốt đêm*) {Cost $1,800 USD}
    - w=80: The public cardiology ward handles the procedure competently. Waking up to see you beside the bed brings tears of relief to {parent}. / Khoa tim mạch xử lý ca can thiệp an toàn. Tỉnh dậy thấy bạn túc trực bên giường, {parent} vô cùng xúc động và yên lòng. [Effects: Health -2, Karma +8, Stress +3, Cash -$1,800 USD | -> Stage Node: stage2_recovery_care]
    - w=20: Waiting room delays stretch your nerves thin, yet {parent} pulls through the critical window safely. / Thời gian chờ đợi ở hành lang bệnh viện khiến bạn vô cùng căng thẳng, nhưng {parent} đã vượt qua giai đoạn nguy kịch. [Effects: Health -3, Stress +7, Cash -$1,800 USD | -> Stage Node: stage2_recovery_care]
  - **[`coordinate_remotely`] Arrange basic coverage ({usd:900}) and ask relatives to monitor shifts** (*Lo thủ tục cơ bản ({usd:900}) và nhờ họ hàng thay phiên túc trực*) {Cost $900 USD}
    - w=100: {parent} stabilizes safely, though they quietly notice your absence during the hardest nights. / {parent} dần qua cơn nguy hiểm nhưng lặng lẽ chạnh lòng khi không thấy bạn trong những đêm mệt mỏi nhất. [Effects: Karma -4, Stress +2, Cash -$900 USD | -> Stage Node: stage2_recovery_care]
- **Stage 2 (`stage2_recovery_care`):**
  - **Prompt (EN):** Upon discharge, the physician recommends six months of supervised physiotherapy and daily medication monitoring for {parent}.
  - **Prompt (VI):** Khi xuất viện, bác sĩ khuyến nghị {parent} cần sáu tháng tập phục hồi chức năng và theo dõi thuốc đều đặn mỗi ngày.
  - **[`hire_home_nurse`] Hire a licensed visiting home-care nurse ({usd:2400})** (*Thuê điều dưỡng chuyên môn đến chăm sóc tại nhà ({usd:2400})*) {Cost $2,400 USD}
    - w=100: Professional home care ensures every exercise and prescription stays on track without exhausting your household. / Sự chăm sóc bài bản tại nhà giúp lịch uống thuốc và tập luyện đạt hiệu quả cao mà bạn vẫn giữ được nhịp sống ổn định. [Effects: Karma +6, Stress -4, Cash -$2,400 USD | -> Stage Node: stage3_reflection]
  - **[`personally_manage_rehab`] Adjust your schedule to drive {parent} to rehab sessions yourself** (*Tự sắp xếp công việc để trực tiếp đưa đón {parent} đi tập phục hồi*)
    - w=100: Early morning drives are tiring, yet the quiet conversations on the way home become cherished memories. / Những buổi sáng đưa đón khá vất vả, nhưng các cuộc trò chuyện ấm áp dọc đường trở thành kỷ niệm không thể quên. [Effects: Happiness +6, Health -2, Karma +9 | -> Stage Node: stage3_reflection]
- **Stage 3 (`stage3_reflection`):**
  - **Prompt (EN):** At the six-month checkup, the cardiologist clears {parent} for normal daily walks. Outside the clinic, {parent} takes your hand gratefully.
  - **Prompt (VI):** Trong buổi tái khám sau sáu tháng, bác sĩ xác nhận {parent} đã hồi phục tốt và có thể đi dạo hằng ngày. Ra khỏi phòng khám, {parent} nắm tay bạn đầy biết ơn.
  - **[`celebrate_quiet_meal`] Share a quiet celebratory meal and schedule regular annual checkups** (*Cùng ăn một bữa ấm cúng và đặt lịch khám sức khỏe định kỳ hằng năm*)
    - w=100: The scare reshapes your priorities for the better, deepening family gratitude across the years ahead. / Biến cố sức khỏe khiến cả nhà thêm trân trọng từng năm tháng bên nhau và gắn bó sâu sắc hơn. [Effects: Happiness +9, Karma +5, Stress -6]

### 6. `family_inlaws_move_in` — In-Laws Requesting to Move In / Bố Mẹ Hai Bên Muốn Chuyển Đến Sống Chung
- **Source / Pool:** `src/data/familyLifeEvents.ts` · Daily / Ordinary (Family) (`family_life`)
- **Ages:** 22–65 | **Conditions:** Partner or Spouse
- **Stages:** 2 (2 nodes, entry: `stage1`)
- **Stage 1 (`stage1`):**
  - **Prompt (EN):** {partner} shares that their parents are downsizing and hope to move into your home for a full year to save costs and stay close. Your home space is already fairly cozy.
  - **Prompt (VI):** {partner} trao đổi rằng bố mẹ bên ấy đang muốn thu gọn chỗ ở và chuyển sang sống chung với hai bạn trong một năm để tiết kiệm chi phí và gần gũi con cháu, dù không gian nhà hiện tại khá vừa vặn.
  - **[`welcome_with_ground_rules`] Welcome them warmly after agreeing on clear privacy and household routines** (*Đón tiếp chu đáo sau khi thống nhất nhẹ nhàng về không gian riêng và nếp sinh hoạt*) {Tag: high_karma}
    - w=75: Clear communication prevents friction; home-cooked dinners and mutual help make the arrangement surprisingly pleasant. / Sự trao đổi rõ ràng từ đầu giúp tránh va chạm; những bữa cơm ấm cúng và sự san sẻ việc nhà khiến cuộc sống chung rất dễ chịu. [Effects: Happiness +5, Karma +6, Cash +$600 USD | -> Stage Node: stage2_living]
    - w=25: Differing daily habits spark small kitchen misunderstandings, testing everyone’s patience. / Thói quen sinh hoạt khác biệt thỉnh thoảng gây chút bất đồng nhỏ trong bếp, đòi hỏi sự kiên nhẫn của cả hai bên. [Effects: Happiness -2, Stress +6 | -> Stage Node: stage2_living]
  - **[`subsidize_nearby_flat`] Offer {usd:3000} toward a modest rental apartment ten minutes away instead** (*Đề xuất hỗ trợ {usd:3000} thuê một căn hộ nhỏ cách nhà mười phút đi bộ*) {Cost $3,000 USD, Tag: high_wealth}
    - w=100: Close enough for Sunday dinners yet far enough for daily independence—{partner} praises your thoughtful solution. / Đủ gần để sum họp mỗi cuối tuần nhưng vẫn giữ sự tự do sinh hoạt hằng ngày—{partner} rất trân trọng giải pháp tinh tế này. [Effects: Happiness +7, Karma +7, Stress -4, Cash -$3,000 USD]
  - **[`refuse_firmly`] Decline outright to preserve your couple’s privacy** (*Từ chối dứt khoát để bảo vệ sự riêng tư của hai vợ chồng*)
    - w=100: Your home stays quiet, though {partner} feels caught awkwardly between you and their parents. / Ngôi nhà giữ được sự yên tĩnh, nhưng {partner} cảm thấy khó xử giữa bạn và gia đình bên ấy. [Effects: Happiness -3, Stress +4]
- **Stage 2 (`stage2_living`):**
  - **Prompt (EN):** Halfway through the year, {partner}’s parents insist on covering utility bills and ask if you mind them hosting extended relatives for a weekend.
  - **Prompt (VI):** Sau nửa năm sống chung, bố mẹ của {partner} ngỏ ý phụ đóng tiền điện nước và hỏi có tiện mời thêm vài người họ hàng sang chơi cuối tuần không.
  - **[`host_graciously`] Welcome the weekend gathering and thank them for their generosity** (*Vui vẻ đồng ý đón khách cuối tuần và trân trọng sự đóng góp của ông bà*)
    - w=100: The weekend dinner cements deep mutual respect between both sides of the family. / Bữa tiệc cuối tuần gắn kết sâu sắc tình cảm và sự tôn trọng giữa hai bên gia đình. [Effects: Happiness +6, Karma +5, Stress -3]
  - **[`suggest_restaurant_dinner`] Suggest meeting at a neighborhood restaurant ({usd:220}) to save housework** (*Gợi ý đặt bàn tại nhà hàng gần nhà ({usd:220}) để mọi người đỡ vất vả dọn dẹp*) {Cost $220 USD}
    - w=100: Everyone enjoys a relaxed evening without kitchen fatigue. / Cả nhà có một buổi tối thư thái, vui vẻ mà không ai phải mệt nhoài dọn bếp. [Effects: Happiness +6, Stress -4, Cash -$220 USD]

### 7. `family_joint_financial_fork` — Major Joint Financial Fork / Ngã Rẽ Tài Chính Vợ Chồng
- **Source / Pool:** `src/data/familyLifeEvents.ts` · Daily / Ordinary (Family) (`family_life`)
- **Ages:** 22–65 | **Conditions:** Partner or Spouse
- **Stages:** 2 (2 nodes, entry: `stage1`)
- **Stage 1 (`stage1`):**
  - **Prompt (EN):** You and {partner} sit down to review household savings. You have enough room to either deploy {usd:8000} into a disciplined long-term investment reserve, upgrade your daily lifestyle, or back {partner}’s small side venture.
  - **Prompt (VI):** Bạn và {partner} ngồi lại tổng kết kế hoạch tài chính chung. Hai người có thể dành {usd:8000} cho quỹ đầu tư dài hạn an toàn, nâng cấp tiện nghi sinh hoạt, hoặc góp vốn cho dự án kinh doanh nhỏ của {partner}.
  - **[`back_partner_venture`] Back {partner}’s small business venture with a milestone plan ({usd:8000})** (*Ủng hộ vốn ({usd:8000}) cho dự án riêng của {partner} kèm mốc kiểm soát rõ ràng*) {Cost $8,000 USD, Tag: high_wealth}
    - w=65: The venture finds loyal local customers in {city} quickly, returning {usd:13500} in net proceeds over the year. / Dự án nhanh chóng có lượng khách hàng ổn định tại {city}, mang về {usd:13500} lợi nhuận ròng trong năm. [Effects: Happiness +9, Smarts +2, Cash +$5,500 USD | -> Stage Node: stage2_review]
    - w=35: Operating costs run higher than projected, returning only {usd:4200}—yet your calm teamwork avoids blame. / Chi phí vận hành cao hơn dự tính nên chỉ thu hồi {usd:4200}, nhưng cách hai bạn cùng rút kinh nghiệm giúp tình cảm không rạn nứt. [Effects: Smarts +2, Stress +5, Cash -$3,800 USD | -> Stage Node: stage2_review]
  - **[`balanced_index_reserve`] Place {usd:5000} into conservative index savings and set aside {usd:1000} for a family treat** (*Dành {usd:5000} cho quỹ tích lũy an toàn và trích {usd:1000} chăm lo đời sống gia đình*) {Cost $6,000 USD, Tag: high_smarts}
    - w=100: The balanced compromise satisfies both prudence and enjoyment, yielding a calm {usd:850} annual return. / Phương án dung hòa làm hài lòng cả tính an toàn lẫn niềm vui sống, mang lại thêm {usd:850} tiền lãi ổn định. [Effects: Happiness +6, Stress -4, Cash -$150 USD | -> Stage Node: stage2_review]
  - **[`hold_cash_strictly`] Keep every dollar strictly in emergency cash without changes** (*Giữ nguyên toàn bộ tiền mặt dự phòng, chưa đầu tư hay chi tiêu thêm*)
    - w=100: Your emergency cushion stays safe, though {partner} wishes you were slightly more open to shared ambitions. / Quỹ dự phòng hoàn toàn an toàn, nhưng {partner} mong bạn cởi mở hơn với các kế hoạch phát triển chung. [Effects: Happiness -1, Stress -2]
- **Stage 2 (`stage2_review`):**
  - **Prompt (EN):** At year-end, {partner} suggests instituting a transparent quarterly budget check-in so both of you always stay aligned on big purchases.
  - **Prompt (VI):** Cuối năm, {partner} đề nghị duy trì buổi rà soát tài chính minh bạch mỗi quý để hai người luôn đồng thuận trước các quyết định lớn.
  - **[`adopt_quarterly_budget`] Adopt the quarterly household finance check-in together** (*Thống nhất duy trì buổi tổng kết tài chính gia đình định kỳ hằng quý*)
    - w=100: Shared financial clarity eliminates money anxiety and strengthens your partnership for years to come. / Sự minh bạch tài chính giúp xóa bỏ lo âu về tiền bạc và làm mối quan hệ ngày càng bền vững. [Effects: Happiness +6, Smarts +2, Stress -5]

### 8. `family_vacation_mishap` — Family Vacation Gone Wrong / Chuyến Du Lịch Gia Đình Gặp Sự Cố
- **Source / Pool:** `src/data/familyLifeEvents.ts` · Daily / Ordinary (Family) (`family_life`)
- **Ages:** 20–72 | **Conditions:** Partner or Spouse
- **Stages:** 2 (2 nodes, entry: `stage1`)
- **Stage 1 (`stage1`):**
  - **Prompt (EN):** On day one of a long-planned getaway with {partner}, a coastal storm cancels your ferry and the hotel informs you the booking agency failed to confirm your room.
  - **Prompt (VI):** Ngay ngày đầu tiên trong chuyến du lịch đã lên kế hoạch từ lâu cùng {partner}, bão biển làm hủy chuyến phà còn khách sạn báo đơn vị đặt phòng chưa xác nhận giữ chỗ.
  - **[`upgrade_local_inn`] Keep smiling, book a warm boutique inn nearby ({usd:650}), and improvise a cozy food tour** (*Giữ tâm trạng vui vẻ, đặt một khách sạn nhỏ ấm cúng gần đó ({usd:650}) và chuyển sang khám phá ẩm thực địa phương*) {Cost $650 USD}
    - w=100: Your steady humor rescues the trip instantly. Rain outside makes the local seafood stew and harbor views feel unforgettable. / Sự bình tĩnh và hài hước của bạn lập tức cứu vãn chuyến đi. Cơn mưa bên ngoài càng làm bữa ăn địa phương và khung cảnh trở nên đáng nhớ. [Effects: Happiness +8, Stress -4, Cash -$650 USD | -> Stage Node: stage2_agency]
  - **[`negotiate_compensation`] Document every receipt calmly and press the booking agency for an immediate rebooking** (*Lưu giữ đầy đủ chứng từ và yêu cầu đơn vị đặt phòng bố trí chỗ ở thay thế ngay lập tức*) {Tag: high_smarts}
    - w=80: Your calm persistence secures an upgraded suite at zero extra cost plus a {usd:300} travel voucher. / Sự kiên trì điềm đạm của bạn giúp nhận được phòng nâng hạng miễn phí kèm khoản hoàn bù {usd:300}. [Effects: Happiness +6, Smarts +2, Cash +$300 USD | -> Stage Node: stage2_agency]
    - w=20: Hours on hold leave everyone tired, though a basic standard room is finally arranged by nightfall. / Hàng giờ chờ tổng đài khiến cả nhà khá mệt, nhưng cuối cùng vẫn có phòng tiêu chuẩn trước khi trời tối. [Effects: Happiness -2, Stress +5 | -> Stage Node: stage2_agency]
  - **[`vent_in_lobby`] Lose patience in the lobby and debate who chose the agency** (*Mất kiên nhẫn ngay tại sảnh và tranh cãi xem ai là người đặt dịch vụ*)
    - w=100: The blame game dampens the entire weekend far more than the weather ever could. / Những lời trách móc làm mất vui cả kỳ nghỉ còn nặng nề hơn cả cơn mưa bão ngoài trời. [Effects: Happiness -6, Stress +7]
- **Stage 2 (`stage2_agency`):**
  - **Prompt (EN):** The skies clear completely on your final morning. You have half a day left before heading back to {city}.
  - **Prompt (VI):** Sáng cuối cùng trời quang mây tạnh hoàn toàn. Cả nhà còn nửa ngày trước khi quay lại {city}.
  - **[`enjoy_sunrise_walk`] Take a relaxed sunrise walk and capture a family portrait** (*Cùng nhau dạo biển đón bình minh và chụp tấm ảnh kỷ niệm gia đình*)
    - w=100: You return home refreshed, laughing about how well your household handles unexpected detours. / Bạn trở về nhà tràn đầy năng lượng và thêm trân quý sự ăn ý của gia đình mỗi khi gặp tình huống bất ngờ. [Effects: Happiness +7, Health +3, Stress -5]

### 9. `family_spouse_hidden_debt` — Partner’s Undisclosed Pre-Marriage Debt / Phát Hiện Khoản Nợ Ẩn Của Bạn Đời
- **Source / Pool:** `src/data/familyLifeEvents.ts` · Daily / Ordinary (Family) (`family_life`)
- **Ages:** 22–65 | **Conditions:** Partner or Spouse
- **Stages:** 3 (3 nodes, entry: `stage1`)
- **Stage 1 (`stage1`):**
  - **Prompt (EN):** While sorting mail for an insurance renewal, you open a final notice addressed to {partner} revealing an undisclosed {usd:9500} debt from before your relationship began.
  - **Prompt (VI):** Trong lúc sắp xếp giấy tờ gia hạn bảo hiểm, bạn phát hiện thông báo nhắc nợ cuối cùng gửi cho {partner} với khoản nợ cũ {usd:9500} chưa từng được chia sẻ trước khi hai người đến với nhau.
  - **[`talk_openly_tonight`] Sit down calmly tonight and ask for complete financial transparency** (*Ngồi lại trao đổi thẳng thắn vào tối nay và yêu cầu minh bạch toàn bộ giấy tờ*) {Tag: high_karma}
    - w=100: {partner} apologizes sincerely, explaining they felt ashamed of an old family medical loan and were trying to pay it off quietly. / {partner} chân thành xin lỗi, giải thích rằng đó là khoản vay chữa bệnh cũ cho gia đình và họ ngại làm bạn lo nên định tự trả âm thầm. [Effects: Stress +4 | -> Stage Node: stage2_plan]
  - **[`confront_angrily`] Confront {partner} immediately over the breach of trust** (*Chất vấn gay gắt {partner} vì đã che giấu sự thật quan trọng*)
    - w=100: A painful late-night argument erupts. Though {partner} reveals every statement, trust hangs by a thin thread. / Cuộc tranh cãi nặng nề kéo dài suốt đêm. Dù {partner} đã đưa ra toàn bộ sao kê, niềm tin giữa hai người bị tổn thương nghiêm trọng. [Effects: Happiness -7, Stress +9 | -> Stage Node: stage2_plan]
- **Stage 2 (`stage2_plan`):**
  - **Prompt (EN):** The statements sit on the table in full view. You must decide how your household will address the {usd:9500} obligation and rebuild honesty.
  - **Prompt (VI):** Toàn bộ bảng kê công nợ đã đặt rõ trước mặt. Bạn cần quyết định cách xử lý khoản nợ {usd:9500} này và hướng đi tiếp theo của mối quan hệ.
  - **[`clear_debt_together`] Pay off the {usd:9500} balance cleanly together and institute full joint transparency** (*Cùng tất toán dứt điểm {usd:9500} và cam kết minh bạch tài chính hoàn toàn từ nay về sau*) {Cost $9,500 USD, Tag: high_wealth}
    - w=100: Clearing the balance eliminates compounding interest immediately. {partner} is deeply moved by your steadfast grace. / Việc tất toán ngay giúp cắt đứt lãi phạt và áp lực đòi nợ. {partner} vô cùng trân trọng sự bao dung vững vàng của bạn. [Effects: Karma +8, Stress -4, Cash -$9,500 USD | -> Stage Node: stage3_trust]
  - **[`structured_repayment_separate`] Support a strict repayment plan funded from {partner}’s own budget** (*Thống nhất lộ trình trả nợ nghiêm ngặt bằng chính thu nhập riêng của {partner}*) {Tag: high_smarts}
    - w=100: {partner} takes full ownership of monthly installments while sharing every receipt openly with you. / {partner} nhận hoàn toàn trách nhiệm trả góp hằng tháng và chủ động công khai biên lai định kỳ với bạn. [Effects: Smarts +2, Stress -2 | -> Stage Node: stage3_trust]
  - **[`end_relationship_over_secrecy`] Conclude that financial secrecy is a line you cannot cross and separate** (*Nhận thấy sự thiếu trung thực tài chính là giới hạn không thể bỏ qua và quyết định chia tay*)
    - w=100: You separate calmly and legally protect your savings. Healing takes time, yet your personal boundaries remain unbroken. / Bạn chọn chia tay văn minh và bảo vệ trọn vẹn tài chính cá nhân. Dù cần thời gian nguôi ngoai, nguyên tắc sống của bạn được giữ vững. [Effects: Happiness -8, Stress -3]
- **Stage 3 (`stage3_trust`):**
  - **Prompt (EN):** A year later, the debt ledger is under complete control and every financial conversation between you and {partner} is open.
  - **Prompt (VI):** Một năm sau, khoản nợ đã được kiểm soát hoàn toàn và mọi trao đổi tài chính giữa bạn với {partner} đều minh bạch.
  - **[`turn_new_page`] Close the chapter and move forward with renewed trust** (*Khép lại chuyện cũ và cùng nhau bước tiếp với niềm tin mới*)
    - w=100: Surviving a difficult truth honestly leaves your relationship steadier and more transparent than before. / Cùng nhau vượt qua thử thách một cách thẳng thắn khiến mối quan hệ trưởng thành và gắn kết hơn trước. [Effects: Happiness +7, Karma +4, Stress -5]

### 10. `family_parent_teacher_conf` — Emergency Parent-Teacher Conference / Họp Phụ Huynh Khẩn Cấp
- **Source / Pool:** `src/data/familyLifeEvents.ts` · Daily / Ordinary (Family) (`family_life`)
- **Ages:** 24–65 | **Conditions:** Child Age 6–17
- **Stages:** 2 (2 nodes, entry: `stage1`)
- **Stage 1 (`stage1`):**
  - **Prompt (EN):** The homeroom teacher for {child} calls you in for an unscheduled afternoon meeting: {child}’s midterm marks slipped sharply after an argument with classmates during recess.
  - **Prompt (VI):** Giáo viên chủ nhiệm của {child} mời bạn lên trường họp đột xuất buổi chiều: điểm giữa kỳ của {child} giảm sút rõ rệt sau một xích mích với nhóm bạn trong giờ ra chơi.
  - **[`listen_before_judging`] Listen calmly to both the teacher and {child}’s side before deciding next steps** (*Lắng nghe trọn vẹn cả phía giáo viên lẫn tâm sự của {child} trước khi đưa ra hướng xử lý*) {Tag: high_karma}
    - w=100: {child} opens up that they felt overwhelmed by math drills and teased by a classmate. Hearing them out immediately lowers their guard. / {child} mở lòng kể rằng con bị áp lực môn Toán và bị bạn trêu chọc. Sự lắng nghe bình tĩnh giúp con cởi bỏ ngay tâm lý phòng vệ. [Effects: Happiness +3, Karma +5 | -> Stage Node: stage2_support]
  - **[`enforce_strict_discipline`] Impose a strict evening study schedule and confiscate gadgets immediately** (*Áp đặt lịch học nghiêm khắc mỗi tối và tạm thu toàn bộ thiết bị giải trí*)
    - w=55: Grades stop falling right away, though {child} turns quiet and distant at the dinner table. / Điểm số ngừng tụt dốc ngay sau đó, nhưng {child} trở nên ít nói và khép kín hơn trong bữa cơm. [Effects: Stress +3 | -> Stage Node: stage2_support]
    - w=45: Harsh pressure backfires initially, increasing tension at home until you slow down and talk. / Áp lực quá gắt ban đầu gây phản ứng ngược, làm không khí gia đình căng thẳng cho đến khi bạn dịu giọng lại. [Effects: Happiness -4, Stress +5 | -> Stage Node: stage2_support]
- **Stage 2 (`stage2_support`):**
  - **Prompt (EN):** The teacher outlines two ways to get {child} back on track before semester finals: hiring a gentle private tutor or dedicating thirty minutes each evening yourself.
  - **Prompt (VI):** Giáo viên gợi ý hai hướng giúp {child} bắt kịp tiến độ trước thi cuối kỳ: thuê gia sư hướng dẫn nhẹ nhàng hoặc bạn tự dành ba mươi phút mỗi tối đồng hành cùng con.
  - **[`hire_private_tutor`] Enroll {child} with a patient one-on-one tutor ({usd:900})** (*Đăng ký gia sư kèm riêng tận tâm cho {child} ({usd:900})*) {Cost $900 USD}
    - w=100: Structured tutoring restores {child}’s confidence and brings their semester averages back into the top quartile. / Gia sư kèm sát giúp {child} lấy lại sự tự tin và đưa điểm cuối kỳ trở lại nhóm khá giỏi. [Effects: Happiness +6, Stress -3, Cash -$900 USD]
  - **[`coach_every_evening`] Sit beside {child} for thirty focused minutes every night yourself** (*Tự dành ba mươi phút mỗi tối ngồi học và trò chuyện cùng {child}*)
    - w=100: Your steady presence heals both the school slump and the emotional rift. {child} beams when showing you their improved report card. / Sự đồng hành bền bỉ của bạn vừa cải thiện rõ rệt kết quả học tập vừa gắn kết tình cha mẹ con cái. {child} rạng rỡ khoe bảng điểm tiến bộ cuối kỳ. [Effects: Happiness +8, Karma +6, Stress -2]

### 11. `family_teen_career_dream` — Teen Child’s Unconventional Career Dream / Con Cái Muốn Theo Đuổi Đam Mê Nghệ Thuật / Khởi Nghiệp
- **Source / Pool:** `src/data/familyLifeEvents.ts` · Daily / Ordinary (Family) (`family_life`)
- **Ages:** 32–70 | **Conditions:** Child Age 15–18
- **Stages:** 2 (2 nodes, entry: `stage1`)
- **Stage 1 (`stage1`):**
  - **Prompt (EN):** {child} sits down with a thick portfolio of original design work and business sketches, announcing they want to pursue an unconventional creative startup path rather than a traditional corporate degree.
  - **Prompt (VI):** {child} mang theo tập phác thảo thiết kế cùng bản kế hoạch dự án dày cộp, bày tỏ mong muốn theo đuổi con đường sáng tạo hoặc khởi nghiệp thay vì ngành văn phòng truyền thống.
  - **[`support_with_safety_net`] Back their ambition with {usd:3500} in seed equipment on condition they finish core academic credentials** (*Hỗ trợ {usd:3500} trang thiết bị khởi đầu với điều kiện con vẫn hoàn thành nền tảng học vấn cốt lõi*) {Cost $3,500 USD, Tag: high_smarts}
    - w=100: {child} lights up at your trust and agrees eagerly to maintain strong school marks while building their portfolio. / {child} rạng rỡ trước sự tin tưởng của bạn và vui vẻ cam kết giữ vững thành tích học tập song song với việc phát triển dự án. [Effects: Happiness +7, Karma +6, Cash -$3,500 USD | -> Stage Node: stage2_showcase | Schedule Arc: arc_teen_dream_outcome (+3-4y)]
  - **[`encourage_self_funded_trial`] Give emotional blessing and challenge them to prove demand with a self-funded pilot** (*Ủng hộ tinh thần nhưng khuyến khích con tự chứng minh năng lực qua một dự án thử nghiệm nhỏ*)
    - w=100: {child} respects your grounded advice and begins taking weekend commissions to test their skills in the real market. / {child} trân trọng lời khuyên thực tế của bạn và bắt đầu nhận các đơn hàng nhỏ cuối tuần để tự kiểm chứng thị trường. [Effects: Happiness +4, Karma +4 | -> Stage Node: stage2_showcase | Schedule Arc: arc_teen_dream_outcome (+3-4y)]
  - **[`insist_traditional_degree`] Insist they follow a dependable traditional profession instead** (*Kiên quyết yêu cầu con chọn một ngành nghề truyền thống ổn định hơn*)
    - w=100: {child} closes their sketchbook quietly. They comply for now, though a lingering resentment clouds home conversations. / {child} lặng lẽ gấp tập phác thảo lại. Con tạm nghe lời nhưng nỗi buồn và sự xa cách đọng lại trong các cuộc trò chuyện. [Effects: Happiness -4, Stress +4]
- **Stage 2 (`stage2_showcase`):**
  - **Prompt (EN):** Months later, {child} is invited to exhibit their early prototype at a youth innovation showcase in {city}.
  - **Prompt (VI):** Vài tháng sau, {child} được mời trưng bày sản phẩm mẫu đầu tiên tại triển lãm sáng tạo trẻ ở {city}.
  - **[`attend_front_row`] Attend in the front row and introduce them to helpful contacts** (*Đến dự ở hàng ghế đầu và giới thiệu thêm vài mối quan hệ hữu ích cho con*)
    - w=100: Watching {child} present confidently on stage fills you with quiet pride. / Nhìn {child} tự tin thuyết trình trên sân khấu mang lại cho bạn niềm tự hào khó tả. [Effects: Happiness +8, Karma +4]

### 12. `family_adult_child_downpayment` — Adult Child’s Home or Startup Request / Con Trưởng Thành Xin Vốn Khởi Nghiệp / Mua Nhà
- **Source / Pool:** `src/data/familyLifeEvents.ts` · Daily / Ordinary (Family) (`family_life`)
- **Ages:** 40–85 | **Conditions:** Child Age 20–60
- **Stages:** 2 (2 nodes, entry: `stage1`)
- **Stage 1 (`stage1`):**
  - **Prompt (EN):** Over dinner, {child} shares a serious life milestone: they have found a first apartment in {city} (or a viable small-business storefront) and ask whether you can help with a {usd:18000} downpayment.
  - **Prompt (VI):** Trong bữa tối cuối tuần, {child} chia sẻ cột mốc quan trọng: con đã chọn được căn hộ đầu tiên tại {city} hoặc mặt bằng mở cửa hàng khả thi và hỏi bạn có thể hỗ trợ {usd:18000} tiền đặt cọc không.
  - **[`gift_full_downpayment`] Gift the full {usd:18000} downpayment to launch their next chapter** (*Tặng trọn {usd:18000} tiền đặt cọc để nâng bước chặng đường tự lập của con*) {Cost $18,000 USD, Tag: high_wealth}
    - w=100: {child} signs the closing paperwork cleanly and invites you over for the very first dinner in their new space. / {child} hoàn tất thủ tục bàn giao thuận lợi và mời bạn làm vị khách đầu tiên trong bữa cơm tân gia ấm cúng. [Effects: Happiness +10, Karma +9, Cash -$18,000 USD | -> Stage Node: stage2_milestone]
  - **[`offer_matching_grant`] Offer a {usd:7000} matching contribution alongside their own savings** (*Hỗ trợ đối ứng {usd:7000} song hành cùng phần tiết kiệm con tự tích lũy*) {Cost $7,000 USD}
    - w=100: Your balanced support helps close the gap while keeping {child}’s sense of independence intact. / Khoản hỗ trợ hợp lý giúp con rút ngắn chặng đường mà vẫn giữ trọn tinh thần tự chủ. [Effects: Happiness +7, Karma +6, Cash -$7,000 USD | -> Stage Node: stage2_milestone]
  - **[`protect_retirement_decline`] Explain honestly that you must safeguard your own retirement reserves** (*Thẳng thắn giải thích rằng bạn cần giữ an toàn cho quỹ hưu trí tuổi già*)
    - w=70: {child} understands your prudence and decides to save one more year before closing. / {child} thấu hiểu sự cẩn trọng của bạn và quyết định tích lũy thêm một năm nữa. [Effects: Karma +2, Stress -2]
    - w=30: {child} hides their disappointment politely, though visits feel slightly briefer for a few months. / {child} lịch sự giấu nỗi thất vọng, nhưng những lần ghé thăm có phần thưa hơn vài tháng sau đó. [Effects: Happiness -3]
- **Stage 2 (`stage2_milestone`):**
  - **Prompt (EN):** Six months later, {child} hosts a warm housewarming gathering and raises a toast thanking you for the foundation you built for the family.
  - **Prompt (VI):** Sáu tháng sau, {child} tổ chức buổi tân gia ấm áp và nâng ly cảm ơn nền tảng vững chắc mà bạn đã vun đắp cho gia đình.
  - **[`share_family_blessing`] Toast to their independence and offer a practical piece of life wisdom** (*Chúc mừng sự trưởng thành của con và gửi gắm lời nhắn nhủ chân thành*)
    - w=100: Seeing the next generation stand firmly on their own feet brings deep, enduring peace. / Nhìn thế hệ tiếp nối đứng vững trên đôi chân mình mang lại cảm giác mãn nguyện sâu sắc. [Effects: Happiness +9, Karma +4, Stress -4]

### 13. `family_estate_land_dispute` — Multi-Generational Family Estate Dispute / Tranh Chấp Đất Đai & Di Sản Gia Đình
- **Source / Pool:** `src/data/familyLifeEvents.ts` · Daily / Ordinary (Family) (`family_life`)
- **Ages:** 35–85 | **Conditions:** Living Family or Sibling
- **Stages:** 3 (4 nodes, entry: `stage1`)
- **Stage 1 (`stage1`):**
  - **Prompt (EN):** An ancestral plot of land owned by your extended family rises sharply in value after a new road opens near {city}. Relatives quickly divide into camps over whether to sell immediately or preserve the estate.
  - **Prompt (VI):** Mảnh đất hương hỏa của đại gia đình đột ngột tăng giá mạnh sau khi mở tuyến đường mới gần {city}. Họ hàng nhanh chóng chia rẽ quan điểm giữa việc bán ngay chia phần hay giữ lại làm di sản chung.
  - **[`commission_neutral_appraisal`] Hire an independent surveyor and legal mediator ({usd:2200}) to lay out fair shares** (*Thuê đơn vị thẩm định độc lập và hòa giải pháp lý ({usd:2200}) để phân định công bằng*) {Cost $2,200 USD, Tag: high_smarts}
    - w=85: Having transparent official numbers calms the loudest voices and shifts the discussion from emotion to documented fairness. / Số liệu thẩm định minh bạch làm dịu đi những tranh cãi cảm tính và đưa cuộc họp về đúng tinh thần công bằng. [Effects: Karma +6, Stress -2, Cash -$2,200 USD | -> Stage Node: stage2_settlement]
    - w=15: One stubborn relative still questions the appraisal, extending negotiations into another tense month. / Một người họ hàng cứng đầu vẫn nghi ngờ bản định giá, kéo dài cuộc thương lượng thêm một tháng căng thẳng. [Effects: Stress +5, Cash -$2,200 USD | -> Stage Node: stage2_settlement]
  - **[`push_aggressive_claim`] Retain a litigator ({usd:3200}) to press for the largest legal share possible** (*Thuê luật sư tranh tụng ({usd:3200}) để giành phần chia có lợi nhất cho mình*) {Cost $3,200 USD}
    - w=100: Formal legal letters lock down your claim securely, though extended family relations grow frosty overnight. / Thủ tục pháp lý bảo vệ chặt quyền lợi của bạn, nhưng tình cảm họ hàng lập tức rạn nứt rõ rệt. [Effects: Karma -7, Stress +7, Cash -$3,200 USD | -> Stage Node: stage2_court_split]
  - **[`step_back_harmony`] Step back from the quarrel and accept whatever fair baseline the elders approve** (*Lùi một bước để giữ hòa khí và đồng thuận theo phân chia chung của người lớn*)
    - w=100: Your humility diffuses half the tension immediately, earning enduring gratitude across the family. / Sự nhún nhường của bạn lập tức xoa dịu phân nửa căng thẳng, nhận được sự trân trọng sâu sắc của cả gia tộc. [Effects: Happiness +5, Karma +9, Stress -4 | -> Stage Node: stage2_settlement]
- **Stage 2 (`stage2_settlement`):**
  - **Prompt (EN):** The family reaches a formal consensus: sell half the parcel to a municipal developer while preserving the ancestral courtyard intact.
  - **Prompt (VI):** Đại gia đình đạt được đồng thuận: bán một nửa diện tích cho dự án phát triển đô thị và giữ nguyên khu nhà thờ tổ ấm cúng.
  - **[`sign_balanced_deed`] Sign the balanced deed and collect your clean distribution** (*Ký văn bản phân chia minh bạch và nhận phần tài sản hợp pháp*)
    - w=100: The closing concludes without a single lawsuit. You receive {usd:14500} in net estate proceeds while family reunions stay warm. / Thủ tục chuyển nhượng khép lại êm đẹp không kiện tụng. Bạn nhận {usd:14500} tiền chia di sản và giữ trọn hòa khí gia đình. [Effects: Happiness +8, Karma +5, Stress -5, Cash +$14,500 USD | -> Stage Node: stage3_legacy]
- **Stage 2 (`stage2_court_split`):**
  - **Prompt (EN):** After months of mediation hearings, the court issues a partitioned sale order dividing the estate strictly by legal share.
  - **Prompt (VI):** Sau nhiều tháng hòa giải không thành, tòa án ra phán quyết phân chia tài sản theo đúng tỷ lệ pháp luật.
  - **[`collect_court_payout`] Collect your maximized legal payout ({usd:21000})** (*Nhận khoản tiền chia tối đa theo phán quyết ({usd:21000})*)
    - w=100: You secure {usd:21000} from the estate sale, though several relatives stop attending annual gatherings. / Bạn nhận được {usd:21000} từ việc bán di sản, nhưng nhiều người thân không còn tới các buổi sum họp thường niên nữa. [Effects: Happiness -2, Karma -4, Stress +3, Cash +$21,000 USD | -> Stage Node: stage3_legacy]
- **Stage 3 (`stage3_legacy`):**
  - **Prompt (EN):** Experiencing an estate dispute firsthand makes you reflect on how clearly your own family documents are prepared.
  - **Prompt (VI):** Trực tiếp trải qua chuyện phân chia di sản khiến bạn suy ngẫm về việc sắp xếp minh bạch hồ sơ tài sản cho thế hệ sau.
  - **[`organize_family_records`] Organize your own records cleanly so the next generation never faces ambiguity** (*Sắp xếp hồ sơ tài sản cá nhân rõ ràng để con cháu sau này luôn thuận hòa*)
    - w=100: Clear documentation brings lasting peace of mind to you and your immediate household. / Hồ sơ rành mạch mang lại sự an tâm bền vững cho bạn và cả gia đình. [Effects: Smarts +2, Karma +4, Stress -4]

### 14. `arc_relative_bailout_payback` — Relative Loan Repayment Reckoning / Đến Hạn Hoàn Trả Khoản Vay Người Thân
- **Source / Pool:** `src/data/familyLifeEvents.ts` · Daily / Ordinary (Family) (`arc_followup`)
- **Ages:** 22–75 | **Conditions:** Scheduled Follow-up Story Arc
- **Stages:** 2 (3 nodes, entry: `stage1`)
- **Stage 1 (`stage1`):**
  - **Prompt (EN):** The two-year repayment date for the {usd:4500} emergency loan you extended to your relative has arrived. They call asking to meet you at a neighborhood tea house.
  - **Prompt (VI):** Đã đến đúng hạn hai năm cho khoản vay khẩn cấp {usd:4500} mà bạn từng hỗ trợ người thân. Họ gọi điện hẹn gặp bạn tại quán trà gần nhà.
  - **[`meet_with_open_mind`] Meet calmly and hear where their finances stand** (*Đến gặp trong thái độ điềm tĩnh và lắng nghe tình hình thực tế của họ*)
    - w=65: Their rebuilt business turned profitable! They hand you the full {usd:4500} principal plus a {usd:600} gratitude gift for trusting them when nobody else did. / Việc làm ăn của họ đã hồi phục và có lãi! Họ gửi trả đủ {usd:4500} tiền gốc kèm {usd:600} quà cảm ơn vì bạn đã tin tưởng lúc khó khăn nhất. [Effects: Happiness +9, Karma +5, Cash +$5,100 USD | -> Stage Node: stage2_settled]
    - w=35: They bring {usd:2000} in cash and apologize humbly that the remaining balance will take another stretch of steady work. / Họ mang theo {usd:2000} tiền mặt và áy náy xin khất phần còn lại thêm một thời gian để tiếp tục làm ăn trả dần. [Effects: Stress +3, Cash +$2,000 USD | -> Stage Node: stage2_partial]
- **Stage 2 (`stage2_settled`):**
  - **Prompt (EN):** With the loan settled honorably, your relative asks if you would like to celebrate over a quiet family meal.
  - **Prompt (VI):** Khoản nợ được thanh toán sòng phẳng và đầy tình nghĩa; người thân mời bạn cùng dùng bữa cơm thân mật.
  - **[`accept_reunion_meal`] Accept warmly—honor repaid deepens family loyalty** (*Vui vẻ nhận lời vì chữ tín trọn vẹn giúp tình thân thêm bền chặt*)
    - w=100: Your earlier generosity came back full circle, reinforcing trust across the extended family. / Sự giúp đỡ đúng lúc năm xưa đã mang lại kết quả tốt đẹp, củng cố niềm tin giữa các thành viên trong nhà. [Effects: Happiness +6, Karma +4]
- **Stage 2 (`stage2_partial`):**
  - **Prompt (EN):** You still have {usd:2500} outstanding on paper. How do you settle the remainder?
  - **Prompt (VI):** Trên giấy tờ vẫn còn lại {usd:2500}. Bạn sẽ xử lý phần còn lại như thế nào?
  - **[`forgive_remainder`] Forgive the remainder to keep family peace permanently intact** (*Xóa bỏ phần còn lại để giữ trọn tình cảm gia đình lâu dài*)
    - w=100: Your magnanimity moves them deeply and ends all awkwardness at family gatherings. / Sự rộng lượng của bạn khiến họ vô cùng cảm kích và xóa tan mọi ngại ngùng trong những dịp sum họp. [Effects: Happiness +5, Karma +9, Stress -4]
  - **[`extend_structured_plan`] Keep a polite written installment plan for the remaining balance** (*Gia hạn thêm thời gian trả góp từng phần minh bạch*)
    - w=100: They agree respectfully and maintain steady communication without resentment. / Họ đồng ý đầy thiện chí và giữ liên lạc đều đặn mà không có bất kỳ khúc mắc nào. [Effects: Smarts +2, Karma +2]

### 15. `arc_teen_dream_outcome` — Your Child’s Chosen Path Bears Fruit / Thành Quả Từ Con Đường Đam Mê Của Con
- **Source / Pool:** `src/data/familyLifeEvents.ts` · Daily / Ordinary (Family) (`arc_followup`)
- **Ages:** 35–78 | **Conditions:** Scheduled Follow-up Story Arc
- **Stages:** 2 (2 nodes, entry: `stage1`)
- **Stage 1 (`stage1`):**
  - **Prompt (EN):** Years after you encouraged {child} to test their unconventional creative dream, they invite you to the official launch of their independent studio in {city}.
  - **Prompt (VI):** Nhiều năm sau ngày bạn ủng hộ {child} theo đuổi con đường sáng tạo riêng, con mời bạn tới dự buổi khai trương chính thức phòng thiết kế độc lập tại {city}.
  - **[`attend_launch_proudly`] Attend the launch proudly and celebrate their perseverance** (*Đến dự buổi khai trương đầy tự hào và chúc mừng sự bền bỉ của con*)
    - w=75: Their boutique studio earns glowing local press and profitable contracts! {child} gifts you {usd:5000} as a heartfelt thank-you for believing in them early. / Phòng sáng tạo của con nhận được nhiều đánh giá tích cực cùng các hợp đồng giá trị! {child} trân trọng biếu bạn {usd:5000} để cảm ơn niềm tin bạn dành cho con từ những ngày đầu. [Effects: Happiness +12, Karma +5, Cash +$5,000 USD | -> Stage Node: stage2_pride]
    - w=25: The studio starts modestly with a small loyal client base—not overnight riches, yet {child} is genuinely fulfilled and self-supporting. / Dự án khởi đầu khiêm tốn với nhóm khách hàng trung thành—chưa giàu nhanh nhưng {child} hoàn toàn tự lập và hạnh phúc với lựa chọn của mình. [Effects: Happiness +8, Karma +4 | -> Stage Node: stage2_pride]
- **Stage 2 (`stage2_pride`):**
  - **Prompt (EN):** Before the ribbon-cutting photo, {child} thanks you publicly for giving them both roots and wings.
  - **Prompt (VI):** Trước khoảnh khắc chụp ảnh kỷ niệm, {child} công khai cảm ơn bạn vì đã cho con cả điểm tựa lẫn sự tự do trưởng thành.
  - **[`embrace_next_chapter`] Share a quiet embrace and wish them steady growth ahead** (*Ôm con thật chặt và chúc chặng đường phía trước luôn vững vàng*)
    - w=100: One of the proudest milestones of your life as a parent is etched permanently in family memory. / Một trong những cột mốc tự hào nhất trên hành trình làm cha mẹ được khắc ghi trọn vẹn trong ký ức gia đình. [Effects: Happiness +9, Stress -5]

---

## 6. Multi-Stage Dilemma Events (`MULTI_STAGE_DILEMMA_EVENTS`) (9)

### 1. `dil_exam_cheating` — The Leaked Exam Ring / Đường Dây Lộ Đề Thi Học Kỳ
- **Source / Pool:** `src/data/multiStageEvents.ts` · Legacy / Multi-Stage Dilemma (`dilemma`)
- **Ages:** 14–26 | **Conditions:** In School
- **Stages:** 3 (4 nodes, entry: `s1`)
- **Stage 1 (`s1`):**
  - **Prompt (EN):** Two nights before final examinations in {city}, a well-connected classmate whispers that a private group chat has photographed the entire answer key—and offers to add you for {usd:250}.
  - **Prompt (VI):** Hai đêm trước kỳ thi cuối kỳ tại {city}, một bạn cùng lớp có quan hệ rộng tiết lộ một nhóm kín đã chụp trọn bộ đáp án — và đề nghị thêm bạn vào với giá {usd:250}.
  - **[`refuse_study_honest`] Decline firmly and rely on your own preparation** (*Từ chối dứt khoát và tự ôn tập bằng thực lực*) {Tag: high_karma}
    - w=100: You leave the chat untouched and spend the evening reviewing your own notes carefully. / Bạn không tham gia nhóm kín và dành trọn buổi tối hệ thống lại bài vở của mình. [-> Stage Node: s2_exam_audit]
  - **[`buy_answer_key`] Pay for the leaked exam booklet to guarantee a top grade** (*Trả tiền mua đáp án lộ để chắc suất điểm tuyệt đối*) {Cost $250 USD}
    - w=100: The questions match word for word—yet halfway through the test, the dean walks slowly down your row comparing identical phrasing. / Đề thi trùng khớp từng câu chữ — nhưng giữa giờ làm bài, trưởng khoa chậm rãi đi dọc dãy bàn đối chiếu các bài làm giống nhau bất thường. [Effects: Karma -8, Stress +12, Cash -$250 USD | -> Stage Node: s2_caught_suspicion]
  - **[`report_anonymously`] Submit an anonymous tip to the academic integrity office** (*Gửi tin báo ẩn danh tới phòng khảo thí nhà trường*) {Tag: high_smarts}
    - w=100: The faculty swaps in an alternate exam paper overnight, catching the cheating syndicate completely off guard. / Nhà trường lập tức thay bộ đề dự phòng trong đêm, khiến nhóm gian lận hoàn toàn bất ngờ. [-> Stage Node: s3_integrity_reward]
- **Stage 2 (`s2_exam_audit`):**
  - **Prompt (EN):** After grading, the academic board discovers six students in your row submitted identical wrong answers and summons everyone seated nearby for individual questioning.
  - **Prompt (VI):** Sau khi chấm điểm, hội đồng khảo thí phát hiện sáu thí sinh cùng dãy có đáp án sai giống hệt nhau và triệu tập toàn bộ người ngồi gần để đối chất.
  - **[`show_scratch_work`] Present your original scratch work and explain calmly** (*Trình bày giấy nháp gốc và giải trình điềm tĩnh*) {Tag: high_smarts}
    - w=100: Reviewers verify your step-by-step derivations immediately, clearing your name with praise. / Hội đồng xác nhận toàn bộ lập luận gốc của bạn ngay lập tức và biểu dương sự trung thực. [-> Stage Node: s3_integrity_reward]
  - **[`expose_ringleader`] Provide the screenshots showing you refused the offer** (*Cung cấp ảnh chụp tin nhắn chứng minh bạn đã từ chối lời mời gọi*)
    - w=100: The board clears you completely and commends your principled conduct, though the ringleader glares bitterly across campus. / Hội đồng minh oan hoàn toàn và ghi nhận thái độ liêm chính của bạn, dù kẻ cầm đầu tỏ ra hậm hực. [Effects: Happiness +6, Smarts +4, Karma +10, Stress -6]
- **Stage 2 (`s2_caught_suspicion`):**
  - **Prompt (EN):** The disciplinary committee places your exam sheet beside two identical scripts and gives you one chance to respond before issuing a formal record.
  - **Prompt (VI):** Hội đồng kỷ luật đặt bài thi của bạn cạnh hai bài giống hệt và cho bạn một cơ hội giải trình trước khi lập biên bản chính thức.
  - **[`confess_and_retake`] Admit the mistake sincerely and request an oral re-examination** (*Thành khẩn thừa nhận sai lầm và xin thi vấn đáp lại*)
    - w=100: The dean appreciates your honesty over defiance, assigning a supervised retake instead of suspension. / Trưởng khoa ghi nhận sự cầu thị, cho phép bạn làm bài thi lại có giám sát thay vì đình chỉ học tập. [Effects: Happiness -4, Smarts +2, Karma +4, Stress +6]
  - **[`deny_everything`] Insist the overlap was purely coincidence** (*Khăng khăng sự trùng khớp chỉ là ngẫu nhiên*)
    - w=35: Without direct proof linking your account, the committee drops the charge—leaving you with a high grade and lingering guilt. / Do thiếu bằng chứng trực tiếp gắn với tài khoản của bạn, hội đồng tạm khép hồ sơ — bạn giữ được điểm cao nhưng mang tâm lý nặng nề. [Effects: Smarts +3, Karma -10, Stress +10]
    - w=65: A classmate turns over the group chat logs; you receive a zero on the paper and a formal academic reprimand. / Một bạn học giao nộp lịch sử nhóm kín; bạn bị điểm 0 môn thi và nhận cảnh cáo học vụ chính thức. [Effects: Happiness -12, Smarts -5, Karma -10, Stress +14]
- **Stage 3 (`s3_integrity_reward`):**
  - **Prompt (EN):** Your honest exam script ranks among the top percentile on the revised paper. A senior professor invites you to join an honors seminar.
  - **Prompt (VI):** Bài thi trung thực của bạn lọt nhóm điểm cao nhất trong bộ đề thay thế. Một giáo sư đầu ngành mời bạn tham gia lớp nghiên cứu danh dự.
  - **[`accept_honors_invite`] Accept the honors invitation with gratitude** (*Trân trọng nhận lời mời tham gia lớp danh dự*)
    - w=100: Your reputation for academic integrity opens prestigious mentorship and strengthens both Smarts and Karma. / Uy tín về sự trung thực học thuật mở ra cơ hội được cố vấn chuyên sâu, nâng cao rõ rệt Trí tuệ và Nhân phẩm. [Effects: Happiness +10, Smarts +6, Karma +12, Stress -8]

### 2. `dil_corporate_fraud` — Off-Book Accounting & Insider Tip / Sổ Sách Kép & Tin Nội Gián Doanh Nghiệp
- **Source / Pool:** `src/data/multiStageEvents.ts` · Legacy / Multi-Stage Dilemma (`dilemma`)
- **Ages:** 21–68 | **Conditions:** Has Career
- **Stages:** 3 (3 nodes, entry: `s1`)
- **Stage 1 (`s1`):**
  - **Prompt (EN):** Staying late at the office in {city}, you uncover a hidden spreadsheet showing your division director inflating quarterly revenue by {usd:14000000}. Minutes later, the director quietly invites you into a conference room and offers a {usd:22000} "retention bonus" plus an advance stock tip to stay silent.
  - **Prompt (VI):** Ở lại làm muộn tại văn phòng ở {city}, bạn tình cờ phát hiện bảng tính ẩn cho thấy giám đốc bộ phận thổi phồng doanh thu quý thêm {usd:14000000}. Vài phút sau, ông ta mời bạn vào phòng họp kín và đề nghị khoản "thưởng giữ chân" {usd:22000} cùng tin nội gián cổ phiếu để giữ im lặng.
  - **[`collect_evidence_whistleblow`] Archive encrypted audit logs and prepare a regulatory report** (*Sao lưu nhật ký kiểm toán mã hóa và lập hồ sơ tố giác gửi cơ quan quản lý*) {Tag: high_smarts}
    - w=100: You preserve timestamped ledger exports safely off-network before leaving the building. / Bạn lưu trữ an toàn các bản xuất sổ cái có dấu thời gian ra ngoài mạng nội bộ trước khi rời tòa nhà. [-> Stage Node: s2_regulator_meeting]
  - **[`take_hush_bonus`] Accept the {usd:22000} payout and sign the quiet confidentiality memo** (*Nhận khoản tiền {usd:22000} và ký biên bản bảo mật im lặng*)
    - w=100: The transfer clears cleanly into a private account, yet two months later national financial inspectors arrive unannounced on your floor. / Khoản tiền chuyển gọn vào tài khoản cá nhân, nhưng hai tháng sau thanh tra tài chính bất ngờ xuất hiện tại tầng làm việc của bạn. [Effects: Karma -14, Stress +12, Cash +$22,000 USD | -> Stage Node: s2_inspector_knock]
  - **[`refuse_and_distance`] Decline the money flatly and request an immediate department transfer** (*Từ chối thẳng thừng khoản tiền và xin chuyển bộ phận ngay lập tức*)
    - w=100: You step cleanly away from the tainted division before the scandal erupts, keeping your integrity intact. / Bạn chủ động rút khỏi bộ phận có dấu hiệu sai phạm trước khi bê bối nổ ra, giữ vững sự liêm chính. [Effects: Happiness +4, Karma +8, Stress -4]
- **Stage 2 (`s2_regulator_meeting`):**
  - **Prompt (EN):** Financial regulators confirm your ledger evidence exposes massive investor fraud and offer formal whistleblower protection—with a statutory bounty once enforcement closes.
  - **Prompt (VI):** Cơ quan giám sát tài chính xác nhận chứng cứ sổ cái của bạn phanh phui vụ gian lận quy mô lớn và đề xuất cơ chế bảo vệ người tố cáo kèm khoản thưởng theo luật định.
  - **[`testify_formally`] Sign the protected whistleblower affidavit** (*Ký bản tường trình người tố cáo được bảo vệ*)
    - w=100: Your evidence halts the fraud before pension funds suffer catastrophic losses. You receive an official {usd:19500} whistleblower award and industry respect. / Chứng cứ của bạn chặn đứng vụ gian lận trước khi quỹ hưu trí chịu thiệt hại nặng. Bạn nhận thưởng tố giác {usd:19500} cùng sự kính trọng trong ngành. [Effects: Happiness +12, Smarts +4, Karma +16, Stress -8, Cash +$19,500 USD | Popularity +8]
- **Stage 2 (`s2_inspector_knock`):**
  - **Prompt (EN):** Inspectors ask pointed questions about your unusual "retention bonus" while the director urges you over encrypted chat to deny everything.
  - **Prompt (VI):** Thanh tra đặt câu hỏi trực diện về khoản "thưởng giữ chân" bất thường trong khi vị giám đốc nhắn tin mã hóa thúc giục bạn phủ nhận tất cả.
  - **[`hide_trail`] Stick to the cover story and delete the encrypted messages** (*Giữ nguyên kịch bản che giấu và xóa sạch tin nhắn mã hóa*)
    - w=100: You survive the initial audit interview, yet forensic accountants flag the wire transfer for a deeper cold-case review years down the road. / Bạn tạm vượt qua buổi thẩm vấn ban đầu, nhưng kiểm toán pháp y đã đánh dấu giao dịch để tiếp tục điều tra sâu trong những năm tới. [Effects: Karma -8, Stress +10 | Flag: corporate_coverup | Schedule Arc: arc_cold_case_inquiry (+2-4y)]
  - **[`cooperate_and_return`] Cooperate fully and forfeit the hush payment for immunity** (*Hợp tác toàn diện và nộp lại khoản tiền lót tay để được miễn truy cứu*)
    - w=100: Prosecutors grant you full immunity as a cooperating witness. You return the tainted funds and walk away with your freedom and career intact. / Công tố viên miễn truy cứu trách nhiệm nhờ sự hợp tác thành khẩn. Bạn hoàn trả số tiền sai phạm và giữ trọn tự do lẫn sự nghiệp. [Effects: Happiness +4, Karma +10, Stress -10, Cash -$22,000 USD]

### 3. `dil_station_briefcase` — The Unattended Briefcase / Chiếc Cặp Tiền Bỏ Quên Tại Nhà Ga
- **Source / Pool:** `src/data/multiStageEvents.ts` · Legacy / Multi-Stage Dilemma (`dilemma`)
- **Ages:** 16–88 | **Conditions:** None
- **Stages:** 3 (3 nodes, entry: `s1`)
- **Stage 1 (`s1`):**
  - **Prompt (EN):** Waiting for the last evening train at {station}, you notice an unlatched leather briefcase resting alone on the far bench. Inside sit crisp bundled banknotes totaling roughly {usd:14000} alongside a child’s hospital billing folder.
  - **Prompt (VI):** Đợi chuyến tàu cuối ngày tại {station}, bạn thấy một chiếc cặp da mở hé nằm lẻ loi trên băng ghế cuối. Bên trong là nhiều xấp tiền mặt ước tính khoảng {usd:14000} đặt cạnh tập hồ sơ viện phí của một em nhỏ.
  - **[`wait_for_owner`] Keep watch beside the bench and check the hospital folder for a contact number** (*Ngồi trông chiếc cặp và tìm số điện thoại liên hệ trên hồ sơ viện phí*) {Tag: high_karma}
    - w=100: Ten minutes later, a pale, breathless man runs down the platform scanning every bench in sheer panic. / Mười phút sau, một người đàn ông mặt tái mét, thở hổn hển chạy dọc sân ga tìm kiếm trong hoảng loạn. [-> Stage Node: s2_owner_returns]
  - **[`turn_in_station_police`] Carry the briefcase directly to the {police} lost-and-found desk** (*Mang thẳng chiếc cặp giao cho bàn trực {police} tại nhà ga*)
    - w=100: Officers log every bill and contact the hospital family immediately. You leave a calm receipt and continue home. / Cảnh sát lập biên bản đầy đủ và liên hệ ngay với gia đình tại bệnh viện. Bạn ký xác nhận rồi bình thản ra về. [Effects: Happiness +10, Karma +14, Stress -6 | Schedule Arc: arc_stranger_repayment (+2-5y)]
  - **[`walk_away_with_cash`] Snap the briefcase shut and walk briskly toward the taxi exit** (*Đóng khóa chiếc cặp và bước nhanh ra phía cửa đón taxi*)
    - w=100: Near the turnstiles, a station security guard glances at the distinctive leather handle while a PA announcement calls out for a missing medical briefcase. / Gần cổng soát vé, bảo vệ nhà ga liếc nhìn quai cặp da nổi bật đúng lúc loa phát thanh thông báo tìm chiếc cặp đựng tiền viện phí bị thất lạc. [-> Stage Node: s2_turnstile_check]
- **Stage 2 (`s2_owner_returns`):**
  - **Prompt (EN):** After verifying the patient name on the folder, the man breaks down in relief—explaining the money was his family’s entire surgical deposit—and presses {usd:1200} into your hand in gratitude.
  - **Prompt (VI):** Sau khi xác nhận đúng tên bệnh nhi trong hồ sơ, người đàn ông bật khóc nhẹ nhõm — cho biết đó là toàn bộ tiền phẫu thuật của gia đình — và gửi bạn {usd:1200} để cảm tạ.
  - **[`decline_keep_surgery_fund`] Refuse the cash gently so every dollar goes toward the surgery** (*Nhẹ nhàng từ chối để gia đình giữ trọn vẹn tiền phẫu thuật cho cháu bé*)
    - w=100: The father memorizes your name with deep gratitude and promises never to forget your kindness. / Người cha khắc ghi tên bạn với lòng biết ơn sâu sắc và hứa sẽ không bao giờ quên ân tình này. [Effects: Happiness +14, Karma +20, Stress -10 | Schedule Arc: arc_stranger_repayment (+2-5y)]
  - **[`accept_finder_gift`] Accept a modest {usd:500} token and wish the child a full recovery** (*Nhận tượng trưng {usd:500} và chúc em nhỏ phẫu thuật thành công*)
    - w=100: You share a warm handshake before boarding the last train home with clear conscience. / Hai người bắt tay ấm áp trước khi bạn lên chuyến tàu cuối về nhà với tâm thế thanh thản. [Effects: Happiness +10, Karma +12, Cash +$500 USD]
- **Stage 2 (`s2_turnstile_check`):**
  - **Prompt (EN):** Overhead platform cameras swivel softly as you near the exit gate. You can still return the briefcase or slip into the crowded street.
  - **Prompt (VI):** Camera nhà ga hướng về phía cổng ra. Bạn vẫn còn cơ hội hoàn trả chiếc cặp hoặc hòa vào dòng người ngoài phố.
  - **[`slip_out_keep_cash`] Blend into the crowd and keep the {usd:14000}** (*Lẫn vào đám đông và giữ trọn {usd:14000}*)
    - w=60: You make it home with {usd:14000} in cash, though the memory of that hospital folder weighs heavily—and station CCTV footage remains archived. / Bạn mang được {usd:14000} về nhà, nhưng hình ảnh tập hồ sơ bệnh nhi ám ảnh lương tâm — và dữ liệu camera nhà ga vẫn được lưu lại. [Effects: Happiness -6, Karma -22, Stress +12, Cash +$14,000 USD | Schedule Arc: arc_cold_case_inquiry (+2-4y)]
    - w=40: Transit officers stop you at the turnstile after spotting you on live CCTV, opening a formal theft prosecution. / Cảnh sát nhà ga chặn bạn ngay cổng soát vé sau khi phát hiện qua camera trực tiếp và lập hồ sơ truy tố tội chiếm đoạt tài sản. [Effects: Karma -18, Stress +16 | Trial (moderate, $5,500 USD, 2y)]
  - **[`turn_back_deliver`] Stop, turn around, and hand the briefcase straight to the guard** (*Dừng lại, quay ngược vào trong và trao nguyên vẹn chiếc cặp cho bảo vệ*)
    - w=100: The guard thanks you warmly for bringing it to the desk. You ride home poorer in cash yet relieved in conscience. / Nhân viên bảo vệ cảm ơn bạn vì đã kịp thời bàn giao. Bạn ra về nhẹ lòng và giữ được nhân phẩm. [Effects: Happiness +6, Karma +10, Stress -6]

### 4. `dil_hit_and_run` — Midnight Hit-and-Run Witness / Nhân Chứng Vụ Tai Nạn Bỏ Chạy Nửa Đêm
- **Source / Pool:** `src/data/multiStageEvents.ts` · Legacy / Multi-Stage Dilemma (`dilemma`)
- **Ages:** 16–86 | **Conditions:** None
- **Stages:** 3 (3 nodes, entry: `s1`)
- **Stage 1 (`s1`):**
  - **Prompt (EN):** On a rain-slick avenue in {city}, a silver luxury coupe clips an evening cyclist at high speed and accelerates away without braking. You clearly read the license plate as the cyclist lies motionless beside the curb.
  - **Prompt (VI):** Trên đại lộ trơn mưa ở {city}, một chiếc coupe sang màu bạc tông mạnh vào người đi xe đạp rồi nhấn ga bỏ chạy. Bạn kịp đọc rõ biển số xe trong khi nạn nhân nằm bất động bên lề đường.
  - **[`render_aid_call_ems`] Rush to render first aid, shield traffic, and call an ambulance** (*Lao tới sơ cứu, cảnh báo xe cộ và gọi cấp cứu ngay lập tức*) {Tag: high_karma}
    - w=100: You stabilize the cyclist’s airway and log the license plate before paramedics arrive. An hour later, a sharp-dressed fixer approaches you outside the hospital. / Bạn giữ thông đường thở cho nạn nhân và ghi lại biển số trước khi xe cứu thương tới. Một giờ sau, một người môi giới ăn mặc bảnh bao tiến tới gặp bạn ngoài cổng bệnh viện. [Effects: Karma +10 | -> Stage Node: s2_fixer_bribe]
  - **[`call_anonymous_leave`] Call emergency services anonymously from the sidewalk and walk away** (*Gọi cấp cứu ẩn danh từ vỉa hè rồi lặng lẽ rời đi*)
    - w=100: Paramedics reach the cyclist in time to save their life, though detectives never identify the speeding driver. / Xe cấp cứu kịp đưa nạn nhân qua cơn nguy kịch, nhưng cảnh sát không tìm ra danh tính tài xế gây tai nạn. [Effects: Karma +2, Stress +5]
- **Stage 2 (`s2_fixer_bribe`):**
  - **Prompt (EN):** The fixer lowers his voice: the driver is a prominent heir in {city} and offers {usd:12000} cash right now if you "misremember" the license plate when {police} take your statement.
  - **Prompt (VI):** Người môi giới hạ giọng: người cầm lái là con trai một gia thế lớn tại {city}, sẵn sàng trả ngay {usd:12000} tiền mặt nếu bạn "nhớ nhầm" biển số khi làm việc với {police}.
  - **[`refuse_bribe_testify`] Reject the bribe coldly and give {police} the exact plate and fixer’s description** (*Từ chối thẳng thừng tiền hối lộ và khai chính xác biển số cùng người môi giới cho {police}*) {Tag: high_karma}
    - w=100: Officers arrest the reckless driver by sunrise and charge the fixer with witness tampering. / Cảnh sát bắt giữ tài xế gây tai nạn ngay sáng hôm sau và khởi tố thêm tội mua chuộc nhân chứng. [-> Stage Node: s3_justice_served]
  - **[`accept_hush_money`] Take the {usd:12000} envelope and claim the rain obscured the plate** (*Nhận phong bì {usd:12000} và khai trời mưa không nhìn rõ biển số*)
    - w=100: The investigation stalls and you pocket {usd:12000}—yet a nearby traffic camera captured your conversation outside the hospital. / Cuộc điều tra rơi vào ngõ cụt và bạn nhận {usd:12000} — nhưng một camera giao thông gần cổng bệnh viện đã ghi lại cuộc gặp của bạn. [Effects: Karma -20, Stress +12, Cash +$12,000 USD | Flag: hit_and_run_bribe | Schedule Arc: arc_cold_case_inquiry (+2-4y)]
- **Stage 3 (`s3_justice_served`):**
  - **Prompt (EN):** The surviving cyclist—a gifted robotics engineer—recovers fully in the ward and thanks you personally for saving both their life and justice.
  - **Prompt (VI):** Người đi xe đạp sống sót — vốn là một kỹ sư robot tài năng — bình phục hoàn toàn và đích thân cảm ơn bạn vì đã cứu mạng lẫn bảo vệ công lý.
  - **[`wish_recovery`] Wish them a full recovery and decline publicity** (*Chúc họ sớm bình phục hoàn toàn và từ chối phô trương*)
    - w=100: Your quiet heroism earns genuine respect across {city}, planting a lifelong bond of gratitude. / Hành động nghĩa hiệp thầm lặng mang lại sự nể trọng chân thành và mở ra mối nhân duyên biết ơn lâu dài. [Effects: Happiness +14, Karma +18, Stress -8 | Schedule Arc: arc_stranger_repayment (+2-5y) | Popularity +6]

### 5. `dil_estranged_relative` — The Estranged Relative’s Plea / Lời Cầu Cứu Từ Người Họ Hàng Xa Cách
- **Source / Pool:** `src/data/multiStageEvents.ts` · Legacy / Multi-Stage Dilemma (`dilemma`)
- **Ages:** 20–84 | **Conditions:** None
- **Stages:** 3 (2 nodes, entry: `s1`)
- **Stage 1 (`s1`):**
  - **Prompt (EN):** An estranged cousin you have not spoken to in eight years shows up unannounced at your doorstep in {city}, pleading for an urgent {usd:3500} loan to cover emergency clinic bills.
  - **Prompt (VI):** Một người anh em họ đã tám năm không liên lạc bất ngờ tìm tới tận cửa nhà bạn ở {city}, khẩn thiết vay gấp {usd:3500} để chi trả viện phí cấp cứu.
  - **[`verify_hospital_bill`] Ask calmly to review the clinic invoice before transferring anything** (*Bình tĩnh đề nghị xem hóa đơn bệnh viện trước khi chuyển tiền*) {Tag: high_smarts}
    - w=100: Your cousin hesitates and admits half the sum is for an actual clinic bill—while the rest is owed to unlicensed loan sharks threatening him tonight. / Người họ hàng ngập ngừng rồi thú nhận chỉ một nửa là tiền viện phí thật — phần còn lại là nợ tín dụng đen đang đòi ráo riết trong đêm. [Effects: Smarts +2 | -> Stage Node: s2_truth_revealed]
  - **[`lend_blindly`] Transfer {usd:3500} immediately out of family loyalty** (*Chuyển ngay {usd:3500} vì tình nghĩa gia đình*) {Cost $3,500 USD}
    - w=45: Your generosity pulls them back from the brink. Two years later they repay every dollar with sincere remorse. / Sự hào phóng của bạn giúp họ vượt qua vực sâu. Họ giữ lời cam kết và trân trọng ân nghĩa suốt đời. [Effects: Happiness +8, Karma +14, Cash -$3,500 USD | Schedule Arc: arc_stranger_repayment (+2-4y)]
    - w=55: You later learn the entire sum went straight to gambling creditors; your cousin stops answering messages the next morning. / Sau đó bạn mới biết toàn bộ số tiền bị ném vào nợ cờ bạc; người họ hàng chặn liên lạc ngay sáng hôm sau. [Effects: Happiness -8, Stress +10, Cash -$3,500 USD]
  - **[`refuse_firmly`] Express sympathy yet maintain firm financial boundaries** (*Bày tỏ sự cảm thông nhưng giữ vững ranh giới tài chính*)
    - w=100: Your cousin leaves visibly disappointed, yet you avoid entanglement in opaque private debts. / Người họ hàng ra về đầy thất vọng, nhưng bạn tránh được việc vướng vào những khoản nợ thiếu minh bạch. [Effects: Karma -2, Stress -2]
- **Stage 2 (`s2_truth_revealed`):**
  - **Prompt (EN):** With the full truth on the table, your cousin sits with head bowed waiting for your decision.
  - **Prompt (VI):** Khi toàn bộ sự thật đã rõ ràng, người họ hàng cúi đầu chờ quyết định của bạn.
  - **[`pay_clinic_directly`] Pay the {usd:1600} clinic invoice directly and connect them with legal aid** (*Thanh toán trực tiếp {usd:1600} viện phí và giới thiệu tư vấn pháp lý*) {Cost $1,600 USD, Tag: high_smarts}
    - w=100: You protect the patient’s care without feeding illegal lenders, earning deep family respect and lasting Karma. / Bạn bảo đảm việc chữa bệnh mà không tiếp tay cho tín dụng đen, nhận được sự kính trọng từ cả gia đình. [Effects: Happiness +10, Smarts +2, Karma +15, Stress -6, Cash -$1,600 USD]
  - **[`decline_after_deception`] Decline financial aid due to the initial dishonesty** (*Từ chối hỗ trợ tài chính vì đã thiếu trung thực ngay từ đầu*)
    - w=100: You stand firm on honesty and close the door calmly, protecting your savings. / Bạn giữ vững nguyên tắc trung thực và khép cửa điềm tĩnh, bảo toàn tiền tiết kiệm. [Effects: Karma +2, Stress -4]

### 6. `arc_robber_revenge` — A Familiar Silhouette Returns / Bóng Dáng Kẻ Cướp Năm Xưa Quay Trở Lại
- **Source / Pool:** `src/data/multiStageEvents.ts` · Legacy / Multi-Stage Dilemma (`arc_followup`)
- **Ages:** 17–95 | **Conditions:** Scheduled Follow-up Story Arc | **Danger Cue:** `crime`
- **Stages:** 3 (2 nodes, entry: `s1`)
- **Stage 1 (`s1`):**
  - **Prompt (EN):** Years after escaping that late-night alley encounter in {district}, you freeze at a crosswalk: the exact same scarred mugger locks eyes with you from across the street and mutters to an accomplice as they cross toward your side.
  - **Prompt (VI):** Nhiều năm sau lần thoát khỏi vụ cướp đêm ở {district}, bạn khựng lại tại vạch sang đường: chính tên cướp có vết sẹo năm xưa vừa nhìn chằm chằm vào bạn từ bên kia đường và ra hiệu cho đồng bọn băng sang.
  - **[`enter_busy_store_call`] Step straight into a busy pharmacy and quietly alert {police}** (*Bước thẳng vào hiệu thuốc đông người và âm thầm báo {police}*) {Tag: high_smarts}
    - w=100: Patrol officers recognize the repeat offender’s description immediately and converge on the block within minutes. / Cảnh sát tuần tra nhận ngay đặc điểm đối tượng tái phạm và lập tức bao vây khu phố chỉ sau vài phút. [-> Stage Node: s2_final_arrest]
  - **[`confront_in_alley`] Stand your ground firmly on the brightly lit avenue** (*Đứng vững tại chỗ ngay trên đại lộ sáng đèn*) {Tag: martial_arts}
    - w=65: You deflect his reckless shove cleanly and hold him down as shopkeepers rush out to assist until {police} arrive. / Bạn gạt gọn cú xô liều lĩnh và khống chế hắn tại chỗ khi các chủ tiệm xung quanh chạy ra hỗ trợ chờ {police}. [-> Stage Node: s2_final_arrest]
    - w=35: His accomplice clips your jaw with a brass knuckle before sirens scatter both men into the traffic. / Tên đồng bọn bất ngờ đánh lén vào hàm bạn trước khi tiếng còi cảnh sát khiến cả hai tháo chạy vào dòng xe. [Effects: Health -15, Stress +15 | Injury: concussion]
- **Stage 2 (`s2_final_arrest`):**
  - **Prompt (EN):** {police} place the repeat offender in handcuffs permanently, closing the open file from years ago.
  - **Prompt (VI):** {police} còng tay đối tượng tái phạm nguy hiểm, khép lại vĩnh viễn hồ sơ vụ cướp từ nhiều năm trước.
  - **[`close_revenge_arc`] Confirm your prior statement and put the threat behind you forever** (*Xác nhận lại hồ sơ cũ và khép lại mối đe dọa vĩnh viễn*)
    - w=100: Justice finally catches up to your old assailant. You receive a {usd:2000} witness compensation grant and lasting peace of mind. / Công lý cuối cùng cũng bắt kịp kẻ cũ. Bạn nhận khoản hỗ trợ nhân chứng {usd:2000} và hoàn toàn yên tâm sinh sống. [Effects: Happiness +10, Karma +8, Stress -12, Cash +$2,000 USD]

### 7. `arc_cursed_antique` — The Escalating Antique Curse / Lời Nguyền Cổ Vật Trỗi Dậy
- **Source / Pool:** `src/data/multiStageEvents.ts` · Legacy / Multi-Stage Dilemma (`arc_followup`)
- **Ages:** 17–95 | **Conditions:** Scheduled Follow-up Story Arc | **Danger Cue:** `ghost`
- **Stages:** 3 (1 nodes, entry: `s1`)
- **Stage 1 (`s1`):**
  - **Prompt (EN):** Years after keeping the antique ring from the sealed lacquer box, hairline fractures of pale frost crawl across your bedroom ceiling every night at midnight. Every lightbulb shatters when you wake.
  - **Prompt (VI):** Nhiều năm sau khi giữ lại chiếc nhẫn cổ từ hộp sơn mài niêm phong, những vết sương giá mỏng lan khắp trần phòng ngủ mỗi nửa đêm. Bóng đèn liên tục nổ vỡ mỗi khi bạn giật mình tỉnh dậy.
  - **[`hire_master_exorcist`] Summon a senior {exorcist} to perform a permanent sealing rite** (*Mời bậc cao nhân {exorcist} tiến hành lễ phong ấn vĩnh viễn*) {Cost $2,500 USD}
    - w=100: After an intense three-hour ceremony, the frost evaporates in a single warm gust and the ring turns dull and completely inert. / Sau nghi lễ trang nghiêm kéo dài ba giờ, toàn bộ sương lạnh tan biến trong luồng gió ấm và chiếc nhẫn trở nên bình thường hoàn toàn. [Effects: Happiness +10, Karma +8, Stress -16, Cash -$2,500 USD | Clear Haunted]
  - **[`melt_down_ring`] Cast the cursed ring into a furnace to break the tether yourself** (*Tự nung chảy chiếc nhẫn nguyền rủa để cắt đứt liên kết*) {Tag: high_health}
    - w=60: The gold melts into a bright white flash; the oppressive weight vanishes from your life forever. / Vàng tan chảy trong luồng sáng trắng rực rỡ; cảm giác nặng nề biến mất vĩnh viễn khỏi cuộc sống của bạn. [Effects: Happiness +8, Stress -12 | Clear Haunted]
    - w=40: A burst of freezing backlash leaves you gasping with severe psychological trauma before the curse finally dissipates. / Luồng phản chấn lạnh buốt khiến bạn sang chấn tâm lý nặng trước khi lời nguyền cuối cùng tan biến. [Effects: Happiness -10, Health -14, Stress +18 | Injury: psychological_trauma | Clear Haunted]
  - **[`mutant_devour_curse`] Absorb the lingering spectral energy into your Mutant core** (*Hấp thụ toàn bộ linh khí nguyền rủa vào lõi Dị nhân*) {Tag: mutant_power, Mutant Only}
    - w=100: You draw the ancient malice directly into your bloodstream and refine it into pure vigor. The curse is annihilated forever. / Bạn thu toàn bộ oán khí cổ xưa vào dòng máu và chuyển hóa thành nguồn sinh lực thuần túy. Lời nguyền bị xóa sổ hoàn toàn. [Effects: Happiness +10, Health +10, Stress -15 | Clear Haunted]

### 8. `arc_stranger_repayment` — An Unexpected Debt Repaid / Ân Nghĩa Năm Xưa Được Đền Đáp
- **Source / Pool:** `src/data/multiStageEvents.ts` · Legacy / Multi-Stage Dilemma (`arc_followup`)
- **Ages:** 18–95 | **Conditions:** Scheduled Follow-up Story Arc
- **Stages:** 2 (2 nodes, entry: `s1`)
- **Stage 1 (`s1`):**
  - **Prompt (EN):** A polite formal invitation arrives from a thriving venture founder in {city}. At a quiet tea room, you immediately recognize the person whose family crisis you helped resolve years ago.
  - **Prompt (VI):** Một tấm thiệp mời trang trọng được gửi từ nhà sáng lập một quỹ đầu tư thành đạt tại {city}. Tại phòng trà yên tĩnh, bạn nhận ra ngay người mà bạn từng giúp đỡ lúc hoạn nạn nhiều năm trước.
  - **[`listen_warmly`] Sit down warmly and catch up on how their family is doing** (*Ngồi trò chuyện ấm áp và hỏi thăm tình hình gia đình họ*)
    - w=100: They share that their family made a complete recovery and their company just completed a major exit—insisting on sharing a dedicated angel allocation with you. / Họ xúc động kể rằng gia đình đã bình an trọn vẹn và công ty vừa gọi vốn thành công lớn — nhất quyết dành tặng bạn một suất cổ phần thiên thần. [-> Stage Node: s2_gratitude_choice]
- **Stage 2 (`s2_gratitude_choice`):**
  - **Prompt (EN):** They slide a clean legal dividend check worth {usd:28000} across the table alongside an open executive mentorship offer.
  - **Prompt (VI):** Họ trang trọng đặt trước mặt bạn tấm séc cổ tức hợp pháp trị giá {usd:28000} cùng lời mời cố vấn sự nghiệp dài hạn.
  - **[`accept_venture_payout`] Accept the {usd:28000} gratitude payout with sincere thanks** (*Trân trọng nhận khoản tri ân {usd:28000}*)
    - w=100: Kindness planted years ago blossoms into a life-changing {usd:28000} windfall and renewed faith in human decency. / Hạt mầm tử tế gieo nhiều năm trước nay nở hoa thành khoản tri ân {usd:28000} cùng niềm tin sâu sắc vào lòng nhân ái. [Effects: Happiness +16, Karma +8, Stress -12, Cash +$28,000 USD]
  - **[`accept_mentorship_network`] Request a modest gift and deep executive mentorship instead** (*Nhận món quà nhỏ và chọn chương trình cố vấn chiến lược chuyên sâu*)
    - w=100: Their private mentorship sharpens your strategic acumen significantly while elevating your public reputation across {city}. / Sự dẫn dắt tận tâm của họ nâng tầm tư duy chiến lược và uy tín của bạn rõ rệt khắp {city}. [Effects: Happiness +14, Smarts +8, Karma +12, Stress -10, Cash +$9,500 USD | Popularity +10]

### 9. `arc_cold_case_inquiry` — The Reopened Cold-Case Inquiry / Lật Lại Hồ Sơ Điều Tra Năm Cũ
- **Source / Pool:** `src/data/multiStageEvents.ts` · Legacy / Multi-Stage Dilemma (`arc_followup`)
- **Ages:** 18–95 | **Conditions:** Scheduled Follow-up Story Arc
- **Stages:** 2 (2 nodes, entry: `s1`)
- **Stage 1 (`s1`):**
  - **Prompt (EN):** Two plainclothes investigators from {police} arrive politely at your door holding newly decrypted financial and CCTV records tied to an unethical decision you made years ago.
  - **Prompt (VI):** Hai điều tra viên mặc thường phục của {police} lịch sự tìm đến nhà bạn, mang theo dữ liệu tài chính và camera mới giải mã liên quan đến quyết định sai lệch của bạn nhiều năm trước.
  - **[`hire_counsel_settle`] Retain senior legal counsel to negotiate a civil restitution settlement** (*Thuê luật sư cao cấp đàm phán bồi thường dân sự khép hồ sơ*) {Cost $6,500 USD, Tag: high_wealth}
    - w=75: Your attorney negotiates full civil restitution and closes the inquiry quietly without criminal conviction. / Luật sư của bạn đàm phán hoàn tất bồi thường dân sự và khép lại cuộc điều tra êm thấm, tránh được án hình sự. [Effects: Karma +4, Stress -8, Cash -$6,500 USD]
    - w=25: Prosecutors decline an out-of-court settlement and formally indict you for trial. / Cơ quan công tố từ chối hòa giải ngoài tòa và chính thức ra quyết định truy tố. [Effects: Cash -$6,500 USD | -> Stage Node: s2_indictment]
  - **[`deny_without_lawyer`] Deny recollection without paying for counsel** (*Phủ nhận ký ức mà không thuê luật sư bảo vệ*)
    - w=100: Confronted with timestamped digital records, investigators issue a formal courtroom summons. / Trước các bằng chứng số có dấu thời gian rõ ràng, cơ quan điều tra ban hành lệnh triệu tập hầu tòa. [-> Stage Node: s2_indictment]
- **Stage 2 (`s2_indictment`):**
  - **Prompt (EN):** A district prosecutor files formal obstruction and illicit-gain charges stemming from the reopened cold case.
  - **Prompt (VI):** Viện kiểm sát lập cáo trạng chính thức về hành vi che giấu và thu lợi bất chính từ hồ sơ vừa được lật lại.
  - **[`enter_courtroom_trial`] Prepare your defense for the courtroom hearing** (*Chuẩn bị bào chữa cho phiên xét xử tại tòa án*)
    - w=100: Your past has caught up with you—your case is now scheduled before a judge. / Sai lầm quá khứ đã tìm tới — vụ án của bạn chính thức được đưa ra xét xử trước tòa. [Trial (moderate, $10,000 USD, 2y)]

---

## 7. Mutant Dormant Events (`MUTANT_DORMANT_EVENTS`) (8)

### 1. `mut_dormant_mri_anomaly` — Unexplained Pediatric Scan Anomaly / Bất Thường Trong Bản Chụp Y Tế Nhi Khoa
- **Source / Pool:** `src/data/mutant.ts` · Special Mode (Mutant - Dormant) (`mutant`)
- **Ages:** 1–16 | **Conditions:** None
- **Stages:** 1
- **Prompt (EN):** During a routine hospital checkup, the electroencephalogram spiked off the chart and overloaded two monitor leads. The attending physician quietly asked your parents to sign a referral to a federal genetics clinic.
- **Prompt (VI):** Trong buổi khám sức khỏe định kỳ, máy đo điện não đồ tăng vọt vượt thang đo và làm chập hai đầu cảm biến. Bác sĩ trực lặng lẽ đề nghị cha mẹ bạn ký giấy chuyển viện tới viện di truyền liên bang.
- **Choices:**
  - **[`decline_transfer`] Have your parents decline and leave quietly** (*Nhờ cha mẹ từ chối và lặng lẽ rời bệnh viện*)
    - w=1: Your parents blamed faulty hospital wiring and kept your file out of national registries, though their quiet worry lingered for months. / Cha mẹ bạn viện lý do thiết bị bệnh viện lỗi để giữ hồ sơ của bạn khỏi hệ thống giám sát quốc gia, dù nỗi lo âm thầm kéo dài nhiều tháng. [Effects: Happiness -2]
  - **[`submit_bloodwork`] Submit to private follow-up bloodwork** (*Chấp nhận xét nghiệm máu chuyên sâu bí mật*)
    - w=1: The private clinic flagged a dormant chromosomal divergence. The doctors prescribed heavy sedatives and quietly filed a sealed anomaly report. / Phòng khám ghi nhận sai lệch nhiễm sắc thể tiềm ẩn. Các bác sĩ kê thuốc an thần liều nhẹ và lặng lẽ lưu một báo cáo niêm phong. [Effects: Health +4, Smarts +3]

### 2. `mut_dormant_power_surge` — Localized Grid Fluctuation / Biến Động Lưới Điện Cục Bộ
- **Source / Pool:** `src/data/mutant.ts` · Special Mode (Mutant - Dormant) (`mutant`)
- **Ages:** 2–16 | **Conditions:** None
- **Stages:** 1
- **Prompt (EN):** While you suffered a high fever at night, every fluorescent bulb on your street flickered in unison and the temperature in your bedroom plunged ten degrees below ambient.
- **Prompt (VI):** Trong một đêm bạn sốt cao, toàn bộ đèn huỳnh quang dọc khu phố đồng loạt nhấp nháy còn nhiệt độ trong phòng ngủ giảm sâu đột ngột mười độ.
- **Choices:**
  - **[`breathe_control`] Focus on slow breathing until the tremor subsides** (*Tập trung điều hòa nhịp thở cho tới khi dịu lại*)
    - w=1: Through sheer concentration, the static in the air settled before neighbors alerted the utility inspectors. / Nhờ kiểm soát nhịp thở, dòng tĩnh điện trong không khí dần lắng xuống trước khi hàng xóm kịp báo nhân viên điện lực. [Effects: Smarts +2]
  - **[`let_it_vent`] Let the biological pressure discharge into the room** (*Để luồng áp suất sinh học tự giải phóng ra xung quanh*)
    - w=1: The bedroom window cracked from thermal shock and a neighborhood transformer blew, leaving your family shaken. / Cửa kính phòng ngủ rạn nứt vì sốc nhiệt và trạm biến áp gần nhà nổ cầu chì, khiến cả gia đình bàng hoàng. [Effects: Health +2]

### 3. `mut_dormant_school_screening` — Mandatory School Biometric Screening / Đợt Sàng Lọc Sinh Trắc Học Bắt Buộc Tại Trường
- **Source / Pool:** `src/data/mutant.ts` · Special Mode (Mutant - Dormant) (`mutant`)
- **Ages:** 6–16 | **Conditions:** None
- **Stages:** 1
- **Prompt (EN):** Unmarked ministry vans arrived at your school conducting "public health biometric scans." When the optical scanner hovered near your temple, its diagnostic LED flashed amber.
- **Prompt (VI):** Những chiếc xe chuyên dụng không biển hiệu của bộ y tế xuất hiện tại trường tiến hành "sàng lọc sinh trắc học cộng đồng". Khi máy quét đưa gần thái dương bạn, đèn chẩn đoán chuyển vàng.
- **Choices:**
  - **[`feign_nausea`] Feign sudden dizziness to cut the scan short** (*Giả vờ chóng mặt đột ngột để ngắt quá trình quét*)
    - w=1: The nurse escorted you out before the secondary telemetry upload completed. Your file remained marked inconclusive. / Y tá đưa bạn rời hàng trước khi dữ liệu chi tiết kịp truyền về trung tâm. Hồ sơ của bạn chỉ được ghi nhận là chưa đủ cơ sở. [Effects: Smarts +3]
  - **[`endure_scan`] Sit motionless and endure the full calibration** (*Ngồi bất động chịu đựng toàn bộ chu trình đo*)
    - w=1: The technician stared silently at the waveform printout, tucked it into a red folder, and dismissed you without comment. / Kỹ thuật viên nhìn chằm chằm vào bản in dạng sóng, kẹp nó vào bìa hồ sơ đỏ rồi cho bạn về lớp mà không giải thích. [Effects: None]

### 4. `mut_dormant_parents_fear` — Whispered Conversation Behind Closed Doors / Cuộc Đối Thoại Thì Thầm Sau Cánh Cửa Đóng Kín
- **Source / Pool:** `src/data/mutant.ts` · Special Mode (Mutant - Dormant) (`mutant`)
- **Ages:** 5–16 | **Conditions:** None
- **Stages:** 1
- **Prompt (EN):** Late at night you overheard your parents arguing softly over printed news clippings about "Containment Facilities" and whether keeping you at home puts the neighborhood in danger.
- **Prompt (VI):** Nửa đêm, bạn tình cờ nghe thấy cha mẹ tranh luận nhỏ giọng bên những mẩu tin in về "Cơ sở Phong tỏa" và băn khoăn liệu giữ bạn ở nhà có gây nguy hiểm hay không.
- **Choices:**
  - **[`reassure_parents`] Step in calmly and promise to stay disciplined** (*Bước vào bình tĩnh và cam kết sẽ tự kiềm chế bản thân*)
    - w=1: Your composure eased their panic. Your parents vowed never to hand you over to state containment authorities. / Sự điềm tĩnh của bạn giúp họ bớt hoảng loạn. Cha mẹ bạn thề sẽ không bao giờ giao bạn cho cơ quan phong tỏa. [Effects: Happiness +6]
  - **[`withdraw_silently`] Retreat to your room and guard your thoughts** (*Lặng lẽ quay về phòng và khép kín nội tâm*)
    - w=1: You learned early that relying on anyone else is a liability. Solitude sharpened your mental focus at the cost of warmth. / Bạn sớm nhận ra sự phụ thuộc vào người khác là rủi ro. Sự cô lập rèn luyện tâm trí sắc bén nhưng khiến khoảng cách gia đình lớn dần. [Effects: Happiness -5, Smarts +4]

### 5. `mut_dormant_metal_compass` — Science Lab Instrument Interference / Nhiễu Loạn Thiết Bị Phòng Thí Nghiệm
- **Source / Pool:** `src/data/mutant.ts` · Special Mode (Mutant - Dormant) (`mutant`)
- **Ages:** 4–15 | **Conditions:** None
- **Stages:** 1
- **Prompt (EN):** During science class, every magnetic compass and digital scale within three meters of your desk drifted unpredictably whenever your pulse accelerated.
- **Prompt (VI):** Trong tiết thực hành khoa học, mọi la bàn từ tính và cân điện tử trong bán kính ba mét quanh bàn bạn đều dao động bất thường mỗi khi nhịp tim bạn tăng.
- **Choices:**
  - **[`mask_effect`] Step back from the bench and stay inconspicuous** (*Lùi khỏi bàn thí nghiệm để tránh bị chú ý*)
    - w=1: The teacher blamed cheap lab hardware. You quietly recorded the threshold of your dormant bio-field in a private notebook. / Giáo viên cho rằng dụng cụ phòng thí nghiệm kém chất lượng. Bạn âm thầm ghi chép ngưỡng trường sinh học tiềm ẩn vào sổ riêng. [Effects: Smarts +4]
  - **[`test_threshold`] Subtly push the interference to measure its range** (*Thử đẩy nhẹ mức nhiễu để đo phạm vi ảnh hưởng*)
    - w=1: A glass beaker hairline-fractured on the counter. Two classmates looked at you with uneasy suspicion. / Một cốc thủy tinh rạn chân chim trên mặt bàn. Hai bạn cùng lớp nhìn bạn với ánh mắt đầy nghi ngại. [Effects: Happiness -3, Smarts +2]

### 6. `mut_dormant_sleep_tremor` — Nocturnal Neural Resonance / Cộng Hưởng Thần Kinh Về Đêm
- **Source / Pool:** `src/data/mutant.ts` · Special Mode (Mutant - Dormant) (`mutant`)
- **Ages:** 3–16 | **Conditions:** None
- **Stages:** 1
- **Prompt (EN):** For a week straight, vivid low-frequency hums woke you at 3:00 AM, accompanied by faint static discharge across your fingertips and mild nosebleeds.
- **Prompt (VI):** Suốt một tuần liền, những âm thanh tần số thấp đánh thức bạn lúc 3 giờ sáng, kèm theo tia tĩnh điện mờ ở đầu ngón tay và chảy máu cam nhẹ.
- **Choices:**
  - **[`cold_compress`] Apply cold compresses and ground your nervous system** (*Chườm lạnh và tập bài tập ổn định hệ thần kinh*)
    - w=1: The headaches subsided over several nights, leaving your dormant mutation calmer and more resilient. / Những cơn đau đầu dần lắng xuống sau vài đêm, giúp nguồn đột biến tiềm ẩn ổn định và bền bỉ hơn. [Effects: Health +4]
  - **[`trace_frequency`] Listen closely to the resonance until dawn** (*Lắng nghe tần số cộng hưởng cho tới bình minh*)
    - w=1: You lost sleep and felt drained, yet you grasped how your body channels ambient bio-energy before awakening. / Bạn mất ngủ và kiệt sức nhẹ, nhưng đã nắm được cách cơ thể dẫn truyền năng lượng sinh học trước ngưỡng thức tỉnh. [Effects: Health -3, Smarts +3]

### 7. `mut_dormant_neighborhood_watchers` — Unmarked Sedan Near the Bus Stop / Chiếc Xe Không Biển Đỗ Gần Trạm Xe Buýt
- **Source / Pool:** `src/data/mutant.ts` · Special Mode (Mutant - Dormant) (`mutant`)
- **Ages:** 7–16 | **Conditions:** None
- **Stages:** 1
- **Prompt (EN):** Three days in a row, a matte-gray sedan with tinted glass and a roof-mounted thermal dish parked across from your walk home from school.
- **Prompt (VI):** Ba ngày liên tiếp, một chiếc sedan màu xám mờ dán kính tối màu gắn ăng-ten cảm biến nhiệt đỗ đối diện tuyến đường đi học về của bạn.
- **Choices:**
  - **[`alter_route`] Change routes through crowded transit corridors** (*Đổi lộ trình qua các khu vực giao thông đông người*)
    - w=1: Dense crowd thermal signatures masked your anomalous reading. By Friday, the surveillance car vanished. / Tín hiệu nhiệt từ đám đông che khuất chỉ số bất thường của bạn. Tới thứ Sáu, chiếc xe giám sát đã biến mất. [Effects: Smarts +4]
  - **[`stare_back`] Memorize the license plate and maintain composure** (*Ghi nhớ biển số xe và giữ thái độ bình thản*)
    - w=1: The occupants pulled away slowly once they realized you had spotted their telemetry sweep. / Những người bên trong từ từ lái xe rời đi khi nhận ra bạn đã phát hiện thiết bị đo đạc của họ. [Effects: Smarts +2]

### 8. `mut_dormant_clinic_suppressant` — Experimental Stabilizer Prescription / Đơn Thuốc Ổn Định Di Truyền Thử Nghiệm
- **Source / Pool:** `src/data/mutant.ts` · Special Mode (Mutant - Dormant) (`mutant`)
- **Ages:** 8–16 | **Conditions:** None
- **Stages:** 1
- **Prompt (EN):** A sympathetic family doctor offered an off-label neuro-stabilizer designed to keep latent mutant markers invisible on standard hospital blood panels.
- **Prompt (VI):** Một bác sĩ gia đình đáng tin cậy đề nghị loại thuốc ổn định thần kinh ngoài danh mục nhằm che giấu dấu ấn đột biến tiềm ẩn trên xét nghiệm máu thông thường.
- **Choices:**
  - **[`take_course`] Take the measured stabilizer course** (*Sử dụng liệu trình ổn định theo đúng liều lượng*)
    - w=1: Your biomarkers normalized for the year, giving you breathing room to grow up safely without triggering containment flags. / Các chỉ số sinh học trở lại bình thường suốt cả năm, giúp bạn lớn lên an toàn mà không kích hoạt cảnh báo phong tỏa. [Effects: Health +5]
  - **[`refuse_drugs`] Refuse chemical suppression and adapt naturally** (*Từ chối ức chế hóa học và tự thích nghi tự nhiên*)
    - w=1: Your latent cellular density climbed steadily through adolescence, though the pressure behind your eyes grew sharper. / Mật độ năng lượng tế bào tăng dần theo tuổi thiếu niên, dù cảm giác căng tức thần kinh ngày càng rõ rệt. [Effects: None]

---

## 8. Mutant Awakened Events (`MUTANT_AWAKENED_EVENTS`) (12)

### 1. `mut_awakened_underground_network` — Underground Mutant Relay Contact / Liên Lạc Từ Mạng Lưới Dị Nhân Ngầm
- **Source / Pool:** `src/data/mutant.ts` · Special Mode (Mutant - Awakened) (`mutant`)
- **Ages:** 12–120 | **Conditions:** None
- **Stages:** 1
- **Prompt (EN):** An encrypted burner message invited you to a subterranean safe room run by awakened anomalies who trade false identities, scanner jammers, and survival intelligence.
- **Prompt (VI):** Một tin nhắn mã hóa mời bạn tới căn hầm an toàn của mạng lưới dị nhân đã thức tỉnh—nơi trao đổi giấy tờ giả, thiết bị gây nhiễu cảm biến và tin tình báo sinh tồn.
- **Choices:**
  - **[`exchange_intel`] Attend carefully and trade surveillance telemetry** (*Tham dự thận trọng và trao đổi dữ liệu giám sát*)
    - w=1: The cell shared containment patrol schedules and a clean transit cipher, reducing agency heat while refining your discipline. / Tổ chức chia sẻ lịch tuần tra của cục phong tỏa và bộ mã che dấu danh tính, giúp giảm mức đe dọa và củng cố kỹ năng kiểm soát. [Effects: Smarts +3]
  - **[`reject_contact`] Burn the relay address—trust nobody** (*Hủy địa chỉ liên lạc—không tin tưởng bất kỳ ai*)
    - w=1: Two weeks later, tactical units raided that sector. Your caution kept you off the capture manifest. / Hai tuần sau, lực lượng đặc nhiệm đột kích khu vực đó. Sự cảnh giác đã giữ bạn ngoài danh sách truy nã. [Effects: Smarts +2]

### 2. `mut_awakened_containment_sweep` — Covert Containment Agency Sweep / Chiến Dịch Quét Ngầm Của Cục Phong Tỏa
- **Source / Pool:** `src/data/mutant.ts` · Special Mode (Mutant - Awakened) (`mutant`)
- **Ages:** 13–120 | **Conditions:** None
- **Stages:** 1
- **Prompt (EN):** Plainclothes agents from the Anomaly Containment Directorate sealed both exits of the metro station with portable bio-resonance scanners.
- **Prompt (VI):** Các đặc vụ mặc thường phục thuộc Cục Kiểm soát Dị nhân phong tỏa hai lối ra ga tàu điện ngầm bằng máy quét cộng hưởng sinh học di động.
- **Choices:**
  - **[`suppress_signature`] Compress your bio-signature and slip through the crowd** (*Nén kín tín hiệu sinh học và hòa vào dòng người*)
    - w=0.72: You held your cellular output near baseline until you cleared the turnstiles, walking away undetected. / Bạn nén năng lượng tế bào về ngưỡng người thường cho tới khi qua cổng soát vé và rời đi hoàn toàn an toàn. [Effects: Smarts +3]
    - w=0.28: A scanner chirped as you passed; you triggered a brief blackout to break line of sight and escape. / Một máy quét phát tín hiệu khi bạn đi qua; bạn buộc phải gây mất điện cục bộ trong tích tắc để thoát thân. [Effects: None]
  - **[`disable_scanners`] Overload their portable array from the shadows** (*Làm quá tải dàn máy quét từ trong bóng tối*)
    - w=1: Their diagnostic rigs sparked dead simultaneously, allowing dozens of unregistered civilians and yourself to disperse—at the cost of higher agency alert. / Toàn bộ thiết bị đo đồng loạt chập mạch, giúp bạn cùng nhiều người khác phân tán an toàn—nhưng đẩy báo động cục phong tỏa lên cao. [Effects: Karma +4]

### 3. `mut_awakened_black_suppressant` — Black-Market Genetic Suppressant Broker / Đầu Mối Huyết Thanh Ức Chế Chợ Đen
- **Source / Pool:** `src/data/mutant.ts` · Special Mode (Mutant - Awakened) (`mutant`)
- **Ages:** 14–120 | **Conditions:** None
- **Stages:** 1
- **Prompt (EN):** A former bio-defense chemist offered military-grade neural stabilizers that calm severe mutation feedback loops—or a raw catalyst serum that accelerates cellular yield at serious psychological cost.
- **Prompt (VI):** Một cựu chuyên gia hóa sinh quốc phòng chào bán huyết thanh ổn định thần kinh cấp quân sự giúp làm dịu cơn phản chấn đột biến—hoặc chất xúc tác thô giúp tăng tốc năng lượng nhưng gây tổn thương tâm lý nặng.
- **Choices:**
  - **[`buy_stabilizer`] Purchase the neural stabilizer (-{usd:8000})** (*Mua huyết thanh ổn định thần kinh (-{usd:8000})*)
    - w=1: The pharmaceutical-grade compound steadied your synaptic firing and eased weeks of cognitive static. / Hợp chất đạt chuẩn dược phẩm giúp ổn định xung thần kinh và xoa dịu hàng tuần căng thẳng nhận thức. [Effects: Health +8, Cash -$8,000 USD]
  - **[`take_catalyst`] Acquire the raw cellular catalyst (-{usd:12000})** (*Mua chất xúc tác tế bào thô (-{usd:12000})*)
    - w=1: Your energy core expanded violently through a feverish night, amplifying output while leaving razor-thin mental clarity. / Lõi năng lượng mở rộng dữ dội suốt đêm sốt cao, nâng mạnh công suất nhưng khiến độ tỉnh táo suy giảm rõ rệt. [Effects: Health -5, Cash -$12,000 USD]
  - **[`walk_away`] Decline unregulated compounds** (*Từ chối các hợp chất không qua kiểm định*)
    - w=1: You kept your biology uncompromised and left before undercover buyers moved in. / Bạn giữ cơ thể không phụ thuộc hóa chất lạ và rút lui trước khi nhóm đặc vụ chìm ập tới. [Effects: Smarts +2]

### 4. `mut_awakened_bridge_collapse` — Ethical Dilemma: Commuter Tunnel Collapse / Tình Thế Tiến Thoái Lưỡng Nan: Sập Hầm Giao Thông
- **Source / Pool:** `src/data/mutant.ts` · Special Mode (Mutant - Awakened) (`mutant`)
- **Ages:** 14–110 | **Conditions:** None
- **Stages:** 1
- **Prompt (EN):** A structural girder failed inside a crowded commuter tunnel directly ahead of you. Using your powers in full view of dashcams could save dozens of lives—but would immediately expose your identity to national intelligence.
- **Prompt (VI):** Một dầm chịu lực gãy sập ngay trong đường hầm giao thông đông đúc trước mắt bạn. Dùng năng lực trước hàng chục camera hành trình có thể cứu nhiều sinh mạng—nhưng sẽ lập tức lộ diện trước tình báo quốc gia.
- **Choices:**
  - **[`intervene_publicly`] Use your powers to hold the debris until commuters escape** (*Dùng năng lực chống đỡ mảng sập để người dân thoát ra*)
    - w=1: Everyone cleared the tunnel alive. Within an hour, blurred dashcam footage circulated across emergency defense channels. / Mọi người đều thoát khỏi hầm an toàn. Chỉ một giờ sau, đoạn video mờ từ camera hành trình đã xuất hiện trên kênh quốc phòng khẩn cấp. [Effects: Happiness +8, Karma +18]
  - **[`stay_hidden`] Maintain strict secrecy and slip out with the crowd** (*Giữ kín thân phận tuyệt đối và rút theo dòng người*)
    - w=1: Your cover remained intact and containment satellites detected nothing—yet the sirens haunted your thoughts for months. / Vỏ bọc của bạn hoàn toàn nguyên vẹn và vệ tinh giám sát không phát hiện gì—nhưng tiếng còi cứu thương ám ảnh tâm trí suốt nhiều tháng. [Effects: Happiness -6, Karma -10]

### 5. `mut_awakened_rogue_clash` — Territorial Clash With a Rogue Anomaly / Đụng Độ Lãnh Thổ Với Dị Nhân Lưu Vong
- **Source / Pool:** `src/data/mutant.ts` · Special Mode (Mutant - Awakened) (`mutant`)
- **Ages:** 15–120 | **Conditions:** None
- **Stages:** 1
- **Prompt (EN):** An unstable awakened mutant cornered you in an abandoned industrial yard, accusing you of drawing military drones into their district and demanding you surrender your territory.
- **Prompt (VI):** Một dị nhân mất kiểm soát chặn đường bạn tại khu nhà xưởng bỏ hoang, cáo buộc bạn kéo máy bay trinh sát quân sự vào khu vực và đòi bạn rời khỏi thành phố.
- **Choices:**
  - **[`overwhelm_rogue`] Overpower them cleanly and siphon stray energy** (*Áp đảo dứt khoát và hấp thụ nguồn năng lượng dư thừa*)
    - w=1: You neutralized their barrage in seconds and absorbed the residual discharge before tactical responders arrived. / Bạn vô hiệu hóa đợt công kích trong vài giây và hấp thụ phần năng lượng dư thừa trước khi đội phản ứng nhanh kéo tới. [Effects: Health -4]
  - **[`negotiate_ceasefire`] De-escalate and share patrol blind-spots** (*Hạ nhiệt căng thẳng và chia sẻ điểm mù tuần tra*)
    - w=1: Recognizing mutual risk, the rogue stood down and passed along encrypted police scanner frequencies. / Nhận thức được rủi ro chung, dị nhân kia rút lui và gửi lại tần số mã hóa của lực lượng tuần tra. [Effects: Smarts +3]

### 6. `mut_awakened_sanity_strain` — Acute Bio-Neural Overload / Quá Tải Thần Kinh Sinh Học Cấp Tính
- **Source / Pool:** `src/data/mutant.ts` · Special Mode (Mutant - Awakened) (`mutant`)
- **Ages:** 14–120 | **Conditions:** None
- **Stages:** 1
- **Prompt (EN):** Sustained cellular output pushed your nervous system past safe tolerances: metallic tastes, fragmented sleep, and involuntary micro-discharges whenever your heart rate climbed.
- **Prompt (VI):** Công suất tế bào duy trì ở mức cao đẩy hệ thần kinh vượt ngưỡng an toàn: giấc ngủ đứt quãng, ù tai kéo dài và phát xung ngoài ý muốn mỗi khi căng thẳng.
- **Choices:**
  - **[`isolation_protocol`] Enter a week-long sensory isolation protocol** (*Thực hiện quy trình cách ly tĩnh tâm suốt một tuần*)
    - w=1: Stripping away urban noise allowed your cortical rhythms to recalibrate cleanly. / Tách biệt khỏi nhiễu loạn đô thị giúp nhịp sóng vỏ não của bạn tái cân bằng hoàn toàn. [Effects: Health +6]
  - **[`channel_overload`] Channel the overload into raw mutation expansion** (*Dẫn luồng quá tải để cưỡng ép mở rộng giới hạn năng lực*)
    - w=1: Your output surged dramatically, though a persistent migraine reminded you how fragile mental discipline can be. / Giới hạn sức mạnh tăng vọt rõ rệt, nhưng cơn đau nửa đầu dai dẳng nhắc nhở ranh giới mong manh của sự tỉnh táo. [Effects: Health -5]

### 7. `mut_awakened_corporate_biolab` — Defense Contractor Recruitment Offer / Lời Mời Tuyển Dụng Từ Tập Đoàn Quốc Phòng
- **Source / Pool:** `src/data/mutant.ts` · Special Mode (Mutant - Awakened) (`mutant`)
- **Ages:** 17–110 | **Conditions:** None
- **Stages:** 1
- **Prompt (EN):** A private aerospace-defense executive tracked your anomaly profile and offered a lucrative off-books retainer in exchange for periodic cellular tissue samples.
- **Prompt (VI):** Giám đốc một tập đoàn quốc phòng tư nhân lần ra hồ sơ dị thường của bạn và đề nghị khoản thù lao ngoài sổ sách rất lớn để đổi lấy mẫu mô tế bào định kỳ.
- **Choices:**
  - **[`sell_diluted_sample`] Sell a degraded sample through an intermediary** (*Bán mẫu tế bào đã suy giảm hoạt tính qua trung gian*)
    - w=1: The wire transfer cleared cleanly while their lab struggled to replicate inert genetic fragments. / Khoản chuyển khoản hoàn tất êm đẹp trong khi phòng thí nghiệm của họ không thể nhân bản đoạn gen suy yếu. [Effects: Smarts +3, Cash +$185,000 USD]
  - **[`erase_dossier`] Refuse and force them to purge their dossier** (*Từ chối và buộc họ xóa sạch hồ sơ theo dõi*)
    - w=1: A single quiet demonstration of your powers in their parking garage convinced the executive to wipe every server backup. / Chỉ một màn phô diễn năng lực lặng lẽ tại hầm đỗ xe đủ khiến vị giám đốc lập tức xóa sạch toàn bộ bản sao lưu dữ liệu. [Effects: None]

### 8. `mut_awakened_satellite_thermal` — Orbital Thermal Anomaly Lock / Khóa Mục Tiêu Nhiệt Từ Vệ Tinh Quỹ Đạo
- **Source / Pool:** `src/data/mutant.ts` · Special Mode (Mutant - Awakened) (`mutant`)
- **Ages:** 16–120 | **Conditions:** None
- **Stages:** 1
- **Prompt (EN):** A high-altitude reconnaissance satellite began tracking anomalous thermal and electromagnetic spikes across your postal district.
- **Prompt (VI):** Một vệ tinh trinh sát tầm cao bắt đầu theo dõi các đỉnh bức xạ nhiệt và điện từ bất thường trong khu vực sinh sống của bạn.
- **Choices:**
  - **[`relocate_subsurface`] Relocate temporarily below reinforced concrete** (*Tạm lánh xuống khu vực có kết cấu bê tông cốt thép dày*)
    - w=1: Subterranean shielding broke the orbital lock until the satellite pass drifted out of sector. / Lớp chắn ngầm cắt đứt tín hiệu khóa mục tiêu cho tới khi vệ tinh trôi khỏi quỹ đạo vùng. [Effects: Smarts +2]
  - **[`jam_transponder`] Emit an upward pulse to blind the optical array** (*Phát xung hướng lên làm mù cảm biến quang học vệ tinh*)
    - w=1: You fried the satellite sensor module cleanly, gaining combat mastery while escalating defense readiness. / Bạn đánh hỏng mô-đun cảm biến vệ tinh gọn gàng, nâng cao năng lực kiểm soát nhưng khiến mức báo động quốc phòng tăng vọt. [Effects: None]

### 9. `mut_awakened_journalist_trail` — Investigative Journalist on Your Trail / Nhà Báo Điều Tra Lần Theo Dấu Vết
- **Source / Pool:** `src/data/mutant.ts` · Special Mode (Mutant - Awakened) (`mutant`)
- **Ages:** 18–110 | **Conditions:** None
- **Stages:** 1
- **Prompt (EN):** An independent investigative reporter connected three unexplained power outages to your past addresses and asked for an off-the-record interview.
- **Prompt (VI):** Một nhà báo điều tra độc lập nối kết ba sự cố mất điện bí ẩn với những nơi bạn từng cư trú và đề nghị một cuộc phỏng vấn không ghi danh.
- **Choices:**
  - **[`misdirect_story`] Plant plausible technical documentation to misdirect them** (*Cung cấp tài liệu kỹ thuật hợp lý để đánh lạc hướng*)
    - w=1: The journalist pivoted their investigation toward aging municipal substations, leaving your name untouched. / Nhà báo chuyển hướng điều tra sang hạ tầng trạm biến áp xuống cấp của thành phố, không còn nhắc tới tên bạn. [Effects: Smarts +4]
  - **[`give_anonymous_warning`] Speak anonymously about containment abuses** (*Phát ngôn ẩn danh phơi bày sự lạm quyền của cục phong tỏa*)
    - w=1: The published exposé sparked parliamentary oversight over containment black-sites, reducing pressure on hidden mutants. / Bài phóng sự gây sức ép khiến nghị viện giám sát chặt các cơ sở giam giữ bí mật, giảm áp lực săn lùng dị nhân. [Effects: Happiness +5, Karma +10]

### 10. `mut_awakened_geomagnetic_window` — Solar Geomagnetic Resonance Window / Cửa Sổ Cộng Hưởng Bão Từ Mặt Trời
- **Source / Pool:** `src/data/mutant.ts` · Special Mode (Mutant - Awakened) (`mutant`)
- **Ages:** 14–120 | **Conditions:** None
- **Stages:** 1
- **Prompt (EN):** Astrophysicists issued a G4 geomagnetic storm alert. As charged particles struck the upper atmosphere, your mutated cells began absorbing ambient radiation at ten times normal efficiency.
- **Prompt (VI):** Giới vật lý thiên văn phát cảnh báo bão từ cấp G4. Khi hạt mang điện va vào tầng khí quyển, tế bào đột biến của bạn hấp thụ bức xạ nền với hiệu suất gấp mười lần bình thường.
- **Choices:**
  - **[`harvest_storm`] Ascend to an open rooftop and absorb the storm peak** (*Lên tầng thượng trống và hấp thụ đỉnh điểm cơn bão từ*)
    - w=1: Sheets of violet aurora shimmered above the skyline as your internal reserve leaped to a new threshold. / Những dải cực quang tím mờ lóe sáng trên bầu trời khi nguồn dự trữ năng lượng bên trong bạn vượt sang ngưỡng mới. [Effects: Health +6]
  - **[`meditate_indoors`] Absorb a controlled trickle from indoors** (*Hấp thụ một phần năng lượng có kiểm soát từ trong nhà*)
    - w=1: A measured absorption strengthened both cellular vitality and mental equilibrium without drawing sensor sweeps. / Việc hấp thụ chừng mực củng cố cả sinh lực tế bào lẫn độ cân bằng tinh thần mà không làm kích hoạt cảm biến. [Effects: Health +8]

### 11. `mut_awakened_young_anomaly` — Newly Awakened Adolescent in Panic / Thiếu Niên Mới Thức Tỉnh Trong Cơn Hoảng Loạn
- **Source / Pool:** `src/data/mutant.ts` · Special Mode (Mutant - Awakened) (`mutant`)
- **Ages:** 20–120 | **Conditions:** None
- **Stages:** 1
- **Prompt (EN):** You detected a raw, uncontrolled bio-signature in an empty transit depot: a terrified teenager whose powers had just manifested minutes earlier.
- **Prompt (VI):** Bạn cảm nhận một tín hiệu sinh học thô và mất kiểm soát tại nhà ga vắng: một thiếu niên hoảng loạn vừa mới thức tỉnh năng lực vài phút trước.
- **Choices:**
  - **[`teach_suppression`] Calm them and teach basic breathing suppression** (*Trấn an và chỉ dạy kỹ thuật hít thở nén năng lượng cơ bản*)
    - w=1: Within ten minutes their aura stabilized. Helping another mutant survive reminded you of your own humanity. / Chỉ sau mười phút, trường năng lượng của em ổn định trở lại. Việc cứu giúp một dị nhân khác giúp bạn giữ vững phần nhân tính. [Effects: Happiness +8, Karma +14]
  - **[`siphon_overflow`] Drain their excess instability into your own core** (*Hút phần năng lượng mất kiểm soát về lõi của chính mình*)
    - w=1: You stripped the volatile surge cleanly into your own reserves, leaving the youth unconscious but unharmed before authorities arrived. / Bạn hút gọn luồng năng lượng bất ổn về lõi của mình, để thiếu niên ngất lịm nhưng không nguy hiểm tính mạng trước khi nhà chức trách tới. [Effects: Karma -8]

### 12. `mut_awakened_neural_clinic` — Abandoned Cold-War Bio-Bunker Discovery / Phát Hiện Boong-ke Sinh Học Thời Chiến Tranh Lạnh
- **Source / Pool:** `src/data/mutant.ts` · Special Mode (Mutant - Awakened) (`mutant`)
- **Ages:** 18–120 | **Conditions:** None
- **Stages:** 1
- **Prompt (EN):** While tracing electromagnetic dead zones outside the city, you uncovered a sealed 1970s research bunker containing intact anomalous isotopes and early mutant genome archives.
- **Prompt (VI):** Khi lần theo vùng nhiễu điện từ ngoại ô thành phố, bạn phát hiện một boong-ke nghiên cứu niêm phong từ thập niên 1970 chứa đồng vị dị thường nguyên vẹn và hồ sơ hệ gen dị nhân sơ khai.
- **Choices:**
  - **[`study_archives`] Study the genome archives to refine mental control** (*Nghiên cứu kho lưu trữ hệ gen để hoàn thiện khả năng kiểm soát*)
    - w=1: Decades-old clinical notes explained how to vent cellular stress cleanly without fracturing neural pathways. / Những ghi chép lâm sàng hàng chục năm tuổi giúp bạn nắm rõ cách xả áp lực tế bào mà không làm tổn thương hệ thần kinh. [Effects: Smarts +8]
  - **[`absorb_isotopes`] Absorb the sealed anomalous isotopes directly** (*Hấp thụ trực tiếp khối đồng vị dị thường niêm phong*)
    - w=1: The sealed canister emptied in a blinding flash, supercharging your mutant evolution at heavy physiological strain. / Bình chứa cạn sạch trong một tia chớp chói lòa, đẩy tiến hóa dị nhân tăng vọt nhưng gây áp lực lớn lên thể trạng. [Effects: Health -6]

---

## 9. Mutant Annual Log Events (`MUTANT_ANNUAL_EVENTS`) (22)

### 1. `mev_lab_ambush`
- **Source / Pool:** `src/data/mutant.ts` · Special Mode (Mutant - Annual Log)
- **Tone:** `negative` | **Conditions:** Min Threat >= 20
- **Text (EN):** Black-site containment operatives ambushed your safehouse with EMP nets—you blasted free with bruises!
- **Text (VI):** Đội đặc nhiệm phòng thí nghiệm phục kích nơi ẩn náu bằng lưới EMP—bạn phá vây thoát ra!
- **Effects:** Power +150000, Sanity -5, Health -10, Threat +8, Cash +$0 USD, Karma -3

### 2. `mev_fanatic_cult`
- **Source / Pool:** `src/data/mutant.ts` · Special Mode (Mutant - Annual Log)
- **Tone:** `milestone` | **Conditions:** None
- **Text (EN):** A hidden cult of zealots tracked your bio-signature and offered voluntary soul tribute and gold!
- **Text (VI):** Một giáo phái bí ẩn lần theo dấu vết năng lượng và dâng hiến linh lực cùng kho báu cho bạn!
- **Effects:** Power +650000, Sanity -8, Health +6, Threat +6, Cash +$450,000 USD, Karma -10

### 3. `mev_overdrive_surge`
- **Source / Pool:** `src/data/mutant.ts` · Special Mode (Mutant - Annual Log)
- **Tone:** `milestone` | **Conditions:** None
- **Text (EN):** Mutation Overdrive! Your cells spontaneously evolved during a thunderstorm, multiplying raw Power!
- **Text (VI):** Đột biến Quá tải! Tế bào của bạn tự tiến hóa giữa cơn giông bão, Sức mạnh tăng bùng nổ!
- **Effects:** Power +1200000, Sanity -6, Health +5, Threat +5, Cash +$0 USD, Karma +0

### 4. `mev_hallucination_1`
- **Source / Pool:** `src/data/mutant.ts` · Special Mode (Mutant - Annual Log)
- **Tone:** `negative` | **Conditions:** Low Sanity
- **Text (EN):** Low-Sanity Hallucination: Phantom voices of consumed souls screamed through your bedroom walls all night.
- **Text (VI):** Ảo giác Mất Tỉnh táo: Tiếng gào thét của hàng nghìn linh hồn vang vọng xuyên tường suốt đêm.
- **Effects:** Power +220000, Sanity -8, Health -5, Threat +4, Cash +$0 USD, Karma -4

### 5. `mev_hallucination_2`
- **Source / Pool:** `src/data/mutant.ts` · Special Mode (Mutant - Annual Log)
- **Tone:** `negative` | **Conditions:** Low Sanity
- **Text (EN):** Fractured Reality: You mistook a neon billboard for a hunter mech and vaporized half a city block!
- **Text (VI):** Rạn nứt Thực tại: Bạn tưởng nhầm bảng đèn neon là robot săn mồi và thổi bay nửa dãy phố!
- **Effects:** Power +480000, Sanity -10, Health -4, Threat +12, Cash +$0 USD, Karma -10

### 6. `mev_hallucination_3`
- **Source / Pool:** `src/data/mutant.ts` · Special Mode (Mutant - Annual Log)
- **Tone:** `negative` | **Conditions:** Low Sanity
- **Text (EN):** Mirror Split: Your reflection spoke back in a calm voice urging you to surpass 8.4 billion Power.
- **Text (VI):** Phân liệt Trong Gương: Hình bóng trong gương cất lời thúc giục bạn vượt ngưỡng Sức mạnh 8,4 tỷ.
- **Effects:** Power +350000, Sanity -9, Health +0, Threat +3, Cash +$0 USD, Karma -5

### 7. `mev_rogue_scientist`
- **Source / Pool:** `src/data/mutant.ts` · Special Mode (Mutant - Annual Log)
- **Tone:** `positive` | **Conditions:** None
- **Text (EN):** A sympathetic rogue geneticist delivered a stabilizing neural serum that restored Sanity and boosted Power.
- **Text (VI):** Nhà di truyền học ẩn danh gửi tặng huyết thanh ổn định thần kinh giúp hồi Tỉnh táo và tăng Sức mạnh.
- **Effects:** Power +320000, Sanity +14, Health +8, Threat -4, Cash +$0 USD, Karma +3

### 8. `mev_blackout`
- **Source / Pool:** `src/data/mutant.ts` · Special Mode (Mutant - Annual Log)
- **Tone:** `crime` | **Conditions:** None
- **Text (EN):** Your bio-electric aura accidentally shorted out the metropolitan power grid for six hours.
- **Text (VI):** Hào quang điện sinh học của bạn vô tình làm sập lưới điện toàn thành phố suốt sáu tiếng.
- **Effects:** Power +280000, Sanity -3, Health +0, Threat +7, Cash +$0 USD, Karma -4

### 9. `mev_satellite_scan`
- **Source / Pool:** `src/data/mutant.ts` · Special Mode (Mutant - Annual Log)
- **Tone:** `negative` | **Conditions:** Min Threat >= 30
- **Text (EN):** Orbital defense satellites locked onto your thermal anomaly—you scrambled their optics with a shockwave!
- **Text (VI):** Vệ tinh quốc phòng khóa mục tiêu bức xạ của bạn—bạn phát xung phá nhiễu cảm biến kịp thời!
- **Effects:** Power +420000, Sanity -4, Health -4, Threat +10, Cash +$0 USD, Karma -2

### 10. `mev_mutant_sanctuary`
- **Source / Pool:** `src/data/mutant.ts` · Special Mode (Mutant - Annual Log)
- **Tone:** `positive` | **Conditions:** None
- **Text (EN):** You discovered an underground mutant refuge and meditated beside an ancient energy crystal.
- **Text (VI):** Bạn tìm thấy khu trú ẩn dị nhân dưới lòng đất và thiền định bên khối tinh thể cổ đại.
- **Effects:** Power +520000, Sanity +12, Health +10, Threat -5, Cash +$0 USD, Karma +4

### 11. `mev_bounty_hunters`
- **Source / Pool:** `src/data/mutant.ts` · Special Mode (Mutant - Annual Log)
- **Tone:** `crime` | **Conditions:** Min Threat >= 15
- **Text (EN):** Syndicate bounty hunters tried to collect the price on your head—you confiscated their cash warchest!
- **Text (VI):** Thợ săn tiền thưởng phục kích đòi lấy đầu bạn—bạn hạ gục chúng và tịch thu toàn bộ quỹ thưởng!
- **Effects:** Power +310000, Sanity -3, Health -5, Threat +6, Cash +$680,000 USD, Karma -4

### 12. `mev_solar_flare`
- **Source / Pool:** `src/data/mutant.ts` · Special Mode (Mutant - Annual Log)
- **Tone:** `milestone` | **Conditions:** None
- **Text (EN):** A rare geomagnetic solar storm supercharged your mutant chromosomes!
- **Text (VI):** Cơn bão từ Mặt Trời hiếm gặp nạp năng lượng siêu mạnh vào nhiễm sắc thể dị nhân của bạn!
- **Effects:** Power +1800000, Sanity -4, Health +6, Threat +4, Cash +$0 USD, Karma +0

### 13. `mev_psychic_whisper`
- **Source / Pool:** `src/data/mutant.ts` · Special Mode (Mutant - Annual Log)
- **Tone:** `positive` | **Conditions:** None
- **Text (EN):** Stray telepathic echoes from Wall Street traders handed you a spotless short-term profit.
- **Text (VI):** Sóng ngoại cảm vô tình bắt được thông tin mật từ giới tài chính mang về khoản lời lớn.
- **Effects:** Power +120000, Sanity -2, Health +0, Threat +2, Cash +$320,000 USD, Karma -3

### 14. `mev_media_leak`
- **Source / Pool:** `src/data/mutant.ts` · Special Mode (Mutant - Annual Log)
- **Tone:** `negative` | **Conditions:** Min Threat >= 25
- **Text (EN):** Grainy drone footage of your powers leaked onto global news broadcasts, fueling public panic.
- **Text (VI):** Đoạn video mờ ghi lại siêu năng lực của bạn bị rò rỉ lên truyền hình toàn cầu gây chấn động.
- **Effects:** Power +180000, Sanity -4, Health +0, Threat +11, Cash +$0 USD, Karma -3

### 15. `mev_astral_eclipse`
- **Source / Pool:** `src/data/mutant.ts` · Special Mode (Mutant - Annual Log)
- **Tone:** `milestone` | **Conditions:** None
- **Text (EN):** Under a blood lunar eclipse, your soul core expanded effortlessly without draining your mind.
- **Text (VI):** Dưới ánh nguyệt thực máu, lõi linh hồn của bạn mở rộng tự nhiên mà không tổn hại tinh thần.
- **Effects:** Power +950000, Sanity +6, Health +8, Threat +3, Cash +$0 USD, Karma +0

### 16. `mev_drone_swarm`
- **Source / Pool:** `src/data/mutant.ts` · Special Mode (Mutant - Annual Log)
- **Tone:** `negative` | **Conditions:** Min Threat >= 40
- **Text (EN):** A swarm of autonomous AI hunter micro-drones tracked you through the subway—you vaporized them all!
- **Text (VI):** Bầy drone săn dị nhân AI truy đuổi bạn trong ga tàu điện ngầm—bạn thiêu rụi toàn bộ!
- **Effects:** Power +780000, Sanity -5, Health -7, Threat +9, Cash +$240,000 USD, Karma -3

### 17. `mev_rival_truce`
- **Source / Pool:** `src/data/mutant.ts` · Special Mode (Mutant - Annual Log)
- **Tone:** `positive` | **Conditions:** None
- **Text (EN):** A wandering rogue mutant shared forbidden meditation techniques before vanishing into the mist.
- **Text (VI):** Một dị nhân lãng khách truyền thụ bí pháp điều hòa năng lượng rồi biến mất trong sương mù.
- **Effects:** Power +560000, Sanity +10, Health +4, Threat -2, Cash +$0 USD, Karma +2

### 18. `mev_void_dream`
- **Source / Pool:** `src/data/mutant.ts` · Special Mode (Mutant - Annual Log)
- **Tone:** `negative` | **Conditions:** Low Sanity
- **Text (EN):** Nightmare Singularity: You floated asleep six feet above the floor while furniture orbited in shards.
- **Text (VI):** Ác mộng Hư không: Bạn lơ lửng giữa phòng trong cơn ngủ mê trong khi đồ đạc vỡ vụn xoay quanh.
- **Effects:** Power +410000, Sanity -7, Health -3, Threat +4, Cash +$0 USD, Karma -2

### 19. `mev_arms_dealer`
- **Source / Pool:** `src/data/mutant.ts` · Special Mode (Mutant - Annual Log)
- **Tone:** `crime` | **Conditions:** None
- **Text (EN):** A subterranean arms baron paid handsomely for a single drop of your glowing mutant blood.
- **Text (VI):** Ông trùm vũ khí ngầm chi hàng trăm nghìn đô chỉ để mua một giọt huyết thanh dị nhân của bạn.
- **Effects:** Power +90000, Sanity -4, Health -6, Threat +6, Cash +$950,000 USD, Karma -7

### 20. `mev_healing_cocoon`
- **Source / Pool:** `src/data/mutant.ts` · Special Mode (Mutant - Annual Log)
- **Tone:** `positive` | **Conditions:** None
- **Text (EN):** Your mutated stem cells entered a rapid regeneration cycle, erasing scars and restoring peak vitality.
- **Text (VI):** Tế bào gốc đột biến bước vào chu kỳ tái tạo thần tốc, phục hồi hoàn toàn thể trạng đỉnh cao.
- **Effects:** Power +380000, Sanity +8, Health +18, Threat +0, Cash +$0 USD, Karma +2

### 21. `mev_shadow_council`
- **Source / Pool:** `src/data/mutant.ts` · Special Mode (Mutant - Annual Log)
- **Tone:** `milestone` | **Conditions:** Min Threat >= 50
- **Text (EN):** World defense ministers held an emergency closed-door summit declaring you an Omega-level anomaly.
- **Text (VI):** Hội đồng Quốc phòng toàn cầu họp khẩn xếp bạn vào danh sách Dị nhân Cấp Omega đặc biệt nguy hiểm.
- **Effects:** Power +1500000, Sanity -6, Health +0, Threat +12, Cash +$0 USD, Karma -5

### 22. `mev_ancient_monolith`
- **Source / Pool:** `src/data/mutant.ts` · Special Mode (Mutant - Annual Log)
- **Tone:** `milestone` | **Conditions:** None
- **Text (EN):** A subterranean tectonic tremor exposed an obsidian monolith resonating with your exact DNA!
- **Text (VI):** Cơn địa chấn ngầm làm lộ ra trụ đá hắc diện thạch cộng hưởng hoàn hảo với ADN dị nhân của bạn!
- **Effects:** Power +2400000, Sanity -5, Health +5, Threat +6, Cash +$0 USD, Karma +0
