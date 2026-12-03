// FAQ entries. Answers are HTML strings (paragraphs and links).
export const faq = [
  {
    id: "faq1",
    question: "What type of services do you offer?",
    answer: [
      "We pride ourselves on offering varied services that are specifically tailored to accommodate your unique business needs, including strategy, product design, full-stack development, and AI development.",
      "We workshop digital strategies that serve as blueprints towards reaching your business goals. Our team assesses your company's standing, studies the industry landscape, and then constructs a robust plan to boost your digital presence and maximize growth potential. Strategy formulation, risk management, value communication, and digital positioning are the cornerstones of this service.",
      "We also provide product design services. This involves creating user-centric designs that not only look great but also work efficiently. Our team focuses on understanding your customer demographic in depth to create a product that resonates with them on a functional and emotional level, ensuring a seamless and enjoyable user experience. From ideation, prototyping, to final design, we strive to ensure your digital product is intuitive, visually engaging, and scalable.",
      "Whether you require development for a website, mobile application, or any custom software, our expert developers are proficient in multiple coding languages and development frameworks. We work hard to ensure that your digital product is developed to the highest standard, incorporating the latest trends and technologies to secure a competitive edge in your market.",
      "Our team also specializes in leading comprehensive digital transformations. Recognizing the rapid pace at which technology evolves, we understand that it's imperative for businesses to adapt and transform their digital infrastructure accordingly. We guide you through every step of this transformation, ensuring an efficient transition of all business processes to the digital platform without disrupting your existing workflow.",
      "Lastly, we build AI features and we work in an AI-native way. On the product side, we add features such as document extraction with citations, agentic assistants, structured intake of uploaded files, summaries and drafts, and MCP connectors for AI tools. On the delivery side, we build software with specialized AI agents that work under written rules, clear limits on what they may change, and automated checks on everything they produce, and we help engineering teams adopt the same way of working.",
    ],
  },
  {
    id: "faq2",
    question: "What sets you apart from other software solutions companies?",
    answer: [
      "A key differentiator is the direct involvement of our leadership team in every project. Our leaders are hands-on, working closely with the rest of the team and our clients, ensuring every stage of the process is aligned with the client's overall objectives and vision.",
      "Communication and transparency are pillars of our operational ethos. We maintain regular, open communication with our clients, reporting on progress and addressing concerns promptly and transparently. We strongly believe that solid, transparent communication helps to prevent misunderstandings and fosters a productive working environment that benefits all parties involved.",
      "Our team consists of skillful designers and expert developers who work synergistically to create innovative, user-friendly, and high-performing software solutions. Starting from strategy and product design to development, each stage is handled meticulously to ensure the final product aligns with project objectives and client expectations.",
      "We provide scalable, future-proof solutions that can adapt and evolve with your business needs. Our delivery is agent-first: AI agents handle implementation inside a design that our senior engineers set and review, so we can build and maintain large, well-tested systems at speed.",
      "All these factors combined ensure our clients receive customized, efficient, and versatile software solutions, establishing Reid Software as a unique and impactful player in the software solutions industry.",
    ],
  },
  {
    id: "faq-ai-features",
    question: "What AI features can you add to our product?",
    answer: [
      "We build features where the work is reading, sorting and drafting: extracting structured data from uploaded documents, with citations back to the source; chat assistants that fill in records beside your forms and checklists; reading uploaded submissions into data you can compare and score; summaries, classification and first drafts; and MCP connectors that let staff and AI assistants work with your data safely.",
      "Every feature follows the same pattern. The model proposes and a person or your permission rules decide. Model calls run in the background, so a provider outage never breaks a request. Each run records its source and its cost, so you can see what the feature does and what it spends.",
    ],
  },
  {
    id: "faq-ai",
    question: "How do you use AI agents, and is it safe?",
    answer: [
      "We run AI agents as a team with written rules. Each agent has a defined workstream, and short project instructions point it to the specs and decision records it needs for the task in front of it. Agents write the implementation inside a design we have agreed on. Product direction, architecture and technical debt stay with a person.",
      "Safety comes from limits we set before any work starts. Agents hold no cloud credentials, work in containers that block outbound traffic by default, and use synthetic data on local databases, never your production data. Sensitive areas such as permissions, audit records, database migrations and infrastructure need human review. Every change must pass automated and adversarial tests before it merges, and review agents test the codebase for weaknesses every night.",
    ],
  },
  {
    id: "faq3",
    question: "What does \"digital transformation\" mean?",
    answer: [
      "Digital transformation refers to the process of integrating digital technology into all areas of a business. It’s a comprehensive shift of organizations from their traditional methods of operation to modern and innovative digital ones. This process involves changing the way a company operates and delivers value to its customers. It's also a cultural change that requires organizations to continually challenge the status quo, experiment, and get comfortable with failure.",
      "When implemented effectively, digital transformation has a plethora of benefits for your business. It can improve efficiency, enhance customer experience, increase profitability, encourage innovation, and provide you with a competitive edge in the marketplace. Moreover, it allows you to gain better insights from your data, helping you make more informed decisions. Ultimately, it empowers your business to meet the changing digital expectations of customers and employees, thereby driving growth and increasing sustainability.",
    ],
  },
  {
    id: "faq4",
    question: "How much does it cost to build an app?",
    answer: [
      "The cost of building an app can vary greatly depending on a multitude of factors. These include the complexity and size of the app, the platforms it will run on (iOS, Android, web, etc.), the need for ongoing maintenance and updates, and the specifics of the functionality desired. If your app needs custom design, has numerous features or requires advanced technical integrations, costs can increase significantly.",
      "Because of these variables, we don't have a one-size-fits-all pricing model. We prefer to gain a deep understanding of your specific requirements and goals before providing a quote. This ensures that you only pay for the necessary work and that we can provide the most value for your investment. Kindly reach out to our team at <a href=\"mailto:hello@reidsoftware.com\">hello@reidsoftware.com</a> for a personalized consultation and quote.",
    ],
  },
  {
    id: "faq5",
    question: "Can you help us redesign our B2B/enterprise software?",
    answer: [
      "Yes, absolutely. Our digital agency is well-equipped to assist you in redesigning your B2B or enterprise software. Leveraging our comprehensive services such as strategy formulating, product design, development, digital transformation, and AI-native development, we can drive significant enhancements in your software's user experience, performance, and functionality.",
      "We specialize in crafting intuitive and user-friendly digital products that meet contemporary business needs and deliver vital competitive advantages. With our proficient team and strategic approach, we ensure the delivery of a seamlessly redesigned software product that surpasses your expectations.",
    ],
  },
];
