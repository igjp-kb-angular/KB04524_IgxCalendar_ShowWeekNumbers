# [Ignite UI for Angular 10.2 新機能] IgxCalendarとIgxDatePickerで週番号を表示する。

IgxCalendar と IgxDatePicker で、週番号を表示するサンプルです。
Ignite UI for Angular 10.2 で、IgxCalendar と IgxDatePicker に `showWeekNumbers` 入力が追加されました。
この入力を `true` にすると、カレンダーの左端に週番号の列が表示されます。

詳しい解説は、KB 記事「[[Ignite UI for Angular 10.2 新機能] IgxCalendarとIgxDatePickerで週番号を表示する。](https://kb.jp.infragistics.com/?p=4524)」を参照してください。

## ポイント

- [src/app/home/home.html](src/app/home/home.html): `igx-calendar` と `igx-date-picker` の両方に、`[showWeekNumbers]="true"` を指定しています。
- [src/app/home/home.ts](src/app/home/home.ts): IgxCalendarComponent と IgxDatePickerComponent をインポートしています。

## 実行方法

Node.js と npm が必要です。以下のコマンドで実行できます。

```powershell
npm ci
npm run dev
```

## ライセンス

このリポジトリは Unlicense で公開されています。詳細は [LICENSE](LICENSE) を参照してください。
