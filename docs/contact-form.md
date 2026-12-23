# お問い合わせフォームの設定（Netlify Forms）

`/contact` のフォームは Netlify Forms で受け付けます。API キーや別サービスの契約は不要ですが、
**メールを届けるには Netlify の管理画面で次の設定が必要です**（初回のみ）。

1. Netlify で対象サイトを開き、**Forms** →「**Enable form detection**」を押す
2. その後に**再デプロイ**する（有効化した後のデプロイからフォームが検出されます）
3. **Forms → Submission notifications** で、`contact` フォームのメール通知を追加し、
   通知先に `cataggression0@gmail.com` を入力する
4. `cataggression0@gmail.com` に届く Netlify の確認メールで **Confirm** を押す
   （押すまで通知は届きません。見当たらないときは迷惑メールも確認）
5. 公開サイトの `/contact` からテスト送信し、メールが届くことを確認する

- 通知メールにそのまま返信すると、フォームに入力した人のメールアドレス宛てになります
- 送信内容は Netlify の **Forms** 画面にも残ります
- 項目を増減するときは `src/components/sections/ContactForm.tsx` と `public/__forms.html` の**両方**を同じ項目名で変更してください
- ローカル（`npm run dev` / `npm start`）では Netlify が無いため、送信するとエラー表示になります
