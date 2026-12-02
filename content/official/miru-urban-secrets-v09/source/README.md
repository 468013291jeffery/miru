# MIRU 都市隐秘关系系列 v0.9

**六语言章节覆盖交付包（非上线验收版）**

三部作品分别位于 `office/`、`friday/`、`ex/`。每部16章48场，简中、繁中、英语、西语、日语、韩语各一份正文，共18份864场。新增第三部日语和三部韩语为按原剧情及机器旗标进行的四句核心场景改编稿，非逐句忠实翻译；不得将覆盖率等同于翻译精度或发布质量。

## 导入文件
- `story_card.json`、`home_localized.json`：作品卡与首页六语言；首页英语键为 `en`，正文英语为 `en-US`。
- `script.<locale>.md`：播放器正文；其他文件不应直接播放。
- `characters.json`、`bible.md`、`chapters.json`、`branches.json`：幕后人物、故事与旗标。
- `agent_config.json`、`ending_routes.json`、`contact_routes.json`、`companionship.json`：角色与剧情总控、结局、拒绝路线方案及主线后陪伴。结局旁白已直接写入第16章；不要重复播出同一段结局。
- `scene_assets.json`、`audio_and_games.json`：144场生图提示词、音效特效、音乐配置、18个小游戏设计。
- `cover_and_video.json`、`video_10s.md`：封面提示词和独立10秒宣传视频脚本，中文说明英文对白。
- `qa.md`：各作品历史与最新验收。`validation_v09.json` 是本次最新静态验证。`history/` 为旧报告，不应作为最新状态。

## 发布前仍需完成
1. 第三部日语及全部韩语逐句等价性审校；所有语言的母语润色，西语地区用语调整。
2. 144场逐场拒绝路线的替代正文与多结局独立演出场景（已有分支后果与设计，未完整编码）。
3. 真实播放器导入测试：语种及说话人映射、标签识别、分支、DONE防卡死、结局条件、游戏接口。
4. 正式人物参考图、封面、场景图、BGM、音效、视频实际生成/授权/验收。当前仅文字素材。

没有上传到 MIRU、GitHub 或正式发布。
