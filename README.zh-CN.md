[![Page BigBang Skill](docs/overview/cn.png)](https://woshidawenxi.github.io/PageBigBang-Skill/guide-cn.html)

[English guide](https://woshidawenxi.github.io/PageBigBang-Skill/) · [中文说明页](https://woshidawenxi.github.io/PageBigBang-Skill/guide-cn.html) · [中文 README](README.zh-CN.md)

## 工作原理

先把周报里的结论拖到首屏，再双击改标题。遇到需要 Agent 帮忙的地方，就在对应图表上写备注、贴截图。几处改完，一次复制到对话框，每条意见都带着自己的源码位置。

[![把结论卡拖到图表前](docs/overview/live/zh-01-wide.png)](docs/overview/live/zh-01-wide.png) | [![二次炸开，双击改标题](docs/overview/live/zh-02-wide.png)](docs/overview/live/zh-02-wide.png)
:---: | :---:
[![把意见和截图贴在图表上](docs/overview/live/zh-03-wide.png)](docs/overview/live/zh-03-wide.png) | [![把两块的备注复制成一份修改指令](docs/overview/live/zh-04-wide.png)](docs/overview/live/zh-04-wide.png)

## 安装与启用

解压一个语言包，把其中的 `pagebigbang` 文件夹放入宿主支持的 skills 目录。语言包决定控件和 Skill 说明的语言，报告正文保留原语言。加载 Skill 的 Agent 在交付可阅读的 HTML 时默认接入。已打开的任意第三方网页不会因安装 Skill 自动出现按钮。

静态文件可以直接使用随包脚本。下面的命令生成同目录可编辑页面，原件保留。

```sh
python pagebigbang/scripts/attach.py report.html -o report.editable.html
```

需要从保存按钮直接提交给本机已登录的 Codex CLI 时，加上 `--agent`。本地服务生成的看板应在最终 HTML 响应中接入，打开实际首页及交付链接验证。配对文件只在本机使用。

## 从阅读到交付意见

| 想做什么 | 如何操作 |
| --- | --- |
| 移动整块 | 点一次 BigBang，在卡片内按住并上下拖动。同组相邻卡片会滑动补位。说明和更新时间应跟对应卡片一起移动。 |
| 调整块内内容 | 点「再炸一层」，全页进入块内编辑。拖动同组组件排序，双击文字编辑。 |
| 切开一块 | 第二层点「切一刀」，移到两段内容的分界，确认蓝线位置后点击。Esc 取消预览。切开后在整卡层按 Ctrl+Z 或 ⌘Z 可撤销，文本框保留原生撤销。 |
| 让模型改一处或多处 | 选卡片，点右上角评论图标，写意见并直接粘贴截图。可先批注多个块。 |
| 保留编辑 | 点「保存」返回阅读。在同一浏览器、地址和源版本下刷新可恢复。若已接入本地 Agent，有批注时一次提交；未连接时仍可保存。 |
| 把意见带进聊天 | 点「去粘贴修改指令」复制整批 JSON，再到目标对话框粘贴发送。包含手工操作、块位置、当前源码、评论与截图路径。 |

浏览器保存不下载文件，也不改写服务器或磁盘原件。清理站点数据、更换浏览器或更新页面源版本都会影响恢复。实时看板的数字可继续刷新，排序应作用在稳定容器上。无法映射到源码的动态内容和 Canvas 内部图元不支持逐项编辑。

## 演示和外发

投屏时选「演示模式 · Esc 返回」隐藏编辑控件，按 Esc 恢复。要把文件发给别人，选「导出无按钮 HTML」。导出的副本保留已经应用的改动，移除编辑器与批注。如果报告使用相对路径的图片或样式表，交付时保留它们的目录结构。

## 项目入口

- `pagebigbang/` 为当前可移植 Skill，包含附加脚本、源码定位、浏览器编辑器和可选的本地 Agent 接收器。
- `docs/index.html` 为当前产品方案及交互说明；`build_release.py` 构建中英文包。
- `app.py` 与 `editor.html` 为早期独立编辑器，保留用于对照。其文件下载和返回包导入流程与当前 Skill 分开维护。

本版本采用 [PolyForm Noncommercial 1.0.0](LICENSE)，仅限非商业使用。

点击「完成备注」时，本机截图服务将原图保存到用户 Documents/PageBigBang/Screenshots。复制指令只引用本机绝对路径；同机 Agent 需要有读取权限，远程聊天需另附图片。
