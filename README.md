# dsh-task-completion-alert

[![GitHub Repository](https://img.shields.io/badge/GitHub-dsh--task--completion--alert-181717?logo=github)](https://github.com/liucaimao2026/dsh-task-completion-alert)

为 DeepSeek Harness（DSH）提供任务完成提示：当对话任务真正结束后，播放用户自定义的循环音频，并显示必须确认的完成弹窗。只有点击“确认并关闭音乐”后，提示音才会停止。

这是一个面向 DSH Web 的第三方插件，音频文件只保存在当前浏览器的 IndexedDB 中，不会上传到 DSH Host 或远程服务器。

## 设计初衷

本插件的设计初衷很简单：让你在 AI 工作的时候充分偷懒、放心休息。

AI 负责长时间思考、写代码和执行任务，你可以暂时离开屏幕去喝杯咖啡、休息一下，甚至直接睡一会儿。任务完成后，插件会播放你设置的音乐并弹出提示框，把你叫回来处理结果。

简单来说：让 AI 工作，让你休息；任务完成，音乐叫你回来。

## 界面预览

点击下面的截图可以打开原图：

[![完成提示设置页](https://img.remit.ee/api/file/BQACAgUAAyEGAASHRsPbAAEZah5qhISwFsw_q2oGn22uNPe94KFNNwACFjMAArakIVT18jYYIiKeSD0E.png)](https://img.remit.ee/api/file/BQACAgUAAyEGAASHRsPbAAEZah5qhISwFsw_q2oGn22uNPe94KFNNwACFjMAArakIVT18jYYIiKeSD0E.png)

[![任务完成弹窗与自定义音频播放器](https://img.remit.ee/api/file/BQACAgUAAyEGAASHRsPbAAEZaiBqhITIIv8MnMwJUwRp2QGcfaY-6wACGDMAArakIVSF5f8XOTwfiT0E.png)](https://img.remit.ee/api/file/BQACAgUAAyEGAASHRsPbAAEZaiBqhITIIv8MnMwJUwRp2QGcfaY-6wACGDMAArakIVSF5f8XOTwfiT0E.png)

## 功能

- 在对话顶部增加“完成提示”Tab
- 导入、替换和删除自定义音频文件
- 使用自定义播放按钮和进度条试听音频
- 支持音量调节
- 支持“工作中 / 休息中”模式
- 工作中保持静默，休息中在任务完成后循环播放
- 显示必须点击确认的完成弹窗
- 多个会话连续完成时按顺序排队提示
- 优先显示会话标题，标题不可用时显示 Session 标识
- 音频、模式和音量设置在浏览器刷新后保留
- 中文和英文界面

## 环境要求

- DeepSeek Harness 0.1.0-rc.6 或兼容版本
- dsh web 可以正常启动
- dsh plugin 命令可用
- 当前插件面向 web profile
- 浏览器允许当前 DSH 页面播放音频

~~~powershell
dsh --version
dsh web
~~~

## 安装

### 从 GitHub 安装

从 GitHub 仓库安装：

~~~powershell
dsh plugin --profile web add github:liucaimao2026/dsh-task-completion-alert
~~~

指定版本：

~~~powershell
dsh plugin --profile web add github:liucaimao2026/dsh-task-completion-alert#v0.1.0
~~~

### 从 npm 安装

如果插件后续发布到 npm：

~~~powershell
dsh plugin --profile web add dsh-task-completion-alert@latest
~~~

### 本地 link 安装

Windows PowerShell：

~~~powershell
dsh plugin --profile web add link:"D:\\path\\to\\dsh-task-completion-alert"
~~~

Linux/macOS：

~~~bash
dsh plugin --profile web add link:/path/to/dsh-task-completion-alert
~~~

link: 会直接指向本地源码目录。修改 Client 代码后刷新浏览器即可重新加载新版 bundle；修改 Host 或 profile 配置后需要重启 dsh web。

### 安装后重启

安装成功后重启现有 DSH Web 进程，再刷新浏览器：

~~~powershell
dsh web
~~~

检查插件是否进入 web profile：

~~~powershell
dsh --profile web --dump-config | Select-String completion-alert
~~~

正常输出包含：

~~~yaml
- id: completion-alert
  name: dsh-task-completion-alert
~~~

## 首次配置

1. 打开任意 DSH 对话
2. 点击顶部的“完成提示”Tab
3. 点击“导入音频”，选择 mp3、wav、ogg、m4a、aac、flac 或浏览器支持的其他音频格式
4. 点击自定义播放器的播放按钮，确认音频可以正常播放
5. 切换到“休息中”
6. 确认“启用完成提示”已勾选
7. 调整音量
8. 点击“测试完成提示”确认弹窗显示正常
9. 关闭测试弹窗，再开始一个新的对话任务

默认模式是“工作中”，插件安装后不会直接打扰正在工作的用户。

## 工作中 / 休息中

### 工作中

- 任务完成后不播放音乐
- 不显示完成弹窗
- 音频和其他设置继续保留

### 休息中

- 任务从运行变为完成后开始提示
- 音频循环播放
- 完成弹窗持续打开
- 只有点击“确认并关闭音乐”后才会停止提示

插件只监听加载之后发生的“运行 → 完成”状态变化。已经完成的旧任务不会在切换模式后重新触发提示。

## 浏览器自动播放限制

浏览器通常会阻止没有用户手势触发的自动播放。首次使用时，请先点击自定义播放器的播放按钮，或者点击“测试完成提示”完成一次用户手势授权。

如果浏览器仍然阻止播放：

1. 确认页面没有被浏览器静音
2. 点击自定义播放器播放按钮试听
3. 确认模式为“休息中”
4. 确认“启用完成提示”已勾选
5. 再启动一个新的任务测试

即使浏览器阻止了音频，完成弹窗仍然应该出现；弹窗中会显示自动播放受阻提示。

## 音频和隐私

音频文件使用浏览器 IndexedDB 保存：

- 不会发送给 DSH Host
- 不会上传到插件作者的服务器
- 不会写入 DSH 的 settings.yaml
- 只对当前浏览器来源可见
- 点击“移除音频”后删除本地音频

清理浏览器站点数据也会删除音频、模式和音量设置。

## 任务完成判定

插件监听 DSH Web 的会话状态：

~~~text
运行中 → 已完成
~~~

只有检测到这个状态边沿，并且当前处于“休息中”且总开关开启时，才会加入完成提示队列。

多个会话连续完成时，后续提示会等待前一个提示被确认后再播放。

## 更新插件

GitHub 或 npm 安装方式：

~~~powershell
dsh plugin --profile web update dsh-task-completion-alert
~~~

更新后重启 dsh web 并刷新浏览器。

本地 link 安装不需要重复安装。修改源码后刷新浏览器；修改 Host 入口、profile patch 或插件清单后重启 dsh web。

## 卸载

~~~powershell
dsh plugin --profile web rm dsh-task-completion-alert
~~~

卸载后重启 dsh web 并刷新浏览器。

卸载不会影响 DSH 会话记录，也不会自动删除浏览器站点数据中的音频。完全清理前，请在“完成提示”Tab 点击“移除音频”，或清理当前 DSH 站点数据。

## 常见问题

### 顶部没有“完成提示”Tab

1. 确认安装命令执行成功
2. 使用 dsh --profile web --dump-config 检查 completion-alert
3. 重启 dsh web
4. 强制刷新浏览器：Ctrl + F5
5. 确认当前使用的是 web profile

### 完成任务后没有弹窗

1. 确认模式是“休息中”
2. 确认“启用完成提示”已开启
3. 确认任务是在插件加载后新启动的
4. 确认任务经历了“运行中 → 已完成”
5. 点击“测试完成提示”确认插件界面和弹窗正常

### 弹窗出现但没有声音

1. 点击自定义播放器播放按钮
2. 检查浏览器标签页、系统和浏览器音量
3. 检查音频文件是否仍然存在
4. 查看弹窗内是否提示自动播放受阻

### 弹窗里的会话名称不正确

插件优先显示 DSH 的会话标题。标题暂时不可用时显示短 Session 标识。重新启动一个任务后，新的完成事件会使用最新会话信息。

### 修改本地源码后页面没有变化

Client bundle 修改需要刷新浏览器；仍未变化时执行 Ctrl + F5。修改 Host 入口或 profile 配置后还需要重启 dsh web。

## 开发

~~~powershell
pnpm install
pnpm test
node --check lib/index.js
node --check lib/core.js
node --check lib/client.js
~~~

项目结构：

~~~text
lib/index.js       Host 空入口和插件声明
lib/core.js        纯函数与配置规范化逻辑
lib/client.js      DSH Web Client bundle
cordis.patch.yml  web profile Loader 挂载
test/              单元测试
~~~

## 贡献

欢迎提交 Issue 和 Pull Request。建议提交前确认：

- pnpm test 通过
- 音频数据不跨越浏览器和 Host 边界
- 不绕过用户确认直接停止或隐藏完成提示
- 不把自动播放失败当作任务完成失败
- 同时检查桌面和移动端布局

## License

MIT

