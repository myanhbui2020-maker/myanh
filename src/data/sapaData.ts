export const SAPA_IMAGES = {
  heroFansipan: '/src/assets/images/sapa_hero_fansipan_1797989708982.jpg',
  fansipanPeak: '/src/assets/images/sapa_fansipan_peak_1797989704223.jpg',
  flowerGarden: '/src/assets/images/sapa_flower_garden_1797989705631.jpg',
  catCatVillage: '/src/assets/images/sapa_catcat_village_1797989704306.jpg',
  cuisineSalmon: '/src/assets/images/sapa_cuisine_salmon_1797989705884.jpg',
  historyTerraces: '/src/assets/images/sapa_history_terraces_1797989706285.jpg',
} as const;

export interface Landmark {
  id: string;
  index: string;
  name: string;
  subtitle: string;
  elevation: string;
  distance: string;
  bestSeason: string;
  duration: string;
  image: string;
  imageAlt: string;
  summary: string;
  story: string;
  highlights: string[];
  tips: string[];
  accessInfo: string;
}

export const LANDMARKS: Landmark[] = [
  {
    id: 'fansipan',
    index: '01',
    name: 'Đỉnh Fansipan',
    subtitle: 'Nóc nhà Đông Dương',
    elevation: '3.143m',
    distance: 'Cách trung tâm 9km',
    bestSeason: 'Tháng 10 – Tháng 4',
    duration: 'Nửa ngày',
    image: SAPA_IMAGES.fansipanPeak,
    imageAlt: 'Cột mốc đỉnh Fansipan 3.143m giữa biển mây và bậc đá dãy Hoàng Liên Sơn',
    summary:
      'Ngọn núi cao nhất Việt Nam và ba nước Đông Dương, nơi biển mây trắng cuộn tròn quanh cột mốc tam giác thép và quần thể kiến trúc tâm linh trên dãy Hoàng Liên Sơn.',
    story:
      'Trong tiếng H’Mông địa phương, Fansipan đọc là “Hủa Xi Pan” — nghĩa là phiến đá khổng lồ chênh vênh. Trước khi tuyến cáp treo đi vào hoạt động năm 2016, hành trình chinh phục đỉnh núi đòi hỏi 2 đến 3 ngày băng rừng nguyên sinh và vượt vách đá dốc. Hôm nay, du khách có thể chọn đi cáp treo ngắm toàn cảnh thung lũng Mường Hoa từ trên cao hoặc vẫn theo cung đường bộ Trạm Tôn để cảm nhận trọn vẹn rừng đỗ quyên cổ thụ.',
    highlights: [
      'Cột mốc chóp tam giác ở độ cao 3.143m cùng lá cờ Tổ quốc tung bay giữa mây.',
      'Đại tượng Phật A Di Đà bằng đồng đặt tại sườn núi trong sương mù.',
      'Rừng đỗ quyên cổ thụ nở rực sắc đỏ, vàng, hồng vào khoảng tháng 3 và tháng 4.',
      'Khung cảnh săn mây bình minh và hoàng hôn hiếm có tại độ cao trên 3.000m.',
    ],
    tips: [
      'Mang áo khoác chắn gió và giữ ấm ngay cả vào mùa hè vì nhiệt độ trên đỉnh thường thấp hơn thị xã từ 8–10°C.',
      'Nên đi chuyến cáp treo sáng sớm (7h30–9h00) để tăng cơ hội gặp trời quang và biển mây đẹp.',
      'Di chuyển chậm rãi trên 600 bậc đá cuối cùng nếu bạn chưa quen với không khí loãng.',
    ],
    accessInfo: 'Đi tàu hỏa leo núi Mường Hoa từ trung tâm thị xã đến ga đi cáp treo Hoàng Liên, sau đó đi cáp treo khoảng 15–20 phút.',
  },
  {
    id: 'diem-hoa',
    index: '02',
    name: 'Núi Hàm Rồng & Đồi Hoa Tím',
    subtitle: 'Điểm hoa bốn mùa Sa Pa',
    elevation: '1.850m',
    distance: 'Ngay trung tâm thị xã',
    bestSeason: 'Nở rộ quanh năm',
    duration: '2 – 3 giờ',
    image: SAPA_IMAGES.flowerGarden,
    imageAlt: 'Đồi hoa tím mã tiên thảo, hoa đào và cẩm tú cầu nở rực rỡ trên triền núi Sa Pa',
    summary:
      'Điểm hẹn dành cho người yêu thiên nhiên và sắc hoa vùng cao: từ vườn lan, cẩm tú cầu, đào rừng trên sườn núi Hàm Rồng đến thảm hoa tím mã tiên thảo trải dài dưới chân Fansipan.',
    story:
      'Nhờ khí hậu á nhiệt đới ẩm mát mẻ quanh năm, Sa Pa là một trong số ít vùng đất ở Việt Nam có thể nuôi dưỡng cùng lúc hàng trăm giống hoa ôn đới và rừng bản địa. Con đường đá uốn lượn qua Vườn Lan, Vườn Đào, Sân Mây trên núi Hàm Rồng mở ra góc nhìn toàn cảnh thị xã Sa Pa ẩn hiện trong sương, trong khi thung lũng hoa tím bên ga đi cáp treo tạo nên bức tranh nhiều tầng màu sắc trải dài tới chân núi.',
    highlights: [
      'Thảm hoa tím mã tiên thảo và hoa hồng leo phủ kín triền đồi hướng về dãy Hoàng Liên Sơn.',
      'Vườn đào rừng và mận trắng bung nở trắng xóa mỗi dịp sau Tết Nguyên đán.',
      'Cẩm tú cầu xanh tím, phong lan rừng và các tiểu cảnh vườn đá tự nhiên ở Hàm Rồng.',
      'Sân Mây trên đỉnh Hàm Rồng — góc ngắm toàn cảnh thị xã và Nhà thờ Đá từ trên cao.',
    ],
    tips: [
      'Nên đi giày đế bám tốt vì lối đi qua các vườn hoa có nhiều bậc đá ẩm sương.',
      'Khung giờ ánh sáng mềm nhất để chụp ảnh hoa là từ 7h30–10h00 sáng hoặc sau 15h30 chiều.',
      'Giữ gìn cảnh quan: đi đúng lối mòn lát đá, không dẫm lên luống hoa hoặc bẻ cành.',
    ],
    accessInfo: 'Lối lên núi Hàm Rồng nằm ngay sau Nhà thờ Đá Sa Pa; đồi hoa tím nằm trong khuôn viên ga đi cáp treo Hoàng Liên.',
  },
  {
    id: 'cat-cat',
    index: '03',
    name: 'Bản Cát Cát',
    subtitle: 'Dấu ấn văn hóa H’Mông',
    elevation: '1.620m',
    distance: 'Cách trung tâm 2,5km',
    bestSeason: 'Tháng 9 & Mùa xuân',
    duration: '3 – 4 giờ',
    image: SAPA_IMAGES.catCatVillage,
    imageAlt: 'Thác Tiên Sa, cọn nước tre thủ công và cầu gỗ bên những ngôi nhà gỗ H’Mông ở bản Cát Cát',
    summary:
      'Ngôi làng cổ của người H’Mông Đen hình thành từ thế kỷ 19, nổi bật với những ngôi nhà gỗ vách pơ-mu, cọn nước tre quay chậm bên suối và tiếng khung dệt thổ cẩm vang vọng giữa thung lũng.',
    story:
      'Tên gọi Cát Cát bắt nguồn từ tiếng Pháp “CatScat” — cách người Pháp đầu thế kỷ 20 gọi ngọn thác lớn chảy giữa bản (thác Tiên Sa). Nơi đây gìn giữ lâu đời các nghề thủ công truyền thống như trồng lanh, se sợi, vẽ sáp ong trên vải và nhuộm chàm tự nhiên. Dạo bước xuống con dốc lát đá qua ruộng bậc thang và cầu Si, du khách vừa lắng nghe tiếng nước chảy vừa khám phá nếp sinh hoạt đặc trưng của đồng bào vùng cao.',
    highlights: [
      'Thác Tiên Sa và hệ thống cọn nước tre thủ công bên bờ suối róc rách.',
      'Trải nghiệm quy trình se lanh, nhuộm chàm và vẽ hoa văn sáp ong của phụ nữ H’Mông.',
      'Kiến trúc nhà gỗ ba gian truyền thống với mái lợp gỗ pơ-mu bền bỉ qua mùa đông lạnh.',
      'Các tiết mục múa khèn, múa sạp và giao lưu văn nghệ dân gian tại sân nhà văn hóa bản.',
    ],
    tips: [
      'Đường xuống bản khá nhiều bậc dốc; bạn có thể đi bộ xuống để ngắm cảnh và chọn xe điện khi đi ngược lên.',
      'Nên xin phép trước khi chụp ảnh chân dung người dân địa phương để thể hiện sự tôn trọng.',
      'Mua thổ cẩm hoặc vòng bạc nên ưu tiên các hộ tự dệt thủ công để ủng hộ sinh kế bền vững.',
    ],
    accessInfo: 'Đi xe máy, taxi hoặc đi bộ khoảng 30 phút theo đường Fansipan từ trung tâm thị xã hướng về thung lũng.',
  },
];

export interface FlowerSeason {
  id: string;
  season: string;
  months: string;
  headline: string;
  flowers: string[];
  description: string;
  bestSpot: string;
  accentHex: string;
}

export const FLOWER_SEASONS: FlowerSeason[] = [
  {
    id: 'xuan',
    season: 'Mùa Xuân',
    months: 'Tháng 2 – Tháng 4',
    headline: 'Sắc đào rừng, hoa mận trắng và đỗ quyên cổ thụ',
    flowers: ['Hoa đào phai', 'Hoa mận trắng', 'Hoa đỗ quyên', 'Hoa lê'],
    description:
      'Khoảng thời gian rực rỡ nhất ở Sa Pa. Sườn đồi phủ sắc hồng đào rừng xen lẫn hoa mận trắng tinh khôi, trong khi trên đỉnh Fansipan và núi Hàm Rồng, hơn 40 loài đỗ quyên bung nở giữa tầng mây.',
    bestSpot: 'Vườn đào Hàm Rồng, cung đường lên đỉnh Fansipan',
    accentHex: '#b84255',
  },
  {
    id: 'ha',
    season: 'Mùa Hạ',
    months: 'Tháng 5 – Tháng 7',
    headline: 'Cẩm tú cầu xanh tím, hoa hồng cổ và thảm mã tiên thảo',
    flowers: ['Cẩm tú cầu', 'Hoa hồng cổ Sa Pa', 'Mã tiên thảo tím', 'Hướng dương núi'],
    description:
      'Tiết trời mát lành 18–23°C khiến hoa hồng cổ và cẩm tú cầu giữ được cánh dày, màu tươi rất lâu. Cả triền đồi hoa tím ngát trải dài đón nắng sớm, đối lập dịu mắt với sắc xanh của lúa non.',
    bestSpot: 'Thung lũng hoa hồng và Đồi hoa tím chân Fansipan',
    accentHex: '#6c4f99',
  },
  {
    id: 'thu',
    season: 'Mùa Thu',
    months: 'Tháng 8 – Tháng 10',
    headline: 'Mùa vàng lúa chín hòa cùng hoa cúc núi và hoa dã quỳ đầu mùa',
    flowers: ['Hoa tam giác mạch', 'Hoa cúc họa mi núi', 'Hoa dã quỳ', 'Hương lúa chín'],
    description:
      'Khi ruộng bậc thang Mường Hoa chuyển vàng óng, các vườn hoa trên cao lại điểm xuyết những vạt hoa tam giác mạch trắng hồng nhẹ nhàng cùng sắc vàng tươi của hoa cúc rừng ven lối.',
    bestSpot: 'Triền đồi Mường Hoa và sân hoa Hàm Rồng',
    accentHex: '#b57b1e',
  },
  {
    id: 'dong',
    season: 'Mùa Đông',
    months: 'Tháng 11 – Tháng 1',
    headline: 'Hoa cải vàng, hoa mai anh đào và sương muối tinh khôi',
    flowers: ['Mai anh đào', 'Hoa cải vàng', 'Hoa pansy chịu lạnh', 'Hoa trà mi'],
    description:
      'Trong làn sương bạc se lạnh, những rặng mai anh đào hồng thắm dọc bờ hồ và trên đồi chè tạo nên khung cảnh đặc trưng hiếm gặp tại Việt Nam. Thỉnh thoảng đỉnh Fansipan đón đợt băng giá trắng xóa.',
    bestSpot: 'Đồi chè Ô Long, vườn đá Hàm Rồng và quanh Nhà thờ Đá',
    accentHex: '#2f6578',
  },
];

export interface HistoryEvent {
  year: string;
  era: string;
  title: string;
  summary: string;
  detail: string;
}

export const HISTORY_TIMELINE: HistoryEvent[] = [
  {
    year: '1.000+ TCN',
    era: 'Tiền sử',
    title: 'Bãi đá cổ thung lũng Mường Hoa',
    summary: 'Hơn 159 phiến đá khắc hình người, bậc thang và ký tự cổ bí ẩn nằm rải rác giữa thung lũng.',
    detail:
      'Quần thể bãi đá cổ Mường Hoa là di tích khảo cổ quý giá do cư dân cổ để lại, được các nhà nghiên cứu xếp hạng di tích quốc gia. Những đường khắc mềm mại mô tả ruộng bậc thang, ngôi nhà sàn, mặt trời và hình người nắm tay nhau vẫn còn in dấu qua hàng nghìn mùa mưa sương.',
  },
  {
    year: 'Thế kỷ 19',
    era: 'Lập bản',
    title: 'Cộng đồng H’Mông, Dao Đỏ, Tày định cư',
    summary: 'Các dân tộc thiểu số khai khẩn sườn núi dựng đứng thành những thửa ruộng bậc thang kỳ vĩ.',
    detail:
      'Người H’Mông Đen chọn lập bản trên các triền núi cao như Cát Cát, Lao Chải, trong khi người Dao Đỏ, Tày và Giáy cư trú dọc khe suối Mường Hoa. Kỹ thuật dẫn nước từ đỉnh núi và canh tác lúa nước bậc thang tạo nên di sản văn hóa sống còn lưu truyền đến ngày nay.',
  },
  {
    year: '1903',
    era: 'Khám phá',
    title: 'Đoàn thám hiểm Pháp phát hiện “Sa Pả”',
    summary: 'Bản đồ cao nguyên Lồ Suối Tủng được vẽ lần đầu, ghi nhận tên gọi có nghĩa là “Bãi cát”.',
    detail:
      'Mùa đông năm 1903, đoàn thám hiểm thuộc Sở Địa dư Đông Dương đặt chân đến vùng đất có khí hậu ôn đới hiếm hoi này. Tên gọi “Sa Pa” bắt nguồn từ tiếng Quan Thoại “Sa Pả” (bãi cát) — nơi trước kia vốn là một bãi cát bằng phẳng thường diễn ra phiên chợ họp của cư dân vùng cao.',
  },
  {
    year: '1909',
    era: 'Chinh phục',
    title: 'Hành trình đầu tiên lên đỉnh Fansipan',
    summary: 'Nhà thực vật học Pháp cùng người dẫn đường bản địa lần đầu đặt dấu mốc trên đỉnh 3.143m.',
    detail:
      'Sau nhiều ngày băng qua rừng tre lùn và vách đá rêu phong, đoàn thám hiểm ghi nhận độ cao chính xác của Fansipan và mở đầu cho hơn một thế kỷ khảo sát hệ động thực vật quý hiếm của vườn quốc gia Hoàng Liên Sơn — nơi lưu giữ hàng nghìn loài thảo mộc đặc hữu.',
  },
  {
    year: '1925–1935',
    era: 'Kiến trúc',
    title: 'Xây dựng Nhà thờ Đá và trạm nghỉ dưỡng',
    summary: 'Hàng loạt biệt thự đá kiểu Pháp và Nhà thờ Đá Sa Pa hình thành giữa quảng trường sương mù.',
    detail:
      'Nhà thờ Đá được xây hoàn toàn bằng đá đẽo liên kết bằng hỗn hợp cát, vôi và mật mía. Hơn 90 năm trôi qua, công trình vẫn đứng vững giữa trung tâm thị xã, trở thành điểm hẹn quen thuộc của chợ tình và những buổi tối sương giăng.',
  },
  {
    year: '2016–Nay',
    era: 'Hiện đại',
    title: 'Cáp treo Fansipan & bảo tồn du lịch xanh',
    summary: 'Cánh cửa lên Nóc nhà Đông Dương mở rộng cho mọi lứa tuổi song hành với giữ gìn bản sắc vùng cao.',
    detail:
      'Từ năm 2016, tuyến cáp treo ba dây giúp du khách dễ dàng chiêm ngưỡng đỉnh Hoàng Liên Sơn trong thời gian ngắn. Song song đó, Sa Pa thúc đẩy mô hình du lịch cộng đồng tại các bản cổ, khuyến khích giữ gìn thổ cẩm thủ công, ruộng bậc thang và môi trường sinh thái tự nhiên.',
  },
];

export type DishCategory = 'all' | 'hot' | 'grilled' | 'side';

export interface Dish {
  id: string;
  name: string;
  category: Exclude<DishCategory, 'all'>;
  categoryLabel: string;
  priceRange: string;
  shortDesc: string;
  ingredients: string;
  story: string;
  whereToTry: string;
  tip: string;
}

export const DISHES: Dish[] = [
  {
    id: 'lau-ca-hoi',
    name: 'Lẩu cá hồi Sa Pa',
    category: 'hot',
    categoryLabel: 'Món nóng & lẩu',
    priceRange: '250.000đ – 450.000đ / nồi',
    shortDesc: 'Thịt cá hồi vân tươi hồng, săn chắc nuôi trong dòng suối lạnh, nhúng kèm cải mèo xanh mướt và nấm rừng.',
    ingredients: 'Cá hồi Sa Pa, cải mèo, nấm hương rừng, cà chua, dứa, thảo quả, thì là',
    story:
      'Từ khi giống cá hồi vân được nuôi thành công ở vùng nước lạnh Thác Bạc, lẩu cá hồi trở thành món ăn biểu tượng mỗi buổi tối se lạnh. Thịt cá ít mỡ, dai ngọt tự nhiên, kết hợp nước dùng chua dịu từ cà chua và mùi thơm của gừng rừng.',
    whereToTry: 'Khu vực đường Thác Bạc, Ô Quy Hồ hoặc phố Cầu Mây',
    tip: 'Thưởng thức kèm bún tươi và gọi thêm đĩa gỏi cá hồi thái mỏng ăn kèm mù tạt tươi.',
  },
  {
    id: 'thang-co',
    name: 'Thắng cố vùng cao',
    category: 'hot',
    categoryLabel: 'Món nóng & lẩu',
    priceRange: '120.000đ – 200.000đ / phần',
    shortDesc: 'Món ăn truyền thống gần 200 năm tuổi của người H’Mông, nấu trong chảo lớn với hơn 12 loại gia vị núi rừng.',
    ingredients: 'Thịt và xương ngựa (hoặc bò/trâu), thảo quả, quế chi, hồi, sả, hạt dổi, lá chanh',
    story:
      'Tên gọi “thắng cố” bắt nguồn từ tiếng H’Mông mang nghĩa “nồi nước” hoặc “canh xương”. Ngày nay tại các quán ăn thị xã, hương vị đã được điều chỉnh nhẹ nhàng, thơm mùi quế hồi, rất dễ ăn với du khách lần đầu thưởng thức.',
    whereToTry: 'Chợ phiên Sa Pa hoặc các quán đặc sản trên đường Xuân Viên',
    tip: 'Ngon nhất khi ăn nóng bên bếp than cùng bánh ngô nướng và chút rau sống bản địa.',
  },
  {
    id: 'ca-tam-nuong',
    name: 'Cá tầm nướng lá chuối',
    category: 'grilled',
    categoryLabel: 'Đồ nướng & xôi',
    priceRange: '180.000đ – 320.000đ / đĩa',
    shortDesc: 'Thịt cá tầm trắng dai, sụn giòn sần sật ướp mắc khén, riềng sả rồi nướng xém cạnh trên than hồng.',
    ingredients: 'Cá tầm tươi, hạt mắc khén, sả, riềng, nghệ tươi, ớt rừng, lá chuối',
    story:
      'Cá tầm lớn chậm trong nguồn nước suối mát lạnh quanh năm trên độ cao hơn 1.500m nên thớ thịt dày và ngọt thanh. Khi nướng chín chậm trên than hoa, vị cay tê nhẹ của mắc khén quyện cùng mùi thơm của lá chuối cháy xém tạo nên dư vị rất riêng.',
    whereToTry: 'Khu ẩm thực đêm Sa Pa hoặc nhà hàng quanh hồ Mắt Ngọc',
    tip: 'Chấm với muối chẩm chéo pha chanh rừng để dậy vị thơm nồng.',
  },
  {
    id: 'lon-cap-nach',
    name: 'Lợn cắp nách quay giòn',
    category: 'grilled',
    categoryLabel: 'Đồ nướng & xôi',
    priceRange: '160.000đ – 280.000đ / đĩa',
    shortDesc: 'Lợn bản thả rông thịt chắc, ít mỡ, da vàng ruộm giòn rụm chấm cùng gia vị thảo mộc vùng cao.',
    ingredients: 'Thịt lợn bản, mật ong rừng, hạt dổi, lá mắc mật, sả, ớt tươi',
    story:
      'Sở dĩ có tên “lợn cắp nách” vì khi mang ra chợ phiên bán, người dân vùng cao thường kẹp gọn con lợn nhỏ dưới nách. Do tự tìm kiếm thức ăn tự nhiên ngoài nương đồi, thịt lợn có độ ngọt và mùi thơm khác biệt rõ rệt.',
    whereToTry: 'Các quán nướng trên phố Cầu Mây và đường Fansipan',
    tip: 'Nên thưởng thức ngay khi da còn nóng giòn, ăn kèm cải mèo luộc chấm xì dầu gừng.',
  },
  {
    id: 'com-lam',
    name: 'Cơm lam ống nứa',
    category: 'grilled',
    categoryLabel: 'Đồ nướng & xôi',
    priceRange: '20.000đ – 35.000đ / ống',
    shortDesc: 'Gạo nếp nương ngâm suối nhồi trong ống nứa non, nướng thơm lừng trên bếp củi, ăn kèm muối vừng lạc.',
    ingredients: 'Gạo nếp nương hạt tròn, nước suối, ống nứa tươi, vừng rang, lạc giã',
    story:
      'Món ăn gọn nhẹ từng theo chân người đi nương rẫy qua nhiều thế hệ. Khi nướng chín, lớp vỏ nứa cháy đen được chẻ bỏ, để lộ lớp màng lụa trắng bọc lấy thanh cơm dẻo thơm mùi tre tươi.',
    whereToTry: 'Dọc lối xuống bản Cát Cát hoặc khu phố nướng trung tâm',
    tip: 'Cầm ấm tay trong tiết trời lạnh và chấm thật đậm với muối vừng lạc rang.',
  },
  {
    id: 'xoi-ngu-sac',
    name: 'Xôi ngũ sắc',
    category: 'grilled',
    categoryLabel: 'Đồ nướng & xôi',
    priceRange: '30.000đ – 50.000đ / đĩa',
    shortDesc: 'Năm sắc màu trắng, đỏ, tím, vàng, xanh nhuộm hoàn toàn từ lá cây rừng tượng trưng cho ngũ hành.',
    ingredients: 'Gạo nếp nương, lá cẩm tím, lá gấc, nghệ tươi, lá cơm xôi xanh',
    story:
      'Xôi ngũ sắc là món ăn mang ý nghĩa cầu may mắn, mùa màng bội thu trong các dịp lễ Tết của người Tày, Dao và H’Mông. Gạo nếp được đồ hai lửa nên dẻo mềm mà từng hạt vẫn tơi bóng.',
    whereToTry: 'Chợ đêm Sa Pa và các homestay bản Cát Cát, Tả Van',
    tip: 'Ăn kèm ruốc cá hồi hoặc thịt gà đồi nướng là trọn vị bữa sáng vùng cao.',
  },
  {
    id: 'trau-gac-bep',
    name: 'Thịt trâu gác bếp',
    category: 'side',
    categoryLabel: 'Quà & đồ uống',
    priceRange: '450.000đ – 650.000đ / 500g',
    shortDesc: 'Thịt bắp trâu tẩm ướp mắc khén, ớt, gừng rồi hun khói củi nhãn nhiều tháng trên gác bếp gỗ.',
    ingredients: 'Thịt thăn/bắp trâu tươi, hạt mắc khén, hạt dổi, gừng, sả, ớt khô',
    story:
      'Đây là cách bảo quản thực phẩm truyền thống của người Thái và đồng bào Tây Bắc. Lớp ngoài nâu sậm dậy mùi khói nhẹ, nhưng khi xé sợi bên trong vẫn đỏ hồng và ngọt đậm đà.',
    whereToTry: 'Cửa hàng đặc sản uy tín trung tâm Sa Pa hoặc hợp tác xã địa phương',
    tip: 'Trước khi ăn nên hấp cách thủy khoảng 5 phút rồi dùng chày đập mềm trước khi xé nhỏ.',
  },
  {
    id: 'ruou-tao-meo',
    name: 'Rượu táo mèo & trà atiso',
    category: 'side',
    categoryLabel: 'Quà & đồ uống',
    priceRange: '40.000đ – 180.000đ',
    shortDesc: 'Thức uống chua ngọt, thanh mát từ quả táo mèo rừng chín vàng hay bông atiso tươi hái trên đồi cao.',
    ingredients: 'Táo mèo chín (Sơn tra), men lá truyền thống hoặc hoa atiso Sa Pa tươi',
    story:
      'Mỗi độ thu về, quả táo mèo từ rừng Hoàng Liên Sơn chín thơm nồng, được ngâm cùng men lá truyền thống thành thứ rượu hổ phách dịu êm. Với ai không dùng rượu, một ấm trà atiso mật ong nóng hổi giữa chiều sương là lựa chọn tuyệt vời.',
    whereToTry: 'Chợ Sa Pa, các quán trà view thung lũng đường Cầu Mây',
    tip: 'Nên thử một chén nhỏ rượu táo mèo để ấm người và chỉ dùng vừa phải khi đi đường đèo.',
  },
];

export interface TravelTip {
  number: string;
  title: string;
  content: string;
}

export const TRAVEL_TIPS: TravelTip[] = [
  {
    number: '01',
    title: 'Di chuyển thuận tiện',
    content:
      'Từ Hà Nội đi cao tốc Nội Bài – Lào Cai mất khoảng 5 đến 5,5 giờ bằng xe limousine hoặc xe giường nằm cabin; nếu thích trải nghiệm chậm rãi, bạn có thể đi tàu hỏa đêm tới ga Lào Cai rồi bắt xe bus lên thị xã (35km).',
  },
  {
    number: '02',
    title: 'Trang phục theo độ cao',
    content:
      'Sa Pa thay đổi nhiệt độ rất nhanh trong ngày. Nên mặc nhiều lớp áo mỏng (áo giữ nhiệt, áo nỉ, áo khoác gió chống sương) kèm giày thể thao có độ bám tốt để thoải mái leo bậc đá ở Fansipan, Hàm Rồng và bản Cát Cát.',
  },
  {
    number: '03',
    title: 'Gợi ý lịch trình 2 ngày 1 đêm',
    content:
      'Ngày 1: Sáng ngắm điểm hoa núi Hàm Rồng, chiều thăm bản Cát Cát và tối thưởng thức lẩu cá hồi. Ngày 2: Sáng sớm đi cáp treo chinh phục đỉnh Fansipan và đồi hoa tím, chiều mua đặc sản về làm quà.',
  },
  {
    number: '04',
    title: 'Du lịch có trách nhiệm',
    content:
      'Tôn trọng không gian sinh hoạt của đồng bào H’Mông, Dao Đỏ; không hái hoa hay xả rác trên đỉnh núi; ưu tiên ủng hộ sản phẩm dệt thủ công và ẩm thực do người bản địa trực tiếp làm ra.',
  },
];

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctIndex: number;
  fact: string;
}

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    question: 'Đỉnh Fansipan — “Nóc nhà Đông Dương” có độ cao chính thức là bao nhiêu mét?',
    options: ['2.980m', '3.143m', '3.310m', '2.845m'],
    correctIndex: 1,
    fact: 'Cột mốc inox hình chóp trên đỉnh Fansipan ghi nhận độ cao 3.143m so với mực nước biển, nằm trên dãy Hoàng Liên Sơn.',
  },
  {
    id: 2,
    question: 'Trong tiếng H’Mông, tên gọi gốc “Hủa Xi Pan” của đỉnh Fansipan có nghĩa là gì?',
    options: ['Dòng thác trắng giữa rừng', 'Ngọn núi quanh năm có tuyết', 'Phiến đá khổng lồ chênh vênh', 'Nơi mây trời gặp gỡ'],
    correctIndex: 2,
    fact: '“Hủa Xi Pan” có nghĩa là phiến đá khổng lồ chênh vênh, mô tả chính xác thế núi đá granite hùng vĩ của đỉnh Fansipan.',
  },
  {
    id: 3,
    question: 'Loài hoa nào nổi tiếng phủ tím cả triền đồi dưới chân cáp treo Fansipan vào mùa hè?',
    options: ['Hoa mã tiên thảo tím', 'Hoa phượng tím', 'Hoa sen hồng', 'Hoa hướng dương'],
    correctIndex: 0,
    fact: 'Những luống hoa mã tiên thảo tím ngắt trải dài theo triền dốc tạo nên khung cảnh điểm hoa rất được yêu thích ở Sa Pa.',
  },
  {
    id: 4,
    question: 'Tên gọi “Bản Cát Cát” bắt nguồn từ cụm từ tiếng Pháp nào đầu thế kỷ 20?',
    options: ['Château', 'CatScat (thác nước lớn)', 'Cascade rouge', 'Quartier vert'],
    correctIndex: 1,
    fact: 'Khi khảo sát vùng này, người Pháp gọi ngọn thác lớn chảy qua bản là CatScat, lâu dần người dân đọc trại thành Cát Cát.',
  },
  {
    id: 5,
    question: 'Mùa nào trong năm rừng hoa đỗ quyên cổ thụ trên dãy Hoàng Liên Sơn nở rộ nhất?',
    options: ['Tháng 3 – Tháng 4', 'Tháng 7 – Tháng 8', 'Tháng 11 – Tháng 12', 'Tháng 1 – Tháng 2'],
    correctIndex: 0,
    fact: 'Hoàng Liên Sơn được mệnh danh là “vương quốc đỗ quyên” với hơn 40 loài, khoe sắc rực rỡ nhất vào cuối xuân khoảng tháng 3–4.',
  },
  {
    id: 6,
    question: 'Tên gọi “Sa Pa” bắt nguồn từ “Sa Pả” trong tiếng Quan Thoại, mang ý nghĩa gì?',
    options: ['Thung lũng hoa đào', 'Bãi cát', 'Đỉnh sương mù', 'Chợ trên mây'],
    correctIndex: 1,
    fact: 'Xưa kia trung tâm Sa Pa có một bãi cát bằng phẳng là nơi họp chợ phiên của người dân vùng cao, nên gọi là Sa Pả.',
  },
  {
    id: 7,
    question: 'Vật liệu đặc trưng nào thường dùng để lợp mái nhà gỗ truyền thống của người H’Mông ở Cát Cát?',
    options: ['Ngói đất nung đỏ', 'Gỗ pơ-mu', 'Tấm đá hoa cương', 'Vỏ cây bạch đàn'],
    correctIndex: 1,
    fact: 'Gỗ pơ-mu nhẹ, có mùi thơm dịu, xua đuổi côn trùng và chịu mưa gió lạnh giá của vùng núi cao cực tốt.',
  },
  {
    id: 8,
    question: 'Quần thể di tích khảo cổ nổi tiếng nào nằm rải rác giữa thung lũng Mường Hoa?',
    options: ['Thành đá cổ', 'Bãi đá cổ chạm khắc hơn 159 phiến đá', 'Hang trống đồng', 'Tháp đất nung'],
    correctIndex: 1,
    fact: 'Bãi đá cổ Mường Hoa lưu giữ nhiều hình khắc cổ bí ẩn về bậc thang, nhà sàn, mặt trời và con người từ hàng nghìn năm trước.',
  },
  {
    id: 9,
    question: 'Gia vị rừng đặc trưng nào tạo nên vị tê nhẹ, thơm nồng cho món cá tầm nướng và trâu gác bếp?',
    options: ['Hạt tiêu xanh', 'Hạt mắc khén', 'Lá bạc hà', 'Hạt thì là biển'],
    correctIndex: 1,
    fact: 'Hạt mắc khén (được ví như tiêu rừng Tây Bắc) là linh hồn trong nhiều món nướng và nước chấm chẩm chéo của Sa Pa.',
  },
  {
    id: 10,
    question: 'Rau nào có vị hơi nhẫn đắng rồi ngọt hậu, thường được nhúng ăn kèm lẩu cá hồi Sa Pa?',
    options: ['Rau cải mèo', 'Rau mồng tơi', 'Rau rút', 'Rau đắng biển'],
    correctIndex: 0,
    fact: 'Cải mèo do đồng bào H’Mông trồng trên nương đất lạnh, lá xanh xoăn dày, giòn ngọt và là cặp bài trùng với lẩu cá hồi.',
  },
];

export const ALTITUDE_STOPS = [
  { meters: 1500, label: 'Thị xã Sa Pa' },
  { meters: 1620, label: 'Bản Cát Cát' },
  { meters: 1850, label: 'Núi Hàm Rồng' },
  { meters: 2200, label: 'Trạm Tôn' },
  { meters: 2800, label: 'Sườn đỗ quyên' },
  { meters: 3143, label: 'Đỉnh Fansipan' },
];
