export type Locale = "vi" | "en";

export const translations = {
  vi: {
    nav: {
      approach: "Về KORE",
      products: "Kiến thức",
      team: "Đội ngũ",
      contact: "Liên hệ",
    },
    hero: {
      label: "Health Solution Provider",
      headline: "Không chỉ thọ",
      subheadline: "mà còn khoẻ.",
      movement:
        "Không chỉ phân phối - KORE là phong trào giáo dục sức khoẻ.",
      description:
        "Từ Lifestyle Medicine đến Longevity science, KORE dịch kiến thức y khoa thành quyết định sức khoẻ mà bạn thực sự hiểu.",
      cta: "Khám phá KORE",
      badge1: "Lifestyle Medicine",
      badge2: "Longevity",
    },
    stats: [
      {
        number: "Longevity",
        label: "Sống thọ khoẻ",
        desc: "Sức khoẻ bền vững - không chỉ vắng mặt của bệnh tật",
      },
      {
        number: "Lifestyle",
        label: "Y học lối sống",
        desc: "Dinh dưỡng, giấc ngủ, vận động - một hệ thống",
      },
      {
        number: "Evidence",
        label: "Dựa trên bằng chứng",
        desc: "Khoa học lâm sàng, không phải quảng cáo",
      },
      {
        number: "Education",
        label: "Giáo dục trước tiên",
        desc: "Hiểu trước, quyết định sau",
      },
    ],
    approach: {
      label: "Sứ mệnh",
      headline: "Không chỉ phân phối",
      subheadline: "KORE - phong trào giáo dục sức khoẻ",
      description:
        "Người Việt ngày càng sống thọ hơn. Nhưng sống thọ không có nghĩa là sống khoẻ. Khoảng cách đó phần lớn nằm ở kiến thức vi chất - cơ thể cần gì, cần bao nhiêu, và từ nguồn nào thực sự có tác dụng.",
      gap: {
        label: "Thực trạng",
        items: [
          {
            title: "Ý thức cao, kiến thức thấp",
            desc: "Người tiêu dùng Việt Nam biết họ cần supplement - nhưng không biết loại nào đúng, liều nào đủ, và từ nguồn nào đáng tin.",
          },
          {
            title: "Kệ hàng đầy, hiệu quả rỗng",
            desc: "Đa số sản phẩm dùng công thức đa thành phần, liều dưới ngưỡng điều trị - xây dựng để bán, không phải để có tác dụng.",
          },
          {
            title: "Không ai dẫn đường",
            desc: "Chưa có thương hiệu nào đặt giáo dục sức khoẻ lên trước bán hàng. KORE được xây dựng để thay đổi điều đó.",
          },
        ],
      },
      pillars: [
        {
          key: "Curate",
          title: "Chọn lọc khắt khe",
          desc: "Chỉ sản phẩm dạng hấp thụ sinh học cao, công thức minh bạch, liều lượng rõ ràng, kiểm định độc lập.",
        },
        {
          key: "Educate",
          title: "Kiến thức thực sự",
          desc: "Dịch khoa học vi chất phức tạp ra ngôn ngữ mà người Việt hiểu được. Không quảng cáo, không mơ hồ.",
        },
        {
          key: "Consult",
          title: "Tư vấn chuyên môn",
          desc: "Dược sĩ và chuyên gia Lifestyle Medicine tư vấn theo từng nhu cầu cụ thể. Không bán hàng - tư vấn sức khoẻ.",
        },
      ],
    },
    founders: {
      label: "Đội ngũ sáng lập",
      headline: "Hai góc nhìn, một sứ mệnh",
      description:
        "Từ hành trình cá nhân đến sứ mệnh chung - đó là câu chuyện của KORE.",
      members: [
        {
          name: "Ann Anh Nguyen",
          title: "Co-founder - Lifestyle Medicine",
          bio: "Đến với sức khoẻ qua hành trình cá nhân, Tú Anh mang góc nhìn Lifestyle Medicine vào KORE: làm sao để kiến thức phức tạp trở nên gần gũi, để mọi người thực sự hiểu cơ thể mình cần gì.",
          quote:
            "Tôi bắt đầu từ việc tìm câu trả lời cho chính mình. Rồi nhận ra người xung quanh cũng đang thiếu những câu trả lời đó.",
        },
        {
          name: "Tiffany Tu Nguyen",
          title: "Co-founder - Dược sĩ",
          bio: "Mang vào KORE góc nhìn dược lý và tiêu chuẩn lâm sàng: sản phẩm nào thực sự đạt chuẩn, thành phần nào có sinh khả dụng tốt, đâu là ranh giới giữa chất lượng thật và chỉ đẹp trên nhãn.",
          quote:
            "Ranh giới giữa sản phẩm đáng tin và sản phẩm chỉ trông đẹp trên nhãn - đó là điều chúng tôi muốn làm rõ.",
        },
      ],
    },
    products: {
      label: "Sản phẩm được chọn",
      headline: "Bộ sưu tập vi chất nền tảng",
      description:
        "Mỗi sản phẩm được chọn theo tiêu chí: dạng hấp thụ sinh học cao, liều lượng điều trị rõ ràng, không prop blend.",
      items: [
        {
          index: "01",
          name: "Magnesium Bis-Glycinate 200",
          desc: "Hỗ trợ giấc ngủ, giảm stress, phục hồi cơ bắp. Dạng chelate hấp thụ gấp 3 lần dạng oxide.",
          accent: "storm",
        },
        {
          index: "02",
          name: "Zinc Bis-Glycinate 25",
          desc: "Tăng cường miễn dịch, hỗ trợ da và hormone. Không gây buồn nôn.",
          accent: "lapis",
        },
        {
          index: "03",
          name: "D3 + K2",
          desc: "Tăng cường hấp thụ calcium, bảo vệ xương và tim mạch. K2 dạng MK-7.",
          accent: "sky",
        },
        {
          index: "04",
          name: "Calcium Malate 200",
          desc: "Dễ hấp thụ hơn calcium carbonate. Hỗ trợ mật độ xương, đặc biệt cho phụ nữ.",
          accent: "frost",
        },
      ],
      cta: "Xem chi tiết",
      partner: "Mỗi sản phẩm đều trải qua quy trình kiểm định nghiêm ngặt và lưu trữ theo tiêu chuẩn GSP.",
    },
    trust: {
      label: "Cam kết KORE",
      headline: "Tại sao chọn KORE",
      items: [
        {
          title: "Kiến thức trước tiên",
          desc: "Chúng tôi dịch khoa học y tế thành ngôn ngữ mà bạn hiểu được - trước khi bạn chi tiền.",
        },
        {
          title: "Lifestyle Medicine",
          desc: "Góc nhìn toàn diện: dinh dưỡng, giấc ngủ, vận động, vi chất - như một hệ thống sống, không phải từng viên thuốc rời.",
        },
        {
          title: "Longevity focus",
          desc: "Không phải fix nhanh. KORE xây nền tảng sức khoẻ bền vững - cho 10, 20, 30 năm tới.",
        },
        {
          title: "Đội ngũ chuyên môn",
          desc: "Dược sĩ và chuyên gia Lifestyle Medicine cùng tư vấn. Không bán hàng - tư vấn sức khoẻ.",
        },
      ],
    },
    knowledge: {
      label: "KORE Lab",
      headline: "Kiến thức vi chất",
      description: "Bài viết được biên soạn bởi đội ngũ dược sĩ KORE. Sắp ra mắt.",
      articles: [
        {
          tag: "Longevity",
          title: "Tại sao Magnesium là vi chất nền tảng của Longevity",
          coming: "Sắp ra mắt",
        },
        {
          tag: "Lifestyle Medicine",
          title: "Chelated minerals và bức tranh vi chất toàn diện",
          coming: "Sắp ra mắt",
        },
        {
          tag: "Hướng dẫn",
          title: "Cách đọc nhãn thực phẩm bổ sung - bản dịch cho người Việt",
          coming: "Sắp ra mắt",
        },
      ],
    },
    cta: {
      headline: "Bắt đầu hành trình Longevity cùng KORE",
      description:
        "Đăng ký để nhận kiến thức sức khoẻ và cập nhật mới nhất khi KORE ra mắt.",
      placeholder: "Email của bạn",
      button: "Đăng ký nhận tin",
      note: "Chúng tôi tôn trọng quyền riêng tư của bạn. Huỷ đăng ký bất cứ lúc nào.",
    },
    footer: {
      tagline: "Health Solution Provider",
      copyright: "KORE Vietnam.",
      links: {
        about: "Về KORE",
        products: "Kiến thức",
        blog: "KORE Lab",
        contact: "Liên hệ",
      },
    },
  },
  en: {
    nav: {
      approach: "About",
      products: "Knowledge",
      team: "Team",
      contact: "Contact",
    },
    hero: {
      label: "Health Solution Provider",
      headline: "Not just longer",
      subheadline: "but healthier.",
      movement:
        "Not just a distributor - KORE is a technology-powered health education movement.",
      description:
        "From Lifestyle Medicine to Longevity science, KORE translates medical knowledge into health decisions you actually understand.",
      cta: "Explore KORE",
      badge1: "Lifestyle Medicine",
      badge2: "Longevity",
    },
    stats: [
      {
        number: "Longevity",
        label: "Healthspan",
        desc: "Sustainable health - not just the absence of disease",
      },
      {
        number: "Lifestyle",
        label: "Lifestyle Medicine",
        desc: "Nutrition, sleep, movement - as one system",
      },
      {
        number: "Evidence",
        label: "Evidence-based",
        desc: "Clinical science, not advertising",
      },
      {
        number: "Education",
        label: "Education first",
        desc: "Understand before you decide",
      },
    ],
    approach: {
      label: "Mission",
      headline: "More than distribution",
      subheadline: "KORE - a health education movement",
      description:
        "Vietnamese people are living longer. But living longer doesn't mean living healthier. That gap is mostly about knowledge - what the body needs, how much, and from which sources that actually work.",
      gap: {
        label: "The problem",
        items: [
          {
            title: "Health-aware, supplement-illiterate",
            desc: "Vietnamese consumers know they should supplement - but not which kind, what dose, or which source to trust.",
          },
          {
            title: "Shelves full, outcomes empty",
            desc: "Most products use multi-ingredient, sub-therapeutic formulas - built to sell, not to work.",
          },
          {
            title: "No one leading the way",
            desc: "No brand has put health education before sales. KORE was built to change that.",
          },
        ],
      },
      pillars: [
        {
          key: "Curate",
          title: "Rigorous selection",
          desc: "Only bioavailable forms, transparent formulas, clear therapeutic dosing, independently tested.",
        },
        {
          key: "Educate",
          title: "Real knowledge",
          desc: "Translating complex micronutrient science into language people understand. No vague claims.",
        },
        {
          key: "Consult",
          title: "Expert guidance",
          desc: "Pharmacists and Lifestyle Medicine specialists match solutions to individual needs.",
        },
      ],
    },
    founders: {
      label: "Founding Team",
      headline: "Two perspectives, one mission",
      description:
        "From personal search to shared mission - that is the story of KORE.",
      members: [
        {
          name: "Ann Anh Nguyen",
          title: "Co-founder - Lifestyle Medicine",
          bio: "Coming to health through a personal journey, Tu Anh brings the Lifestyle Medicine perspective: making complex knowledge accessible so everyone truly understands what their body needs.",
          quote:
            "I started by finding answers for myself. Then realized the people around me were missing those same answers.",
        },
        {
          name: "Tiffany Tu Nguyen",
          title: "Co-founder - Pharmacist",
          bio: "Bringing pharmaceutical expertise and clinical standards to KORE: which products truly meet standards, which forms offer real bioavailability, and where genuine quality ends and marketing begins.",
          quote:
            "The line between a trustworthy product and one that just looks good on the label - that is what we want to clarify.",
        },
      ],
    },
    products: {
      label: "Selected products",
      headline: "Foundational micronutrient stack",
      description:
        "Each product is selected by criteria: bioavailable form, clear therapeutic dosing, no proprietary blends.",
      items: [
        {
          index: "01",
          name: "Magnesium Bis-Glycinate 200",
          desc: "Supports sleep, stress relief, muscle recovery. Chelated form with 3x better absorption.",
          accent: "storm",
        },
        {
          index: "02",
          name: "Zinc Bis-Glycinate 25",
          desc: "Boosts immunity, supports skin and hormones. Gentle on the stomach.",
          accent: "lapis",
        },
        {
          index: "03",
          name: "D3 + K2",
          desc: "Enhances calcium absorption, protects bones and cardiovascular health. MK-7 form.",
          accent: "sky",
        },
        {
          index: "04",
          name: "Calcium Malate 200",
          desc: "Better absorbed than calcium carbonate. Supports bone density, especially for women.",
          accent: "frost",
        },
      ],
      cta: "View details",
      partner: "Every product undergoes rigorous quality control and is stored to pharmaceutical GSP standards.",
    },
    trust: {
      label: "KORE's Promise",
      headline: "Why choose KORE",
      items: [
        {
          title: "Knowledge first",
          desc: "We translate medical science into language you understand - before you spend money.",
        },
        {
          title: "Lifestyle Medicine",
          desc: "Holistic view: nutrition, sleep, movement, micronutrients - as one living system, not individual pills.",
        },
        {
          title: "Longevity focus",
          desc: "Not a quick fix. KORE builds sustainable health foundations - for the next 10, 20, 30 years.",
        },
        {
          title: "Expert team",
          desc: "Pharmacists and Lifestyle Medicine specialists consult together. Not selling - providing health guidance.",
        },
      ],
    },
    knowledge: {
      label: "KORE Lab",
      headline: "Micronutrient knowledge",
      description: "Articles curated by KORE's pharmacist team. Coming soon.",
      articles: [
        {
          tag: "Longevity",
          title: "Why Magnesium is the foundational micronutrient for Longevity",
          coming: "Coming soon",
        },
        {
          tag: "Lifestyle Medicine",
          title: "Chelated minerals and the complete micronutrient picture",
          coming: "Coming soon",
        },
        {
          tag: "Guide",
          title: "How to read supplement labels - a practical guide",
          coming: "Coming soon",
        },
      ],
    },
    cta: {
      headline: "Start your Longevity journey with KORE",
      description:
        "Sign up for health knowledge and the latest updates when KORE launches.",
      placeholder: "Your email",
      button: "Subscribe",
      note: "We respect your privacy. Unsubscribe anytime.",
    },
    footer: {
      tagline: "Health Solution Provider",
      copyright: "KORE Vietnam.",
      links: {
        about: "About",
        products: "Knowledge",
        blog: "KORE Lab",
        contact: "Contact",
      },
    },
  },
};

export type Translations = typeof translations.vi;
