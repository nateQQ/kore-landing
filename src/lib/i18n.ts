export type Locale = "vi" | "en";

export const translations = {
  vi: {
    nav: {
      approach: "Về KORE",
      products: "Sản phẩm",
      team: "Đội ngũ",
      contact: "Liên hệ",
    },
    hero: {
      label: "Health Solution Provider",
      headline: "Sức khoẻ đúng cách",
      subheadline: "từ nguồn đúng.",
      description:
        "Người Việt xứng đáng được tiếp cận kiến thức đúng về vi chất - và những sản phẩm thực sự tốt để đi cùng kiến thức đó.",
      cta: "Tìm hiểu thêm",
      badge1: "Kiến thức đúng",
      badge2: "Sản phẩm chất lượng",
    },
    stats: [
      {
        number: "100%",
        label: "Minh bạch",
        desc: "Công thức, liều lượng, nguồn gốc rõ ràng",
      },
      {
        number: "3x",
        label: "Sinh khả dụng",
        desc: "Chelated minerals hấp thụ vượt trội",
      },
      {
        number: "GSP",
        label: "Chuẩn dược",
        desc: "Cold-chain từ kho đến tay bạn",
      },
      {
        number: "Chân Tâm",
        label: "Đối tác tin cậy",
        desc: "Vận hành chuỗi cung ứng",
      },
    ],
    approach: {
      label: "Cách tiếp cận",
      headline: "Không chỉ phân phối",
      subheadline: "KORE - Nơi kiến thức gặp sản phẩm",
      description:
        "Người Việt ngày càng sống thọ hơn. Nhưng sống thọ không có nghĩa là sống khỏe. KORE ra đời vì một niềm tin đơn giản: sức khỏe bền vững bắt đầu từ nền tảng - từ kiến thức đúng và những sản phẩm thực sự tốt.",
      pillars: [
        {
          key: "Curate",
          title: "Chọn lọc khắt khe",
          desc: "Chỉ phân phối sản phẩm dạng hấp thụ sinh học cao, công thức minh bạch, liều lượng rõ ràng, kiểm định độc lập.",
        },
        {
          key: "Educate",
          title: "Kiến thức đúng",
          desc: "Dịch kiến thức vi chất phức tạp ra ngôn ngữ người Việt hiểu được. Không quảng cáo mơ hồ, không lời khuyên không rõ ràng.",
        },
        {
          key: "Consult",
          title: "Tư vấn chuyên môn",
          desc: "Đội ngũ dược sĩ tư vấn sản phẩm phù hợp từng nhu cầu cụ thể. Không bán hàng - chúng tôi tư vấn sức khoẻ.",
        },
      ],
    },
    founders: {
      label: "Đội ngũ sáng lập",
      headline: "Hai góc nhìn, một sứ mệnh",
      description:
        "Từ việc tìm kiếm cá nhân đến sứ mệnh chung - đó là câu chuyện của KORE.",
      members: [
        {
          name: "Tú Anh",
          title: "Co-founder - Lifestyle Medicine",
          bio: "Tú Anh đến với sức khoẻ không qua con đường lâm sàng - mà qua hành trình cá nhân: tìm hiểu về cơ thể, về cách ăn uống, ngủ nghỉ, vận động ảnh hưởng đến chất lượng sống ra sao. Góc nhìn của Tú Anh trong KORE: làm sao để kiến thức phức tạp trở nên gần gũi, để người bình thường hiểu được cơ thể mình cần gì.",
          quote:
            "Tôi bắt đầu từ việc tìm câu trả lời cho chính mình. Rồi nhận ra người xung quanh mình cũng đang thiếu những câu trả lời đó.",
        },
        {
          name: "Tú Nguyễn",
          title: "Co-founder - Dược sĩ",
          bio: "Tú Nguyễn là dược sĩ, mang vào KORE góc nhìn dược lý và tiêu chuẩn lâm sàng trong việc đánh giá và lựa chọn sản phẩm. Góc nhìn của Tú Nguyễn: cái gì - sản phẩm nào thực sự đạt chuẩn, thành phần nào có sinh khả dụng tốt, đâu là ranh giới giữa sản phẩm đáng tin và sản phẩm chỉ trông đẹp trên nhãn.",
          quote:
            "Ranh giới giữa sản phẩm đáng tin và sản phẩm chỉ trông đẹp trên nhãn - đó là điều chúng tôi muốn làm rõ.",
        },
      ],
    },
    products: {
      label: "Sản phẩm được chọn",
      headline: "CanPrev - Đối tác dược lý",
      description:
        "KORE hợp tác với CanPrev - thương hiệu dược phẩm Canada nổi tiếng với công nghệ chelated minerals (khoáng chất sinh học) có khả năng hấp thụ vượt trội.",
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
          desc: "Tăng cường hấp thụ calcium, bảo vệ xương và tim mạch. Vitamin K2 dạng MK-7.",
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
      partner: "Mỗi sản phẩm đều trải qua quy trình kiểm định nghiêm ngặt, lưu trữ theo tiêu chuẩn GSP, dán nhãn đầy đủ bằng tiếng Việt.",
    },
    trust: {
      label: "Cam kết KORE",
      headline: "Tại sao chọn KORE",
      items: [
        {
          title: "Kiến thức đúng",
          desc: "Dịch kiến thức vi chất phức tạp ra ngôn ngữ hiểu được. Không quảng cáo mơ hồ, không lời khuyên không rõ ràng.",
        },
        {
          title: "Sản phẩm thực sự tốt",
          desc: "Tiêu chuẩn chọn sản phẩm: dạng hấp thụ sinh học cao, công thức minh bạch, không prop blend, kiểm định độc lập.",
        },
        {
          title: "Đội ngũ chuyên môn",
          desc: "Tư vấn bởi dược sĩ có chuyên môn. Không bán hàng - chúng tôi tư vấn sức khoẻ.",
        },
        {
          title: "Chuỗi cung ứng tin cậy",
          desc: "Đảm bảo chất lượng từ khâu nhập đến lưu kho đến giao hàng. Hợp tác với Chân Tâm Pharma - đối tác thực chất.",
        },
      ],
    },
    knowledge: {
      label: "KORE Lab",
      headline: "Kiến thức vi chất",
      description:
        "Bài viết được biên soạn bởi đội ngũ dược sĩ KORE. Cập nhật mỗi tuần.",
      articles: [
        {
          tag: "Hấp thụ",
          title: "Tại sao chelated minerals quan trọng hơn bạn tưởng",
          coming: "Sắp ra mắt",
        },
        {
          tag: "Kiến thức",
          title: "Magnesium glycinate vs. oxide: sự khác biệt lâm sàng",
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
      headline: "Bắt đầu hành trình sức khoẻ cùng KORE",
      description:
        "Đăng ký để nhận thông tin về sản phẩm, kiến thức sức khoẻ và ưu đãi đặc biệt khi KORE ra mắt.",
      placeholder: "Email của bạn",
      button: "Đăng ký nhận tin",
      note: "Chúng tôi tôn trọng quyền riêng tư của bạn. Huỷ đăng ký bất cứ lúc nào.",
    },
    footer: {
      tagline: "Health Solution Provider",
      copyright: "KORE Vietnam. Đồng hành cùng Chân Tâm Pharma.",
      links: {
        about: "Về KORE",
        products: "Sản phẩm",
        blog: "Kiến thức",
        contact: "Liên hệ",
      },
    },
  },
  en: {
    nav: {
      approach: "About",
      products: "Products",
      team: "Team",
      contact: "Contact",
    },
    hero: {
      label: "Health Solution Provider",
      headline: "Health done right",
      subheadline: "from the right source.",
      description:
        "Vietnamese people deserve access to proper micronutrient knowledge - and quality products to match.",
      cta: "Learn more",
      badge1: "Right knowledge",
      badge2: "Quality products",
    },
    stats: [
      {
        number: "100%",
        label: "Transparency",
        desc: "Formula, dosage, origin clearly stated",
      },
      {
        number: "3x",
        label: "Bioavailability",
        desc: "Chelated minerals with superior absorption",
      },
      {
        number: "GSP",
        label: "Pharmaceutical",
        desc: "Cold-chain from warehouse to doorstep",
      },
      {
        number: "Chan Tam",
        label: "Trusted partner",
        desc: "Supply chain operations",
      },
    ],
    approach: {
      label: "Our Approach",
      headline: "More than distribution",
      subheadline: "KORE - Where knowledge meets quality",
      description:
        "Vietnamese people are living longer. But living longer doesn't mean living healthier. KORE was born from a simple belief: sustainable health starts with foundation - from right knowledge and truly quality products.",
      pillars: [
        {
          key: "Curate",
          title: "Rigorous selection",
          desc: "Only bioavailable forms, transparent formulas, clear dosing, independently tested.",
        },
        {
          key: "Educate",
          title: "Right knowledge",
          desc: "Translating complex micronutrient science into language everyone understands. No vague claims or unclear advice.",
        },
        {
          key: "Consult",
          title: "Expert guidance",
          desc: "Pharmacists match products to individual needs. Not selling - providing health consultations.",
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
          name: "Tu Anh",
          title: "Co-founder - Lifestyle Medicine",
          bio: "Tu Anh came to health not through clinical pathway - but through personal journey: understanding how eating, sleeping, moving affects quality of life. Tu Anh's perspective in KORE: how to make complex knowledge accessible, so people understand what their body needs.",
          quote:
            "I started by finding answers for myself. Then realized the people around me were missing those same answers.",
        },
        {
          name: "Tu Nguyen",
          title: "Co-founder - Pharmacist",
          bio: "Tu Nguyen is a pharmacist, bringing pharmaceutical and clinical standards to KORE for evaluating and selecting products. Tu Nguyen's perspective: which products truly meet standards, which forms offer real bioavailability, where quality truly is versus just looking good on the label.",
          quote:
            "The line between a trustworthy product and one that just looks good on the label - that is what we want to clarify.",
        },
      ],
    },
    products: {
      label: "Selected products",
      headline: "CanPrev - Pharmaceutical partner",
      description:
        "KORE partners with CanPrev - Canada's pharmaceutical-grade supplement brand renowned for chelated mineral technology with superior bioavailability.",
      items: [
        {
          index: "01",
          name: "Magnesium Bis-Glycinate 200",
          desc: "Supports sleep, stress relief, muscle recovery. Chelated form with 3x better absorption than oxide.",
          accent: "storm",
        },
        {
          index: "02",
          name: "Zinc Bis-Glycinate 25",
          desc: "Boosts immunity, supports skin and hormones. Gentle on stomach.",
          accent: "lapis",
        },
        {
          index: "03",
          name: "D3 + K2",
          desc: "Enhances calcium absorption, protects bones and cardiovascular health. MK-7 form of K2.",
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
      partner: "Every product undergoes rigorous quality control, stored to GSP standards, with full Vietnamese labeling.",
    },
    trust: {
      label: "KORE's Promise",
      headline: "Why choose KORE",
      items: [
        {
          title: "Right knowledge",
          desc: "Translating complex micronutrient science into understandable language. No vague claims or unclear advice.",
        },
        {
          title: "Truly quality products",
          desc: "Selection criteria: bioavailable forms, transparent formula, no proprietary blends, independently tested.",
        },
        {
          title: "Expert team",
          desc: "Guided by licensed pharmacists. Not selling - providing health consultations.",
        },
        {
          title: "Reliable supply chain",
          desc: "Quality assured from import to warehouse to delivery. Partnership with Chan Tam Pharma - a real operational commitment.",
        },
      ],
    },
    knowledge: {
      label: "KORE Lab",
      headline: "Micronutrient knowledge",
      description:
        "Articles curated by KORE's pharmacist team. Updated weekly.",
      articles: [
        {
          tag: "Absorption",
          title: "Why chelated minerals matter more than you think",
          coming: "Coming soon",
        },
        {
          tag: "Knowledge",
          title: "Magnesium glycinate vs. oxide: clinical differences",
          coming: "Coming soon",
        },
        {
          tag: "Guide",
          title: "How to read supplement labels - Vietnamese translation guide",
          coming: "Coming soon",
        },
      ],
    },
    cta: {
      headline: "Start your health journey with KORE",
      description:
        "Sign up for product updates, health knowledge, and exclusive offers when KORE launches.",
      placeholder: "Your email",
      button: "Subscribe",
      note: "We respect your privacy. Unsubscribe anytime.",
    },
    footer: {
      tagline: "Health Solution Provider",
      copyright: "KORE Vietnam. In partnership with Chan Tam Pharma.",
      links: {
        about: "About",
        products: "Products",
        blog: "Knowledge",
        contact: "Contact",
      },
    },
  },
};

export type Translations = typeof translations.vi;
