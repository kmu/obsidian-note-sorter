export type Locale = "en" | "ja";

const en = {
  "cmd.sortCurrent": "Move current note to a folder",
  "cmd.openTriage": "Open triage view",
  "tools.newTitle": "New folder",
  "tools.newPlaceholder": "Folder name, e.g. Projects/2025",
  "tools.newInvalid": "That name is already used or has a character Obsidian does not allow.",
  "tools.moveHere": "Move the {count} selected notes into it",
  "tools.create": "Create",
  "tools.deleteTitle": "Delete a folder",
  "tools.onlyEmpty": "Only empty folders are listed. The folder goes to the trash.",
  "tools.noneEmpty": "There are no empty folders.",
  "tools.confirmTitle": "Delete \"{folder}\"?",
  "tools.confirmBody": "The empty folder is moved to the trash, following your Obsidian setting.",
  "tools.cancel": "Cancel",
  "tools.delete": "Delete",
  "tools.notEmpty": "\"{folder}\" is no longer empty; nothing was deleted.",
  "tools.deleted": "Deleted \"{folder}\".",
  "tools.deleteFailed": "Could not delete: {message}",
  "tools.newBtn": "New folder",
  "tools.deleteBtn": "Delete folder",
  "cmd.newFolder": "Create a folder",
  "cmd.deleteFolder": "Delete an empty folder",
  "cmd.undoLast": "Undo the last move",
  "notice.nothingToUndo": "Nothing to undo.",

  "modal.placeholder": "Type a folder name…",
  "modal.create": "Create folder “{folder}” and move",
  "modal.empty": "No matching folder",
  "modal.root": "(vault root)",

  "notice.moved": "Moved {count} to {folder}",
  "notice.undo": "Undo",
  "notice.undone": "Moved back",
  "notice.undoFailed": "Could not move everything back: {message}",
  "notice.skipped": "Skipped {count} (same name exists there): {names}",
  "notice.failed": "Could not move {count}: {names}",
  "notice.noNote": "Open a note first",
  "notice.folderGone": "The folder “{folder}” no longer exists",

  "triage.title": "Triage",
  "triage.source": "Folder: {folder}",
  "triage.change": "Change",
  "triage.selectAll": "Select all",
  "triage.selectNone": "Select none",
  "triage.selected": "{count} selected",
  "triage.more": "More…",
  "triage.empty": "No notes in this folder.",
  "triage.pickFolder": "Choose the folder to sort",

  "settings.candidateCount": "Number of suggestions",
  "settings.candidateCountDesc": "How many folders to suggest (3 to 20).",
  "settings.exclude": "Folders to leave out",
  "settings.excludeDesc": "One folder per line. These and their subfolders are never suggested.",
  "settings.inbox": "Folder to sort",
  "settings.inboxDesc": "Used by the triage view. Leave empty to use the folder of the open note.",
  "settings.moveNotice": "Show a notice after moving",
  "settings.moveNoticeDesc": "Turn off if it gets in the way, on a phone for example. Undo is then the command \"Undo the last move\". Skipped and failed moves are still reported.",
};

const ja: Record<keyof typeof en, string> = {
  "cmd.sortCurrent": "開いているノートをフォルダへ移動",
  "cmd.openTriage": "仕分けビューを開く",
  "tools.newTitle": "新しいフォルダ",
  "tools.newPlaceholder": "フォルダ名（例: Projects/2025）",
  "tools.newInvalid": "その名前はすでに使われているか、Obsidian で使えない文字を含んでいます。",
  "tools.moveHere": "選択中の {count} 件をそこへ移す",
  "tools.create": "作成",
  "tools.deleteTitle": "フォルダを削除",
  "tools.onlyEmpty": "空のフォルダだけを表示しています。フォルダはごみ箱に移ります。",
  "tools.noneEmpty": "空のフォルダはありません。",
  "tools.confirmTitle": "「{folder}」を削除しますか？",
  "tools.confirmBody": "空のフォルダを、Obsidian の設定に従ってごみ箱へ移します。",
  "tools.cancel": "キャンセル",
  "tools.delete": "削除",
  "tools.notEmpty": "「{folder}」は空ではなくなったため、何も削除していません。",
  "tools.deleted": "「{folder}」を削除しました。",
  "tools.deleteFailed": "削除できませんでした: {message}",
  "tools.newBtn": "新規フォルダ",
  "tools.deleteBtn": "フォルダを削除",
  "cmd.newFolder": "フォルダを作成",
  "cmd.deleteFolder": "空のフォルダを削除",
  "cmd.undoLast": "直前の移動を取り消す",
  "notice.nothingToUndo": "取り消せる移動がありません。",

  "modal.placeholder": "フォルダ名を入力…",
  "modal.create": "フォルダ「{folder}」を作って移動",
  "modal.empty": "一致するフォルダがありません",
  "modal.root": "（保管庫のルート）",

  "notice.moved": "{count} 件を {folder} に移動しました",
  "notice.undo": "元に戻す",
  "notice.undone": "元の場所に戻しました",
  "notice.undoFailed": "すべては戻せませんでした: {message}",
  "notice.skipped": "{count} 件は移動先に同じ名前があるため移していません: {names}",
  "notice.failed": "{count} 件を移動できませんでした: {names}",
  "notice.noNote": "先にノートを開いてください",
  "notice.folderGone": "フォルダ「{folder}」はもうありません",

  "triage.title": "仕分け",
  "triage.source": "フォルダ: {folder}",
  "triage.change": "変更",
  "triage.selectAll": "すべて選択",
  "triage.selectNone": "選択を解除",
  "triage.selected": "{count} 件を選択中",
  "triage.more": "ほかのフォルダ…",
  "triage.empty": "このフォルダにはノートがありません。",
  "triage.pickFolder": "仕分けるフォルダを選んでください",

  "settings.candidateCount": "候補の数",
  "settings.candidateCountDesc": "提案するフォルダの数（3〜20）。",
  "settings.exclude": "候補から外すフォルダ",
  "settings.excludeDesc": "1行に1フォルダ。ここに書いたフォルダとその中のフォルダは、提案しません。",
  "settings.inbox": "仕分けるフォルダ",
  "settings.inboxDesc": "仕分けビューで使います。空にすると、開いているノートのフォルダを使います。",
  "settings.moveNotice": "移動後に通知を表示する",
  "settings.moveNoticeDesc": "スマホなどで邪魔なときはオフにします。取り消しは、コマンド「直前の移動を取り消す」で行います。移せなかったノートの通知は、オフでも表示します。",
};

export type MessageKey = keyof typeof en;
export const MESSAGES: Record<Locale, Record<MessageKey, string>> = { en, ja };

/** Obsidian's language code ("ja", "en", "zh-TW" …) to a language we have text for. */
export function pickLocale(language: string | null | undefined): Locale {
  return /^ja(\b|-|_|$)/i.test(language ?? "") ? "ja" : "en";
}

export function translate(locale: Locale, key: MessageKey, params: Record<string, string | number> = {}): string {
  return MESSAGES[locale][key].replace(/\{(\w+)\}/g, (whole, name: string) => (name in params ? String(params[name]) : whole));
}
