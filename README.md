# REN JENSE DIGITAL 公式サポート＆プライバシーポリシーサイト（GitHub Pages即公開用）

ビルド不要の純粋なHTML / CSS / JS構成です。全5アプリ（MilePoint / Hotel Value / BridalMirror / Shoot Profit / Rent Profit）の日英プライバシーポリシー、利用規約、特定商取引法に基づく表記（Stripe審査用）、サポートFAQを収録しています。

## GitHub Pages 公開手順（無料・約3分）
1. 公開前に `tokushoho.html` と `support.html` の `【要記入】` 箇所を正式なサポートメールアドレス・事業者情報へ置換します。
2. GitHubで新規パブリックリポジトリ（例：`ren-jense-digital-site`）を作成し、このフォルダの中身をプッシュします。
   ```powershell
   cd ren-jense-support-site
   git init
   git add .
   git commit -m "docs: launch REN JENSE DIGITAL support & privacy site"
   git branch -M main
   git remote add origin https://github.com/<YOUR_ID>/ren-jense-digital-site.git
   git push -u origin main
   ```
3. GitHubリポジトリの **Settings → Pages → Source: Deploy from a branch → Branch: main / (root)** を選択して保存。
4. 約1〜2分で以下のURLが有効になります（そのままApp Store Connect & Stripe審査へ提出可能）：
   - 公式サイトURL：`https://<YOUR_ID>.github.io/ren-jense-digital-site/`
   - プライバシーポリシーURL：`https://<YOUR_ID>.github.io/ren-jense-digital-site/privacy.html`
   - サポートURL：`https://<YOUR_ID>.github.io/ren-jense-digital-site/support.html`
   - 特商法URL（Stripe用）：`https://<YOUR_ID>.github.io/ren-jense-digital-site/tokushoho.html`
