# dsh-huadongbianzuqi

![SC](https://raw.githubusercontent.com/ZASENJC/dsh-huadongbianzuqi/refs/heads/main/screenshot.png)

一个不太严肃、但可以正常工作的 [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness) 前端插件。

它接管输入框中的模型选择控件，将模型的 Effort 选项替换为带连续人像旋钮、机械导轨和刻度盘的滑块。

| 模型实际 Effort 顺序 | 前端显示 |
|---|---|
| 第 1 档 | 小难梁 |
| 第 2 档 | 牢梁 |
| 第 3 档 | 梁子 |
| 第 4 档 | 梁圣 |
| 第 5 档 | 梁祖 |

显示映射只存在于浏览器界面。五档模型会完整显示“小难梁、牢梁、梁子、梁圣、梁祖”；档位较少时，插件会按模型声明的能力顺序在这五个状态中均匀取值。滑杆使用 `0.00` 到 `30.00` 的连续坐标实时预览人物帧；操作结束时，插件会选择最近的真实 Effort，并将其原始 ID 交回 `session.selectModel`。它不会把连续小数或这些状态名称写入实际模型请求。

## 功能

- 内嵌 241 张连续 WebP 人像帧，滑杆精度为 `0.01`。
- 推理档位内框随滑动强度连续过渡到黑金暗色，金色光晕跟随头像位置移动。
- 推理档位内框与弹窗统一使用 `22px` 圆角；头像保留宽松拖动热区，并在滑轨两端留出边距。
- 支持鼠标拖动、触控、轨道点击和键盘方向键，拖动期间连续预览，松开后自动吸附到最近模式点并提交一次合法 Effort。
- 根据每个模型的 `reasoning.efforts` 动态生成状态刻度，不假设所有模型都有相同数量的档位。
- 保留模型选择、加载状态和错误提示。
- 鼠标移入模型栏时，模型列表会带动画在主弹窗右侧自动展开，不会撑高推理档位窗口。
- 复用 Harness 内置 `modelDirectories` 服务，不自行实现模型调用。
- 通过 `conversation.input.model` 插槽覆盖内置控件，卸载后自动恢复。
- 将全部人物帧构建为内嵌 data URL，不依赖额外的静态资源服务。

## 安装

以下方式都不需要 clone 仓库。

### 从 GitHub Release 安装（推荐）

从 [Releases](https://github.com/ZASENJC/dsh-huadongbianzuqi/releases) 下载对应版本的预构建 tarball，然后直接安装到 Web profile：

```sh
dsh plugin --profile web add https://github.com/ZASENJC/dsh-huadongbianzuqi/releases/download/v0.2.0/dsh-huadong-bianzuqi-0.2.0.tgz
dsh --profile web
```

预构建 tarball 已包含 `lib/client.js`，安装时不需要 Bun，也不执行源码构建脚本。发布新版本后，请将命令中的版本号替换为目标 Release 版本。

### 直接从 GitHub tag 安装

也可以让 pnpm 直接下载指定 Git tag 的源码：

```sh
dsh plugin --profile web add github:ZASENJC/dsh-huadongbianzuqi#v0.2.0
```

Git 安装需要执行本项目的 `prepare` 脚本来生成 `lib/`，因此 pnpm 10 及以上版本可能拒绝首次构建。按照终端提示，在该 profile 的 `pnpm-workspace.yaml` 中批准构建：

```yaml
allowBuilds:
  dsh-huadong-bianzuqi: true
```

然后重新执行安装命令。批准构建意味着允许本项目的 Bun 脚本在本机运行；请固定可信的 tag 或 commit，不要安装未经审阅的移动分支。

安装完成后启动或重启 Harness，并刷新浏览器页面：

```sh
dsh --profile web
```

卸载：

```sh
dsh plugin --profile web remove dsh-huadong-bianzuqi
```

## 从源码构建

需要 [Bun](https://bun.sh/) 1.3.14 或更高版本：

```sh
bun run check
```

该命令运行单元测试并生成 `lib/index.js` 与 `lib/client.js`。创建发布 tarball：

```sh
bun pm pack
```

## 兼容性

- 同时识别 DeepSeek Harness 使用的 `off` 与其他模型目录可能提供的 `none`，二者都只显示为“牢梁”。
- 未识别的 Effort ID 仍可使用，并显示适配器提供的原始名称。
- 当前插件针对提供 `conversation.input.model` 和 `modelDirectories` 的 DeepSeek Harness Web profile。
- 本项目使用 Bun 构建，但运行时由 DeepSeek Harness Web Client 加载。

## 玩笑项目与图像声明

**这是一个玩笑项目。** 名称、档位称呼和视觉设计用于幽默表达，不代表图片中人物、DeepSeek 或任何其他个人与组织对本项目的认可、参与或背书。

连续人像帧参考并转换自 [liang-intensity-calibrator](https://github.com/Abyss-Seeker/liang-intensity-calibrator) 的 241 帧演进素材。项目维护者不拥有随仓库提供之人像素材中人物的肖像权，也不通过本仓库授予任何与肖像、姓名、身份、公开权、隐私权、商标、版权或其他第三方权利有关的许可。MIT-0 仅适用于项目维护者有权许可的代码与材料，不会覆盖或取代第三方对图像及其所描绘人物享有的权利。

项目内的人像素材用于本项目的趣味化演示。复用或二次发布前，请确认你拥有相关肖像与素材的使用权。

如果你计划公开传播、商业使用、再分发或制作衍生版本，请自行确认所在司法辖区的适用法律、素材来源及所需授权。如果你是相关权利人并希望移除素材，请通过 [GitHub Issues](https://github.com/ZASENJC/dsh-huadongbianzuqi/issues) 联系维护者。

## 协作者

- [神龟](https://github.com/zjl88858)：项目维护者。
- **GPT-5.6 Sol**：实现协作者，参与代码、视觉样式、测试与发布文档制作。
- **Muse Spark 1.2**：代码审阅者。

AI 协作者名称用于说明其参与角色，不表示其拥有独立 GitHub 账号、提交身份或项目所有权。

## 许可证

项目代码采用 [MIT No Attribution（MIT-0）](./LICENSE) 许可证。第三方图像及肖像相关权利不包含在该许可中，详见上方声明。

## 项目地址

<https://github.com/ZASENJC/dsh-huadongbianzuqi>
