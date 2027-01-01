# 販売数シミュレーション（GAS）

Google Apps ScriptのWebアプリとして動く販売数シミュレーションです。

## 使い方
1. Google Apps Scriptで新しいプロジェクトを作る
2. `Code.gs` の中身を貼る
3. HTMLファイル `Index` を作り、`Index.html` の中身を貼る
4. デプロイ → 新しいデプロイ → ウェブアプリ
5. 実行ユーザーは自分、アクセスできるユーザーは必要に応じて選ぶ

## 計算
目標金額 ÷ 手数料を引いた1件あたりの受取額 ＝ 必要な販売数（小数点切り上げ）

初期値は入口980円、本命2,980円、完成版4,980円、目標1万円・5万円・10万円、手数料0％です。

これは作例計算であり、実際に売れる保証ではありません。

## 公開ページ
- 販売数シミュレーション: https://umemura-raisecolor.github.io/sales-simulation-gas/
- 価格＆時給換算シミュレーション: https://umemura-raisecolor.github.io/sales-simulation-gas/hourly.html
