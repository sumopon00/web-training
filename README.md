# web-training
AIなしで自走するためのプロジェクト

# 必要なもの
- Docker desktop
- .env の値

# セットアップ手順
1. github からリポジトリをクローンする
2. .env ファイルを作成し、値を入れる
3. nvmをダウンロードしてインストールする
    ``` 
    curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.42.0/install.sh | bash
    ```
4. シェルを再起動する代わりに実行する
    ```
     \. "$HOME/.nvm/nvm.sh"
    ```
5. Node.jsをダウンロードしてインストールする
    ```
     nvm install 26
    ```
6. Node.jsのバージョンを確認する（"v26.15.1"が表示される。）
    ```
    node -v 
    ``` 
7. npmのバージョンを確認する（"11.21.3"が表示される。）
    ```
    npm -v 
    ```
8. node_modules をインストールする
    ```
    npm install
    ```
8. データベースを起動する
    ```
    docker compose up -d
    ```
9. db コンテナに入り、bash　を起動する
    ```
    docker compose exec pgsql_db bash
    ```
10. ターミナルからPostgreSQL のデータベースに接続
    ```
    psql training -U trainee
    ```
11. members テーブルを作り、そこにデータを入れる
    ```sql
    CREATE TABLE members (id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY, name VARCHAR(50) NOT NULL, joined_on date);
    ```
12. psqlの中で、3人のデータを入れる
    ```sql
    INSERT INTO members (name, joined_on) VALUES
      ('太郎', '2026-04-01'),
      ('花子', '2026-05-10'),
      ('次郎', '2026-06-15');
    ```

# 動作確認の方法
- ` npm run hello -- name ` で、ターミナルに「こんにちは、nameさん」と表示される
- 名前を入力しないと、「名前を指定してください」と表示される
- ` PORT=〇〇 npm run server ` で、指定したポートでサーバーが起動し、指定なしで3000で起動する
- データベース接続後、` \dt ` で保存済みのデータが確認できる
- ` select * from members; ` で追加したデータが確認できる