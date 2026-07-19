import { useState } from "react";
import Head from "next/head";

const DESTINATIONS = {
  miyakojima: {
    label: "宮古島", country: "日本", flag: "🇯🇵", symbol: "¥",
    budgetMin: 5000, budgetMax: 60000, budgetDefault: 30000, budgetStep: 1000,
    hotels: [
      { name: "Hotel Art Avenue", loc: "平良, 宮古島", rating: 4.8, price: 14800, reviews: ["Spacious rooms with in-unit washing machine, very clean and modern, front desk staff were super friendly, restaurants on the first floor", "The building has been renovated and is very clean. A bit of a walk to the nearest beach, many restaurants within walking distance, Miyako Yokocho on the first floor is cozy, good base for exploring downtown"] },
      { name: "Palm Springs Miyakojima Resort", loc: "平良, 宮古島", rating: 4.3, price: 22000, reviews: ["We stayed at Villa Malibu, beautiful and clean house in a good location, free bikes to use at the property, quiet and private villa setup, good for couples", "Location is great, room was larger than expected, free bike rental, cycled to Hirara in the evening to eat dinner, felt like an active base for exploring"] },
      { name: "Hilton Okinawa Miyako Island Resort", loc: "平良, 宮古島", rating: 4.3, price: 38000, reviews: ["Nice & clean hotel with great view, beautiful pools, kids club and family activities, breakfast was awesome with Okinawa dishes, great for families with children", "Stunning ocean views, large resort area, very relaxing atmosphere, but breakfast was always very crowded, in-room WiFi never worked for us"] },
      { name: "Blue Ocean Hotel&Resort MIYAKOJIMA", loc: "伊良部, 宮古島", rating: 4.6, price: 26500, reviews: ["Room was spacious with an ample bathroom, staff always checking on us when we parked our car, quiet and private, perfect for a romantic getaway", "Amazing stay, room spotless with stunning ocean views from balcony, exceptional staff, warmth and genuine smiles, very peaceful and secluded"] },
      { name: "Hotel California Miyakojima Resort", loc: "平良, 宮古島", rating: 4.4, price: 12500, reviews: ["Lived in California for 25 years and this reminded me of home, complimentary coffee in the lobby, location isn't great, about a 25 minute walk to downtown", "New venue, serviced apartment-style accommodation at affordable rate, closer to commercial areas than the ocean, need a rental car, good base if you're planning day trips and diving"] },
      { name: "Happy island Miyako", loc: "平良, 宮古島", rating: 4.9, price: 6800, reviews: ["Great guesthouse experience, owner Max very fun to talk to, cat Happy is cute, Max bought fresh tuna and served it to all guests together, very social atmosphere", "Loved the cat, held beautiful snorkeling tours saw 7 sea turtles in an hour, only one shower which was a little inconvenient when crowded"] },
      { name: "ホテル シギラミラージュ ビーチフロント", loc: "上野, 宮古島", rating: 4.7, price: 33000, reviews: ["Pool small compared to sister hotels, hot tub good, sauna onsite good, quiet and upscale, felt private and relaxing, good for couples wanting a quiet retreat", "1 min walk to the beautiful Shigira beach, saw sea turtle and stingray, grounds are vast so getting around between buildings takes a car or cart, lots of family activities available"] },
      { name: "Guest house Ocean", loc: "伊良部, 宮古島", rating: 4.7, price: 5200, reviews: ["Family-like atmosphere, 1 minute from a diving spot, 3 minutes from a supermarket, rooms and common areas impeccably clean with daily housekeeping, owner very social and welcoming to all guests", "Amazing view of surrounding ocean, on a clear night see plenty of stars, no wifi in the guesthouse and mobile signal pretty weak, but peaceful and quiet, good diving base"] },
    ],
  },
  melbourne: {
    label: "メルボルン", country: "オーストラリア", flag: "🇦🇺", symbol: "A$",
    budgetMin: 80, budgetMax: 400, budgetDefault: 250, budgetStep: 10,
    hotels: [
      { name: "Meriton Suites Melbourne", loc: "King St, Melbourne CBD", rating: 4.5, price: 260, reviews: ["Exceptionally clean, modern and comfortable apartment, excellent location, easy access to restaurants shops and public transport, outstanding professional staff", "Pool spa sauna and gym area very regularly used, quiet room on higher floor with spectacular view at night, everything inside was clean and tidy"] },
      { name: "DoubleTree by Hilton Melbourne - Flinders Street", loc: "Flinders St, Melbourne CBD", rating: 4.3, price: 230, reviews: ["Thin walls between neighbours, could hear coughing TV noise and chatting in the halls, windows point to the busiest road in the CBD, more like a highway motel", "King Loft room was fabulous, spacious with a couch and TV area downstairs, all day happy hour for Diamond members, linens fabulous and mattress super comfy"] },
      { name: "Atlantis Hotel", loc: "Spencer St, Melbourne CBD", rating: 4.0, price: 150, reviews: ["Water pressure was poor, mattress uncomfortable, buffet breakfast disappointing with cold eggs, but staff at reception were friendly and helpful, rooms very clean and tidy", "Great central location easy to access, affordable price, simple 2000s design hotel room, quiet room at end of the hallway good for introverts"] },
      { name: "The Hotel Windsor", loc: "Spring St, Melbourne CBD", rating: 4.2, price: 340, reviews: ["Historic charm, refined and quiet sense of occasion, polished wood and soft lighting, classic detailing, high tea with tiered stands and delicate pastries, indulgent but not excessive", "Royal Suite features grand marble entrance silk-lined rooms antique furnishings and a fireplace, but front desk staff lacked basic knowledge, shower water temperature difficult to control"] },
      { name: "Mantra on Little Bourke Melbourne", loc: "Little Bourke St, Melbourne CBD", rating: 4.3, price: 210, reviews: ["Rooms much larger than expected, modern and well-appointed, kitchen facilities incredibly convenient for preparing own breakfast, great walking distance to everything in the city", "Fresh tasty curated buffet breakfast, beautiful atmosphere in the restaurant, super fast lifts, portacot and highchair available for families with young children"] },
      { name: "City Square Motel", loc: "Swanston St, Melbourne CBD", rating: 2.9, price: 95, reviews: ["Filthy and unhygienic, carpet stained, room smelt of cigarette, no heating, bathroom grotty, felt unsafe with someone lingering outside the room at night", "Depresso Expresso, positives were clean sheets and comfortable bed, near Flinders Street station, but matted carpeting, suspicious wiring, and dangerous air conditioner setup"] },
      { name: "Brady Apartment Hotel Flinders Street", loc: "Flinders St, Melbourne CBD", rating: 4.4, price: 185, reviews: ["Lovely and clean apartment, convenient location with access to trams to city Docklands and St Kilda, comfy beds, washing machine and dryer provided for longer stays", "Great value for a girls weekend, easy to get around the city, pool quite cold but the spa more than made up for it, perfect for relaxing and unwinding"] },
      { name: "Best Western Melbourne City Hotel", loc: "Spencer St, Melbourne CBD", rating: 3.9, price: 140, reviews: ["Room too small, view directly into another room needing curtains closed all the time, weird noises outside even at night, basic amenities only", "Short walk from train station, easy to walk around the city centre, bar on site and eateries all around, box room nice for a couple on a budget"] },
    ],
  },
  tokyo: { label: "東京", country: "日本", flag: "🇯🇵", disabled: true },
  bali: { label: "バリ", country: "インドネシア", flag: "🇮🇩", disabled: true },
};

const AXES = [
  { key: "natureCity", question: "自然派？　都会派？",
    left: { label: "Nature", icon: "🌲", grad: "linear-gradient(160deg,#4E6B52,#22301F)", img: "https://images.unsplash.com/photo-1575307466001-43fd6a3cfb72?auto=format&fit=crop&w=800&q=80", desc: "自然に近い場所で過ごす" },
    right: { label: "City vibes", icon: "🏙️", grad: "linear-gradient(160deg,#2E4A50,#0F1E20)", img: "https://images.unsplash.com/photo-1628652463675-0fdec7294acd?auto=format&fit=crop&w=800&q=80", desc: "夜景・繁華街・利便性" } },
  { key: "cozyLively", question: "こもって寛ぐ？　賑やかに過ごす？",
    left: { label: "Cozy / Relax", icon: "🕯️", grad: "linear-gradient(160deg,#7A4A50,#3A2226)", img: "https://images.unsplash.com/photo-1777895868494-4e01af8487b6?auto=format&fit=crop&w=800&q=80", desc: "静かに、のんびり" },
    right: { label: "Lively", icon: "⚡", grad: "linear-gradient(160deg,#E2664B,#7A3324)", img: "https://images.unsplash.com/photo-1758272133406-159ba07499dc?auto=format&fit=crop&w=800&q=80", desc: "賑やか、エネルギッシュ" } },
  { key: "fineGuesthouse", question: "プライベート重視？　交流重視？",
    left: { label: "Fine hotel", icon: "🛎️", grad: "linear-gradient(160deg,#3A3A5A,#1A1A2E)", img: "https://images.unsplash.com/photo-1746549855427-57e6da7040db?auto=format&fit=crop&w=800&q=80", desc: "上質でプライベートな滞在" },
    right: { label: "Guesthouse", icon: "👋", grad: "linear-gradient(160deg,#8A7A4A,#3A2F1A)", img: "https://images.unsplash.com/photo-1758272133693-d2124dbe00de?auto=format&fit=crop&w=800&q=80", desc: "オーナーや旅人との交流" } },
  { key: "doNothingActive", question: "何もしない滞在？　アクティブな拠点？",
    left: { label: "Do-nothing retreat", icon: "🧘", grad: "linear-gradient(160deg,#5C7C8C,#233842)", img: "https://images.unsplash.com/photo-1747074614397-5111f1bc0272?auto=format&fit=crop&w=800&q=80", desc: "予定を入れず、ゆっくり" },
    right: { label: "Active base", icon: "🏄", grad: "linear-gradient(160deg,#3B8C7A,#12332B)", desc: "観光・アクティビティの拠点" } },
  { key: "familyCouple", question: "家族・グループ向け？　カップル向け？",
    left: { label: "Family / Group", icon: "👨‍👩‍👧", grad: "linear-gradient(160deg,#D8A24A,#7A5A1A)", desc: "設備充実、みんなで楽しむ" },
    right: { label: "Couple / Romantic", icon: "💑", grad: "linear-gradient(160deg,#C97B84,#5A2A34)", desc: "静けさ、2人の時間" } },
];

// Branching sub-question shown right after Q1 (natureCity), depending on which side was chosen.
const SUB_QUESTIONS = {
  nature: {
    subKey: "beachForest",
    question: "海派？　山・森派？",
    left: { label: "Beach / Tropical", icon: "🏝️", grad: "linear-gradient(160deg,#2E8C8A,#0F3A38)", img: "https://images.unsplash.com/photo-1738762478614-6b6ef2d09355?auto=format&fit=crop&w=800&q=80", desc: "白砂ビーチ・椰子の木・水上コテージ" },
    right: { label: "Forest / Mountain", icon: "🏔️", grad: "linear-gradient(160deg,#3E5C3E,#182818)", img: "https://images.unsplash.com/photo-1575307466001-43fd6a3cfb72?auto=format&fit=crop&w=800&q=80", desc: "森・山小屋・渓谷の静けさ" },
  },
  city: {
    subKey: "skylineHistoric",
    question: "夜景も刺激的に？　下町の風情を楽しむ？",
    left: { label: "Skyline / Nightlife", icon: "🌃", grad: "linear-gradient(160deg,#2A2A4A,#101020)", img: "https://images.unsplash.com/photo-1628652463675-0fdec7294acd?auto=format&fit=crop&w=800&q=80", desc: "高層ビル・夜景・繁華街の刺激" },
    right: { label: "Historic / Local", icon: "🏘️", grad: "linear-gradient(160deg,#8A6A4A,#3A2A1A)", desc: "下町・古い街並み・地元感" },
  },
};

const TOTAL_QUESTIONS = AXES.length + 1; // 5 main axes + 1 branching sub-question

function matchScore(profile, hotelVec) {
  const keys = Object.keys(profile);
  let sumDiff = 0;
  keys.forEach((k) => {
    if (hotelVec[k] !== undefined) sumDiff += Math.abs(profile[k] - hotelVec[k]);
  });
  return 1 - sumDiff / keys.length;
}

function cardBg(pole) {
  if (pole.img) {
    return `linear-gradient(180deg, rgba(0,0,0,0.15), rgba(0,0,0,0.7)), url('${pole.img}') center/cover no-repeat`;
  }
  return pole.grad;
}

function buildBookingUrl(hotelName, destLabel, checkin, checkout) {
  const params = new URLSearchParams({ ss: `${hotelName} ${destLabel}` });
  if (checkin) params.set("checkin", checkin);
  if (checkout) params.set("checkout", checkout);
  return `https://www.booking.com/searchresults.html?${params.toString()}`;
}

export default function Home() {
  const [step, setStep] = useState("destination");

  const [selectedDest, setSelectedDest] = useState(null);
  const [checkin, setCheckin] = useState("");
  const [checkout, setCheckout] = useState("");
  const [budget, setBudget] = useState(null);

  const [mainIdx, setMainIdx] = useState(0);
  const [showSub, setShowSub] = useState(false);
  const [subBranch, setSubBranch] = useState(null); // "nature" | "city"
  const [userProfile, setUserProfile] = useState({});
  const [freeText, setFreeText] = useState("");

  const [hotelData, setHotelData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const nights =
    checkin && checkout && new Date(checkout) > new Date(checkin)
      ? Math.round((new Date(checkout) - new Date(checkin)) / (1000 * 60 * 60 * 24))
      : 0;

  function selectDestination(key) {
    const dest = DESTINATIONS[key];
    if (dest.disabled) return;
    setSelectedDest(key);
    setBudget(dest.budgetDefault);
  }

  function chooseMain(side) {
    const axis = AXES[mainIdx];
    const value = side === "left" ? 0.15 : 0.85;
    const nextProfile = { ...userProfile, [axis.key]: value };
    setUserProfile(nextProfile);

    if (mainIdx === 0) {
      setSubBranch(side === "left" ? "nature" : "city");
      setShowSub(true);
      return;
    }
    const next = mainIdx + 1;
    if (next >= AXES.length) setStep("wagamama");
    else setMainIdx(next);
  }

  function chooseSub(side) {
    const sub = SUB_QUESTIONS[subBranch];
    const value = side === "left" ? 0.15 : 0.85;
    setUserProfile((p) => ({ ...p, [sub.subKey]: value }));
    setShowSub(false);
    setMainIdx(1);
  }

  async function runSearch() {
    setStep("results");
    setLoading(true);
    setErrorMsg("");
    const dest = DESTINATIONS[selectedDest];
    try {
      const res = await fetch("/api/tag-hotels", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ hotels: dest.hotels, freeText }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "API error");
      const tags = data.tags;
      const merged = dest.hotels.map((h, i) => ({
        ...h,
        vec: tags[i].vibe,
        note: tags[i].note,
        caveat: tags[i].caveat,
        personalFit: tags[i].personal_fit,
        personalNote: tags[i].personal_note,
      }));
      setHotelData(merged);
    } catch (err) {
      console.error(err);
      setErrorMsg("AIタグ生成に失敗しました。(" + err.message + ")");
    } finally {
      setLoading(false);
    }
  }

  const dest = selectedDest ? DESTINATIONS[selectedDest] : null;
  const currentAxis = AXES[mainIdx];
  const currentSub = subBranch ? SUB_QUESTIONS[subBranch] : null;
  const questionNumber = showSub ? 2 : mainIdx === 0 ? 1 : mainIdx + 2;

  const scored = hotelData
    .map((h) => {
      const axisScore = matchScore(userProfile, h.vec);
      const finalScore = h.personalFit !== undefined ? axisScore * 0.6 + h.personalFit * 0.4 : axisScore;
      return { ...h, score: finalScore };
    })
    .sort((a, b) => b.score - a.score);

  return (
    <>
      <Head>
        <title>場所・日程から始める、あなた好みのホテル探し</title>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          href="https://fonts.googleapis.com/css2?family=Shippori+Antique+B1&family=Zen+Kaku+Gothic+New:wght@400;500;700;900&display=swap"
          rel="stylesheet"
        />
      </Head>

      {step === "destination" && (
        <div className="step0Wrap">
          <div className="pairHead">
            <div className="eyebrow">Step 1 — 場所・日程・予算</div>
            <h1 className="display">まずは、どこに、いつ行く？</h1>
            <p>行き先と日程、ざっくりの予算だけ先に教えてください。</p>
          </div>
          <div className="destGrid">
            {Object.keys(DESTINATIONS).map((key) => {
              const d = DESTINATIONS[key];
              return (
                <div
                  key={key}
                  className={"destCard" + (d.disabled ? " disabled" : "") + (selectedDest === key ? " selected" : "")}
                  onClick={() => selectDestination(key)}
                >
                  <div className="flag">{d.flag}</div>
                  <h3>{d.label}</h3>
                  <p>{d.disabled ? "近日対応予定" : d.country}</p>
                </div>
              );
            })}
          </div>

          <div className="formBox">
            <div className="formRow">
              <div className="formField">
                <label>チェックイン</label>
                <input type="date" value={checkin} onChange={(e) => setCheckin(e.target.value)} />
              </div>
              <div className="formField">
                <label>チェックアウト</label>
                <input type="date" value={checkout} onChange={(e) => setCheckout(e.target.value)} />
              </div>
            </div>
            <div className="nightsNote">
              {nights > 0 ? `${nights}泊のご滞在` : "日程を選択してください（チェックアウトは後の日付で）"}
            </div>

            {dest && (
              <div className="budgetRow">
                <span className="budgetLabel">
                  ご予算(1泊) {dest.symbol}{(budget ?? dest.budgetDefault).toLocaleString()}まで
                </span>
                <input
                  type="range"
                  min={dest.budgetMin}
                  max={dest.budgetMax}
                  step={dest.budgetStep}
                  value={budget ?? dest.budgetDefault}
                  onChange={(e) => setBudget(parseInt(e.target.value, 10))}
                />
              </div>
            )}

            <button
              className="step0Next"
              disabled={!selectedDest || nights <= 0}
              onClick={() => setStep("pairs")}
            >
              好みの入力に進む
            </button>
          </div>
        </div>
      )}

      {step === "pairs" && !showSub && (
        <div className="pairWrap">
          <div className="pairHead">
            <div className="eyebrow">Step 2 — 6つの質問（{questionNumber} / {TOTAL_QUESTIONS}）</div>
            <h1 className="display">{currentAxis.question}</h1>
            <p>気になる方をタップして選んでください。</p>
          </div>
          <div className="pairRow">
            <div className="pairCard" style={{ background: cardBg(currentAxis.left) }} onClick={() => chooseMain("left")}>
              <div className="icon">{currentAxis.left.icon}</div>
              <h3>{currentAxis.left.label}</h3>
              <p>{currentAxis.left.desc}</p>
            </div>
            <div className="pairVs">vs</div>
            <div className="pairCard" style={{ background: cardBg(currentAxis.right) }} onClick={() => chooseMain("right")}>
              <div className="icon">{currentAxis.right.icon}</div>
              <h3>{currentAxis.right.label}</h3>
              <p>{currentAxis.right.desc}</p>
            </div>
          </div>
          <div className="progressDots">
            {Array.from({ length: TOTAL_QUESTIONS }).map((_, i) => (
              <div key={i} className={"dot" + (i < questionNumber - 1 ? " done" : i === questionNumber - 1 ? " current" : "")} />
            ))}
          </div>
        </div>
      )}

      {step === "pairs" && showSub && currentSub && (
        <div className="pairWrap">
          <div className="pairHead">
            <div className="eyebrow">Step 2 — 6つの質問（{questionNumber} / {TOTAL_QUESTIONS}）</div>
            <h1 className="display">{currentSub.question}</h1>
            <p>気になる方をタップして選んでください。</p>
          </div>
          <div className="pairRow">
            <div className="pairCard" style={{ background: cardBg(currentSub.left) }} onClick={() => chooseSub("left")}>
              <div className="icon">{currentSub.left.icon}</div>
              <h3>{currentSub.left.label}</h3>
              <p>{currentSub.left.desc}</p>
            </div>
            <div className="pairVs">vs</div>
            <div className="pairCard" style={{ background: cardBg(currentSub.right) }} onClick={() => chooseSub("right")}>
              <div className="icon">{currentSub.right.icon}</div>
              <h3>{currentSub.right.label}</h3>
              <p>{currentSub.right.desc}</p>
            </div>
          </div>
          <div className="progressDots">
            {Array.from({ length: TOTAL_QUESTIONS }).map((_, i) => (
              <div key={i} className={"dot" + (i < questionNumber - 1 ? " done" : i === questionNumber - 1 ? " current" : "")} />
            ))}
          </div>
        </div>
      )}

      {step === "wagamama" && (
        <div className="wagamamaWrap">
          <div className="pairHead" style={{ marginBottom: 0 }}>
            <div className="eyebrow">Step 3 — わがまま欄</div>
            <h1 className="display">譲れない条件、あれば教えて。</h1>
            <p>「静かな部屋がいい」「朝食はアラカルト派」など自由に。空欄でも進めます。</p>
          </div>
          <div className="wagamamaBox">
            <textarea
              placeholder="例：夜は静かに過ごしたい。朝食はビュッフェよりアラカルト派。"
              value={freeText}
              onChange={(e) => setFreeText(e.target.value)}
            />
            <button className="wagamamaNext" onClick={runSearch}>この条件でホテルを探す</button>
          </div>
        </div>
      )}

      {step === "results" && dest && (
        <>
          <div className="hero">
            <div className="heroInner">
              <div className="eyebrow">Step 4 — あなたにベストなホテル</div>
              <h1 className="display" style={{ fontSize: "clamp(20px,3.6vw,30px)" }}>条件・好み・わがままを全部まとめました</h1>
              <p className="tripSummary">
                {dest.flag} {dest.label} ・ {checkin} 〜 {checkout}（{nights}泊）・ 予算 {dest.symbol}{(budget ?? dest.budgetDefault).toLocaleString()}まで
              </p>
              <div className="profileRow">
                {AXES.map((axis) => {
                  const v = userProfile[axis.key];
                  const pick = v < 0.5 ? axis.left : axis.right;
                  return (
                    <div className="profileChip" key={axis.key}>
                      {pick.icon} <b>{pick.label}</b>
                    </div>
                  );
                })}
                {subBranch && (
                  <div className="profileChip">
                    {(() => {
                      const sub = SUB_QUESTIONS[subBranch];
                      const v = userProfile[sub.subKey];
                      const pick = v < 0.5 ? sub.left : sub.right;
                      return (
                        <>
                          {pick.icon} <b>{pick.label}</b>
                        </>
                      );
                    })()}
                  </div>
                )}
              </div>
            </div>
          </div>

          {loading && <div className="statusBar"><span className="spinner" />Claudeがレビューを読んで生成中…</div>}
          {errorMsg && <div className="statusBar err">⚠️ {errorMsg}</div>}

          <div className="results">
            <div className="resultsHead">
              <h2>あなたの好みに近い順</h2>
              <span>{dest.label}のホテル {dest.hotels.length}件</span>
            </div>
            <div>
              {scored.map((h) => {
                const pct = Math.round(h.score * 100);
                const overBudget = budget && h.price > budget;
                return (
                  <div className={"card" + (overBudget ? " overBudget" : "")} key={h.name}>
                    <div className="cardPhoto">🏨</div>
                    <div className="cardBody">
                      <div className="cardTop">
                        <div>
                          <p className="cardName">{h.name}</p>
                          <p className="cardLoc">{h.loc}</p>
                          <p className="rating">★ {h.rating}</p>
                        </div>
                        <div style={{ textAlign: "right" }}>
                          <div className="match">Match {pct}%</div>
                          <div className="priceTag">{dest.symbol}{h.price.toLocaleString()}<span> /泊〜</span></div>
                        </div>
                      </div>
                      {h.note && <p className="cardDesc">"{h.note}"</p>}
                      {h.caveat && <div className="caveat"><b>⚠️ 注意点:</b><span>{h.caveat}</span></div>}
                      {h.personalNote && <div className="personal"><b>✓ あなたの条件:</b><span>{h.personalNote}</span></div>}
                      {overBudget && <div className="caveat"><b>💰</b><span>ご予算を超えています</span></div>}
                      <a className="bookBtn" href={buildBookingUrl(h.name, dest.label, checkin, checkout)} target="_blank" rel="noopener noreferrer">
                        🔗 Booking.comで見る
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </>
      )}

      <style jsx global>{`
        :root {
          --navy: #1F3A3E; --navy-deep: #152A2D; --sand: #EDE1C9; --sand-light: #F6F0E2;
          --coral: #E2664B; --olive: #6B8F71; --dustrose: #C97B84; --amber: #D8A24A;
          --ink: #16231F; --ink-soft: #4B5A54;
        }
        * { box-sizing: border-box; }
        body { margin: 0; background: var(--sand-light); color: var(--ink); font-family: 'Zen Kaku Gothic New', sans-serif; }
        .display { font-family: 'Shippori Antique B1', serif; font-weight: 400; }
        .eyebrow { font-size: 12px; letter-spacing: 0.16em; text-transform: uppercase; color: var(--amber); margin-bottom: 10px; font-weight: 700; }

        .step0Wrap, .pairWrap, .wagamamaWrap { background: var(--navy); min-height: 520px; padding: 40px 20px 34px; display: flex; flex-direction: column; align-items: center; color: var(--sand-light); }
        .pairHead { text-align: center; max-width: 460px; margin-bottom: 24px; }
        .pairHead h1 { font-size: clamp(22px,4.4vw,32px); margin: 0 0 8px; line-height: 1.4; }
        .pairHead p { font-size: 13px; color: #CBD8D2; margin: 0; line-height: 1.7; }

        .destGrid { display: grid; grid-template-columns: repeat(2,1fr); gap: 14px; width: 100%; max-width: 460px; margin-bottom: 26px; }
        .destCard { border-radius: 12px; padding: 18px 16px; cursor: pointer; color: #fff; box-shadow: 0 8px 20px rgba(0,0,0,0.25); background: linear-gradient(160deg,#3A4A50,#1A2428); transition: transform 0.2s ease; }
        .destCard:hover { transform: translateY(-3px); }
        .destCard.selected { outline: 3px solid var(--amber); }
        .destCard.disabled { opacity: 0.4; cursor: not-allowed; }
        .destCard .flag { font-size: 22px; margin-bottom: 6px; }
        .destCard h3 { font-family: 'Shippori Antique B1', serif; font-size: 17px; margin: 0 0 3px; font-weight: 400; }
        .destCard p { font-size: 11px; margin: 0; opacity: 0.85; }

        .formBox { width: 100%; max-width: 460px; background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.12); border-radius: 8px; padding: 20px; }
        .formRow { display: flex; gap: 12px; margin-bottom: 16px; }
        .formField { flex: 1; }
        .formField label { display: block; font-size: 11px; color: #8FA39C; margin-bottom: 6px; }
        .formField input { width: 100%; padding: 9px 10px; border-radius: 6px; border: 1px solid rgba(255,255,255,0.2); background: rgba(255,255,255,0.06); color: #fff; font-size: 13px; font-family: inherit; }
        .nightsNote { font-size: 11.5px; color: #8FA39C; margin-bottom: 16px; }
        .budgetRow { display: flex; align-items: center; gap: 12px; margin-bottom: 20px; }
        .budgetRow input[type=range] { width: 100%; }
        .budgetLabel { font-size: 12px; color: #CBD8D2; white-space: nowrap; min-width: 190px; }
        .step0Next { background: var(--coral); color: #fff; border: none; border-radius: 6px; padding: 12px 22px; font-size: 14px; font-weight: 700; cursor: pointer; width: 100%; }
        .step0Next:disabled { opacity: 0.4; cursor: not-allowed; }

        .pairRow { display: flex; gap: 14px; width: 100%; max-width: 480px; }
        .pairCard { flex: 1; aspect-ratio: 3/4; border-radius: 12px; display: flex; flex-direction: column; justify-content: flex-end; padding: 16px; cursor: pointer; color: #fff; box-shadow: 0 10px 24px rgba(0,0,0,0.3); transition: transform 0.2s ease; }
        .pairCard:hover { transform: translateY(-4px); }
        .pairCard h3 { font-family: 'Shippori Antique B1', serif; font-size: 18px; margin: 0 0 4px; font-weight: 400; }
        .pairCard p { font-size: 11.5px; margin: 0; opacity: 0.9; line-height: 1.5; }
        .pairCard .icon { font-size: 24px; margin-bottom: 60px; }
        .pairVs { display: flex; align-items: center; justify-content: center; width: 28px; font-size: 12px; color: #8FA39C; font-weight: 700; }

        .progressDots { display: flex; gap: 6px; margin-top: 20px; flex-wrap: wrap; justify-content: center; max-width: 200px; }
        .dot { width: 7px; height: 7px; border-radius: 50%; background: rgba(255,255,255,0.25); }
        .dot.done { background: var(--amber); }
        .dot.current { background: #fff; }

        .wagamamaBox { width: 100%; max-width: 460px; }
        .wagamamaBox textarea { width: 100%; min-height: 110px; border-radius: 8px; border: 1px solid rgba(255,255,255,0.2); background: rgba(255,255,255,0.06); color: #fff; padding: 14px; font-size: 14px; font-family: inherit; resize: vertical; }
        .wagamamaNext { background: var(--coral); color: #fff; border: none; border-radius: 6px; padding: 12px 22px; font-size: 14px; font-weight: 700; cursor: pointer; width: 100%; margin-top: 18px; }

        .hero { background: var(--navy); color: var(--sand-light); padding: 36px 24px 44px; }
        .heroInner { max-width: 920px; margin: 0 auto; }
        .heroInner h1 { margin: 0 0 8px; }
        .tripSummary { font-size: 12.5px; color: var(--amber); margin: 0 0 14px; font-weight: 700; }
        .profileRow { display: flex; flex-wrap: wrap; gap: 10px; padding: 16px; background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.12); border-radius: 4px; }
        .profileChip { font-size: 11.5px; padding: 6px 12px; border-radius: 20px; background: rgba(255,255,255,0.08); color: var(--sand-light); }
        .profileChip b { color: var(--amber); }

        .statusBar { max-width: 920px; margin: 0 auto; padding: 14px 24px 0; font-size: 12px; color: var(--ink-soft); display: flex; align-items: center; gap: 6px; }
        .statusBar.err { color: #A6423A; }
        .spinner { display: inline-block; width: 10px; height: 10px; border: 2px solid #C9BB9E; border-top-color: var(--coral); border-radius: 50%; animation: spin 0.7s linear infinite; }
        @keyframes spin { to { transform: rotate(360deg); } }

        .results { max-width: 920px; margin: 0 auto; padding: 24px 24px 80px; }
        .resultsHead { display: flex; justify-content: space-between; align-items: baseline; margin-bottom: 16px; flex-wrap: wrap; gap: 8px; }
        .resultsHead h2 { font-size: 15px; font-weight: 700; margin: 0; }
        .resultsHead span { font-size: 12px; color: var(--ink-soft); }

        .card { display: flex; gap: 16px; background: #fff; border: 1px solid #E3D9C2; border-radius: 6px; padding: 16px; margin-bottom: 12px; }
        .cardPhoto { flex: 0 0 96px; height: 96px; border-radius: 4px; background: linear-gradient(135deg,#6B8F71,#2E3F2F); display: flex; align-items: center; justify-content: center; font-size: 28px; }
        .cardBody { flex: 1; min-width: 0; }
        .cardTop { display: flex; justify-content: space-between; gap: 8px; }
        .cardName { font-size: 15px; font-weight: 700; margin: 0 0 3px; }
        .cardLoc { font-size: 11px; color: var(--ink-soft); margin: 0 0 4px; }
        .rating { font-size: 11px; color: var(--amber); font-weight: 700; margin: 0 0 8px; }
        .match { font-size: 12px; font-weight: 700; color: var(--coral); white-space: nowrap; }
        .priceTag { font-size: 13px; font-weight: 700; color: var(--navy); white-space: nowrap; }
        .priceTag span { font-size: 10.5px; font-weight: 400; color: var(--ink-soft); }
        .cardDesc { font-size: 12.5px; color: var(--ink-soft); line-height: 1.7; margin: 0 0 8px; font-style: italic; }
        .caveat { display: flex; gap: 6px; align-items: flex-start; font-size: 11.5px; color: #8A5A2A; background: #FBF1DE; border-radius: 4px; padding: 6px 9px; margin-top: 6px; }
        .personal { display: flex; gap: 6px; align-items: flex-start; font-size: 11.5px; color: #2A5A4A; background: #E7F2EA; border-radius: 4px; padding: 6px 9px; margin-top: 6px; }
        .overBudget { opacity: 0.45; }
        .bookBtn { display: inline-flex; align-items: center; gap: 6px; margin-top: 10px; background: var(--navy); color: #fff; text-decoration: none; font-size: 12px; font-weight: 700; padding: 8px 14px; border-radius: 6px; }
      `}</style>
    </>
  );
}
