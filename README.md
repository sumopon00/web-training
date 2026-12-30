# web-training
AIなしで自走するためのプロジェクト

# 必要なもの
- Docker desktop
- .env の値

# セットアップ手順
1. github からリポジトリをクローンする
2. .env ファイルを作成し、値を入れる
3. nvmをダウンロードしてインストールする: ` curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.42.0/install.sh | bash `
4. シェルを再起動する代わりに実行する: ` \. "$HOME/.nvm/nvm.sh" `
5. Node.jsをダウンロードしてインストールする: ` nvm install 26 `
6. Node.jsのバージョンを確認する: ` node -v ` # "v26.15.1"が表示される。
7. npmのバージョンを確認する: ` npm -v ` # "11.21.3"が表示される。
8. Docker Desktop を起動する: ` docker compose up -d `
9. db コンテナに入り、bash　を起動する: ` $ docker compose exec pgsql_db bash `
10. ターミナルからPostgreSQL のデータベースに接続: ` psql training -U trainee `

# 動作確認の方法
- ` npm run hello -- name ` で、ターミナルに「こんにちは、nameさん」と表示される
- 名前を入力しないと、「名前を指定してください」と表示される
- ` PORT=〇〇 npm run server ` で、指定したポートでサーバーが起動し、指定なしで3000で起動する
- データベース接続後、` \td ` で保存済みのデータが確認できる