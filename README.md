# 知屿

面向产品经理的离线学习工具。今日、知识库、实战、我的四个入口共用本机学习记录。初始知识库为空，可直接使用 SQL、指标计算和策略模拟。

## 本地运行

使用 Node.js 22，执行 npm ci、npm run build、npm start，打开 http://127.0.0.1:5173/ 。使用 npx playwright install chromium 后执行 npm test。也可用 CHROME 环境变量指定本机 Chrome 路径。

## 内容边界

正式包位于 www/cards.json。当前版本 0，卡片数为 0。待审文件放在仓库外。测试仅用占位字符串。学习进度保存在设备上，换设备前请导出记录并单独保留知识包。

知识包采用递增整数 version 与 cards 数组。字段见 tests/fixture.json，level 可选 L1、L2、L3。prerequisites 和 related 仅引用同包的其他 ID。标签、场景和工具可通过 tags、scenario、tools 搜索。

## 发布和回滚

网页构建结果位于 dist，部署到 HTTPS 后可通过 Safari 添加到主屏幕。Android 调试包可在配置好 Android SDK 和 JDK 21 后运行 npx cap add android、npx cap sync android，再在 android 目录运行 Gradle 的 assembleDebug 任务。此版本不含自动部署工作流。

在工作区干净时，可执行 git switch -c restore-v1 v1.0.0-source 从空库版本建立恢复分支。撤销单次改动使用 git revert 提交号，保留历史。代码回滚不修改设备上的学习记录。

