## Go Reader とは？
Go Reader とは、LLMと一緒にGoのコードを読むためのツールです。

:::note alert BuiltinでないGoのVSCode拡張や別のバージョンのGo-Readerとは共存できません。 Linux Readerを使うときは、BuiltinでないGoのVSCode拡張や別のバージョンのGo-Readerはdisableにしてください。 :::

#### [できること]
- 人がコードを読まずともLLMが関数探索してくれる
- 前に進んだ関数経路に戻れる
- 調べている関数経路のバグをLLMが見つけてくれる
- 調べている関数をLLMが図にしてくれる
- 調べた関数経路をLLMがレポートにしてくれる
- 調べた関数経路をJSONにしてインポート・エクスポートできる

#### [効果]
- Goコードをランダムウォークなしに読み進められる
- 土地勘がないと10分以上かかる数百行、数千行の関数のコードリーディングを、LLMが1分で終わらせてくれる
- Goコードのバグを見つけられる機能がある
- 頭にいれるだけで暗黙知になりがちな関数経路や関数の説明をLLMがしてくれる

#### [できないこと/人の作業]
- エントリーポイントの把握
- LLMによる関数自動探索（人が判断した方が正確）
- コードベースを分割せず一括でLLMに調べさせること

## 利用方法

1. goplsの準備

```
brew install gopls
```

2. vscode のインストール

vscode 1.100.0以上のものをインストールしてください

3. GoReader のインストール

vs code で [download](https://marketplace.visualstudio.com/items?itemName=coffeecupjapan.go-reader-ja&ssr=false#overview) してください。

https://marketplace.visualstudio.com/items?itemName=coffeecupjapan.go-reader-ja&ssr=false#overview 

4. VS拡張機能を開く

ダウンロードができたら、「コマンドパレットを開き（Command + Shift + P）」、「Open Go Reader Tab」を入力して、右側にタブが出てきたら成功です

5. 設定の入力
goplsのパス、LLM（OpenAI・Claude・Plamo・Gemini）を入力

6. チャット画面で探索を開始
最初に、「探索を開始するファイルパス」「探索を開始する関数」「探索の目的」を入力すれば、探索を開始できます。

7. 探索を制御する

探索を開始すると、LLMが現在の関数の中から重要な関数を推薦してくれます。なのであなたはその中から重要そうな次に探索したい関数を選びます。このプロセスはあなたがいいと思うまで続け、探索を続けます。
