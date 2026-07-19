# 宮古島 × 気分でホテルを探す（本番デプロイ可能版）

これはNext.jsという仕組みで作られた、実際にインターネット上に公開できるアプリです。
コードは全部用意済みなので、以下の手順どおりに進めればYuの意思決定は「どこに置くか」「ボタンを押すタイミング」だけです。

## 全体の流れ（4ステップ）

1. GitHubにコードを置く
2. Vercelというサービスに接続する（無料）
3. Claude APIキーを設定する
4. 公開される（.vercel.appという無料URLがまず手に入る）

その後、必要なら独自ドメイン（例: yourname.com）を接続できます。

---

## ステップ1：GitHubにアップロードする

1. https://github.com でアカウントを作る（無料）
2. 右上の「+」→「New repository」→ 名前を `vibe-hotel-app` などにして作成
3. このフォルダの中身を全部、そのリポジトリにアップロードする
   - GitHub Desktop（アプリ）を使うと、ドラッグ＆ドロップだけでできて簡単です: https://desktop.github.com

## ステップ2：Vercelに接続する

1. https://vercel.com で「Sign up」→ GitHubアカウントでログイン
2. 「Add New...」→「Project」
3. ステップ1で作ったリポジトリ（vibe-hotel-app）を選んで「Import」
4. 設定はそのままで「Deploy」を押す（Next.jsは自動で認識されます）

## ステップ3：Claude APIキーを設定する（重要）

このアプリはClaudeにホテルのレビューを読ませて気分タグを作るので、APIキーが必要です。

1. https://console.anthropic.com でアカウントを作り、APIキーを発行する（利用した分だけ課金される仕組みです。少量のテストならごく少額です）
2. Vercelのプロジェクト画面 →「Settings」→「Environment Variables」
3. Key: `ANTHROPIC_API_KEY` / Value: 発行したキー を入力して保存
4. 保存したら、プロジェクトを「Redeploy」（再デプロイ）する

## ステップ4：公開完了

Vercelが `https://vibe-hotel-app-xxxx.vercel.app` のようなURLを発行してくれます。
これを友達に送れば、もうブラウザだけで動きます（アプリのダウンロードは不要）。

---

## 独自ドメインを使いたくなったら

Vercelのプロジェクト →「Settings」→「Domains」から、購入したドメイン（例: Namecheap や Google Domainsで買ったもの）を追加するだけで接続できます。

---

## このアプリの中身（何がどう動いているか）

- `pages/index.js` — 画面全体（スワイプ診断 → わがまま欄 → 気分ミキサー＋結果）
- `pages/api/tag-hotels.js` — 裏側でClaudeを安全に呼ぶ部分。APIキーはここにしか置かれず、ブラウザには絶対に見えません
- ホテルデータは今のところ宮古島の8件を仮のデータとして直接コードに書いています。将来的にはGoogle Places APIやOTAのデータに置き換える想定です

## 次にできる改善（優先順位の例）

1. ホテルの実際の写真を追加する
2. 複数の街に対応する
3. 「予約する」ボタンにBooking.comなどのアフィリエイトリンクを繋ぐ
4. リアルタイムの空室・価格をOTA提携APIから取得する
