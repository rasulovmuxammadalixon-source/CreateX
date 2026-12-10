import React, { useRef } from "react";
import { useParams, Link } from "react-router-dom";
import { Button } from "@material-tailwind/react";
import Footer from "../sections/Footer";
import { posts } from "./Blog";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";

const description = [
  {
    id: 1,
    author: {
      name: "Kristin Watson",
      role: "Curator of Marketing Course",
      avatar: "/courses/course-1.png",
    },
    tags: ["HR", "Recruiting", "Development"],
    content: `
    Traffic arbitrage is a digital marketing strategy where marketers buy traffic at a lower cost and redirect it to platforms or offers that generate higher revenue. The difference between the cost of acquiring traffic and the income it produces is the profit.

    At its core, traffic arbitrage is about efficiency, data analysis, and scale. Success depends on understanding traffic sources, audience behavior, and monetization models — not luck.
    `,
    infa: `
    How traffic arbitrage works
    The process usually starts with purchasing traffic from paid channels such as social media ads, native advertising networks, or search engines. This traffic is then sent to monetized destinations like affiliate offers, ad-supported content websites, or lead generation pages.
    `,
    title: `
    Traffic arbitrage rewards strategic thinking and disciplined execution. Marketers who succeed focus on testing, optimization, and long-term performance rather than short-term gains.

    When done ethically and intelligently, arbitrage becomes a scalable business model rather than a risky experiment.
    `,
  },

  {
    id: 2,
    author: {
      name: "Brooklyn Simmons",
      role: "Digital Marketing Analyst",
      avatar: "/courses/course-2.png",
    },
    tags: ["Marketing", "Analytics", "Growth"],
    content: `
    Modern digital marketing is driven by data, not assumptions. Every click, impression, and conversion tells a story about user intent and campaign effectiveness.

    Understanding these signals allows marketers to allocate budgets wisely and improve return on investment over time.
    `,
    infa: `
    Why data-driven decisions matter
    Analytics tools help identify which channels perform best, which audiences convert faster, and where budgets are wasted. Without data, scaling becomes guesswork.
    `,
    title: `
    Growth is not accidental. Companies that prioritize analytics and experimentation outperform competitors who rely on intuition alone.

    In a competitive digital landscape, insight is the most valuable currency.
    `,
  },

  {
    id: 3,
    author: {
      name: "Cody Fisher",
      role: "Product Strategy Lead",
      avatar: "/courses/course-3.png",
    },
    tags: ["Product", "UX", "Strategy"],
    content: `
    Successful products are built at the intersection of user needs and business goals. Teams that deeply understand their users create solutions that feel intuitive and valuable.

    Product-market fit is not a one-time achievement — it evolves as markets change.
    `,
    infa: `
    Building products users trust
    Listening to feedback, analyzing behavior, and iterating quickly help teams stay relevant and competitive in fast-moving industries.
    `,
    title: `
    Great products simplify complexity. They solve real problems while delivering consistent, meaningful experiences.

    Strategy without empathy rarely succeeds in the long term.
    `,
  },

  {
    id: 4,
    author: {
      name: "Dianne Russell",
      role: "HR Transformation Consultant",
      avatar: "/courses/course-4.png",
    },
    tags: ["HR", "Leadership", "Culture"],
    content: `
    Workplace expectations are changing rapidly. Employees seek purpose, flexibility, and growth — not just compensation.

    Organizations that adapt their culture and leadership models retain talent and foster innovation.
    `,
    infa: `
    The future of work
    Remote collaboration, continuous learning, and inclusive leadership are becoming standard rather than optional.
    `,
    title: `
    Strong cultures are built intentionally. Leaders who invest in people create environments where performance and well-being coexist.

    Human capital remains the most powerful competitive advantage.
    `,
  },

  {
    id: 5,
    author: {
      name: "Leslie Alexander",
      role: "Business Development Manager",
      avatar: "/courses/course-5.png",
    },
    tags: ["Business", "Strategy", "Finance"],
    content: `
    Sustainable growth depends on clear strategy and disciplined execution. Businesses that balance innovation with financial control scale more predictably.

    Short-term wins matter, but long-term vision defines market leaders.
    `,
    infa: `
    Scaling with confidence
    Strong processes, measurable goals, and adaptable teams allow companies to expand without losing stability.
    `,
    title: `
    Success in business is rarely linear. It rewards patience, resilience, and informed decision-making.

    Those who think long-term build companies that endure.
    `,
  },
  {
    id: 6,
    author: {
      name: "Eleanor Pena",
      role: "Performance Marketing Lead",
      avatar: "/courses/course-6.png",
    },
    tags: ["Advertising", "Performance", "ROI"],
    content: `
    Performance marketing focuses on measurable results. Every campaign is evaluated based on clear KPIs such as clicks, conversions, and revenue.

    This approach allows businesses to scale confidently, knowing exactly which actions generate profit and which do not.
    `,
    infa: `
    What makes performance marketing effective
    Clear metrics, continuous testing, and fast optimization cycles help marketers improve results while minimizing wasted spend.
    `,
    title: `
    Marketing without measurement is just guessing. Performance-driven teams rely on data to make decisions that directly impact revenue.

    When transparency and accountability guide strategy, growth becomes predictable and sustainable.
    `,
  },
];

export default function Blogs() {
  const prevRef = useRef(null);
  const nextRef = useRef(null);

  const { id } = useParams();
  const post = posts.find((p) => p.id === Number(id));
  const details = description.find((d) => d.id === post?.id);

  if (!post || !details) {
    return <div className="p-10">Post not found</div>;
  }
  const relatedPosts = posts.filter((p) => p.id !== post.id);

  return (
    <>
      {/* MAIN */}
      <section className="max-w-7xl mx-auto px-4 py-12 grid lg:grid-cols-3 gap-12 container">
        {/* ARTICLE */}
        <article className="lg:col-span-2">
          <p className="text-sm text-gray-500 mb-2">{post.type}</p>

          <h1 className="text-4xl font-bold mb-4">{post.title}</h1>

          <div className="text-sm text-gray-500 mb-6">
            {post.day} • {post.time}
          </div>

          <img
            src={post.img}
            alt={post.title}
            className="w-full h-70 object-cover rounded-xl mt-8"
          />

          <p className="text-gray-700 leading-relaxed whitespace-pre-line">
            {details.content}
          </p>
          <nav className="flex gap-7 my-11">
            <img className="h-full" src="/public/icon/braces.png" />
            <p className="font-bold text-xl drop-shadow-sm">{details.infa}</p>
          </nav>
          <p className="mb-7 text-gray-700 text-lg">
            Key trends shaping the job market Several major trends are
            influencing recruitment strategies worldwide:
          </p>
          <ul className="list-disc text-gray-700 space-y-2">
            <li className="flex gap-3">
              <img className="p-1" src="/icon/Vector.png" />
              <p>
                A fermentum in morbi pretium aliquam adipiscing donec tempus
              </p>
            </li>
            <li className="flex gap-3">
              <img className="p-1" src="/icon/Vector.png" />
              <p>Vulputate placerat amet pulvinar lorem nisl</p>
            </li>
            <li className="flex gap-3">
              <img className="p-1" src="/icon/Vector.png" />
              <p>
                Consequat feugiat habitant gravida quisque elit bibendum id
                adipsicing sed
              </p>
            </li>
            <li className="flex gap-3">
              <img className="p-1" src="/icon/Vector.png" />
              <p>Etaim duis lobortis in fames ultrices commodo nibh.</p>
            </li>
            <li className="flex gap-3">
              <img className="p-1" src="/icon/Vector.png" />
              <p>Tincidunt sagittis neque sem ac eget</p>
            </li>
            <li className="flex gap-3">
              <img className="p-1" src="/icon/Vector.png" />
              <p>
                Ultiricies amet justo et eget quisque purus vulputate dapibus
                tortor
              </p>
            </li>
          </ul>
          <p className="leading-relaxed text-gray-700 mt-7">{details.title}</p>
          {/* TAGS */}
          <div className="flex gap-2 mt-10">
            {details.tags.map((tag) => (
              <span key={tag} className="border px-3 py-1 text-xs rounded-md">
                {tag}
              </span>
            ))}
          </div>
        </article>

        {/* SIDEBAR */}
        <aside className="space-y-10">
          {/* AUTHOR */}
          <div>
            <h4 className="text-sm font-bold text-gray-500 mb-4">AUTHOR</h4>
            <div className="flex gap-4 items-center">
              <img
                src={details.author.avatar}
                className="w-14 h-14 rounded-full"
                alt=""
              />
              <div>
                <p className="font-semibold">{details.author.name}</p>
                <p className="text-sm text-gray-500">{details.author.role}</p>
              </div>
            </div>
          </div>

          {/* TRENDING */}
          <div>
            <h4 className="text-sm font-bold text-gray-500">
              TRENDING ARTICLES
            </h4>
            <div className="space-y-4 mt-6">
              {posts.map((p) => (
                <Link to={`/blog/${p.id}`} key={p.id}>
                  <div className={`flex gap-3 mt-2 transition-transform duration-300 ${p.color}`}>
                    <img
                      src={p.img}
                      className="w-16 h-16 rounded object-cover transition-transform duration-300 hover:scale-125"
                      alt=""
                    />
                    <div>
                      <p className="text-sm font-semibold line-clamp-2">
                        {p.title}
                      </p>
                      <p className="text-xs text-gray-500">{p.day}</p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </aside>
      </section>

      {/* NEWSLETTER */}
      <section className=" py-16">
        <div className="container max-w-4xl grid md:grid-cols-2 gap-10 items-center">
          <img src="/illustration (3).png" alt="" />

          <div className="w-full">
            <h3 className="text-2xl font-bold mb-4">
              Want to get the best articles weekly? Subscribe to our newsletter!
            </h3>

            <div className="flex gap-2">
              <input
                placeholder="Your working email"
                className="border px-4 py-2 rounded-md w-full"
              />
              <Button color="red">Subscribe</Button>
            </div>
            <p className="text-gray-500 mt-6">Subscribe to our newsletter</p>
          </div>
        </div>
      </section>

      {/* RELATED */}
      <section className="py-20 bg-gray-50">
        <div className="mx-auto px-16">
          <div className="flex justify-between items-center mb-10">
            <h3 className="text-3xl font-bold">You may also like</h3>

            <div className="flex gap-4">
              <button
                ref={prevRef}
                aria-label="previous"
                className="w-10 h-10 rounded-full border border-gray-300 bg-white flex items-center justify-center shadow hover:bg-gray-100 transition"
              >
                ‹
              </button>
              <button
                ref={nextRef}
                aria-label="next"
                className="w-10 h-10 rounded-full border border-gray-300 bg-white flex items-center justify-center shadow hover:bg-gray-100 transition"
              >
                ›
              </button>
            </div>
          </div>

          <Swiper
            modules={[Navigation, Autoplay]}
            spaceBetween={24}
            slidesPerView={1.05}
            loop={true}
            autoplay={{ delay: 3500, disableOnInteraction: false }}
            navigation={{
              prevEl: prevRef.current,
              nextEl: nextRef.current,
            }}
            onBeforeInit={(swiper) => {
              swiper.params.navigation.prevEl = prevRef.current;
              swiper.params.navigation.nextEl = nextRef.current;
            }}
            breakpoints={{
              640: { slidesPerView: 1.5 },
              768: { slidesPerView: 2.2 },
              1024: { slidesPerView: 3.2 },
              1280: { slidesPerView: 4 },
            }}
            className="px-2"
          >
            {relatedPosts.map((item) => (
              <SwiperSlide key={item.id} className="!w-[380px]">
                <Link to={`/blog/${item.id}`}>
                  <div className="bg-white rounded-2xl shadow-md p-7 flex flex-col transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
                    {/* IMAGE */}
                    <div
                      className="w-full h-52 mb-5 rounded-xl overflow-hidden"
                      style={{ boxShadow: "0 8px 24px rgba(16,24,40,0.08)" }}
                    >
                      <img
                        src={item.img}
                        alt={item.title}
                        className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                      />
                    </div>

                    {/* TITLE */}
                    <h4 className="font-semibold text-xl leading-snug mb-3">
                      {item.title}
                    </h4>

                    {/* META */}
                    <p className="text-sm text-gray-500">{item.day}</p>
                  </div>
                </Link>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>
      <Footer />
    </>
  );
}
