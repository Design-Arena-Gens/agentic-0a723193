export default function Home() {
  const elementCards = [
    {
      title: "哈基米",
      description:
        "指摩洛哥球员阿什拉夫·哈基米（Achraf Hakimi）。在短视频剪辑里，他速度快、插上凶狠的特点被放大，成为夸张语气的象征。",
      tone: "bg-rose-50 text-rose-950 border-rose-200",
    },
    {
      title: "南北",
      description:
        "源自方位词组合，常被网民用来表达“无所不包”“到处都是”的戏谑语感，强化段子里的夸张程度。",
      tone: "bg-amber-50 text-amber-950 border-amber-200",
    },
    {
      title: "绿豆",
      description:
        "引用日常食材“绿豆”，与“南北”并列形成错位反差。青绿色调的视觉联想让段子更具画面感。",
      tone: "bg-emerald-50 text-emerald-950 border-emerald-200",
    },
  ];

  const timeline = [
    {
      title: "2022 年卡塔尔世界杯后",
      detail:
        "哈基米在世界杯的表现被广泛传播，国内二创圈开始出现以他为主角的激情解说与剪辑。",
    },
    {
      title: "2023 年短视频平台发酵",
      detail:
        "部分创作者把激情解说与生活化词语混剪，形成“哈基米！南北！绿豆！”的洗脑喊叫，评论区开始复读这串词。",
    },
    {
      title: "2024 年社交平台扩散",
      detail:
        "表情包、弹幕、直播间口头禅大量引用该组合词，成为用来表达“很猛”“很离谱”的夸张语气词。",
    },
  ];

  const usage = [
    "在足球或体育话题中，形容某人突破犀利、状态火热。",
    "在搞笑视频或弹幕里，单纯为了营造抽象、无厘头的节奏感。",
    "与其他“激情解说语录”串联，构造更长的口播段子。",
  ];

  const faqs = [
    {
      question: "这句话有严格的字面含义吗？",
      answer:
        "没有。它属于拼贴式的网络二创语言，重点在于情绪强度和节奏韵律，而不是逻辑含义。",
    },
    {
      question: "为什么会火？",
      answer:
        "因为激情解说+无厘头词汇的反差极具记忆点，再加上剪辑循环播放，很容易形成“洗脑”效果。",
    },
    {
      question: "可以在正式场合使用吗？",
      answer:
        "不建议。它更适合朋友之间的调侃或弹幕社区中的玩梗场景，在正式交流里可能让人摸不着头脑。",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-50 via-white to-emerald-50 px-6 pb-24 pt-24 text-zinc-900">
      <main className="mx-auto flex max-w-5xl flex-col gap-20">
        <section className="flex flex-col gap-6 rounded-3xl border border-sky-100 bg-white/80 p-10 shadow-lg shadow-sky-100 backdrop-blur">
          <span className="w-fit rounded-full bg-sky-100 px-4 py-1 text-sm font-medium text-sky-700">
            网络热梗深度拆解
          </span>
          <h1 className="text-4xl font-semibold leading-tight text-zinc-900 sm:text-5xl">
            “哈基米南北绿豆”到底是什么？
          </h1>
          <p className="max-w-3xl text-lg leading-relaxed text-zinc-600">
            这是一句源自短视频激情解说的拼贴式口号，用夸张的语气把足球明星哈基米与“南北”“绿豆”等毫不相干的词缝合在一起，
            形成洗脑式的节奏点。它没有严肃含义，却凭借荒诞、热血、反差的组合在中文互联网迅速传播。
          </p>
        </section>
        <section className="grid gap-6 md:grid-cols-3">
          {elementCards.map((item) => (
            <article
              key={item.title}
              className={`flex h-full flex-col gap-3 rounded-2xl border p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md ${item.tone}`}
            >
              <h2 className="text-xl font-semibold">{item.title}</h2>
              <p className="text-sm leading-6 text-black/70">{item.description}</p>
            </article>
          ))}
        </section>

        <section className="grid gap-10 rounded-3xl border border-emerald-100 bg-emerald-50/70 p-10 shadow-inner">
          <header className="flex flex-col gap-2">
            <h2 className="text-2xl font-semibold text-emerald-900">梗的背景与含义</h2>
            <p className="text-base text-emerald-900/80">
              该词组在足球迷与搞笑视频圈子里常被用作强调语，向观众传达“夸张、燃、离谱”的情绪。它代表的是一种后现代、
              随机拼贴的网络表达方式，而非具体指向。
            </p>
          </header>
          <div className="grid gap-6 md:grid-cols-3">
            <div className="rounded-2xl bg-white/90 p-6 shadow">
              <h3 className="text-lg font-semibold text-emerald-800">情绪价值</h3>
              <p className="mt-2 text-sm leading-6 text-emerald-900/80">
                一声跟喊口号似的高能喊话，瞬间提升现场氛围。观众听到后会自动联想到激情解说的声线。
              </p>
            </div>
            <div className="rounded-2xl bg-white/90 p-6 shadow">
              <h3 className="text-lg font-semibold text-emerald-800">反差幽默</h3>
              <p className="mt-2 text-sm leading-6 text-emerald-900/80">
                体育明星与日常食材的拼贴，制造荒诞错位，契合中文互联网“抽象派”玩梗风格。
              </p>
            </div>
            <div className="rounded-2xl bg-white/90 p-6 shadow">
              <h3 className="text-lg font-semibold text-emerald-800">社群暗号</h3>
              <p className="mt-2 text-sm leading-6 text-emerald-900/80">
                识别度极高，能快速拉近同好之间的距离。看到有人复读这句台词，基本能判断对方在刷同一个视频生态。
              </p>
            </div>
          </div>
        </section>

        <section className="grid gap-6 rounded-3xl border border-zinc-200 bg-white/90 p-10 shadow-lg">
          <header className="flex flex-col gap-2">
            <h2 className="text-2xl font-semibold text-zinc-900">传播时间线</h2>
            <p className="text-base text-zinc-600">
              这并非短期爆发的单点梗，而是随着体育热点与剪辑生态不断发酵的二创素材。以下是被网民总结的扩散节点：
            </p>
          </header>
          <div className="space-y-6">
            {timeline.map((node) => (
              <div
                key={node.title}
                className="relative border-l-2 border-dashed border-sky-200 pl-6"
              >
                <span className="absolute -left-[11px] top-1 h-5 w-5 rounded-full border-4 border-white bg-sky-400"></span>
                <h3 className="text-lg font-semibold text-zinc-800">{node.title}</h3>
                <p className="mt-1 text-sm leading-6 text-zinc-600">{node.detail}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="grid gap-8 rounded-3xl border border-sky-100 bg-sky-50/80 p-10 shadow">
          <header className="flex flex-col gap-2">
            <h2 className="text-2xl font-semibold text-sky-900">常见用法</h2>
            <p className="text-base text-sky-900/70">
              这句口号通常不会独立使用，往往配合夸张表情、BGM 或其他解说台词一起出现，打造层层递进的笑点。
            </p>
          </header>
          <ul className="grid gap-4 text-sm leading-6 text-sky-900/80 sm:grid-cols-3">
            {usage.map((item) => (
              <li
                key={item}
                className="rounded-2xl border border-sky-200 bg-white/70 p-4 shadow-sm"
              >
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section className="grid gap-6 rounded-3xl border border-zinc-200 bg-white/95 p-10 shadow-lg">
          <header className="flex flex-col gap-2">
            <h2 className="text-2xl font-semibold text-zinc-900">常见问题</h2>
            <p className="text-base text-zinc-600">
              帮你快速搞清楚这个梗的边界和使用注意事项。
            </p>
          </header>
          <div className="grid gap-6 md:grid-cols-3">
            {faqs.map((item) => (
              <article
                key={item.question}
                className="flex flex-col gap-3 rounded-2xl border border-zinc-100 bg-zinc-50/80 p-6"
              >
                <h3 className="text-lg font-semibold text-zinc-800">{item.question}</h3>
                <p className="text-sm leading-6 text-zinc-600">{item.answer}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="rounded-3xl border border-emerald-200 bg-emerald-100/70 p-10 text-emerald-900 shadow-inner">
          <h2 className="text-2xl font-semibold">一句话总结</h2>
          <p className="mt-3 text-base leading-7">
            “哈基米南北绿豆”是一段来自体育激情解说的抽象口号，核心不是内容本身，而是它所携带的热血、搞笑、炸裂的情绪。
            了解来源后，你也能在正确的语境里用它来调味对话。
          </p>
        </section>
      </main>
    </div>
  );
}
