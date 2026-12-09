# wheel-spinner — Claude 八輻輪思考圖示 / Eight-spoke wheel spinner

Claude Code 桌面版的 mod：Claude 思考時那個轉圈圈，換成一個八輻輪，轉 45 度、停一下、再轉 45 度，8 格轉一圈。

A Claude Code mod for the desktop app: while Claude is working, the spinning circle is replaced by an eight-spoke wheel that turns in 45° steps, pausing after each one, eight steps to a full turn.

![demo](docs/demo.gif)

實際錄影 / Screen recording: [docs/demo.mp4](docs/demo.mp4)

## 說明 / Notes

- 只換桌面版；終端機版維持原本的 spinner。
- 換掉的是轉圈圖示本身；桌面版自己畫的 token 數和「思考中」字樣照常顯示（見上方錄影）。
- 顏色固定為 `#D97757`，深淺底都看得到。節奏、大小、顏色是 `hooks/register.tsx` 開頭的常數（`STEP_SECONDS`、`MOVE_SHARE`、`SIZE`、`COLOR`）。

- Desktop only; the terminal keeps its own spinner.
- Only the spinning icon is replaced; the token count and status the desktop app draws beside it still show (see the recording above).
- The color is fixed at `#D97757`, readable on light and dark backgrounds. Speed, size and color are constants at the top of `hooks/register.tsx`.

![wheel on light and dark backgrounds](docs/preview.png)

## 安裝 / Install

在 Claude Code 終端機的提示列輸入 / At the prompt of a Claude Code terminal session:

```
/plugin install wheel-spinner --marketplace zirinandzennos/claude-wheel-spinner
```

接著按 `y` 加入 marketplace，再選安裝範圍（預設 user）。/ Then answer `y` to add the marketplace and pick a scope.

從 shell / From a shell:

```
claude plugin install wheel-spinner --marketplace zirinandzennos/claude-wheel-spinner
```

桌面版 / Desktop app：點提示框旁的 **+** → **Plugins** → **Add marketplace**，輸入 `zirinandzennos/claude-wheel-spinner`，再 **Add plugin**。

## 授權 / License

MIT
