// pages/api/tag-hotels.js
//
// This runs on the SERVER, not in the user's browser.
// The ANTHROPIC_API_KEY environment variable stays secret here —
// it is never sent to the client.

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { hotels, freeText } = req.body;

  if (!hotels || !Array.isArray(hotels)) {
    return res.status(400).json({ error: "hotels array is required" });
  }

  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    return res.status(500).json({
      error:
        "ANTHROPIC_API_KEY is not set on the server. Add it in your Vercel project's Environment Variables settings.",
    });
  }

  const hasFreeText = Boolean(freeText && freeText.trim().length > 0);

  const systemPrompt = `あなたはホテルのレビュー文を読んで情報を抽出するアシスタントです。各ホテルについて、与えられたレビュー抜粋だけを根拠に:
1) 次の軸それぞれについて、0.0(左側の性質)〜1.0(右側の性質)で採点してください:
   - natureCity: 0=Nature(自然に近い) 〜 1=City vibes(都会的・利便性)
   - beachForest: 0=Beach/Tropical(ビーチ・南国) 〜 1=Forest/Mountain(森・山)。都会寄りのホテルでも念のため採点してください。
   - skylineHistoric: 0=Skyline/Nightlife(高層・夜景・繁華街) 〜 1=Historic/Local(下町・古い街並み)。自然寄りのホテルでも念のため採点してください。
   - cozyLively: 0=Cozy/Relax(静かに寛ぐ) 〜 1=Lively(賑やか・エネルギッシュ)
   - fineGuesthouse: 0=Fine hotel(上質・プライベート) 〜 1=Guesthouse(交流重視)
   - doNothingActive: 0=Do-nothing retreat(何もしない) 〜 1=Active base(アクティビティ拠点)
   - familyCouple: 0=Family/Group向け 〜 1=Couple/Romantic向け
   レビューに明確な手がかりがなければ0.5に近い値にしてください。
2) 一言メモ(note): 日本語20文字以内で雰囲気を要約(引用ではなく要約)
3) 隠れた注意点(caveat): レビューに実際に書かれている見落としがちな懸念点を日本語25文字以内で1つだけ抽出(Wi-Fi不安定、車必須、朝食混雑、朝食形式の言及、騒音、清潔感の問題など)。見当たらなければ空文字列""。
${
  hasFreeText
    ? `4) personal_fit: ユーザーの自由記述の希望「${freeText}」に、このホテルのレビューがどれくらい合致するか0.0〜1.0で採点(直接の言及がなければ0.5を基準にやや控えめに)
5) personal_note: その理由を日本語20文字以内で(該当する言及がなければ空文字列)`
    : ""
}
出力は説明文やコードブロックを含まない、次の形式の純粋なJSON配列のみ(入力と同じ順・同じ件数):
[{"vibe":{"natureCity":0.0,"beachForest":0.0,"skylineHistoric":0.0,"cozyLively":0.0,"fineGuesthouse":0.0,"doNothingActive":0.0,"familyCouple":0.0},"note":"...","caveat":"..."${
    hasFreeText ? ',"personal_fit":0.0,"personal_note":"..."' : ""
  }}]`;

  const userContent = JSON.stringify(
    hotels.map((h) => ({ name: h.name, reviews: h.reviews }))
  );

  try {
    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": apiKey,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: "claude-sonnet-4-6",
        max_tokens: 1600,
        system: systemPrompt,
        messages: [{ role: "user", content: userContent }],
      }),
    });

    if (!response.ok) {
      const errText = await response.text();
      return res
        .status(502)
        .json({ error: `Claude API error: ${response.status} ${errText}` });
    }

    const data = await response.json();
    const textBlock = (data.content || []).find((b) => b.type === "text");
    if (!textBlock) {
      return res.status(502).json({ error: "No text in Claude response" });
    }

    const cleaned = textBlock.text.replace(/```json|```/g, "").trim();
    const parsed = JSON.parse(cleaned);

    if (!Array.isArray(parsed) || parsed.length !== hotels.length) {
      return res.status(502).json({ error: "Unexpected response shape from Claude" });
    }

    return res.status(200).json({ tags: parsed });
  } catch (err) {
    return res.status(500).json({ error: String(err) });
  }
}
