# 本番公開

公開先は https://fastneura.com/ 。
`.github/workflows/xserver-production.yml` が `main` へのpushと手動実行で起動する。
接続先は sv16386.xserver.jp:10022、ユーザー hanadamushin。
公開先はホーム内の `fastneura.com/public_html/`。

既存の `XSERVER_SSH_KEY` を利用し、管理画面で確認済みのホスト鍵を照合する。
SSHの国外アクセス制限がONだとGitHubの海外実行環境から接続できない場合がある。

送信対象はworkflowの明示リストにあるHTML・CSS・JavaScript・画像。
新しい素材を追加した場合は、このリストと確認用workflowのリストも更新する。
`.git`、秘密鍵、ドキュメントは転送しない。
`.htaccess`は転送しないため、Xserver側のHTTPS転送設定等を維持する。

公開前に既存のpublic_htmlをホーム内の `.fastneura-production-backups/` へ保存する。
バックアップと送信先の古いファイルは自動削除しない。
更新はファイル単位なので、処理途中や失敗時には新旧の版が混在する場合がある。

公開後はActionsの成功に加え、トップページ、メンバーページ、画像、HTTPSを確認する。
DNS・Googleメールの設定とSSL証明書の発行は、このworkflowでは操作しない。

## 2026年12月の研修イベント

`training.html` が研修LP。トップページの写真付き告知から移動できる。
画像は `training-concept.png` と `training-practice-concept.png` を参照する。
告知の表示は `training-event.css` と `training-event.js` が担当する。
告知を閉じた状態はタブのセッション内で保持し、「研修のご案内」で再表示できる。
最終申込締切の翌日、2026年12月16日0時（日本時間）以降は告知を表示しない。
研修ページとサービス内のリンクは残る。次回の開催時は日付・申込先・告知期限を更新する。
元の単体納品HTMLや編集用スクリプトは公開対象に含めない。

研修LPの講師レイアウトは `training-layout.css`、詳細の開閉は `training-interactions.js`。
PCでは講師を2列に並べ、写真を144〜176pxに拡大する。
詳細は高さを短時間アニメーションし、連続操作とキーボード操作に対応する。
端末側で動きを減らす設定が有効な場合はアニメーションを省略する。
