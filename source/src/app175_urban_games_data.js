/* Authored optional activities; source indices and category IDs remain unchanged. */
window.URBAN175_GAMES = [
  {
    "id": "office_g01",
    "name": "照片时间线",
    "scene_id": "office_c01s03",
    "mechanic": "sort",
    "items": [
      "收到匿名照片",
      "周六酒会相遇",
      "周一介绍新人"
    ],
    "answer": [
      1,
      2,
      0
    ],
    "input": "拖拽排序/分类或点击选中，依mechanic映射；plan允许所有可行安排",
    "max_attempts": 3,
    "skip_allowed": true,
    "success_feedback": "把私人相遇与入职介绍分开，照片只证明相遇。",
    "failure_feedback": "可重试，也可跳过；不影响主线完成条件。",
    "success_flag": "mg_office_g01_win",
    "skip_flag": "mg_office_g01_skip",
    "state_effect": "optional_game_results only; no forced love or chapter gate",
    "instructions": "将卡片按剧情中发生的先后顺序排列；answer为原items的零起始索引顺序。",
    "l10n": {
      "zh": {
        "name": "照片时间线",
        "items": [
          "收到匿名照片",
          "周六酒会相遇",
          "周一介绍新人"
        ],
        "success": "把私人相遇与入职介绍分开，照片只证明相遇。"
      },
      "en": {
        "name": "Photo timeline",
        "items": [
          "Receive anonymous photo",
          "Saturday reception encounter",
          "Monday newcomer introduction"
        ],
        "success": "Separate the private encounter from the workplace introduction. The photo only proves an encounter."
      },
      "ja": {
        "name": "写真の時系列",
        "items": [
          "匿名の写真を受け取る",
          "土曜のレセプションで会う",
          "月曜に新人を紹介する"
        ],
        "success": "私的な出会いと職場での紹介を分ける。写真が証明するのは会ったことだけ。"
      },
      "ko": {
        "name": "사진 시간선",
        "items": [
          "익명의 사진을 받음",
          "토요일 리셉션에서 만남",
          "월요일 신입 소개"
        ],
        "success": "사적인 만남과 입사 소개를 구분한다. 사진은 만남만 증명한다."
      },
      "es": {
        "name": "Cronología de la foto",
        "items": [
          "Recibir foto anónima",
          "Encuentro en la recepción del sábado",
          "Presentación del nuevo integrante el lunes"
        ],
        "success": "Separa el encuentro privado de la presentación laboral. La foto solo prueba un encuentro."
      }
    }
  },
  {
    "id": "office_g02",
    "name": "署名校对",
    "scene_id": "office_c02s02",
    "mechanic": "match",
    "items": [
      "创意初稿",
      "修改记录",
      "客户认可"
    ],
    "answer": [
      2,
      1,
      0
    ],
    "input": "拖拽排序/分类或点击选中，依mechanic映射；plan允许所有可行安排",
    "max_attempts": 3,
    "skip_allowed": true,
    "success_feedback": "贡献和职位不能混为一谈。",
    "failure_feedback": "可重试，也可跳过；不影响主线完成条件。",
    "success_flag": "mg_office_g02_win",
    "skip_flag": "mg_office_g02_skip",
    "state_effect": "optional_game_results only; no forced love or chapter gate",
    "targets": [
      "沟通节点",
      "参与者",
      "提出者"
    ],
    "instructions": "将左侧卡片拖到对应的右侧卡片；answer[i]为第i张左卡匹配的右卡下标。",
    "l10n": {
      "zh": {
        "name": "署名校对",
        "items": [
          "创意初稿",
          "修改记录",
          "客户认可"
        ],
        "success": "贡献和职位不能混为一谈。",
        "choices": [
          "沟通节点",
          "参与者",
          "提出者"
        ]
      },
      "en": {
        "name": "Credit check",
        "items": [
          "Creative first draft",
          "Revision history",
          "Client approval"
        ],
        "success": "Contribution and job title are different things.",
        "choices": [
          "Communication milestone",
          "Participants",
          "Originator"
        ]
      },
      "ja": {
        "name": "クレジット確認",
        "items": [
          "企画の初稿",
          "修正履歴",
          "顧客の承認"
        ],
        "success": "貢献と役職は同じではない。",
        "choices": [
          "連絡の節目",
          "参加者",
          "発案者"
        ]
      },
      "ko": {
        "name": "기여자 확인",
        "items": [
          "기획 초안",
          "수정 기록",
          "고객의 인정"
        ],
        "success": "기여와 직위는 같은 것이 아니다.",
        "choices": [
          "소통 단계",
          "참여자",
          "제안자"
        ]
      },
      "es": {
        "name": "Revisar la autoría",
        "items": [
          "Primer borrador creativo",
          "Historial de cambios",
          "Aprobación del cliente"
        ],
        "success": "La contribución y el cargo son cosas diferentes.",
        "choices": [
          "Hito de comunicación",
          "Participantes",
          "Autor de la idea"
        ]
      }
    }
  },
  {
    "id": "office_g03",
    "name": "缺失的附件",
    "scene_id": "office_c04s02",
    "mechanic": "fill_gap",
    "items": [
      "第1页",
      "第2页",
      "空位",
      "第4页",
      "第5页"
    ],
    "answer": 1,
    "input": "拖拽排序/分类或点击选中，依mechanic映射；plan允许所有可行安排",
    "max_attempts": 3,
    "skip_allowed": true,
    "success_feedback": "缺少第3页，签字不能证明附件未被换过。",
    "failure_feedback": "可重试，也可跳过；不影响主线完成条件。",
    "success_flag": "mg_office_g03_win",
    "skip_flag": "mg_office_g03_skip",
    "state_effect": "optional_game_results only; no forced love or chapter gate",
    "options": [
      "第0页",
      "第3页",
      "第6页"
    ],
    "instructions": "选择缺失的页码；answer为options中零起始索引。",
    "l10n": {
      "zh": {
        "name": "缺失的附件",
        "items": [
          "第1页",
          "第2页",
          "空位",
          "第4页",
          "第5页"
        ],
        "success": "缺少第3页，签字不能证明附件未被换过。",
        "choices": [
          "第0页",
          "第3页",
          "第6页"
        ]
      },
      "en": {
        "name": "Missing attachment",
        "items": [
          "Page 1",
          "Page 2",
          "Gap",
          "Page 4",
          "Page 5"
        ],
        "success": "Page 3 is missing. A signature cannot prove the attachments were never swapped.",
        "choices": [
          "Page 0",
          "Page 3",
          "Page 6"
        ]
      },
      "ja": {
        "name": "欠けた添付資料",
        "items": [
          "1ページ",
          "2ページ",
          "空欄",
          "4ページ",
          "5ページ"
        ],
        "success": "3ページがない。署名だけでは添付資料の差し替えがなかったとは証明できない。",
        "choices": [
          "0ページ",
          "3ページ",
          "6ページ"
        ]
      },
      "ko": {
        "name": "빠진 첨부 자료",
        "items": [
          "1쪽",
          "2쪽",
          "빈칸",
          "4쪽",
          "5쪽"
        ],
        "success": "3쪽이 빠졌다. 서명만으로 첨부 자료가 바뀌지 않았음을 증명할 수 없다.",
        "choices": [
          "0쪽",
          "3쪽",
          "6쪽"
        ]
      },
      "es": {
        "name": "El anexo que falta",
        "items": [
          "Página 1",
          "Página 2",
          "Hueco",
          "Página 4",
          "Página 5"
        ],
        "success": "Falta la página 3. Una firma no demuestra que no se cambiaran los anexos.",
        "choices": [
          "Página 0",
          "Página 3",
          "Página 6"
        ]
      }
    }
  },
  {
    "id": "office_g04",
    "name": "两份调查记录",
    "scene_id": "office_c07s02",
    "mechanic": "categorize",
    "items": [
      "入职日期",
      "项目评审记录",
      "私人表白内容",
      "无关私密照片"
    ],
    "answer": [
      "work",
      "work",
      "private",
      "private"
    ],
    "input": "拖拽排序/分类或点击选中，依mechanic映射；plan允许所有可行安排",
    "max_attempts": 3,
    "skip_allowed": true,
    "success_feedback": "工作证据与不必要的隐私分开。",
    "failure_feedback": "可重试，也可跳过；不影响主线完成条件。",
    "success_flag": "mg_office_g04_win",
    "skip_flag": "mg_office_g04_skip",
    "state_effect": "optional_game_results only; no forced love or chapter gate",
    "instructions": "将各卡片放入对应分类；answer按原items顺序列出类别ID。",
    "categories": [
      "work",
      "private"
    ],
    "l10n": {
      "zh": {
        "name": "两份调查记录",
        "items": [
          "入职日期",
          "项目评审记录",
          "私人表白内容",
          "无关私密照片"
        ],
        "success": "工作证据与不必要的隐私分开。",
        "choices": [
          "工作",
          "隐私"
        ]
      },
      "en": {
        "name": "Two investigation records",
        "items": [
          "Start date",
          "Project review record",
          "Private confession",
          "Unrelated private photos"
        ],
        "success": "Separate work evidence from unnecessary private information.",
        "choices": [
          "Work",
          "Private"
        ]
      },
      "ja": {
        "name": "二つの調査記録",
        "items": [
          "入社日",
          "企画審査の記録",
          "私的な告白",
          "無関係な私的写真"
        ],
        "success": "仕事の証拠と不要な私生活の情報を分ける。",
        "choices": [
          "仕事",
          "私生活"
        ]
      },
      "ko": {
        "name": "두 조사 기록",
        "items": [
          "입사일",
          "프로젝트 심사 기록",
          "사적인 고백",
          "관련 없는 사적 사진"
        ],
        "success": "업무 증거와 불필요한 사생활 정보를 구분한다.",
        "choices": [
          "업무",
          "사생활"
        ]
      },
      "es": {
        "name": "Dos registros de investigación",
        "items": [
          "Fecha de incorporación",
          "Registro de evaluación del proyecto",
          "Confesión privada",
          "Fotos privadas irrelevantes"
        ],
        "success": "Separa las pruebas laborales de la información privada innecesaria.",
        "choices": [
          "Trabajo",
          "Privado"
        ]
      }
    }
  },
  {
    "id": "office_g05",
    "name": "备份时间戳",
    "scene_id": "office_c10s03",
    "mechanic": "sort",
    "items": [
      "签字文件生成",
      "原稿生成",
      "独立备份核验"
    ],
    "answer": [
      1,
      0,
      2
    ],
    "input": "拖拽排序/分类或点击选中，依mechanic映射；plan允许所有可行安排",
    "max_attempts": 3,
    "skip_allowed": true,
    "success_feedback": "文件顺序可以检验说法，却不能单独证明动机。",
    "failure_feedback": "可重试，也可跳过；不影响主线完成条件。",
    "success_flag": "mg_office_g05_win",
    "skip_flag": "mg_office_g05_skip",
    "state_effect": "optional_game_results only; no forced love or chapter gate",
    "instructions": "将卡片按剧情中发生的先后顺序排列；answer为原items的零起始索引顺序。",
    "l10n": {
      "zh": {
        "name": "备份时间戳",
        "items": [
          "签字文件生成",
          "原稿生成",
          "独立备份核验"
        ],
        "success": "文件顺序可以检验说法，却不能单独证明动机。"
      },
      "en": {
        "name": "Backup timestamps",
        "items": [
          "Signed file created",
          "Original draft created",
          "Independent backup verified"
        ],
        "success": "File order can test a claim, but cannot prove motive on its own."
      },
      "ja": {
        "name": "バックアップの時刻",
        "items": [
          "署名済みファイルの作成",
          "原稿の作成",
          "独立したバックアップの照合"
        ],
        "success": "ファイルの順序は説明を検証できるが、それだけで動機は証明できない。"
      },
      "ko": {
        "name": "백업 타임스탬프",
        "items": [
          "서명 파일 생성",
          "원고 생성",
          "독립 백업 검증"
        ],
        "success": "파일 순서는 주장을 검증하지만 동기를 단독으로 증명하지는 못한다."
      },
      "es": {
        "name": "Marcas de tiempo del respaldo",
        "items": [
          "Creación del archivo firmado",
          "Creación del borrador original",
          "Verificación independiente del respaldo"
        ],
        "success": "El orden de los archivos permite comprobar una versión, pero no prueba el motivo por sí solo."
      }
    }
  },
  {
    "id": "office_g06",
    "name": "原图比对",
    "scene_id": "office_c13s01",
    "mechanic": "select",
    "items": [
      "裁切照片只有两人",
      "原图还有两名宾客",
      "原图由活动摄影师拍摄",
      "照片证明利益交换"
    ],
    "answer": [
      0,
      1,
      2
    ],
    "input": "拖拽排序/分类或点击选中，依mechanic映射；plan允许所有可行安排",
    "max_attempts": 3,
    "skip_allowed": true,
    "success_feedback": "原图提供背景，不代表职场交换。",
    "failure_feedback": "可重试，也可跳过；不影响主线完成条件。",
    "success_flag": "mg_office_g06_win",
    "skip_flag": "mg_office_g06_skip",
    "state_effect": "optional_game_results only; no forced love or chapter gate",
    "instructions": "选择所有符合本场已知事实或明确要求的卡片；answer为零起始索引列表。",
    "l10n": {
      "zh": {
        "name": "原图比对",
        "items": [
          "裁切照片只有两人",
          "原图还有两名宾客",
          "原图由活动摄影师拍摄",
          "照片证明利益交换"
        ],
        "success": "原图提供背景，不代表职场交换。"
      },
      "en": {
        "name": "Compare the original photo",
        "items": [
          "Cropped photo shows only two people",
          "Original includes two other guests",
          "Original taken by event photographer",
          "Photo proves an exchange of favors"
        ],
        "success": "The original adds context; it does not establish workplace favors."
      },
      "ja": {
        "name": "元の写真を比較",
        "items": [
          "切り抜きには二人だけ",
          "元の写真には他に二人の客",
          "イベントの撮影担当が撮影",
          "写真が利益交換を証明"
        ],
        "success": "元の写真は背景を示すが、職場での利益交換を意味しない。"
      },
      "ko": {
        "name": "원본 사진 비교",
        "items": [
          "잘린 사진에는 두 사람뿐",
          "원본에는 다른 손님 두 명도 있음",
          "행사 사진사가 촬영한 원본",
          "사진이 이권 거래를 증명"
        ],
        "success": "원본은 맥락을 제공하며 직장 내 이권 거래를 뜻하지 않는다."
      },
      "es": {
        "name": "Comparar la foto original",
        "items": [
          "La foto recortada muestra solo a dos personas",
          "El original incluye a otros dos invitados",
          "Original tomado por el fotógrafo del evento",
          "La foto prueba un intercambio de favores"
        ],
        "success": "El original aporta contexto; no demuestra favores laborales."
      }
    }
  },
  {
    "id": "friday_g01",
    "name": "今晚属于谁",
    "scene_id": "friday_c01s02",
    "mechanic": "select",
    "items": [
      "已完成交班",
      "必须立刻安排恋爱",
      "可以独自吃饭",
      "可以选择不谈过去"
    ],
    "answer": [
      0,
      2,
      3
    ],
    "input": "拖拽排序/分类或点击选中，依mechanic映射；plan允许所有可行安排",
    "max_attempts": 3,
    "skip_allowed": true,
    "success_feedback": "休息不是必须以社交换取的奖励。",
    "failure_feedback": "可重试，也可跳过；不影响主线完成条件。",
    "success_flag": "mg_friday_g01_win",
    "skip_flag": "mg_friday_g01_skip",
    "state_effect": "optional_game_results only; no forced love or chapter gate",
    "instructions": "选择所有符合本场已知事实或明确要求的卡片；answer为零起始索引列表。",
    "l10n": {
      "zh": {
        "name": "今晚属于谁",
        "items": [
          "已完成交班",
          "必须立刻安排恋爱",
          "可以独自吃饭",
          "可以选择不谈过去"
        ],
        "success": "休息不是必须以社交换取的奖励。"
      },
      "en": {
        "name": "Whose evening is it?",
        "items": [
          "Shift handover complete",
          "Must arrange romance immediately",
          "Can eat alone",
          "Can choose not to discuss the past"
        ],
        "success": "Rest is not a reward that must be earned through socializing."
      },
      "ja": {
        "name": "今夜は誰のもの",
        "items": [
          "引き継ぎは完了",
          "今すぐ恋愛を始める義務",
          "一人で食事してよい",
          "過去を話さなくてもよい"
        ],
        "success": "休息は社交と引き換えに得る報酬ではない。"
      },
      "ko": {
        "name": "오늘 밤은 누구의 것",
        "items": [
          "인수인계 완료",
          "당장 연애를 계획해야 함",
          "혼자 식사해도 됨",
          "과거를 이야기하지 않아도 됨"
        ],
        "success": "휴식은 사교로 얻어야 하는 보상이 아니다."
      },
      "es": {
        "name": "¿De quién es esta noche?",
        "items": [
          "Relevo terminado",
          "Hay que organizar un romance de inmediato",
          "Se puede cenar a solas",
          "Se puede elegir no hablar del pasado"
        ],
        "success": "Descansar no es una recompensa que deba ganarse socializando."
      }
    }
  },
  {
    "id": "friday_g02",
    "name": "救救他的晚餐",
    "scene_id": "friday_c03s01",
    "mechanic": "match",
    "items": [
      "柠檬",
      "面包",
      "焦锅"
    ],
    "answer": [
      2,
      1,
      0
    ],
    "input": "拖拽排序/分类或点击选中，依mechanic映射；plan允许所有可行安排",
    "max_attempts": 3,
    "skip_allowed": true,
    "success_feedback": "做坏一道菜也可以笑着重来。",
    "failure_feedback": "可重试，也可跳过；不影响主线完成条件。",
    "success_flag": "mg_friday_g02_win",
    "skip_flag": "mg_friday_g02_skip",
    "state_effect": "optional_game_results only; no forced love or chapter gate",
    "targets": [
      "关火",
      "佐餐",
      "清爽调味"
    ],
    "instructions": "将左侧卡片拖到对应的右侧卡片；answer[i]为第i张左卡匹配的右卡下标。",
    "l10n": {
      "zh": {
        "name": "救救他的晚餐",
        "items": [
          "柠檬",
          "面包",
          "焦锅"
        ],
        "success": "做坏一道菜也可以笑着重来。",
        "choices": [
          "关火",
          "佐餐",
          "清爽调味"
        ]
      },
      "en": {
        "name": "Save his dinner",
        "items": [
          "Lemon",
          "Bread",
          "Burnt pan"
        ],
        "success": "You can laugh and try again after a dish goes wrong.",
        "choices": [
          "Turn off heat",
          "Serve alongside",
          "Refreshing seasoning"
        ]
      },
      "ja": {
        "name": "彼の夕食を救う",
        "items": [
          "レモン",
          "パン",
          "焦げた鍋"
        ],
        "success": "料理に失敗しても笑ってやり直せる。",
        "choices": [
          "火を止める",
          "付け合わせ",
          "さっぱりした味付け"
        ]
      },
      "ko": {
        "name": "그의 저녁을 구하기",
        "items": [
          "레몬",
          "빵",
          "탄 냄비"
        ],
        "success": "요리를 망쳐도 웃으며 다시 시작할 수 있다.",
        "choices": [
          "불 끄기",
          "곁들임",
          "산뜻한 양념"
        ]
      },
      "es": {
        "name": "Salvar su cena",
        "items": [
          "Limón",
          "Pan",
          "Olla quemada"
        ],
        "success": "Si un plato sale mal, se puede reír y volver a intentarlo.",
        "choices": [
          "Apagar el fuego",
          "Acompañamiento",
          "Sazonar con frescor"
        ]
      }
    }
  },
  {
    "id": "friday_g03",
    "name": "倒计时日历",
    "scene_id": "friday_c05s03",
    "mechanic": "sequence",
    "items": [
      "租约入住日",
      "第8个周五",
      "第4个周五",
      "第1个周五"
    ],
    "answer": [
      3,
      2,
      1,
      0
    ],
    "input": "拖拽排序/分类或点击选中，依mechanic映射；plan允许所有可行安排",
    "max_attempts": 3,
    "skip_allowed": true,
    "success_feedback": "职业期限与约会意愿是不同的日期。",
    "failure_feedback": "可重试，也可跳过；不影响主线完成条件。",
    "success_flag": "mg_friday_g03_win",
    "skip_flag": "mg_friday_g03_skip",
    "state_effect": "optional_game_results only; no forced love or chapter gate",
    "instructions": "将卡片按剧情中发生的先后顺序排列；answer为原items的零起始索引顺序。",
    "l10n": {
      "zh": {
        "name": "倒计时日历",
        "items": [
          "租约入住日",
          "第8个周五",
          "第4个周五",
          "第1个周五"
        ],
        "success": "职业期限与约会意愿是不同的日期。"
      },
      "en": {
        "name": "Countdown calendar",
        "items": [
          "Lease move-in date",
          "Eighth Friday",
          "Fourth Friday",
          "First Friday"
        ],
        "success": "A career deadline and willingness to date are different dates."
      },
      "ja": {
        "name": "カウントダウンの暦",
        "items": [
          "賃貸の入居日",
          "8回目の金曜",
          "4回目の金曜",
          "1回目の金曜"
        ],
        "success": "仕事の期限とデートへの意思は別の日付。"
      },
      "ko": {
        "name": "카운트다운 달력",
        "items": [
          "임대 주택 입주일",
          "여덟 번째 금요일",
          "네 번째 금요일",
          "첫 번째 금요일"
        ],
        "success": "직업상의 기한과 데이트 의사는 서로 다른 날짜다."
      },
      "es": {
        "name": "Calendario de cuenta atrás",
        "items": [
          "Fecha de mudanza del alquiler",
          "Octavo viernes",
          "Cuarto viernes",
          "Primer viernes"
        ],
        "success": "El plazo laboral y las ganas de tener citas son fechas distintas."
      }
    }
  },
  {
    "id": "friday_g04",
    "name": "失约的短信",
    "scene_id": "friday_c08s01",
    "mechanic": "sort",
    "items": [
      "提出替代安排",
      "确认对方是否方便",
      "及时说明变更"
    ],
    "answer": [
      2,
      1,
      0
    ],
    "input": "拖拽排序/分类或点击选中，依mechanic映射；plan允许所有可行安排",
    "max_attempts": 3,
    "skip_allowed": true,
    "success_feedback": "可靠不是永不失约，而是及时沟通。",
    "failure_feedback": "可重试，也可跳过；不影响主线完成条件。",
    "success_flag": "mg_friday_g04_win",
    "skip_flag": "mg_friday_g04_skip",
    "state_effect": "optional_game_results only; no forced love or chapter gate",
    "instructions": "将卡片按剧情中发生的先后顺序排列；answer为原items的零起始索引顺序。",
    "l10n": {
      "zh": {
        "name": "失约的短信",
        "items": [
          "提出替代安排",
          "确认对方是否方便",
          "及时说明变更"
        ],
        "success": "可靠不是永不失约，而是及时沟通。"
      },
      "en": {
        "name": "A message about changed plans",
        "items": [
          "Suggest an alternative",
          "Check whether it suits the other person",
          "Explain the change promptly"
        ],
        "success": "Reliability means communicating promptly, even when plans change."
      },
      "ja": {
        "name": "予定変更のメッセージ",
        "items": [
          "代案を出す",
          "相手の都合を確認",
          "変更を早めに伝える"
        ],
        "success": "信頼とは絶対に約束を破らないことではなく、早めに伝えること。"
      },
      "ko": {
        "name": "변경된 약속 문자",
        "items": [
          "대안 제시",
          "상대의 편의 확인",
          "변경을 제때 알리기"
        ],
        "success": "신뢰란 약속을 절대 어기지 않는 것이 아니라 제때 소통하는 것이다."
      },
      "es": {
        "name": "Mensaje sobre un cambio de planes",
        "items": [
          "Proponer una alternativa",
          "Confirmar si le viene bien a la otra persona",
          "Avisar del cambio a tiempo"
        ],
        "success": "Ser fiable implica comunicar a tiempo, incluso si cambian los planes."
      }
    }
  },
  {
    "id": "friday_g05",
    "name": "三种工作方案",
    "scene_id": "friday_c10s01",
    "mechanic": "categorize",
    "items": [
      "本地团队成本",
      "远程客户收入",
      "外地雇主薪酬"
    ],
    "answer": [
      "local",
      "remote",
      "relocate"
    ],
    "input": "拖拽排序/分类或点击选中，依mechanic映射；plan允许所有可行安排",
    "max_attempts": 3,
    "skip_allowed": true,
    "success_feedback": "三个方案各有真实成本，不能替对方决定。",
    "failure_feedback": "可重试，也可跳过；不影响主线完成条件。",
    "success_flag": "mg_friday_g05_win",
    "skip_flag": "mg_friday_g05_skip",
    "state_effect": "optional_game_results only; no forced love or chapter gate",
    "instructions": "将各卡片放入对应分类；answer按原items顺序列出类别ID。",
    "categories": [
      "local",
      "remote",
      "relocate"
    ],
    "l10n": {
      "zh": {
        "name": "三种工作方案",
        "items": [
          "本地团队成本",
          "远程客户收入",
          "外地雇主薪酬"
        ],
        "success": "三个方案各有真实成本，不能替对方决定。",
        "choices": [
          "本地",
          "远程",
          "外地"
        ]
      },
      "en": {
        "name": "Three work options",
        "items": [
          "Local team costs",
          "Remote client income",
          "Out-of-town employer salary"
        ],
        "success": "Each option has real costs. You cannot decide for someone else.",
        "choices": [
          "Local",
          "Remote",
          "Relocate"
        ]
      },
      "ja": {
        "name": "三つの働き方",
        "items": [
          "地元チームの費用",
          "遠隔顧客からの収入",
          "他都市の雇用主からの給与"
        ],
        "success": "どの案にも現実の負担がある。相手の代わりには決められない。",
        "choices": [
          "地元",
          "遠隔",
          "転居"
        ]
      },
      "ko": {
        "name": "세 가지 업무 계획",
        "items": [
          "지역 팀 비용",
          "원격 고객 수입",
          "타지 고용주의 급여"
        ],
        "success": "각 계획에는 실제 비용이 있다. 상대 대신 결정할 수 없다.",
        "choices": [
          "지역",
          "원격",
          "이주"
        ]
      },
      "es": {
        "name": "Tres opciones de trabajo",
        "items": [
          "Coste del equipo local",
          "Ingresos de clientes remotos",
          "Sueldo de un empleador en otra ciudad"
        ],
        "success": "Cada opción tiene costes reales. No puedes decidir por la otra persona.",
        "choices": [
          "Local",
          "Remoto",
          "Mudanza"
        ]
      }
    }
  },
  {
    "id": "friday_g06",
    "name": "两份日历",
    "scene_id": "friday_c13s03",
    "mechanic": "select",
    "items": [
      "双方确认的休息日",
      "未经确认的临时上门",
      "提前商量的旅行时间",
      "个人独处时间"
    ],
    "answer": [
      0,
      2,
      3
    ],
    "input": "拖拽排序/分类或点击选中，依mechanic映射；plan允许所有可行安排",
    "max_attempts": 3,
    "skip_allowed": true,
    "success_feedback": "把独处和共同时间都保留下来。",
    "failure_feedback": "可重试，也可跳过；不影响主线完成条件。",
    "success_flag": "mg_friday_g06_win",
    "skip_flag": "mg_friday_g06_skip",
    "state_effect": "optional_game_results only; no forced love or chapter gate",
    "instructions": "选择所有符合本场已知事实或明确要求的卡片；answer为零起始索引列表。",
    "l10n": {
      "zh": {
        "name": "两份日历",
        "items": [
          "双方确认的休息日",
          "未经确认的临时上门",
          "提前商量的旅行时间",
          "个人独处时间"
        ],
        "success": "把独处和共同时间都保留下来。"
      },
      "en": {
        "name": "Two calendars",
        "items": [
          "Mutually agreed days off",
          "An unconfirmed surprise visit",
          "Travel dates discussed ahead of time",
          "Time alone"
        ],
        "success": "Keep both personal time and shared time."
      },
      "ja": {
        "name": "二つのカレンダー",
        "items": [
          "双方が確認した休日",
          "未確認の突然の訪問",
          "事前に相談した旅行日",
          "一人の時間"
        ],
        "success": "一人の時間も共に過ごす時間も残す。"
      },
      "ko": {
        "name": "두 달력",
        "items": [
          "서로 확인한 휴일",
          "확인하지 않은 갑작스러운 방문",
          "미리 상의한 여행 일정",
          "혼자 있는 시간"
        ],
        "success": "혼자 있는 시간과 함께하는 시간을 모두 남긴다."
      },
      "es": {
        "name": "Dos calendarios",
        "items": [
          "Días libres acordados entre ambos",
          "Visita sorpresa sin confirmar",
          "Fechas de viaje habladas con antelación",
          "Tiempo a solas"
        ],
        "success": "Conserva tanto el tiempo personal como el compartido."
      }
    }
  },
  {
    "id": "ex_g01",
    "name": "那一晚的证据",
    "scene_id": "ex_c02s01",
    "mechanic": "select",
    "items": [
      "驻地面试确认",
      "当晚车票",
      "猜测她有外遇",
      "未获授权的私密邮件"
    ],
    "answer": [
      0,
      1
    ],
    "input": "拖拽排序/分类或点击选中，依mechanic映射；plan允许所有可行安排",
    "max_attempts": 3,
    "skip_allowed": true,
    "success_feedback": "能够核实的事实与未经证实的猜测不同。",
    "failure_feedback": "可重试，也可跳过；不影响主线完成条件。",
    "success_flag": "mg_ex_g01_win",
    "skip_flag": "mg_ex_g01_skip",
    "state_effect": "optional_game_results only; no forced love or chapter gate",
    "instructions": "选择所有符合本场已知事实或明确要求的卡片；answer为零起始索引列表。",
    "l10n": {
      "zh": {
        "name": "那一晚的证据",
        "items": [
          "驻地面试确认",
          "当晚车票",
          "猜测她有外遇",
          "未获授权的私密邮件"
        ],
        "success": "能够核实的事实与未经证实的猜测不同。"
      },
      "en": {
        "name": "Evidence from that night",
        "items": [
          "Residency interview confirmation",
          "That night's ticket",
          "Guess that she had an affair",
          "Private emails accessed without permission"
        ],
        "success": "Verifiable facts differ from unconfirmed guesses."
      },
      "ja": {
        "name": "あの夜の証拠",
        "items": [
          "滞在制作の面接確認",
          "あの夜の乗車券",
          "浮気を疑う推測",
          "無断で見た私的メール"
        ],
        "success": "確認できる事実と未確認の推測は違う。"
      },
      "ko": {
        "name": "그날 밤의 증거",
        "items": [
          "레지던시 면접 확인",
          "그날 밤 승차권",
          "그녀의 외도를 추측",
          "허락 없이 본 사적 이메일"
        ],
        "success": "검증 가능한 사실과 확인되지 않은 추측은 다르다."
      },
      "es": {
        "name": "Pruebas de aquella noche",
        "items": [
          "Confirmación de entrevista para la residencia",
          "Billete de aquella noche",
          "Sospecha de que ella fue infiel",
          "Correos privados consultados sin permiso"
        ],
        "success": "Los hechos verificables son distintos de las conjeturas sin confirmar."
      }
    }
  },
  {
    "id": "ex_g02",
    "name": "留言板的记忆",
    "scene_id": "ex_c03s01",
    "mechanic": "match",
    "items": [
      "旧便签",
      "图钉",
      "合照"
    ],
    "answer": [
      2,
      1,
      0
    ],
    "input": "拖拽排序/分类或点击选中，依mechanic映射；plan允许所有可行安排",
    "max_attempts": 3,
    "skip_allowed": true,
    "success_feedback": "一个被记住的瞬间不等于恋爱承诺。",
    "failure_feedback": "可重试，也可跳过；不影响主线完成条件。",
    "success_flag": "mg_ex_g02_win",
    "skip_flag": "mg_ex_g02_skip",
    "state_effect": "optional_game_results only; no forced love or chapter gate",
    "targets": [
      "公共活动",
      "保存痕迹",
      "开业记忆"
    ],
    "instructions": "将左侧卡片拖到对应的右侧卡片；answer[i]为第i张左卡匹配的右卡下标。",
    "l10n": {
      "zh": {
        "name": "留言板的记忆",
        "items": [
          "旧便签",
          "图钉",
          "合照"
        ],
        "success": "一个被记住的瞬间不等于恋爱承诺。",
        "choices": [
          "公共活动",
          "保存痕迹",
          "开业记忆"
        ]
      },
      "en": {
        "name": "Noticeboard memories",
        "items": [
          "Old note",
          "Pushpin",
          "Group photo"
        ],
        "success": "A remembered moment is not a promise of romance.",
        "choices": [
          "Public event",
          "Signs of preservation",
          "Opening-day memory"
        ]
      },
      "ja": {
        "name": "掲示板の記憶",
        "items": [
          "古いメモ",
          "画びょう",
          "集合写真"
        ],
        "success": "覚えている一瞬は恋愛の約束にはならない。",
        "choices": [
          "公開イベント",
          "保存された痕跡",
          "開業日の記憶"
        ]
      },
      "ko": {
        "name": "게시판의 기억",
        "items": [
          "오래된 메모",
          "압정",
          "단체 사진"
        ],
        "success": "기억에 남은 순간이 연애 약속은 아니다.",
        "choices": [
          "공개 행사",
          "보관 흔적",
          "개업의 기억"
        ]
      },
      "es": {
        "name": "Recuerdos del tablón",
        "items": [
          "Nota antigua",
          "Chincheta",
          "Foto de grupo"
        ],
        "success": "Un momento recordado no equivale a una promesa romántica.",
        "choices": [
          "Evento público",
          "Rastro de conservación",
          "Recuerdo de la inauguración"
        ]
      }
    }
  },
  {
    "id": "ex_g03",
    "name": "合同里的旧关系",
    "scene_id": "ex_c07s01",
    "mechanic": "categorize",
    "items": [
      "银行书面解除",
      "离婚协议",
      "复合愿望"
    ],
    "answer": [
      "bank",
      "legal",
      "personal"
    ],
    "input": "拖拽排序/分类或点击选中，依mechanic映射；plan允许所有可行安排",
    "max_attempts": 3,
    "skip_allowed": true,
    "success_feedback": "婚姻结束和担保解除并非同一事件。",
    "failure_feedback": "可重试，也可跳过；不影响主线完成条件。",
    "success_flag": "mg_ex_g03_win",
    "skip_flag": "mg_ex_g03_skip",
    "state_effect": "optional_game_results only; no forced love or chapter gate",
    "instructions": "将各卡片放入对应分类；answer按原items顺序列出类别ID。",
    "categories": [
      "bank",
      "legal",
      "personal"
    ],
    "l10n": {
      "zh": {
        "name": "合同里的旧关系",
        "items": [
          "银行书面解除",
          "离婚协议",
          "复合愿望"
        ],
        "success": "婚姻结束和担保解除并非同一事件。",
        "choices": [
          "银行",
          "法律",
          "个人"
        ]
      },
      "en": {
        "name": "Old ties in the contract",
        "items": [
          "Bank's written release",
          "Divorce agreement",
          "Wish to reunite"
        ],
        "success": "Ending a marriage and releasing a guarantee are different events.",
        "choices": [
          "Bank",
          "Legal",
          "Personal"
        ]
      },
      "ja": {
        "name": "契約に残る関係",
        "items": [
          "銀行の書面による解除",
          "離婚協議書",
          "復縁の願い"
        ],
        "success": "婚姻の終了と保証の解除は別の出来事。",
        "choices": [
          "銀行",
          "法律",
          "個人"
        ]
      },
      "ko": {
        "name": "계약 속 옛 관계",
        "items": [
          "은행의 서면 해제",
          "이혼 합의서",
          "재결합의 바람"
        ],
        "success": "혼인의 종료와 보증 해제는 다른 사건이다.",
        "choices": [
          "은행",
          "법률",
          "개인"
        ]
      },
      "es": {
        "name": "Viejos vínculos en el contrato",
        "items": [
          "Liberación escrita del banco",
          "Acuerdo de divorcio",
          "Deseo de reconciliación"
        ],
        "success": "El fin del matrimonio y la liberación de la garantía son acontecimientos distintos.",
        "choices": [
          "Banco",
          "Legal",
          "Personal"
        ]
      }
    }
  },
  {
    "id": "ex_g04",
    "name": "照片时间线",
    "scene_id": "ex_c09s03",
    "mechanic": "sort",
    "items": [
      "新婚礼照片",
      "离婚后主动表白",
      "正式离婚",
      "婚姻时期旧合照"
    ],
    "answer": [
      3,
      2,
      1,
      0
    ],
    "input": "拖拽排序/分类或点击选中，依mechanic映射；plan允许所有可行安排",
    "max_attempts": 3,
    "skip_allowed": true,
    "success_feedback": "时间线是澄清谣言的关键。",
    "failure_feedback": "可重试，也可跳过；不影响主线完成条件。",
    "success_flag": "mg_ex_g04_win",
    "skip_flag": "mg_ex_g04_skip",
    "state_effect": "optional_game_results only; no forced love or chapter gate",
    "instructions": "将卡片按剧情中发生的先后顺序排列；answer为原items的零起始索引顺序。",
    "l10n": {
      "zh": {
        "name": "照片时间线",
        "items": [
          "新婚礼照片",
          "离婚后主动表白",
          "正式离婚",
          "婚姻时期旧合照"
        ],
        "success": "时间线是澄清谣言的关键。"
      },
      "en": {
        "name": "Photo timeline",
        "items": [
          "New wedding photo",
          "Confession after the divorce",
          "Official divorce",
          "Old photo during the marriage"
        ],
        "success": "The timeline is key to clearing up rumors."
      },
      "ja": {
        "name": "写真の時系列",
        "items": [
          "新しい結婚式の写真",
          "離婚後の告白",
          "正式な離婚",
          "婚姻中の古い写真"
        ],
        "success": "時系列はうわさを正す鍵。"
      },
      "ko": {
        "name": "사진 시간선",
        "items": [
          "새 결혼식 사진",
          "이혼 후의 고백",
          "공식 이혼",
          "결혼 중 옛 사진"
        ],
        "success": "시간선은 소문을 바로잡는 핵심이다."
      },
      "es": {
        "name": "Cronología de las fotos",
        "items": [
          "Foto de la nueva boda",
          "Confesión después del divorcio",
          "Divorcio oficial",
          "Foto antigua durante el matrimonio"
        ],
        "success": "La cronología es clave para aclarar los rumores."
      }
    }
  },
  {
    "id": "ex_g05",
    "name": "交易资料分组",
    "scene_id": "ex_c11s03",
    "mechanic": "categorize",
    "items": [
      "买方报价",
      "保证解除条件",
      "旧婚姻回忆",
      "展览邀请"
    ],
    "answer": [
      "business",
      "business",
      "personal",
      "personal"
    ],
    "input": "拖拽排序/分类或点击选中，依mechanic映射；plan允许所有可行安排",
    "max_attempts": 3,
    "skip_allowed": true,
    "success_feedback": "交易资料与感情选择分别处理。",
    "failure_feedback": "可重试，也可跳过；不影响主线完成条件。",
    "success_flag": "mg_ex_g05_win",
    "skip_flag": "mg_ex_g05_skip",
    "state_effect": "optional_game_results only; no forced love or chapter gate",
    "instructions": "将各卡片放入对应分类；answer按原items顺序列出类别ID。",
    "categories": [
      "business",
      "personal"
    ],
    "l10n": {
      "zh": {
        "name": "交易资料分组",
        "items": [
          "买方报价",
          "保证解除条件",
          "旧婚姻回忆",
          "展览邀请"
        ],
        "success": "交易资料与感情选择分别处理。",
        "choices": [
          "交易",
          "个人"
        ]
      },
      "en": {
        "name": "Sort transaction documents",
        "items": [
          "Buyer's offer",
          "Guarantee release conditions",
          "Memories of the old marriage",
          "Exhibition invitation"
        ],
        "success": "Handle transaction documents and emotional choices separately.",
        "choices": [
          "Business",
          "Personal"
        ]
      },
      "ja": {
        "name": "取引資料の分類",
        "items": [
          "買い手の提示額",
          "保証解除の条件",
          "過去の結婚の思い出",
          "展覧会の招待"
        ],
        "success": "取引資料と感情の選択は分けて扱う。",
        "choices": [
          "取引",
          "個人"
        ]
      },
      "ko": {
        "name": "거래 자료 분류",
        "items": [
          "구매자 제안 가격",
          "보증 해제 조건",
          "옛 결혼의 기억",
          "전시 초대"
        ],
        "success": "거래 자료와 감정적 선택은 따로 다룬다.",
        "choices": [
          "거래",
          "개인"
        ]
      },
      "es": {
        "name": "Clasificar documentos de la operación",
        "items": [
          "Oferta del comprador",
          "Condiciones para liberar la garantía",
          "Recuerdos del antiguo matrimonio",
          "Invitación a la exposición"
        ],
        "success": "Trata por separado los documentos de la operación y las decisiones sentimentales.",
        "choices": [
          "Negocios",
          "Personal"
        ]
      }
    }
  },
  {
    "id": "ex_g06",
    "name": "今晚的两张邀请",
    "scene_id": "ex_c12s03",
    "mechanic": "plan",
    "items": [
      "展览",
      "餐厅",
      "个人时间"
    ],
    "answer": null,
    "input": "拖拽排序/分类或点击选中，依mechanic映射；plan允许所有可行安排",
    "max_attempts": 3,
    "skip_allowed": true,
    "success_feedback": "没有唯一正确路线；选择任何可行安排都完成。",
    "failure_feedback": "可重试，也可跳过；不影响主线完成条件。",
    "success_flag": "mg_ex_g06_win",
    "skip_flag": "mg_ex_g06_skip",
    "state_effect": "optional_game_results only; no forced love or chapter gate",
    "instructions": "选择一个或多个安排，或保留个人时间；不设唯一正确答案，不能以缺席惩罚。",
    "l10n": {
      "zh": {
        "name": "今晚的两张邀请",
        "items": [
          "展览",
          "餐厅",
          "个人时间"
        ],
        "success": "没有唯一正确路线；选择任何可行安排都完成。"
      },
      "en": {
        "name": "Tonight's two invitations",
        "items": [
          "Exhibition",
          "Restaurant",
          "Personal time"
        ],
        "success": "There is no single correct route. Any feasible arrangement completes this activity."
      },
      "ja": {
        "name": "今夜の二つの招待",
        "items": [
          "展覧会",
          "レストラン",
          "一人の時間"
        ],
        "success": "唯一の正解はない。実行できる予定ならどれでも完了。"
      },
      "ko": {
        "name": "오늘 밤 두 장의 초대",
        "items": [
          "전시",
          "식당",
          "개인 시간"
        ],
        "success": "유일한 정답은 없다. 가능한 일정이라면 무엇이든 완료된다."
      },
      "es": {
        "name": "Dos invitaciones esta noche",
        "items": [
          "Exposición",
          "Restaurante",
          "Tiempo personal"
        ],
        "success": "No hay una única ruta correcta. Cualquier plan viable completa la actividad."
      }
    }
  },
  {
    "id": "office_extra01",
    "name": "会议室 · 场景重建",
    "scene_id": "office_c01s01",
    "mechanic": "sort",
    "items": [
      "旁白记录：门开了。深灰西装、深棕色头发，还有那双你在周六凌晨见过的眼睛。",
      "旁白记录：星期一上午九点，你的咖啡还没喝一口，Rachel便把一份新人简历放在你面前。",
      "Rachel：“Adrian Cole，三十四岁。以后他负责我们最难搞的那个客户。”"
    ],
    "answer": [
      1,
      2,
      0
    ],
    "input": "点击排序或使用对应项选择框",
    "max_attempts": 3,
    "skip_allowed": true,
    "success_feedback": "已按本场呈现的顺序复原记录。复原记录不会替任何人决定关系。",
    "failure_feedback": "可重试，也可跳过；不影响主线完成条件。",
    "success_flag": "mg_office_extra01_win",
    "skip_flag": "mg_office_extra01_skip",
    "state_effect": "optional_game_results only; no forced love or chapter gate",
    "instructions": "按本场出现的顺序排列三张记录卡。",
    "l10n": {
      "zh": {
        "name": "会议室 · 场景重建",
        "items": [
          "旁白记录：门开了。深灰西装、深棕色头发，还有那双你在周六凌晨见过的眼睛。",
          "旁白记录：星期一上午九点，你的咖啡还没喝一口，Rachel便把一份新人简历放在你面前。",
          "Rachel：“Adrian Cole，三十四岁。以后他负责我们最难搞的那个客户。”"
        ],
        "success": "已按本场呈现的顺序复原记录。复原记录不会替任何人决定关系。",
        "instructions": "按本场出现的顺序排列三张记录卡。"
      },
      "en": {
        "name": "Conference Room · Reconstruct the scene",
        "items": [
          "Narrative record：The door opens. Charcoal suit, dark brown hair, and the same eyes you saw in the early hours of Saturday morning.",
          "Narrative record：It's nine on Monday morning. You haven't taken a sip of coffee when Rachel sets a new hire's résumé in front of you.",
          "Rachel：“Adrian Cole, thirty-four. He'll be handling our most demanding client.”"
        ],
        "success": "The records follow their order in this scene. Reconstructing events does not decide anyone’s relationship.",
        "instructions": "Put the three record cards in the order presented in this scene."
      },
      "ja": {
        "name": "会議室 · 場面を復元",
        "items": [
          "語りの記録：ドアが開く。チャコールグレーのスーツ、ダークブラウンの髪、そして土曜の未明に見たあの瞳。",
          "語りの記録：月曜の朝９時。コーヒーに口もつけていないうちに、レイチェルが新人の履歴書をあなたの前に置いた。",
          "Rachel：「エイドリアン・コール、34歳。うちで一番手ごわいクライアントを担当してもらうわ」"
        ],
        "success": "この場面で示された順に記録を復元しました。関係を誰かの代わりに決めるものではありません。",
        "instructions": "三枚の記録をこの場面に登場した順に並べてください。"
      },
      "ko": {
        "name": "회의실 · 장면 재구성",
        "items": [
          "서술 기록：문이 열린다. 짙은 회색 정장, 짙은 갈색 머리, 그리고 토요일 새벽 당신이 보았던 그 눈.",
          "서술 기록：월요일 오전 아홉 시, 당신이 커피를 한 모금도 마시기 전에 Rachel이 신입 직원의 이력서를 앞에 내려놓는다.",
          "Rachel：“Adrian Cole, 서른네 살이에요. 앞으로 우리 고객 중 가장 까다로운 곳을 맡을 거예요.”"
        ],
        "success": "이 장면에 제시된 순서로 기록을 복원했어요. 관계를 대신 결정하는 것은 아니에요.",
        "instructions": "세 기록 카드를 이 장면에 나온 순서로 배열하세요."
      },
      "es": {
        "name": "Sala de reuniones · Reconstruir la escena",
        "items": [
          "Registro narrativo：Se abre la puerta. Traje gris oscuro, pelo castaño y los mismos ojos que viste de madrugada el sábado.",
          "Registro narrativo：Son las nueve del lunes. No has probado el café cuando Rachel deja ante ti el currículum del nuevo empleado.",
          "Rachel：“Adrian Cole, treinta y cuatro años. Se encargará de nuestro cliente más exigente.”"
        ],
        "success": "Los registros siguen el orden de esta escena. Reconstruir los hechos no decide ninguna relación.",
        "instructions": "Ordena las tres tarjetas según aparecen en esta escena."
      }
    },
    "production_derived": true,
    "provenance": {
      "scene_id": "office_c01s01",
      "selection": "Unconditional scene narration/dialogue only; each language uses its authored scene text; conditional branches excluded.",
      "localized_scripts": {
        "zh": "source/office/script.zh-CN.md",
        "en": "source/office/script.en-US.md",
        "ja": "source/office/script.ja.md",
        "ko": "translations/office/script.ko.md",
        "es": "source/office/script.es.md"
      }
    }
  },
  {
    "id": "office_extra02",
    "name": "项目区 · 发言与记录",
    "scene_id": "office_c02s01",
    "mechanic": "match",
    "items": [
      "“这句文案太好了，还是总监亲自写的吧？”",
      "第二天，客户的视频会议刚开始，屏幕上就出现了Adrian修改的广告提案。",
      "会议出现短暂的冷场。Martin放下笔，朝你们看过来。"
    ],
    "answer": [
      1,
      0,
      0
    ],
    "input": "点击排序或使用对应项选择框",
    "max_attempts": 3,
    "skip_allowed": true,
    "success_feedback": "发言来源已对应。人物说过的话仍不等于独立证实的结论。",
    "failure_feedback": "可重试，也可跳过；不影响主线完成条件。",
    "success_flag": "mg_office_extra02_win",
    "skip_flag": "mg_office_extra02_skip",
    "state_effect": "optional_game_results only; no forced love or chapter gate",
    "instructions": "将每张记录对应到旁白或实际发言者。",
    "l10n": {
      "zh": {
        "name": "项目区 · 发言与记录",
        "items": [
          "“这句文案太好了，还是总监亲自写的吧？”",
          "第二天，客户的视频会议刚开始，屏幕上就出现了Adrian修改的广告提案。",
          "会议出现短暂的冷场。Martin放下笔，朝你们看过来。"
        ],
        "success": "发言来源已对应。人物说过的话仍不等于独立证实的结论。",
        "instructions": "将每张记录对应到旁白或实际发言者。",
        "choices": [
          "旁白记录",
          "客户"
        ]
      },
      "en": {
        "name": "Project Area · Voices and records",
        "items": [
          "“That copy is brilliant. The creative director wrote it herself, right?”",
          "The following day, the client video call opens with Adrian's revised advertising pitch on screen.",
          "Silence settles over the meeting. Martin puts down his pen and looks at the two of you."
        ],
        "success": "The sources are matched. A character’s statement is not an independently verified conclusion.",
        "instructions": "Match each record to the narration or the person who actually said it.",
        "choices": [
          "Narrative record",
          "Client"
        ]
      },
      "ja": {
        "name": "プロジェクトスペース · 発言と記録",
        "items": [
          "「このコピー、素晴らしいですね。ディレクターご本人が書いたんでしょう？」",
          "翌日、クライアントとのビデオ会議が始まると、エイドリアンが修正した広告案が画面に映る。",
          "会議室が静まり返る。マーティンがペンを置き、二人を見る。"
        ],
        "success": "発言元を対応させました。人物の発言は独立した検証による結論ではありません。",
        "instructions": "記録を語り、または実際に発言した人物に対応させてください。",
        "choices": [
          "語りの記録",
          "クライアント"
        ]
      },
      "ko": {
        "name": "프로젝트 구역 · 발언과 기록",
        "items": [
          "“이 문구 정말 좋네요. 역시 디렉터님이 직접 쓰신 거죠?”",
          "다음 날 고객과의 화상회의가 시작되자마자, Adrian이 수정한 광고 제안서가 화면에 뜬다.",
          "회의에 잠깐 어색한 침묵이 흐른다. Martin이 펜을 내려놓고 두 사람을 바라본다."
        ],
        "success": "발언 출처를 연결했어요. 인물의 말이 독립적으로 검증된 결론은 아니에요.",
        "instructions": "기록을 서술 또는 실제 발언한 인물과 연결하세요.",
        "choices": [
          "서술 기록",
          "客户"
        ]
      },
      "es": {
        "name": "Zona de proyectos · Voces y registros",
        "items": [
          "“Ese texto es brillante. Lo escribió la propia directora creativa, ¿verdad?”",
          "Al día siguiente, la videollamada con el cliente comienza con la propuesta publicitaria revisada por Adrian en pantalla.",
          "La sala queda en silencio. Martin deja el bolígrafo y os mira a los dos."
        ],
        "success": "Las fuentes están identificadas. Una declaración no equivale a una conclusión verificada de forma independiente.",
        "instructions": "Relaciona cada registro con la narración o con quien lo dijo.",
        "choices": [
          "Registro narrativo",
          "Cliente"
        ]
      }
    },
    "production_derived": true,
    "provenance": {
      "scene_id": "office_c02s01",
      "selection": "Unconditional scene narration/dialogue only; each language uses its authored scene text; conditional branches excluded.",
      "localized_scripts": {
        "zh": "source/office/script.zh-CN.md",
        "en": "source/office/script.en-US.md",
        "ja": "source/office/script.ja.md",
        "ko": "translations/office/script.ko.md",
        "es": "source/office/script.es.md"
      }
    },
    "targets": [
      "旁白记录",
      "客户"
    ]
  },
  {
    "id": "office_extra03",
    "name": "档案室 · 场景重建",
    "scene_id": "office_c03s01",
    "mechanic": "sort",
    "items": [
      "旁白记录：他用铅笔在两个不连续的页码间画了一道线。",
      "旁白记录：档案室的日光灯照得扫描件发白，三年前的创意编号赫然在右上角。",
      "Adrian：“他们把这份东西归为客户资料泄露，不是创意争议。”"
    ],
    "answer": [
      1,
      2,
      0
    ],
    "input": "点击排序或使用对应项选择框",
    "max_attempts": 3,
    "skip_allowed": true,
    "success_feedback": "已按本场呈现的顺序复原记录。复原记录不会替任何人决定关系。",
    "failure_feedback": "可重试，也可跳过；不影响主线完成条件。",
    "success_flag": "mg_office_extra03_win",
    "skip_flag": "mg_office_extra03_skip",
    "state_effect": "optional_game_results only; no forced love or chapter gate",
    "instructions": "按本场出现的顺序排列三张记录卡。",
    "l10n": {
      "zh": {
        "name": "档案室 · 场景重建",
        "items": [
          "旁白记录：他用铅笔在两个不连续的页码间画了一道线。",
          "旁白记录：档案室的日光灯照得扫描件发白，三年前的创意编号赫然在右上角。",
          "Adrian：“他们把这份东西归为客户资料泄露，不是创意争议。”"
        ],
        "success": "已按本场呈现的顺序复原记录。复原记录不会替任何人决定关系。",
        "instructions": "按本场出现的顺序排列三张记录卡。"
      },
      "en": {
        "name": "Records Room · Reconstruct the scene",
        "items": [
          "Narrative record：He draws a pencil line between two nonconsecutive page numbers.",
          "Narrative record：Fluorescent lights bleach the scans. A three-year-old creative reference number stands out in the upper right corner.",
          "Adrian：“They classified this as a client data leak, not a dispute over creative credit.”"
        ],
        "success": "The records follow their order in this scene. Reconstructing events does not decide anyone’s relationship.",
        "instructions": "Put the three record cards in the order presented in this scene."
      },
      "ja": {
        "name": "資料室 · 場面を復元",
        "items": [
          "語りの記録：彼は連続していないページ番号の間に鉛筆で線を引く。",
          "語りの記録：蛍光灯の光にスキャン画像が白く浮かぶ。右上にある３年前の制作案件番号が目に留まる。",
          "Adrian：「これは制作上の功績争いではなく、顧客情報漏えいとして処理されたんです」"
        ],
        "success": "この場面で示された順に記録を復元しました。関係を誰かの代わりに決めるものではありません。",
        "instructions": "三枚の記録をこの場面に登場した順に並べてください。"
      },
      "ko": {
        "name": "자료실 · 장면 재구성",
        "items": [
          "서술 기록：그가 연필로 이어지지 않는 두 페이지 번호 사이에 선을 긋는다.",
          "서술 기록：기록실의 형광등 아래 스캔본이 하얗게 빛난다. 오른쪽 위에는 3년 전의 크리에이티브 번호가 선명하다.",
          "Adrian：“그들은 이걸 창작물 분쟁이 아니라 고객 자료 유출로 분류했어요.”"
        ],
        "success": "이 장면에 제시된 순서로 기록을 복원했어요. 관계를 대신 결정하는 것은 아니에요.",
        "instructions": "세 기록 카드를 이 장면에 나온 순서로 배열하세요."
      },
      "es": {
        "name": "Archivo · Reconstruir la escena",
        "items": [
          "Registro narrativo：Traza con lápiz una línea entre dos números de página no consecutivos.",
          "Registro narrativo：Los fluorescentes blanquean las copias. En la esquina superior derecha destaca una referencia creativa de hace tres años.",
          "Adrian：“Lo clasificaron como una filtración de datos del cliente, no como una disputa de autoría.”"
        ],
        "success": "Los registros siguen el orden de esta escena. Reconstruir los hechos no decide ninguna relación.",
        "instructions": "Ordena las tres tarjetas según aparecen en esta escena."
      }
    },
    "production_derived": true,
    "provenance": {
      "scene_id": "office_c03s01",
      "selection": "Unconditional scene narration/dialogue only; each language uses its authored scene text; conditional branches excluded.",
      "localized_scripts": {
        "zh": "source/office/script.zh-CN.md",
        "en": "source/office/script.en-US.md",
        "ja": "source/office/script.ja.md",
        "ko": "translations/office/script.ko.md",
        "es": "source/office/script.es.md"
      }
    }
  },
  {
    "id": "office_extra04",
    "name": "客户酒会 · 场景重建",
    "scene_id": "office_c03s02",
    "mechanic": "sort",
    "items": [
      "旁白记录：客户举杯的手顿住，问他怎么知道废稿。",
      "旁白记录：酒会的侍者端来香槟，客户笑着背出那句获奖广告词。",
      "Adrian：“最早写的是“别等城市睡着”，后来他们把睡着改成醒来。”"
    ],
    "answer": [
      1,
      2,
      0
    ],
    "input": "点击排序或使用对应项选择框",
    "max_attempts": 3,
    "skip_allowed": true,
    "success_feedback": "已按本场呈现的顺序复原记录。复原记录不会替任何人决定关系。",
    "failure_feedback": "可重试，也可跳过；不影响主线完成条件。",
    "success_flag": "mg_office_extra04_win",
    "skip_flag": "mg_office_extra04_skip",
    "state_effect": "optional_game_results only; no forced love or chapter gate",
    "instructions": "按本场出现的顺序排列三张记录卡。",
    "l10n": {
      "zh": {
        "name": "客户酒会 · 场景重建",
        "items": [
          "旁白记录：客户举杯的手顿住，问他怎么知道废稿。",
          "旁白记录：酒会的侍者端来香槟，客户笑着背出那句获奖广告词。",
          "Adrian：“最早写的是“别等城市睡着”，后来他们把睡着改成醒来。”"
        ],
        "success": "已按本场呈现的顺序复原记录。复原记录不会替任何人决定关系。",
        "instructions": "按本场出现的顺序排列三张记录卡。"
      },
      "en": {
        "name": "Client Reception · Reconstruct the scene",
        "items": [
          "Narrative record：The client's raised glass stops midair. He asks how Adrian knows the discarded draft.",
          "Narrative record：A waiter brings champagne. The client cheerfully recites the award-winning slogan.",
          "Adrian：“The first draft said, “Don't wait for the city to fall asleep.” They changed “fall asleep” to “wake up.””"
        ],
        "success": "The records follow their order in this scene. Reconstructing events does not decide anyone’s relationship.",
        "instructions": "Put the three record cards in the order presented in this scene."
      },
      "ja": {
        "name": "クライアントのレセプション · 場面を復元",
        "items": [
          "語りの記録：クライアントのグラスが宙で止まる。なぜ没になった初稿を知っているのかとエイドリアンに尋ねる。",
          "語りの記録：ウェイターがシャンパンを運ぶ。クライアントが上機嫌で受賞作のキャッチコピーを口にする。",
          "Adrian：「初稿は『街が眠りにつくのを待つな』でした。そこから『眠る』を『目覚める』に変えたんです」"
        ],
        "success": "この場面で示された順に記録を復元しました。関係を誰かの代わりに決めるものではありません。",
        "instructions": "三枚の記録をこの場面に登場した順に並べてください。"
      },
      "ko": {
        "name": "고객 리셉션 · 장면 재구성",
        "items": [
          "서술 기록：잔을 들던 고객의 손이 멈춘다. 폐기한 원고를 어떻게 아느냐고 묻는다.",
          "서술 기록：파티의 웨이터가 샴페인을 가져온다. 고객은 웃으며 수상한 광고 문구를 외운다.",
          "Adrian：“처음에는 ‘도시가 잠들 때까지 기다리지 마’였어요. 나중에 ‘잠들다’를 ‘깨어나다’로 바꿨죠.”"
        ],
        "success": "이 장면에 제시된 순서로 기록을 복원했어요. 관계를 대신 결정하는 것은 아니에요.",
        "instructions": "세 기록 카드를 이 장면에 나온 순서로 배열하세요."
      },
      "es": {
        "name": "Recepción del cliente · Reconstruir la escena",
        "items": [
          "Registro narrativo：La copa del cliente se detiene en el aire. Pregunta cómo conoce Adrian aquel borrador descartado.",
          "Registro narrativo：Un camarero trae champán. El cliente recita alegremente el eslogan premiado.",
          "Adrian：“El primer borrador decía: «No esperes a que la ciudad se duerma». Cambiaron «se duerma» por «despierte».”"
        ],
        "success": "Los registros siguen el orden de esta escena. Reconstruir los hechos no decide ninguna relación.",
        "instructions": "Ordena las tres tarjetas según aparecen en esta escena."
      }
    },
    "production_derived": true,
    "provenance": {
      "scene_id": "office_c03s02",
      "selection": "Unconditional scene narration/dialogue only; each language uses its authored scene text; conditional branches excluded.",
      "localized_scripts": {
        "zh": "source/office/script.zh-CN.md",
        "en": "source/office/script.en-US.md",
        "ja": "source/office/script.ja.md",
        "ko": "translations/office/script.ko.md",
        "es": "source/office/script.es.md"
      }
    }
  },
  {
    "id": "office_extra05",
    "name": "独立咖啡馆 · 发言与记录",
    "scene_id": "office_c04s01",
    "mechanic": "match",
    "items": [
      "“那年我连房租都快付不起，招聘方只要打一个电话就不再联系我。”",
      "咖啡馆里，他点了一杯黑咖啡，却一直没有喝。",
      "他把一封退信放在桌上，日期正是你获奖的第二天。"
    ],
    "answer": [
      1,
      0,
      0
    ],
    "input": "点击排序或使用对应项选择框",
    "max_attempts": 3,
    "skip_allowed": true,
    "success_feedback": "发言来源已对应。人物说过的话仍不等于独立证实的结论。",
    "failure_feedback": "可重试，也可跳过；不影响主线完成条件。",
    "success_flag": "mg_office_extra05_win",
    "skip_flag": "mg_office_extra05_skip",
    "state_effect": "optional_game_results only; no forced love or chapter gate",
    "instructions": "将每张记录对应到旁白或实际发言者。",
    "l10n": {
      "zh": {
        "name": "独立咖啡馆 · 发言与记录",
        "items": [
          "“那年我连房租都快付不起，招聘方只要打一个电话就不再联系我。”",
          "咖啡馆里，他点了一杯黑咖啡，却一直没有喝。",
          "他把一封退信放在桌上，日期正是你获奖的第二天。"
        ],
        "success": "发言来源已对应。人物说过的话仍不等于独立证实的结论。",
        "instructions": "将每张记录对应到旁白或实际发言者。",
        "choices": [
          "旁白记录",
          "Adrian"
        ]
      },
      "en": {
        "name": "Independent Coffee Shop · Voices and records",
        "items": [
          "“That year I could barely make rent. All it took was one reference call for recruiters to stop contacting me.”",
          "At the coffee shop, he orders a black coffee but never takes a sip.",
          "He lays a rejection letter on the table, dated the day after you won your award."
        ],
        "success": "The sources are matched. A character’s statement is not an independently verified conclusion.",
        "instructions": "Match each record to the narration or the person who actually said it.",
        "choices": [
          "Narrative record",
          "Adrian"
        ]
      },
      "ja": {
        "name": "個人経営のカフェ · 発言と記録",
        "items": [
          "「あの年は家賃を払うのもやっとでした。採用担当者は前の職場に一本電話しただけで、誰も連絡をくれなくなった」",
          "カフェで彼はブラックコーヒーを注文するが、一口も飲まない。",
          "彼が不採用通知をテーブルに置く。日付はあなたが賞を受け取った翌日だ。"
        ],
        "success": "発言元を対応させました。人物の発言は独立した検証による結論ではありません。",
        "instructions": "記録を語り、または実際に発言した人物に対応させてください。",
        "choices": [
          "語りの記録",
          "Adrian"
        ]
      },
      "ko": {
        "name": "독립 카페 · 발언과 기록",
        "items": [
          "“그해에는 월세도 거의 못 냈어요. 채용 담당자들은 전화 한 통 하고 나면 더는 연락하지 않았고요.”",
          "카페에서 그는 블랙커피를 주문했지만, 줄곧 한 모금도 마시지 않는다.",
          "그가 채용 거절 편지를 탁자 위에 놓는다. 날짜는 바로 당신이 상을 받은 다음 날이다."
        ],
        "success": "발언 출처를 연결했어요. 인물의 말이 독립적으로 검증된 결론은 아니에요.",
        "instructions": "기록을 서술 또는 실제 발언한 인물과 연결하세요.",
        "choices": [
          "서술 기록",
          "Adrian"
        ]
      },
      "es": {
        "name": "Cafetería independiente · Voces y registros",
        "items": [
          "“Aquel año apenas podía pagar el alquiler. Bastaba una llamada para pedir referencias y los reclutadores dejaban de contactarme.”",
          "En la cafetería pide un café solo, pero no lo prueba.",
          "Deja sobre la mesa una carta de rechazo fechada al día siguiente de que recibieras el premio."
        ],
        "success": "Las fuentes están identificadas. Una declaración no equivale a una conclusión verificada de forma independiente.",
        "instructions": "Relaciona cada registro con la narración o con quien lo dijo.",
        "choices": [
          "Registro narrativo",
          "Adrian"
        ]
      }
    },
    "production_derived": true,
    "provenance": {
      "scene_id": "office_c04s01",
      "selection": "Unconditional scene narration/dialogue only; each language uses its authored scene text; conditional branches excluded.",
      "localized_scripts": {
        "zh": "source/office/script.zh-CN.md",
        "en": "source/office/script.en-US.md",
        "ja": "source/office/script.ja.md",
        "ko": "translations/office/script.ko.md",
        "es": "source/office/script.es.md"
      }
    },
    "targets": [
      "旁白记录",
      "Adrian"
    ]
  },
  {
    "id": "office_extra06",
    "name": "创意评审室 · 观察与陈述",
    "scene_id": "office_c05s01",
    "mechanic": "categorize",
    "items": [
      "“团队管理也是能力，特别是对某些新员工。”",
      "创意评审室里，Martin把署名争议放进了合伙人考核材料。",
      "Rachel没有接他的玩笑，只宣布项目将由第三方独立打分。"
    ],
    "answer": [
      "stated",
      "observed",
      "observed"
    ],
    "input": "点击排序或使用对应项选择框",
    "max_attempts": 3,
    "skip_allowed": true,
    "success_feedback": "已区分旁白记录与人物陈述；动机和未公开信息仍不据此推定。",
    "failure_feedback": "可重试，也可跳过；不影响主线完成条件。",
    "success_flag": "mg_office_extra06_win",
    "skip_flag": "mg_office_extra06_skip",
    "state_effect": "optional_game_results only; no forced love or chapter gate",
    "instructions": "区分本场的旁白记录和人物本人作出的陈述。",
    "l10n": {
      "zh": {
        "name": "创意评审室 · 观察与陈述",
        "items": [
          "“团队管理也是能力，特别是对某些新员工。”",
          "创意评审室里，Martin把署名争议放进了合伙人考核材料。",
          "Rachel没有接他的玩笑，只宣布项目将由第三方独立打分。"
        ],
        "success": "已区分旁白记录与人物陈述；动机和未公开信息仍不据此推定。",
        "instructions": "区分本场的旁白记录和人物本人作出的陈述。",
        "choices": [
          "旁白中的可见记录",
          "人物自己的陈述"
        ]
      },
      "en": {
        "name": "Creative Review Room · Observation and testimony",
        "items": [
          "“Managing a team takes skill, especially when certain new hires are involved.”",
          "Martin has added the disputed credit to the partnership assessment materials.",
          "Rachel ignores the joke and announces that an independent party will score the project."
        ],
        "success": "Narrative records and personal statements are separate. Motives and undisclosed information remain unknown.",
        "instructions": "Distinguish the narrative record from statements made by a character.",
        "choices": [
          "Visible narrative record",
          "Character's own statement"
        ]
      },
      "ja": {
        "name": "クリエイティブ審査室 · 観察と証言",
        "items": [
          "「チームをまとめるには腕がいるよな。特に、ある新人が入ってからは」",
          "マーティンが功績争いの資料をパートナー選考の書類に加えた。",
          "レイチェルは冗談を無視し、独立した担当者がプロジェクトを評価すると告げる。"
        ],
        "success": "語りの記録と本人の発言を分けました。動機や未公開情報は推測しません。",
        "instructions": "語りの記録と人物自身の発言を区別してください。",
        "choices": [
          "語りで示された記録",
          "人物自身の発言"
        ]
      },
      "ko": {
        "name": "기획 심사실 · 관찰과 진술",
        "items": [
          "“팀 관리도 능력이지. 특히 어떤 신입 직원들에 대해서는.”",
          "크리에이티브 심사실에서 Martin이 명의 분쟁을 파트너 평가 자료에 넣는다.",
          "Rachel은 그의 농담에 응하지 않고, 프로젝트를 제삼자가 독립적으로 평가한다고만 알린다."
        ],
        "success": "서술 기록과 개인 진술을 구분했어요. 동기나 공개되지 않은 정보는 추정하지 않아요.",
        "instructions": "서술 기록과 인물 자신의 진술을 구분하세요.",
        "choices": [
          "서술에 나타난 기록",
          "인물 자신의 진술"
        ]
      },
      "es": {
        "name": "Sala de revisión creativa · Observación y testimonio",
        "items": [
          "“Dirigir un equipo requiere habilidad, sobre todo cuando hay ciertos empleados nuevos.”",
          "Martin ha incorporado la disputa de autoría a la evaluación para el puesto de socia.",
          "Rachel ignora la broma y anuncia que un tercero independiente evaluará el proyecto."
        ],
        "success": "Los registros narrativos y las declaraciones personales quedan separados. No se deducen motivos ni información privada.",
        "instructions": "Distingue el registro narrativo de las declaraciones de un personaje.",
        "choices": [
          "Registro visible en la narración",
          "Declaración del personaje"
        ]
      }
    },
    "production_derived": true,
    "provenance": {
      "scene_id": "office_c05s01",
      "selection": "Unconditional scene narration/dialogue only; each language uses its authored scene text; conditional branches excluded.",
      "localized_scripts": {
        "zh": "source/office/script.zh-CN.md",
        "en": "source/office/script.en-US.md",
        "ja": "source/office/script.ja.md",
        "ko": "translations/office/script.ko.md",
        "es": "source/office/script.es.md"
      }
    },
    "categories": [
      "observed",
      "stated"
    ]
  },
  {
    "id": "office_extra07",
    "name": "深夜办公室 · 场景重建",
    "scene_id": "office_c05s02",
    "mechanic": "sort",
    "items": [
      "旁白记录：他拎起外套，目光停在你桌角那枚银色耳环上。",
      "旁白记录：办公室只剩应急灯，Adrian在你的桌上放下两个方案。",
      "Adrian：“一个保住原始贡献，一个是客户要的修改，版本记录都在。”"
    ],
    "answer": [
      1,
      2,
      0
    ],
    "input": "点击排序或使用对应项选择框",
    "max_attempts": 3,
    "skip_allowed": true,
    "success_feedback": "已按本场呈现的顺序复原记录。复原记录不会替任何人决定关系。",
    "failure_feedback": "可重试，也可跳过；不影响主线完成条件。",
    "success_flag": "mg_office_extra07_win",
    "skip_flag": "mg_office_extra07_skip",
    "state_effect": "optional_game_results only; no forced love or chapter gate",
    "instructions": "按本场出现的顺序排列三张记录卡。",
    "l10n": {
      "zh": {
        "name": "深夜办公室 · 场景重建",
        "items": [
          "旁白记录：他拎起外套，目光停在你桌角那枚银色耳环上。",
          "旁白记录：办公室只剩应急灯，Adrian在你的桌上放下两个方案。",
          "Adrian：“一个保住原始贡献，一个是客户要的修改，版本记录都在。”"
        ],
        "success": "已按本场呈现的顺序复原记录。复原记录不会替任何人决定关系。",
        "instructions": "按本场出现的顺序排列三张记录卡。"
      },
      "en": {
        "name": "Office After Dark · Reconstruct the scene",
        "items": [
          "Narrative record：He picks up his coat. His gaze rests on the silver earring at the corner of your desk.",
          "Narrative record：Only the emergency lights are on. Adrian sets two proposals on your desk.",
          "Adrian：“One preserves the original contributions. The other is what the client asked us to revise. Both have version histories.”"
        ],
        "success": "The records follow their order in this scene. Reconstructing events does not decide anyone’s relationship.",
        "instructions": "Put the three record cards in the order presented in this scene."
      },
      "ja": {
        "name": "夜のオフィス · 場面を復元",
        "items": [
          "語りの記録：彼はコートを手に取る。その視線が机の隅の銀色のピアスに留まる。",
          "語りの記録：非常灯だけが灯る中、エイドリアンがあなたの机に二つの提案書を置く。",
          "Adrian：「こちらは元の貢献を明記したもの。もう一方はクライアントの要望に沿った修正版です。両方に変更履歴があります」"
        ],
        "success": "この場面で示された順に記録を復元しました。関係を誰かの代わりに決めるものではありません。",
        "instructions": "三枚の記録をこの場面に登場した順に並べてください。"
      },
      "ko": {
        "name": "늦은 밤 사무실 · 장면 재구성",
        "items": [
          "서술 기록：그가 외투를 집어 든다. 시선은 당신 책상 모서리의 은귀걸이에 머문다.",
          "서술 기록：비상등만 남은 사무실에서 Adrian이 당신의 책상에 두 가지 안을 내려놓는다.",
          "Adrian：“하나는 원래 기여를 지키는 안이고, 하나는 고객이 요청한 수정안이에요. 버전 기록도 전부 있어요.”"
        ],
        "success": "이 장면에 제시된 순서로 기록을 복원했어요. 관계를 대신 결정하는 것은 아니에요.",
        "instructions": "세 기록 카드를 이 장면에 나온 순서로 배열하세요."
      },
      "es": {
        "name": "Oficina de noche · Reconstruir la escena",
        "items": [
          "Registro narrativo：Recoge su abrigo. Su mirada se posa en el pendiente de plata de la esquina de tu mesa.",
          "Registro narrativo：Solo quedan encendidas las luces de emergencia. Adrian deja dos propuestas en tu mesa.",
          "Adrian：“Una conserva las aportaciones originales. La otra incluye las modificaciones solicitadas por el cliente. Ambas tienen historial de versiones.”"
        ],
        "success": "Los registros siguen el orden de esta escena. Reconstruir los hechos no decide ninguna relación.",
        "instructions": "Ordena las tres tarjetas según aparecen en esta escena."
      }
    },
    "production_derived": true,
    "provenance": {
      "scene_id": "office_c05s02",
      "selection": "Unconditional scene narration/dialogue only; each language uses its authored scene text; conditional branches excluded.",
      "localized_scripts": {
        "zh": "source/office/script.zh-CN.md",
        "en": "source/office/script.en-US.md",
        "ja": "source/office/script.ja.md",
        "ko": "translations/office/script.ko.md",
        "es": "source/office/script.es.md"
      }
    }
  },
  {
    "id": "office_extra08",
    "name": "波士顿客户前台 · 发言与记录",
    "scene_id": "office_c06s01",
    "mechanic": "match",
    "items": [
      "“请给我们两间独立客房，附近酒店也可以。”",
      "波士顿酒店的前台反复核对系统，只查到一间房的预订。",
      "值班经理开始打电话，客户代表把两份行李寄存牌递过来。"
    ],
    "answer": [
      1,
      0,
      0
    ],
    "input": "点击排序或使用对应项选择框",
    "max_attempts": 3,
    "skip_allowed": true,
    "success_feedback": "发言来源已对应。人物说过的话仍不等于独立证实的结论。",
    "failure_feedback": "可重试，也可跳过；不影响主线完成条件。",
    "success_flag": "mg_office_extra08_win",
    "skip_flag": "mg_office_extra08_skip",
    "state_effect": "optional_game_results only; no forced love or chapter gate",
    "instructions": "将每张记录对应到旁白或实际发言者。",
    "l10n": {
      "zh": {
        "name": "波士顿客户前台 · 发言与记录",
        "items": [
          "“请给我们两间独立客房，附近酒店也可以。”",
          "波士顿酒店的前台反复核对系统，只查到一间房的预订。",
          "值班经理开始打电话，客户代表把两份行李寄存牌递过来。"
        ],
        "success": "发言来源已对应。人物说过的话仍不等于独立证实的结论。",
        "instructions": "将每张记录对应到旁白或实际发言者。",
        "choices": [
          "旁白记录",
          "Adrian"
        ]
      },
      "en": {
        "name": "Boston Client Reception Desk · Voices and records",
        "items": [
          "“We need two separate rooms, please. Another hotel nearby would be fine.”",
          "The Boston hotel's receptionist checks the system repeatedly. There's only one room on the reservation.",
          "The duty manager starts making calls. The client representative hands you two luggage tags."
        ],
        "success": "The sources are matched. A character’s statement is not an independently verified conclusion.",
        "instructions": "Match each record to the narration or the person who actually said it.",
        "choices": [
          "Narrative record",
          "Adrian"
        ]
      },
      "ja": {
        "name": "ボストンのホテル受付 · 発言と記録",
        "items": [
          "「別々の部屋を二つお願いします。近くの別のホテルでも構いません」",
          "ボストンのホテルの受付係が何度も予約システムを確認する。予約されている部屋は一つだけだ。",
          "当直マネージャーが電話をかけ始める。クライアントの担当者が荷物札を二枚渡す。"
        ],
        "success": "発言元を対応させました。人物の発言は独立した検証による結論ではありません。",
        "instructions": "記録を語り、または実際に発言した人物に対応させてください。",
        "choices": [
          "語りの記録",
          "Adrian"
        ]
      },
      "ko": {
        "name": "보스턴 고객사 로비 · 발언과 기록",
        "items": [
          "“객실을 따로 두 개 마련해 주세요. 근처 호텔이어도 괜찮습니다.”",
          "보스턴 호텔 프런트가 시스템을 여러 번 확인하지만, 객실 예약은 하나만 나온다.",
          "당직 매니저가 전화를 걸기 시작한다. 고객사 담당자가 짐 보관표 두 장을 건넨다."
        ],
        "success": "발언 출처를 연결했어요. 인물의 말이 독립적으로 검증된 결론은 아니에요.",
        "instructions": "기록을 서술 또는 실제 발언한 인물과 연결하세요.",
        "choices": [
          "서술 기록",
          "Adrian"
        ]
      },
      "es": {
        "name": "Recepción del hotel del cliente en Boston · Voces y registros",
        "items": [
          "“Necesitamos dos habitaciones separadas, por favor. También sirve otro hotel cercano.”",
          "La recepcionista del hotel de Boston revisa el sistema varias veces. La reserva incluye una sola habitación.",
          "El gerente de turno empieza a llamar. El representante del cliente os entrega dos etiquetas para el equipaje."
        ],
        "success": "Las fuentes están identificadas. Una declaración no equivale a una conclusión verificada de forma independiente.",
        "instructions": "Relaciona cada registro con la narración o con quien lo dijo.",
        "choices": [
          "Registro narrativo",
          "Adrian"
        ]
      }
    },
    "production_derived": true,
    "provenance": {
      "scene_id": "office_c06s01",
      "selection": "Unconditional scene narration/dialogue only; each language uses its authored scene text; conditional branches excluded.",
      "localized_scripts": {
        "zh": "source/office/script.zh-CN.md",
        "en": "source/office/script.en-US.md",
        "ja": "source/office/script.ja.md",
        "ko": "translations/office/script.ko.md",
        "es": "source/office/script.es.md"
      }
    },
    "targets": [
      "旁白记录",
      "Adrian"
    ]
  },
  {
    "id": "office_extra09",
    "name": "酒店大堂 · 观察与陈述",
    "scene_id": "office_c06s02",
    "mechanic": "categorize",
    "items": [
      "“周六之后，我确实想过再见你。”",
      "酒店大堂的沙发旁摆着两杯热茶，另一家酒店终于回电。",
      "他将新房间确认单推到你面前，没有坐近。"
    ],
    "answer": [
      "stated",
      "observed",
      "observed"
    ],
    "input": "点击排序或使用对应项选择框",
    "max_attempts": 3,
    "skip_allowed": true,
    "success_feedback": "已区分旁白记录与人物陈述；动机和未公开信息仍不据此推定。",
    "failure_feedback": "可重试，也可跳过；不影响主线完成条件。",
    "success_flag": "mg_office_extra09_win",
    "skip_flag": "mg_office_extra09_skip",
    "state_effect": "optional_game_results only; no forced love or chapter gate",
    "instructions": "区分本场的旁白记录和人物本人作出的陈述。",
    "l10n": {
      "zh": {
        "name": "酒店大堂 · 观察与陈述",
        "items": [
          "“周六之后，我确实想过再见你。”",
          "酒店大堂的沙发旁摆着两杯热茶，另一家酒店终于回电。",
          "他将新房间确认单推到你面前，没有坐近。"
        ],
        "success": "已区分旁白记录与人物陈述；动机和未公开信息仍不据此推定。",
        "instructions": "区分本场的旁白记录和人物本人作出的陈述。",
        "choices": [
          "旁白中的可见记录",
          "人物自己的陈述"
        ]
      },
      "en": {
        "name": "Hotel Lobby · Observation and testimony",
        "items": [
          "“I did think about seeing you again after Saturday.”",
          "Two cups of hot tea sit by the lobby sofa. Another hotel finally calls back.",
          "He slides the new room confirmation toward you without moving closer."
        ],
        "success": "Narrative records and personal statements are separate. Motives and undisclosed information remain unknown.",
        "instructions": "Distinguish the narrative record from statements made by a character.",
        "choices": [
          "Visible narrative record",
          "Character's own statement"
        ]
      },
      "ja": {
        "name": "ホテルのロビー · 観察と証言",
        "items": [
          "「土曜のあと、また会いたいと思ったのは本当です」",
          "ロビーのソファのそばに温かい紅茶が二杯。ようやく別のホテルから折り返しの電話が入る。",
          "彼は近づかず、新しい部屋の予約確認書をあなたのほうへ滑らせる。"
        ],
        "success": "語りの記録と本人の発言を分けました。動機や未公開情報は推測しません。",
        "instructions": "語りの記録と人物自身の発言を区別してください。",
        "choices": [
          "語りで示された記録",
          "人物自身の発言"
        ]
      },
      "ko": {
        "name": "호텔 로비 · 관찰과 진술",
        "items": [
          "“토요일 이후에 다시 만나고 싶었던 건 사실이에요.”",
          "호텔 로비 소파 옆에 따뜻한 차 두 잔이 놓여 있다. 다른 호텔에서 마침내 전화가 온다.",
          "그가 새 객실 확인서를 당신 앞으로 밀어 준다. 더 가까이 앉지는 않는다."
        ],
        "success": "서술 기록과 개인 진술을 구분했어요. 동기나 공개되지 않은 정보는 추정하지 않아요.",
        "instructions": "서술 기록과 인물 자신의 진술을 구분하세요.",
        "choices": [
          "서술에 나타난 기록",
          "인물 자신의 진술"
        ]
      },
      "es": {
        "name": "Vestíbulo del hotel · Observación y testimonio",
        "items": [
          "“Sí pensé en volver a verte después del sábado.”",
          "Hay dos tazas de té caliente junto al sofá. Por fin llama otro hotel.",
          "Desliza hacia ti la confirmación de la nueva habitación sin acercarse más."
        ],
        "success": "Los registros narrativos y las declaraciones personales quedan separados. No se deducen motivos ni información privada.",
        "instructions": "Distingue el registro narrativo de las declaraciones de un personaje.",
        "choices": [
          "Registro visible en la narración",
          "Declaración del personaje"
        ]
      }
    },
    "production_derived": true,
    "provenance": {
      "scene_id": "office_c06s02",
      "selection": "Unconditional scene narration/dialogue only; each language uses its authored scene text; conditional branches excluded.",
      "localized_scripts": {
        "zh": "source/office/script.zh-CN.md",
        "en": "source/office/script.en-US.md",
        "ja": "source/office/script.ja.md",
        "ko": "translations/office/script.ko.md",
        "es": "source/office/script.es.md"
      }
    },
    "categories": [
      "observed",
      "stated"
    ]
  },
  {
    "id": "office_extra10",
    "name": "公司听证室 · 场景重建",
    "scene_id": "office_c07s01",
    "mechanic": "sort",
    "items": [
      "旁白记录：Martin的名字没有出现在举报人一栏，附件却排得异常整齐。",
      "旁白记录：听证室的玻璃门关闭，独立调查员宣读匿名举报。",
      "调查员：“指控是以项目机会换取私人关系，目前还没有结论。”"
    ],
    "answer": [
      1,
      2,
      0
    ],
    "input": "点击排序或使用对应项选择框",
    "max_attempts": 3,
    "skip_allowed": true,
    "success_feedback": "已按本场呈现的顺序复原记录。复原记录不会替任何人决定关系。",
    "failure_feedback": "可重试，也可跳过；不影响主线完成条件。",
    "success_flag": "mg_office_extra10_win",
    "skip_flag": "mg_office_extra10_skip",
    "state_effect": "optional_game_results only; no forced love or chapter gate",
    "instructions": "按本场出现的顺序排列三张记录卡。",
    "l10n": {
      "zh": {
        "name": "公司听证室 · 场景重建",
        "items": [
          "旁白记录：Martin的名字没有出现在举报人一栏，附件却排得异常整齐。",
          "旁白记录：听证室的玻璃门关闭，独立调查员宣读匿名举报。",
          "调查员：“指控是以项目机会换取私人关系，目前还没有结论。”"
        ],
        "success": "已按本场呈现的顺序复原记录。复原记录不会替任何人决定关系。",
        "instructions": "按本场出现的顺序排列三张记录卡。"
      },
      "en": {
        "name": "Company Hearing Room · Reconstruct the scene",
        "items": [
          "Narrative record：Martin isn't named as the complainant, but the attachments are unusually well organized.",
          "Narrative record：The glass door closes, and an independent investigator reads out the anonymous complaint.",
          "Investigator：“The allegation is that project opportunities were exchanged for personal involvement. No conclusion has been reached.”"
        ],
        "success": "The records follow their order in this scene. Reconstructing events does not decide anyone’s relationship.",
        "instructions": "Put the three record cards in the order presented in this scene."
      },
      "ja": {
        "name": "社内ヒアリング室 · 場面を復元",
        "items": [
          "語りの記録：告発者としてマーティンの名は出ていないが、添付資料は異様なほど整理されている。",
          "語りの記録：ガラスの扉が閉まり、独立した調査担当者が匿名の告発を読み上げる。",
          "調査担当者：「個人的な関係と引き換えに仕事の機会を与えた、という申し立てです。まだ結論は出ていません」"
        ],
        "success": "この場面で示された順に記録を復元しました。関係を誰かの代わりに決めるものではありません。",
        "instructions": "三枚の記録をこの場面に登場した順に並べてください。"
      },
      "ko": {
        "name": "회사 청문실 · 장면 재구성",
        "items": [
          "서술 기록：신고인 칸에 Martin의 이름은 없지만, 첨부 자료는 유난히 가지런하다.",
          "서술 기록：청문실의 유리문이 닫히고, 독립 조사원이 익명 신고 내용을 읽는다.",
          "调查员：“프로젝트 기회를 사적인 관계와 맞바꿨다는 혐의입니다. 아직 결론은 없습니다.”"
        ],
        "success": "이 장면에 제시된 순서로 기록을 복원했어요. 관계를 대신 결정하는 것은 아니에요.",
        "instructions": "세 기록 카드를 이 장면에 나온 순서로 배열하세요."
      },
      "es": {
        "name": "Sala de audiencias de la empresa · Reconstruir la escena",
        "items": [
          "Registro narrativo：Martin no aparece como denunciante, pero los anexos están organizados con un cuidado poco habitual.",
          "Registro narrativo：Se cierra la puerta de cristal y una investigadora independiente lee la denuncia anónima.",
          "Investigadora：“Se alega que se intercambiaron oportunidades laborales por una relación personal. No se ha alcanzado ninguna conclusión.”"
        ],
        "success": "Los registros siguen el orden de esta escena. Reconstruir los hechos no decide ninguna relación.",
        "instructions": "Ordena las tres tarjetas según aparecen en esta escena."
      }
    },
    "production_derived": true,
    "provenance": {
      "scene_id": "office_c07s01",
      "selection": "Unconditional scene narration/dialogue only; each language uses its authored scene text; conditional branches excluded.",
      "localized_scripts": {
        "zh": "source/office/script.zh-CN.md",
        "en": "source/office/script.en-US.md",
        "ja": "source/office/script.ja.md",
        "ko": "translations/office/script.ko.md",
        "es": "source/office/script.es.md"
      }
    }
  },
  {
    "id": "office_extra11",
    "name": "天台 · 发言与记录",
    "scene_id": "office_c08s01",
    "mechanic": "match",
    "items": [
      "“我宁愿失去这个项目，也不想让任何人拿我们的关系做筹码。”",
      "天台风很大，Adrian的调岗申请被透明文件袋压着。",
      "他低头按住文件边缘，等待人事的预约确认。"
    ],
    "answer": [
      1,
      0,
      0
    ],
    "input": "点击排序或使用对应项选择框",
    "max_attempts": 3,
    "skip_allowed": true,
    "success_feedback": "发言来源已对应。人物说过的话仍不等于独立证实的结论。",
    "failure_feedback": "可重试，也可跳过；不影响主线完成条件。",
    "success_flag": "mg_office_extra11_win",
    "skip_flag": "mg_office_extra11_skip",
    "state_effect": "optional_game_results only; no forced love or chapter gate",
    "instructions": "将每张记录对应到旁白或实际发言者。",
    "l10n": {
      "zh": {
        "name": "天台 · 发言与记录",
        "items": [
          "“我宁愿失去这个项目，也不想让任何人拿我们的关系做筹码。”",
          "天台风很大，Adrian的调岗申请被透明文件袋压着。",
          "他低头按住文件边缘，等待人事的预约确认。"
        ],
        "success": "发言来源已对应。人物说过的话仍不等于独立证实的结论。",
        "instructions": "将每张记录对应到旁白或实际发言者。",
        "choices": [
          "旁白记录",
          "Adrian"
        ]
      },
      "en": {
        "name": "Rooftop · Voices and records",
        "items": [
          "“I'd rather lose this project than let anyone use our relationship as leverage.”",
          "The wind is strong. A transparent folder holds Adrian's transfer request down.",
          "He presses down the edge of the folder as he waits for HR to confirm the appointment."
        ],
        "success": "The sources are matched. A character’s statement is not an independently verified conclusion.",
        "instructions": "Match each record to the narration or the person who actually said it.",
        "choices": [
          "Narrative record",
          "Adrian"
        ]
      },
      "ja": {
        "name": "屋上 · 発言と記録",
        "items": [
          "「僕たちの関係を誰かの交渉材料にされるくらいなら、この仕事を失うほうがましです」",
          "風が強い。透明なファイルがエイドリアンの異動申請書を押さえている。",
          "彼はファイルの端を押さえ、人事部からの面談確認を待つ。"
        ],
        "success": "発言元を対応させました。人物の発言は独立した検証による結論ではありません。",
        "instructions": "記録を語り、または実際に発言した人物に対応させてください。",
        "choices": [
          "語りの記録",
          "Adrian"
        ]
      },
      "ko": {
        "name": "옥상 · 발언과 기록",
        "items": [
          "“이 프로젝트를 잃더라도, 누군가 우리 관계를 협상 카드로 쓰게 하고 싶지 않아요.”",
          "옥상에는 바람이 세다. Adrian의 부서 이동 신청서가 투명 서류 봉투에 눌려 있다.",
          "그가 고개를 숙여 서류 가장자리를 누르고, 인사팀의 예약 확정을 기다린다."
        ],
        "success": "발언 출처를 연결했어요. 인물의 말이 독립적으로 검증된 결론은 아니에요.",
        "instructions": "기록을 서술 또는 실제 발언한 인물과 연결하세요.",
        "choices": [
          "서술 기록",
          "Adrian"
        ]
      },
      "es": {
        "name": "Azotea · Voces y registros",
        "items": [
          "“Prefiero perder este proyecto antes que permitir que alguien utilice nuestra relación para presionarte.”",
          "Sopla un viento fuerte. Una carpeta transparente sujeta la solicitud de traslado de Adrian.",
          "Sujeta el borde de la carpeta mientras espera que recursos humanos confirme la cita."
        ],
        "success": "Las fuentes están identificadas. Una declaración no equivale a una conclusión verificada de forma independiente.",
        "instructions": "Relaciona cada registro con la narración o con quien lo dijo.",
        "choices": [
          "Registro narrativo",
          "Adrian"
        ]
      }
    },
    "production_derived": true,
    "provenance": {
      "scene_id": "office_c08s01",
      "selection": "Unconditional scene narration/dialogue only; each language uses its authored scene text; conditional branches excluded.",
      "localized_scripts": {
        "zh": "source/office/script.zh-CN.md",
        "en": "source/office/script.en-US.md",
        "ja": "source/office/script.ja.md",
        "ko": "translations/office/script.ko.md",
        "es": "source/office/script.es.md"
      }
    },
    "targets": [
      "旁白记录",
      "Adrian"
    ]
  },
  {
    "id": "office_extra12",
    "name": "人事办公室 · 场景重建",
    "scene_id": "office_c08s02",
    "mechanic": "sort",
    "items": [
      "旁白记录：她将两份流程文件分开摆放。",
      "旁白记录：人事办公室的墙上挂着新的项目组织图。",
      "人事经理：“独立小组可以接收他，也可以让他参加外部招聘，不涉及你的考核权限。”"
    ],
    "answer": [
      1,
      2,
      0
    ],
    "input": "点击排序或使用对应项选择框",
    "max_attempts": 3,
    "skip_allowed": true,
    "success_feedback": "已按本场呈现的顺序复原记录。复原记录不会替任何人决定关系。",
    "failure_feedback": "可重试，也可跳过；不影响主线完成条件。",
    "success_flag": "mg_office_extra12_win",
    "skip_flag": "mg_office_extra12_skip",
    "state_effect": "optional_game_results only; no forced love or chapter gate",
    "instructions": "按本场出现的顺序排列三张记录卡。",
    "l10n": {
      "zh": {
        "name": "人事办公室 · 场景重建",
        "items": [
          "旁白记录：她将两份流程文件分开摆放。",
          "旁白记录：人事办公室的墙上挂着新的项目组织图。",
          "人事经理：“独立小组可以接收他，也可以让他参加外部招聘，不涉及你的考核权限。”"
        ],
        "success": "已按本场呈现的顺序复原记录。复原记录不会替任何人决定关系。",
        "instructions": "按本场出现的顺序排列三张记录卡。"
      },
      "en": {
        "name": "HR Office · Reconstruct the scene",
        "items": [
          "Narrative record：She places the two process documents apart.",
          "Narrative record：A new project organization chart hangs on the wall.",
          "HR Manager：“The independent team can take him, or he can pursue external opportunities. Neither involves your assessment authority.”"
        ],
        "success": "The records follow their order in this scene. Reconstructing events does not decide anyone’s relationship.",
        "instructions": "Put the three record cards in the order presented in this scene."
      },
      "ja": {
        "name": "人事部のオフィス · 場面を復元",
        "items": [
          "語りの記録：彼女は二つの手続き書類を離して置く。",
          "語りの記録：壁には新しいプロジェクトの組織図がかかっている。",
          "人事部責任者：「独立したチームが彼を受け入れることも、社外の仕事を探すこともできます。どちらもあなたの評価権限とは無関係です」"
        ],
        "success": "この場面で示された順に記録を復元しました。関係を誰かの代わりに決めるものではありません。",
        "instructions": "三枚の記録をこの場面に登場した順に並べてください。"
      },
      "ko": {
        "name": "인사 사무실 · 장면 재구성",
        "items": [
          "서술 기록：그녀가 두 가지 절차 문서를 따로 놓는다.",
          "서술 기록：인사 사무실 벽에 새로운 프로젝트 조직도가 걸려 있다.",
          "人事经理：“독립 팀에서 그를 받을 수도 있고, 외부 채용에 지원하게 할 수도 있어요. 당신의 평가 권한과는 관계없습니다.”"
        ],
        "success": "이 장면에 제시된 순서로 기록을 복원했어요. 관계를 대신 결정하는 것은 아니에요.",
        "instructions": "세 기록 카드를 이 장면에 나온 순서로 배열하세요."
      },
      "es": {
        "name": "Oficina de recursos humanos · Reconstruir la escena",
        "items": [
          "Registro narrativo：Ella separa los dos documentos de trámite.",
          "Registro narrativo：En la pared cuelga un nuevo organigrama del proyecto.",
          "Responsable de RR. HH.：“Puede incorporarse al equipo independiente o buscar oportunidades fuera. Ninguna opción depende de tu evaluación.”"
        ],
        "success": "Los registros siguen el orden de esta escena. Reconstruir los hechos no decide ninguna relación.",
        "instructions": "Ordena las tres tarjetas según aparecen en esta escena."
      }
    },
    "production_derived": true,
    "provenance": {
      "scene_id": "office_c08s02",
      "selection": "Unconditional scene narration/dialogue only; each language uses its authored scene text; conditional branches excluded.",
      "localized_scripts": {
        "zh": "source/office/script.zh-CN.md",
        "en": "source/office/script.en-US.md",
        "ja": "source/office/script.ja.md",
        "ko": "translations/office/script.ko.md",
        "es": "source/office/script.es.md"
      }
    }
  },
  {
    "id": "office_extra13",
    "name": "律师会客室 · 场景重建",
    "scene_id": "office_c09s01",
    "mechanic": "sort",
    "items": [
      "旁白记录：他看向你，声音比第一次见面低得多。",
      "旁白记录：律师会客室的桌面铺开入职申请及旧案卷宗。",
      "Adrian：“我申请这家公司，是为了找到那份签字的责任人。”"
    ],
    "answer": [
      1,
      2,
      0
    ],
    "input": "点击排序或使用对应项选择框",
    "max_attempts": 3,
    "skip_allowed": true,
    "success_feedback": "已按本场呈现的顺序复原记录。复原记录不会替任何人决定关系。",
    "failure_feedback": "可重试，也可跳过；不影响主线完成条件。",
    "success_flag": "mg_office_extra13_win",
    "skip_flag": "mg_office_extra13_skip",
    "state_effect": "optional_game_results only; no forced love or chapter gate",
    "instructions": "按本场出现的顺序排列三张记录卡。",
    "l10n": {
      "zh": {
        "name": "律师会客室 · 场景重建",
        "items": [
          "旁白记录：他看向你，声音比第一次见面低得多。",
          "旁白记录：律师会客室的桌面铺开入职申请及旧案卷宗。",
          "Adrian：“我申请这家公司，是为了找到那份签字的责任人。”"
        ],
        "success": "已按本场呈现的顺序复原记录。复原记录不会替任何人决定关系。",
        "instructions": "按本场出现的顺序排列三张记录卡。"
      },
      "en": {
        "name": "Lawyer's Meeting Room · Reconstruct the scene",
        "items": [
          "Narrative record：He looks at you, his voice much lower than when you first met.",
          "Narrative record：His job application and the old case file are spread across the table.",
          "Adrian：“I applied here to find out who was responsible for that signed document.”"
        ],
        "success": "The records follow their order in this scene. Reconstructing events does not decide anyone’s relationship.",
        "instructions": "Put the three record cards in the order presented in this scene."
      },
      "ja": {
        "name": "弁護士の面談室 · 場面を復元",
        "items": [
          "語りの記録：彼はあなたを見る。初めて会ったときよりずっと低い声だった。",
          "語りの記録：彼の応募書類と過去の事件の資料がテーブルに広げられている。",
          "Adrian：「あの署名入りの書類に誰が責任を負っているのか、突き止めるために応募したんです」"
        ],
        "success": "この場面で示された順に記録を復元しました。関係を誰かの代わりに決めるものではありません。",
        "instructions": "三枚の記録をこの場面に登場した順に並べてください。"
      },
      "ko": {
        "name": "변호사 접견실 · 장면 재구성",
        "items": [
          "서술 기록：그가 당신을 바라본다. 목소리는 처음 만났을 때보다 훨씬 낮다.",
          "서술 기록：변호사 면담실 탁자 위에 입사 지원서와 옛 사건 기록이 펼쳐진다.",
          "Adrian：“이 회사에 지원한 건 그 서명의 책임자를 찾기 위해서였어요.”"
        ],
        "success": "이 장면에 제시된 순서로 기록을 복원했어요. 관계를 대신 결정하는 것은 아니에요.",
        "instructions": "세 기록 카드를 이 장면에 나온 순서로 배열하세요."
      },
      "es": {
        "name": "Sala de reuniones del abogado · Reconstruir la escena",
        "items": [
          "Registro narrativo：Te mira, con la voz mucho más baja que cuando os conocisteis.",
          "Registro narrativo：Su solicitud de empleo y el antiguo expediente se extienden sobre la mesa.",
          "Adrian：“Solicité trabajo aquí para averiguar quién era responsable de aquel documento firmado.”"
        ],
        "success": "Los registros siguen el orden de esta escena. Reconstruir los hechos no decide ninguna relación.",
        "instructions": "Ordena las tres tarjetas según aparecen en esta escena."
      }
    },
    "production_derived": true,
    "provenance": {
      "scene_id": "office_c09s01",
      "selection": "Unconditional scene narration/dialogue only; each language uses its authored scene text; conditional branches excluded.",
      "localized_scripts": {
        "zh": "source/office/script.zh-CN.md",
        "en": "source/office/script.en-US.md",
        "ja": "source/office/script.ja.md",
        "ko": "translations/office/script.ko.md",
        "es": "source/office/script.es.md"
      }
    }
  },
  {
    "id": "office_extra14",
    "name": "档案库 · 场景重建",
    "scene_id": "office_c09s02",
    "mechanic": "sort",
    "items": [
      "旁白记录：两份记录能证明先后，却无法证明他当时所有的想法。",
      "旁白记录：档案库的管理员分别打开两份时间戳记录。",
      "管理员：“简历在三个月前提交，酒会邀请来自另一家活动公司。”"
    ],
    "answer": [
      1,
      2,
      0
    ],
    "input": "点击排序或使用对应项选择框",
    "max_attempts": 3,
    "skip_allowed": true,
    "success_feedback": "已按本场呈现的顺序复原记录。复原记录不会替任何人决定关系。",
    "failure_feedback": "可重试，也可跳过；不影响主线完成条件。",
    "success_flag": "mg_office_extra14_win",
    "skip_flag": "mg_office_extra14_skip",
    "state_effect": "optional_game_results only; no forced love or chapter gate",
    "instructions": "按本场出现的顺序排列三张记录卡。",
    "l10n": {
      "zh": {
        "name": "档案库 · 场景重建",
        "items": [
          "旁白记录：两份记录能证明先后，却无法证明他当时所有的想法。",
          "旁白记录：档案库的管理员分别打开两份时间戳记录。",
          "管理员：“简历在三个月前提交，酒会邀请来自另一家活动公司。”"
        ],
        "success": "已按本场呈现的顺序复原记录。复原记录不会替任何人决定关系。",
        "instructions": "按本场出现的顺序排列三张记录卡。"
      },
      "en": {
        "name": "Archive Repository · Reconstruct the scene",
        "items": [
          "Narrative record：The records establish the sequence of events, but they cannot prove what was going through his mind.",
          "Narrative record：The archivist opens two separate timestamp records.",
          "Archivist：“The résumé was submitted three months ago. The reception invitation came from a different event company.”"
        ],
        "success": "The records follow their order in this scene. Reconstructing events does not decide anyone’s relationship.",
        "instructions": "Put the three record cards in the order presented in this scene."
      },
      "ja": {
        "name": "資料保管庫 · 場面を復元",
        "items": [
          "語りの記録：記録は出来事の順序を明らかにするが、彼の心の中まで証明することはできない。",
          "語りの記録：資料担当者が二つの異なる時刻記録を開く。",
          "資料担当者：「履歴書の提出は３か月前です。パーティーの招待状は別のイベント会社から送られています」"
        ],
        "success": "この場面で示された順に記録を復元しました。関係を誰かの代わりに決めるものではありません。",
        "instructions": "三枚の記録をこの場面に登場した順に並べてください。"
      },
      "ko": {
        "name": "문서 보관실 · 장면 재구성",
        "items": [
          "서술 기록：두 기록은 선후 관계를 증명할 수 있지만, 당시 그의 생각을 전부 증명하지는 못한다.",
          "서술 기록：기록 보관소 관리인이 타임스탬프 기록 두 개를 각각 연다.",
          "管理员：“이력서는 석 달 전에 제출됐고, 파티 초대는 다른 행사 회사에서 왔습니다.”"
        ],
        "success": "이 장면에 제시된 순서로 기록을 복원했어요. 관계를 대신 결정하는 것은 아니에요.",
        "instructions": "세 기록 카드를 이 장면에 나온 순서로 배열하세요."
      },
      "es": {
        "name": "Depósito del archivo · Reconstruir la escena",
        "items": [
          "Registro narrativo：Los registros establecen el orden de los acontecimientos, pero no pueden demostrar qué pensaba él.",
          "Registro narrativo：El archivero abre dos registros de fechas independientes.",
          "Archivero：“El currículum se presentó hace tres meses. La invitación a la recepción procedía de otra empresa de eventos.”"
        ],
        "success": "Los registros siguen el orden de esta escena. Reconstruir los hechos no decide ninguna relación.",
        "instructions": "Ordena las tres tarjetas según aparecen en esta escena."
      }
    },
    "production_derived": true,
    "provenance": {
      "scene_id": "office_c09s02",
      "selection": "Unconditional scene narration/dialogue only; each language uses its authored scene text; conditional branches excluded.",
      "localized_scripts": {
        "zh": "source/office/script.zh-CN.md",
        "en": "source/office/script.en-US.md",
        "ja": "source/office/script.ja.md",
        "ko": "translations/office/script.ko.md",
        "es": "source/office/script.es.md"
      }
    }
  },
  {
    "id": "office_extra15",
    "name": "Rachel办公室 · 观察与陈述",
    "scene_id": "office_c10s01",
    "mechanic": "categorize",
    "items": [
      "“当时客户要取消整个团队，我确实压下过一桩泄密调查。”",
      "Rachel办公室的奖杯被收进了柜子，桌上只留一份旧客户合同。",
      "她承认没有复核每页附件，却否认亲手替换过它。"
    ],
    "answer": [
      "stated",
      "observed",
      "observed"
    ],
    "input": "点击排序或使用对应项选择框",
    "max_attempts": 3,
    "skip_allowed": true,
    "success_feedback": "已区分旁白记录与人物陈述；动机和未公开信息仍不据此推定。",
    "failure_feedback": "可重试，也可跳过；不影响主线完成条件。",
    "success_flag": "mg_office_extra15_win",
    "skip_flag": "mg_office_extra15_skip",
    "state_effect": "optional_game_results only; no forced love or chapter gate",
    "instructions": "区分本场的旁白记录和人物本人作出的陈述。",
    "l10n": {
      "zh": {
        "name": "Rachel办公室 · 观察与陈述",
        "items": [
          "“当时客户要取消整个团队，我确实压下过一桩泄密调查。”",
          "Rachel办公室的奖杯被收进了柜子，桌上只留一份旧客户合同。",
          "她承认没有复核每页附件，却否认亲手替换过它。"
        ],
        "success": "已区分旁白记录与人物陈述；动机和未公开信息仍不据此推定。",
        "instructions": "区分本场的旁白记录和人物本人作出的陈述。",
        "choices": [
          "旁白中的可见记录",
          "人物自己的陈述"
        ]
      },
      "en": {
        "name": "Rachel's Office · Observation and testimony",
        "items": [
          "“The client was about to cut the whole team. I did suppress a data leak investigation back then.”",
          "Rachel's trophies are put away. An old client contract is the only thing left on her desk.",
          "She admits she didn't verify every attachment page but denies replacing it herself."
        ],
        "success": "Narrative records and personal statements are separate. Motives and undisclosed information remain unknown.",
        "instructions": "Distinguish the narrative record from statements made by a character.",
        "choices": [
          "Visible narrative record",
          "Character's own statement"
        ]
      },
      "ja": {
        "name": "レイチェルのオフィス · 観察と証言",
        "items": [
          "「クライアントはチーム全員との契約を切る寸前だった。当時、情報漏えいの調査を抑え込んだのは事実よ」",
          "レイチェルのトロフィーは片づけられ、机には古いクライアント契約書だけが残っている。",
          "添付資料を全ページ確認しなかったことは認めるが、自分で差し替えたことは否定する。"
        ],
        "success": "語りの記録と本人の発言を分けました。動機や未公開情報は推測しません。",
        "instructions": "語りの記録と人物自身の発言を区別してください。",
        "choices": [
          "語りで示された記録",
          "人物自身の発言"
        ]
      },
      "ko": {
        "name": "레이철 사무실 · 관찰과 진술",
        "items": [
          "“그때 고객이 팀 전체와의 계약을 끊으려 했어요. 자료 유출 조사 한 건을 덮은 건 사실이에요.”",
          "Rachel의 사무실에서 트로피는 장 안에 들어갔고, 책상에는 옛 고객 계약서 하나만 남았다.",
          "그녀는 첨부물을 페이지마다 다시 확인하지 않았다고 인정하지만, 직접 바꿔 넣은 적은 없다고 부인한다."
        ],
        "success": "서술 기록과 개인 진술을 구분했어요. 동기나 공개되지 않은 정보는 추정하지 않아요.",
        "instructions": "서술 기록과 인물 자신의 진술을 구분하세요.",
        "choices": [
          "서술에 나타난 기록",
          "인물 자신의 진술"
        ]
      },
      "es": {
        "name": "Despacho de Rachel · Observación y testimonio",
        "items": [
          "“El cliente estaba a punto de prescindir de todo el equipo. Sí, entonces silencié una investigación por filtración.”",
          "Rachel ha guardado sus trofeos. En su escritorio solo queda un antiguo contrato con un cliente.",
          "Admite que no comprobó cada página del anexo, pero niega haberlo sustituido personalmente."
        ],
        "success": "Los registros narrativos y las declaraciones personales quedan separados. No se deducen motivos ni información privada.",
        "instructions": "Distingue el registro narrativo de las declaraciones de un personaje.",
        "choices": [
          "Registro visible en la narración",
          "Declaración del personaje"
        ]
      }
    },
    "production_derived": true,
    "provenance": {
      "scene_id": "office_c10s01",
      "selection": "Unconditional scene narration/dialogue only; each language uses its authored scene text; conditional branches excluded.",
      "localized_scripts": {
        "zh": "source/office/script.zh-CN.md",
        "en": "source/office/script.en-US.md",
        "ja": "source/office/script.ja.md",
        "ko": "translations/office/script.ko.md",
        "es": "source/office/script.es.md"
      }
    },
    "categories": [
      "observed",
      "stated"
    ]
  },
  {
    "id": "office_extra16",
    "name": "听证室 · 场景重建",
    "scene_id": "office_c11s01",
    "mechanic": "sort",
    "items": [
      "旁白记录：Martin坐在会议桌尽头，一言不发。",
      "旁白记录：听证室里，秘书收走了原定的合伙人投票通知。",
      "调查员：“晋升审批与项目归档时间接近，我们需要分别确认责任。”"
    ],
    "answer": [
      1,
      2,
      0
    ],
    "input": "点击排序或使用对应项选择框",
    "max_attempts": 3,
    "skip_allowed": true,
    "success_feedback": "已按本场呈现的顺序复原记录。复原记录不会替任何人决定关系。",
    "failure_feedback": "可重试，也可跳过；不影响主线完成条件。",
    "success_flag": "mg_office_extra16_win",
    "skip_flag": "mg_office_extra16_skip",
    "state_effect": "optional_game_results only; no forced love or chapter gate",
    "instructions": "按本场出现的顺序排列三张记录卡。",
    "l10n": {
      "zh": {
        "name": "听证室 · 场景重建",
        "items": [
          "旁白记录：Martin坐在会议桌尽头，一言不发。",
          "旁白记录：听证室里，秘书收走了原定的合伙人投票通知。",
          "调查员：“晋升审批与项目归档时间接近，我们需要分别确认责任。”"
        ],
        "success": "已按本场呈现的顺序复原记录。复原记录不会替任何人决定关系。",
        "instructions": "按本场出现的顺序排列三张记录卡。"
      },
      "en": {
        "name": "Hearing Room · Reconstruct the scene",
        "items": [
          "Narrative record：Martin sits at the far end of the table without saying a word.",
          "Narrative record：The secretary takes away the notice for the original partnership vote.",
          "Investigator：“The promotion approval and project filing occurred close together. We need to establish responsibility separately.”"
        ],
        "success": "The records follow their order in this scene. Reconstructing events does not decide anyone’s relationship.",
        "instructions": "Put the three record cards in the order presented in this scene."
      },
      "ja": {
        "name": "ヒアリング室 · 場面を復元",
        "items": [
          "語りの記録：マーティンはテーブルの端で一言も発さずに座っている。",
          "語りの記録：事務担当者が当初のパートナー投票の通知を取り下げる。",
          "調査担当者：「昇進承認とプロジェクトの登録時期が近接しています。それぞれの責任を分けて確認する必要があります」"
        ],
        "success": "この場面で示された順に記録を復元しました。関係を誰かの代わりに決めるものではありません。",
        "instructions": "三枚の記録をこの場面に登場した順に並べてください。"
      },
      "ko": {
        "name": "청문실 · 장면 재구성",
        "items": [
          "서술 기록：Martin은 회의 탁자 끝에 앉아 아무 말도 하지 않는다.",
          "서술 기록：청문실에서 비서가 예정되어 있던 파트너 투표 공지를 회수한다.",
          "调查员：“승진 승인과 프로젝트 보관 처리 시점이 가깝습니다. 책임은 각각 확인해야 합니다.”"
        ],
        "success": "이 장면에 제시된 순서로 기록을 복원했어요. 관계를 대신 결정하는 것은 아니에요.",
        "instructions": "세 기록 카드를 이 장면에 나온 순서로 배열하세요."
      },
      "es": {
        "name": "Sala de audiencias · Reconstruir la escena",
        "items": [
          "Registro narrativo：Martin permanece en silencio al fondo de la mesa.",
          "Registro narrativo：La secretaria retira el aviso de la votación original de socios.",
          "Investigadora：“La aprobación del ascenso y el registro del proyecto fueron casi simultáneos. Debemos establecer las responsabilidades por separado.”"
        ],
        "success": "Los registros siguen el orden de esta escena. Reconstruir los hechos no decide ninguna relación.",
        "instructions": "Ordena las tres tarjetas según aparecen en esta escena."
      }
    },
    "production_derived": true,
    "provenance": {
      "scene_id": "office_c11s01",
      "selection": "Unconditional scene narration/dialogue only; each language uses its authored scene text; conditional branches excluded.",
      "localized_scripts": {
        "zh": "source/office/script.zh-CN.md",
        "en": "source/office/script.en-US.md",
        "ja": "source/office/script.ja.md",
        "ko": "translations/office/script.ko.md",
        "es": "source/office/script.es.md"
      }
    }
  },
  {
    "id": "office_extra17",
    "name": "空办公室 · 发言与记录",
    "scene_id": "office_c11s02",
    "mechanic": "match",
    "items": [
      "“证据不会因为我喜欢你就少一页。”",
      "空办公室里，Adrian把自己的书从书架拿下来。",
      "他将自己的陈述稿封进信封，留下独立律师的联系方式。"
    ],
    "answer": [
      1,
      0,
      0
    ],
    "input": "点击排序或使用对应项选择框",
    "max_attempts": 3,
    "skip_allowed": true,
    "success_feedback": "发言来源已对应。人物说过的话仍不等于独立证实的结论。",
    "failure_feedback": "可重试，也可跳过；不影响主线完成条件。",
    "success_flag": "mg_office_extra17_win",
    "skip_flag": "mg_office_extra17_skip",
    "state_effect": "optional_game_results only; no forced love or chapter gate",
    "instructions": "将每张记录对应到旁白或实际发言者。",
    "l10n": {
      "zh": {
        "name": "空办公室 · 发言与记录",
        "items": [
          "“证据不会因为我喜欢你就少一页。”",
          "空办公室里，Adrian把自己的书从书架拿下来。",
          "他将自己的陈述稿封进信封，留下独立律师的联系方式。"
        ],
        "success": "发言来源已对应。人物说过的话仍不等于独立证实的结论。",
        "instructions": "将每张记录对应到旁白或实际发言者。",
        "choices": [
          "旁白记录",
          "Adrian"
        ]
      },
      "en": {
        "name": "Empty Office · Voices and records",
        "items": [
          "“There won't be a single page missing from the evidence just because I care about you.”",
          "Adrian takes his books off the shelf.",
          "He seals his statement in an envelope and leaves the contact details for independent counsel."
        ],
        "success": "The sources are matched. A character’s statement is not an independently verified conclusion.",
        "instructions": "Match each record to the narration or the person who actually said it.",
        "choices": [
          "Narrative record",
          "Adrian"
        ]
      },
      "ja": {
        "name": "誰もいないオフィス · 発言と記録",
        "items": [
          "「あなたを大切に思っているからといって、証拠から一枚でも抜くつもりはありません」",
          "エイドリアンが棚から自分の本を取り出す。",
          "彼は陳述書を封筒に封じ、独立した弁護士の連絡先を残す。"
        ],
        "success": "発言元を対応させました。人物の発言は独立した検証による結論ではありません。",
        "instructions": "記録を語り、または実際に発言した人物に対応させてください。",
        "choices": [
          "語りの記録",
          "Adrian"
        ]
      },
      "ko": {
        "name": "빈 사무실 · 발언과 기록",
        "items": [
          "“내가 당신을 좋아한다고 증거가 한 장 줄어들지는 않아요.”",
          "빈 사무실에서 Adrian이 책장에 꽂힌 자신의 책을 꺼낸다.",
          "그가 자신의 진술문을 봉투에 넣어 봉하고, 독립 변호사의 연락처를 남긴다."
        ],
        "success": "발언 출처를 연결했어요. 인물의 말이 독립적으로 검증된 결론은 아니에요.",
        "instructions": "기록을 서술 또는 실제 발언한 인물과 연결하세요.",
        "choices": [
          "서술 기록",
          "Adrian"
        ]
      },
      "es": {
        "name": "Oficina vacía · Voces y registros",
        "items": [
          "“No faltará ni una sola página de las pruebas solo porque me importes.”",
          "Adrian retira sus libros de la estantería.",
          "Sella su declaración en un sobre y deja los datos del abogado independiente."
        ],
        "success": "Las fuentes están identificadas. Una declaración no equivale a una conclusión verificada de forma independiente.",
        "instructions": "Relaciona cada registro con la narración o con quien lo dijo.",
        "choices": [
          "Registro narrativo",
          "Adrian"
        ]
      }
    },
    "production_derived": true,
    "provenance": {
      "scene_id": "office_c11s02",
      "selection": "Unconditional scene narration/dialogue only; each language uses its authored scene text; conditional branches excluded.",
      "localized_scripts": {
        "zh": "source/office/script.zh-CN.md",
        "en": "source/office/script.en-US.md",
        "ja": "source/office/script.ja.md",
        "ko": "translations/office/script.ko.md",
        "es": "source/office/script.es.md"
      }
    },
    "targets": [
      "旁白记录",
      "Adrian"
    ]
  },
  {
    "id": "office_extra18",
    "name": "咖啡馆 · 场景重建",
    "scene_id": "office_c12s01",
    "mechanic": "sort",
    "items": [
      "旁白记录：他看向窗外，确认约见记录没有公开姓名。",
      "旁白记录：咖啡馆的角落，证人在律师陪同下交出打印邮件的副本。",
      "证人：“Martin转发过换页后的版本，Rachel后来让我别再追。”"
    ],
    "answer": [
      1,
      2,
      0
    ],
    "input": "点击排序或使用对应项选择框",
    "max_attempts": 3,
    "skip_allowed": true,
    "success_feedback": "已按本场呈现的顺序复原记录。复原记录不会替任何人决定关系。",
    "failure_feedback": "可重试，也可跳过；不影响主线完成条件。",
    "success_flag": "mg_office_extra18_win",
    "skip_flag": "mg_office_extra18_skip",
    "state_effect": "optional_game_results only; no forced love or chapter gate",
    "instructions": "按本场出现的顺序排列三张记录卡。",
    "l10n": {
      "zh": {
        "name": "咖啡馆 · 场景重建",
        "items": [
          "旁白记录：他看向窗外，确认约见记录没有公开姓名。",
          "旁白记录：咖啡馆的角落，证人在律师陪同下交出打印邮件的副本。",
          "证人：“Martin转发过换页后的版本，Rachel后来让我别再追。”"
        ],
        "success": "已按本场呈现的顺序复原记录。复原记录不会替任何人决定关系。",
        "instructions": "按本场出现的顺序排列三张记录卡。"
      },
      "en": {
        "name": "Café · Reconstruct the scene",
        "items": [
          "Narrative record：The witness looks outside and confirms that the meeting record does not identify them publicly.",
          "Narrative record：In a quiet corner of the café, the witness hands over a printed email copy in the presence of counsel.",
          "Witness：“Martin forwarded the version with the replacement page. Rachel later told me to stop looking into it.”"
        ],
        "success": "The records follow their order in this scene. Reconstructing events does not decide anyone’s relationship.",
        "instructions": "Put the three record cards in the order presented in this scene."
      },
      "ja": {
        "name": "カフェ · 場面を復元",
        "items": [
          "語りの記録：証人は外に目を向け、面談記録に自分の名前が公開されないことを確かめる。",
          "語りの記録：カフェの静かな一角で、証人は弁護士の立ち会いのもと印刷したメールを手渡す。",
          "証人：「差し替えページのある版を転送したのはマーティンです。その後レイチェルに、もう調べるなと言われました」"
        ],
        "success": "この場面で示された順に記録を復元しました。関係を誰かの代わりに決めるものではありません。",
        "instructions": "三枚の記録をこの場面に登場した順に並べてください。"
      },
      "ko": {
        "name": "카페 · 장면 재구성",
        "items": [
          "서술 기록：그가 창밖을 보며, 면담 기록에 실명이 공개되지 않았는지 확인한다.",
          "서술 기록：카페 구석에서 증인이 변호사와 함께 인쇄된 메일 사본을 건넨다.",
          "证人：“Martin이 페이지를 바꾼 버전을 전달했어요. 나중에 Rachel은 더는 파고들지 말라고 했고요.”"
        ],
        "success": "이 장면에 제시된 순서로 기록을 복원했어요. 관계를 대신 결정하는 것은 아니에요.",
        "instructions": "세 기록 카드를 이 장면에 나온 순서로 배열하세요."
      },
      "es": {
        "name": "Cafetería · Reconstruir la escena",
        "items": [
          "Registro narrativo：El testigo mira hacia fuera y confirma que el acta de la reunión no revela públicamente su identidad.",
          "Registro narrativo：En un rincón tranquilo de la cafetería, el testigo entrega una copia impresa de un correo en presencia del abogado.",
          "Testigo：“Martin reenvió la versión con la página sustituida. Después Rachel me pidió que dejara de investigar.”"
        ],
        "success": "Los registros siguen el orden de esta escena. Reconstruir los hechos no decide ninguna relación.",
        "instructions": "Ordena las tres tarjetas según aparecen en esta escena."
      }
    },
    "production_derived": true,
    "provenance": {
      "scene_id": "office_c12s01",
      "selection": "Unconditional scene narration/dialogue only; each language uses its authored scene text; conditional branches excluded.",
      "localized_scripts": {
        "zh": "source/office/script.zh-CN.md",
        "en": "source/office/script.en-US.md",
        "ja": "source/office/script.ja.md",
        "ko": "translations/office/script.ko.md",
        "es": "source/office/script.es.md"
      }
    }
  },
  {
    "id": "office_extra19",
    "name": "董事会议室 · 场景重建",
    "scene_id": "office_c12s02",
    "mechanic": "sort",
    "items": [
      "旁白记录：独立调查员要求他指出能证明知情的具体记录。",
      "旁白记录：董事会议室里，Martin将当年的项目奖金表推到所有人面前。",
      "Martin：“她拿了晋升，难道什么都不知道？”"
    ],
    "answer": [
      1,
      2,
      0
    ],
    "input": "点击排序或使用对应项选择框",
    "max_attempts": 3,
    "skip_allowed": true,
    "success_feedback": "已按本场呈现的顺序复原记录。复原记录不会替任何人决定关系。",
    "failure_feedback": "可重试，也可跳过；不影响主线完成条件。",
    "success_flag": "mg_office_extra19_win",
    "skip_flag": "mg_office_extra19_skip",
    "state_effect": "optional_game_results only; no forced love or chapter gate",
    "instructions": "按本场出现的顺序排列三张记录卡。",
    "l10n": {
      "zh": {
        "name": "董事会议室 · 场景重建",
        "items": [
          "旁白记录：独立调查员要求他指出能证明知情的具体记录。",
          "旁白记录：董事会议室里，Martin将当年的项目奖金表推到所有人面前。",
          "Martin：“她拿了晋升，难道什么都不知道？”"
        ],
        "success": "已按本场呈现的顺序复原记录。复原记录不会替任何人决定关系。",
        "instructions": "按本场出现的顺序排列三张记录卡。"
      },
      "en": {
        "name": "Boardroom · Reconstruct the scene",
        "items": [
          "Narrative record：The independent investigator asks him to identify specific records proving that she knew.",
          "Narrative record：Martin slides the old project bonus sheet across the table for everyone to see.",
          "Martin：“She got a promotion. Are we supposed to believe she knew nothing?”"
        ],
        "success": "The records follow their order in this scene. Reconstructing events does not decide anyone’s relationship.",
        "instructions": "Put the three record cards in the order presented in this scene."
      },
      "ja": {
        "name": "役員会議室 · 場面を復元",
        "items": [
          "語りの記録：独立調査担当者は、彼女が知っていたと示す具体的な記録を挙げるよう求める。",
          "語りの記録：マーティンが古いプロジェクトの賞与明細をテーブルに滑らせ、全員に見せる。",
          "Martin：「彼女は昇進したんだ。何も知らなかったと信じろっていうのか？」"
        ],
        "success": "この場面で示された順に記録を復元しました。関係を誰かの代わりに決めるものではありません。",
        "instructions": "三枚の記録をこの場面に登場した順に並べてください。"
      },
      "ko": {
        "name": "이사회 회의실 · 장면 재구성",
        "items": [
          "서술 기록：독립 조사원이 그녀가 알고 있었다는 것을 입증할 구체적인 기록을 지목하라고 요구한다.",
          "서술 기록：이사회 회의실에서 Martin이 당시 프로젝트 보너스 명세를 모두 앞으로 밀어 놓는다.",
          "Martin：“승진까지 했는데, 아무것도 몰랐다는 겁니까?”"
        ],
        "success": "이 장면에 제시된 순서로 기록을 복원했어요. 관계를 대신 결정하는 것은 아니에요.",
        "instructions": "세 기록 카드를 이 장면에 나온 순서로 배열하세요."
      },
      "es": {
        "name": "Sala de juntas · Reconstruir la escena",
        "items": [
          "Registro narrativo：La investigadora independiente le pide que identifique documentos concretos que demuestren que ella lo sabía.",
          "Registro narrativo：Martin desliza por la mesa la antigua hoja de primas del proyecto para que todos la vean.",
          "Martin：“La ascendieron. ¿Se supone que debemos creer que no sabía nada?”"
        ],
        "success": "Los registros siguen el orden de esta escena. Reconstruir los hechos no decide ninguna relación.",
        "instructions": "Ordena las tres tarjetas según aparecen en esta escena."
      }
    },
    "production_derived": true,
    "provenance": {
      "scene_id": "office_c12s02",
      "selection": "Unconditional scene narration/dialogue only; each language uses its authored scene text; conditional branches excluded.",
      "localized_scripts": {
        "zh": "source/office/script.zh-CN.md",
        "en": "source/office/script.en-US.md",
        "ja": "source/office/script.ja.md",
        "ko": "translations/office/script.ko.md",
        "es": "source/office/script.es.md"
      }
    }
  },
  {
    "id": "office_extra20",
    "name": "酒店活动办公室 · 场景重建",
    "scene_id": "office_c13s02",
    "mechanic": "sort",
    "items": [
      "旁白记录：调查员核对内部转发时间与匿名附件的裁剪版本。",
      "旁白记录：酒店活动办公室内，摄影师出示经授权的原图与分发记录。",
      "摄影师：“这些照片只交付给活动主办方，我没有寄匿名邮件。”"
    ],
    "answer": [
      1,
      2,
      0
    ],
    "input": "点击排序或使用对应项选择框",
    "max_attempts": 3,
    "skip_allowed": true,
    "success_feedback": "已按本场呈现的顺序复原记录。复原记录不会替任何人决定关系。",
    "failure_feedback": "可重试，也可跳过；不影响主线完成条件。",
    "success_flag": "mg_office_extra20_win",
    "skip_flag": "mg_office_extra20_skip",
    "state_effect": "optional_game_results only; no forced love or chapter gate",
    "instructions": "按本场出现的顺序排列三张记录卡。",
    "l10n": {
      "zh": {
        "name": "酒店活动办公室 · 场景重建",
        "items": [
          "旁白记录：调查员核对内部转发时间与匿名附件的裁剪版本。",
          "旁白记录：酒店活动办公室内，摄影师出示经授权的原图与分发记录。",
          "摄影师：“这些照片只交付给活动主办方，我没有寄匿名邮件。”"
        ],
        "success": "已按本场呈现的顺序复原记录。复原记录不会替任何人决定关系。",
        "instructions": "按本场出现的顺序排列三张记录卡。"
      },
      "en": {
        "name": "Hotel Events Office · Reconstruct the scene",
        "items": [
          "Narrative record：Investigators compare internal forwarding timestamps with the cropped anonymous attachments.",
          "Narrative record：The photographer provides authorized originals and distribution records.",
          "Photographer：“These photographs went only to the event organizer. I didn't send any anonymous emails.”"
        ],
        "success": "The records follow their order in this scene. Reconstructing events does not decide anyone’s relationship.",
        "instructions": "Put the three record cards in the order presented in this scene."
      },
      "ja": {
        "name": "ホテルのイベント事務室 · 場面を復元",
        "items": [
          "語りの記録：調査担当者は社内転送の時刻と、匿名の添付画像を照合する。",
          "語りの記録：カメラマンが提供の許可を得た原本と配布記録を提出する。",
          "カメラマン：「写真はイベント主催者にしか渡していません。匿名メールなんて送っていませんよ」"
        ],
        "success": "この場面で示された順に記録を復元しました。関係を誰かの代わりに決めるものではありません。",
        "instructions": "三枚の記録をこの場面に登場した順に並べてください。"
      },
      "ko": {
        "name": "호텔 행사 사무실 · 장면 재구성",
        "items": [
          "서술 기록：조사원이 내부 전달 시간과 익명 첨부물의 잘린 버전을 대조한다.",
          "서술 기록：호텔 행사 사무실에서 사진작가가 허가받은 원본 사진과 배포 기록을 제시한다.",
          "摄影师：“사진은 행사 주최 측에만 전달했습니다. 익명 메일을 보낸 적은 없어요.”"
        ],
        "success": "이 장면에 제시된 순서로 기록을 복원했어요. 관계를 대신 결정하는 것은 아니에요.",
        "instructions": "세 기록 카드를 이 장면에 나온 순서로 배열하세요."
      },
      "es": {
        "name": "Oficina de eventos del hotel · Reconstruir la escena",
        "items": [
          "Registro narrativo：Los investigadores comparan las fechas de reenvío interno con los anexos anónimos recortados.",
          "Registro narrativo：El fotógrafo entrega los originales autorizados y los registros de distribución.",
          "Fotógrafo：“Estas fotos solo se enviaron al organizador. Yo no mandé ningún correo anónimo.”"
        ],
        "success": "Los registros siguen el orden de esta escena. Reconstruir los hechos no decide ninguna relación.",
        "instructions": "Ordena las tres tarjetas según aparecen en esta escena."
      }
    },
    "production_derived": true,
    "provenance": {
      "scene_id": "office_c13s02",
      "selection": "Unconditional scene narration/dialogue only; each language uses its authored scene text; conditional branches excluded.",
      "localized_scripts": {
        "zh": "source/office/script.zh-CN.md",
        "en": "source/office/script.en-US.md",
        "ja": "source/office/script.ja.md",
        "ko": "translations/office/script.ko.md",
        "es": "source/office/script.es.md"
      }
    }
  },
  {
    "id": "office_extra21",
    "name": "新项目区 · 场景重建",
    "scene_id": "office_c14s01",
    "mechanic": "sort",
    "items": [
      "旁白记录：Adrian在公开更正通知上签收，指尖久久停在自己的名字旁。",
      "旁白记录：新项目区的第一份提案重新列出了所有原作者。",
      "调查员：“旧案的署名已经纠正，管理责任另行处理。”"
    ],
    "answer": [
      1,
      2,
      0
    ],
    "input": "点击排序或使用对应项选择框",
    "max_attempts": 3,
    "skip_allowed": true,
    "success_feedback": "已按本场呈现的顺序复原记录。复原记录不会替任何人决定关系。",
    "failure_feedback": "可重试，也可跳过；不影响主线完成条件。",
    "success_flag": "mg_office_extra21_win",
    "skip_flag": "mg_office_extra21_skip",
    "state_effect": "optional_game_results only; no forced love or chapter gate",
    "instructions": "按本场出现的顺序排列三张记录卡。",
    "l10n": {
      "zh": {
        "name": "新项目区 · 场景重建",
        "items": [
          "旁白记录：Adrian在公开更正通知上签收，指尖久久停在自己的名字旁。",
          "旁白记录：新项目区的第一份提案重新列出了所有原作者。",
          "调查员：“旧案的署名已经纠正，管理责任另行处理。”"
        ],
        "success": "已按本场呈现的顺序复原记录。复原记录不会替任何人决定关系。",
        "instructions": "按本场出现的顺序排列三张记录卡。"
      },
      "en": {
        "name": "New Project Area · Reconstruct the scene",
        "items": [
          "Narrative record：Adrian signs for the public correction notice. His fingertip lingers beside his own name.",
          "Narrative record：The first proposal in the new project area restores every original author's credit.",
          "Investigator：“The credit on the old project has been corrected. Management accountability will be handled separately.”"
        ],
        "success": "The records follow their order in this scene. Reconstructing events does not decide anyone’s relationship.",
        "instructions": "Put the three record cards in the order presented in this scene."
      },
      "ja": {
        "name": "新しいプロジェクトスペース · 場面を復元",
        "items": [
          "語りの記録：エイドリアンが訂正通知の受領欄に署名する。指先が自分の名前のそばに留まる。",
          "語りの記録：新しいプロジェクトスペースの最初の提案書には、元の制作者全員の名前が正しく記されている。",
          "調査担当者：「以前のプロジェクトの功績は訂正されました。管理責任については別途対応します」"
        ],
        "success": "この場面で示された順に記録を復元しました。関係を誰かの代わりに決めるものではありません。",
        "instructions": "三枚の記録をこの場面に登場した順に並べてください。"
      },
      "ko": {
        "name": "새 프로젝트 구역 · 장면 재구성",
        "items": [
          "서술 기록：Adrian이 공개 정정 통지 수령에 서명한다. 손끝은 오랫동안 자신의 이름 옆에 머문다.",
          "서술 기록：새 프로젝트 구역의 첫 제안서에 원래 작성자 전원의 이름이 다시 실린다.",
          "调查员：“옛 사건의 작성자 표기는 정정됐습니다. 관리 책임은 별도로 처리합니다.”"
        ],
        "success": "이 장면에 제시된 순서로 기록을 복원했어요. 관계를 대신 결정하는 것은 아니에요.",
        "instructions": "세 기록 카드를 이 장면에 나온 순서로 배열하세요."
      },
      "es": {
        "name": "Nueva zona de proyectos · Reconstruir la escena",
        "items": [
          "Registro narrativo：Adrian firma el acuse de recibo de la rectificación pública. Su dedo se demora junto a su propio nombre.",
          "Registro narrativo：La primera propuesta de la nueva zona de proyectos devuelve el crédito a todos los autores originales.",
          "Investigadora：“Se ha corregido la autoría del proyecto antiguo. Las responsabilidades directivas se resolverán por separado.”"
        ],
        "success": "Los registros siguen el orden de esta escena. Reconstruir los hechos no decide ninguna relación.",
        "instructions": "Ordena las tres tarjetas según aparecen en esta escena."
      }
    },
    "production_derived": true,
    "provenance": {
      "scene_id": "office_c14s01",
      "selection": "Unconditional scene narration/dialogue only; each language uses its authored scene text; conditional branches excluded.",
      "localized_scripts": {
        "zh": "source/office/script.zh-CN.md",
        "en": "source/office/script.en-US.md",
        "ja": "source/office/script.ja.md",
        "ko": "translations/office/script.ko.md",
        "es": "source/office/script.es.md"
      }
    }
  },
  {
    "id": "office_extra22",
    "name": "餐厅 · 场景重建",
    "scene_id": "office_c14s02",
    "mechanic": "sort",
    "items": [
      "旁白记录：他将外地工作机会摆在桌面，说明自己仍在考虑。",
      "旁白记录：餐厅的灯光暖得有些不真实，他把行业道歉信与你隔桌相对。",
      "Adrian：“我以为收到这封信会让我特别高兴。”"
    ],
    "answer": [
      1,
      2,
      0
    ],
    "input": "点击排序或使用对应项选择框",
    "max_attempts": 3,
    "skip_allowed": true,
    "success_feedback": "已按本场呈现的顺序复原记录。复原记录不会替任何人决定关系。",
    "failure_feedback": "可重试，也可跳过；不影响主线完成条件。",
    "success_flag": "mg_office_extra22_win",
    "skip_flag": "mg_office_extra22_skip",
    "state_effect": "optional_game_results only; no forced love or chapter gate",
    "instructions": "按本场出现的顺序排列三张记录卡。",
    "l10n": {
      "zh": {
        "name": "餐厅 · 场景重建",
        "items": [
          "旁白记录：他将外地工作机会摆在桌面，说明自己仍在考虑。",
          "旁白记录：餐厅的灯光暖得有些不真实，他把行业道歉信与你隔桌相对。",
          "Adrian：“我以为收到这封信会让我特别高兴。”"
        ],
        "success": "已按本场呈现的顺序复原记录。复原记录不会替任何人决定关系。",
        "instructions": "按本场出现的顺序排列三张记录卡。"
      },
      "en": {
        "name": "Restaurant · Reconstruct the scene",
        "items": [
          "Narrative record：He puts an out-of-town job offer on the table and explains he's still considering it.",
          "Narrative record：The restaurant's warm lighting feels almost unreal. He sits across from you with a formal apology letter from the industry.",
          "Adrian：“I thought getting this letter would make me incredibly happy.”"
        ],
        "success": "The records follow their order in this scene. Reconstructing events does not decide anyone’s relationship.",
        "instructions": "Put the three record cards in the order presented in this scene."
      },
      "ja": {
        "name": "レストラン · 場面を復元",
        "items": [
          "語りの記録：彼は別の街からの採用通知をテーブルに置き、まだ検討していると説明する。",
          "語りの記録：レストランの温かな照明がどこか非現実的に感じられる。彼は業界からの正式な謝罪状を手に、あなたの向かいに座る。",
          "Adrian：「この手紙をもらえたら、すごく嬉しいはずだと思っていました」"
        ],
        "success": "この場面で示された順に記録を復元しました。関係を誰かの代わりに決めるものではありません。",
        "instructions": "三枚の記録をこの場面に登場した順に並べてください。"
      },
      "ko": {
        "name": "식당 · 장면 재구성",
        "items": [
          "서술 기록：그가 타지의 일자리 제안을 탁자에 놓고, 아직 고민 중이라고 말한다.",
          "서술 기록：식당 조명이 비현실적으로 따뜻하다. 그가 업계의 사과문을 탁자를 사이에 두고 당신 앞에 놓는다.",
          "Adrian：“이 편지를 받으면 정말 기쁠 줄 알았어요.”"
        ],
        "success": "이 장면에 제시된 순서로 기록을 복원했어요. 관계를 대신 결정하는 것은 아니에요.",
        "instructions": "세 기록 카드를 이 장면에 나온 순서로 배열하세요."
      },
      "es": {
        "name": "Restaurante · Reconstruir la escena",
        "items": [
          "Registro narrativo：Deja sobre la mesa una oferta de trabajo en otra ciudad y explica que aún la está considerando.",
          "Registro narrativo：La luz cálida del restaurante parece casi irreal. Él está frente a ti con una carta formal de disculpas del sector.",
          "Adrian：“Creía que recibir esta carta me haría inmensamente feliz.”"
        ],
        "success": "Los registros siguen el orden de esta escena. Reconstruir los hechos no decide ninguna relación.",
        "instructions": "Ordena las tres tarjetas según aparecen en esta escena."
      }
    },
    "production_derived": true,
    "provenance": {
      "scene_id": "office_c14s02",
      "selection": "Unconditional scene narration/dialogue only; each language uses its authored scene text; conditional branches excluded.",
      "localized_scripts": {
        "zh": "source/office/script.zh-CN.md",
        "en": "source/office/script.en-US.md",
        "ja": "source/office/script.ja.md",
        "ko": "translations/office/script.ko.md",
        "es": "source/office/script.es.md"
      }
    }
  },
  {
    "id": "office_extra23",
    "name": "办公室 · 场景重建",
    "scene_id": "office_c15s01",
    "mechanic": "sort",
    "items": [
      "旁白记录：项目秘书送来独立贡献记录的最终版。",
      "旁白记录：办公室的新门牌仍未拆封，交接与复职文件分置在两只文件夹里。",
      "Rachel：“这次的职业决定由你自己签字，不和任何人的去留绑定。”"
    ],
    "answer": [
      1,
      2,
      0
    ],
    "input": "点击排序或使用对应项选择框",
    "max_attempts": 3,
    "skip_allowed": true,
    "success_feedback": "已按本场呈现的顺序复原记录。复原记录不会替任何人决定关系。",
    "failure_feedback": "可重试，也可跳过；不影响主线完成条件。",
    "success_flag": "mg_office_extra23_win",
    "skip_flag": "mg_office_extra23_skip",
    "state_effect": "optional_game_results only; no forced love or chapter gate",
    "instructions": "按本场出现的顺序排列三张记录卡。",
    "l10n": {
      "zh": {
        "name": "办公室 · 场景重建",
        "items": [
          "旁白记录：项目秘书送来独立贡献记录的最终版。",
          "旁白记录：办公室的新门牌仍未拆封，交接与复职文件分置在两只文件夹里。",
          "Rachel：“这次的职业决定由你自己签字，不和任何人的去留绑定。”"
        ],
        "success": "已按本场呈现的顺序复原记录。复原记录不会替任何人决定关系。",
        "instructions": "按本场出现的顺序排列三张记录卡。"
      },
      "en": {
        "name": "Office · Reconstruct the scene",
        "items": [
          "Narrative record：The project secretary delivers the final independent contribution record.",
          "Narrative record：The new door plaque is still wrapped. Handover and reinstatement papers sit in separate folders.",
          "Rachel：“This time, you sign your own career decision. It isn't tied to whether anyone else stays or leaves.”"
        ],
        "success": "The records follow their order in this scene. Reconstructing events does not decide anyone’s relationship.",
        "instructions": "Put the three record cards in the order presented in this scene."
      },
      "ja": {
        "name": "オフィス · 場面を復元",
        "items": [
          "語りの記録：プロジェクトの事務担当者が独立した貢献記録の最終版を届ける。",
          "語りの記録：新しいドアプレートはまだ包装されたままだ。引き継ぎ書類と復職の書類は別々のフォルダーに入っている。",
          "Rachel：「今度は自分のキャリアについて、自分で署名するんです。誰が残るか、誰が去るかとは関係ありません」"
        ],
        "success": "この場面で示された順に記録を復元しました。関係を誰かの代わりに決めるものではありません。",
        "instructions": "三枚の記録をこの場面に登場した順に並べてください。"
      },
      "ko": {
        "name": "사무실 · 장면 재구성",
        "items": [
          "서술 기록：프로젝트 비서가 독립적인 기여 기록의 최종본을 가져온다.",
          "서술 기록：사무실의 새 명패는 아직 포장도 뜯지 않았다. 인계 서류와 복직 서류는 파일 두 개에 나뉘어 있다.",
          "Rachel：“이번 진로 결정은 직접 서명하세요. 누구의 잔류나 떠남과도 묶이지 않아요.”"
        ],
        "success": "이 장면에 제시된 순서로 기록을 복원했어요. 관계를 대신 결정하는 것은 아니에요.",
        "instructions": "세 기록 카드를 이 장면에 나온 순서로 배열하세요."
      },
      "es": {
        "name": "Oficina · Reconstruir la escena",
        "items": [
          "Registro narrativo：La secretaria del proyecto entrega el registro independiente definitivo de aportaciones.",
          "Registro narrativo：La nueva placa de la puerta aún está envuelta. Los documentos de traspaso y reincorporación están en carpetas distintas.",
          "Rachel：“Esta vez firmas tu propia decisión profesional. No depende de que otra persona se quede o se vaya.”"
        ],
        "success": "Los registros siguen el orden de esta escena. Reconstruir los hechos no decide ninguna relación.",
        "instructions": "Ordena las tres tarjetas según aparecen en esta escena."
      }
    },
    "production_derived": true,
    "provenance": {
      "scene_id": "office_c15s01",
      "selection": "Unconditional scene narration/dialogue only; each language uses its authored scene text; conditional branches excluded.",
      "localized_scripts": {
        "zh": "source/office/script.zh-CN.md",
        "en": "source/office/script.en-US.md",
        "ja": "source/office/script.ja.md",
        "ko": "translations/office/script.ko.md",
        "es": "source/office/script.es.md"
      }
    }
  },
  {
    "id": "office_extra24",
    "name": "车站咖啡店 · 观察与陈述",
    "scene_id": "office_c15s02",
    "mechanic": "categorize",
    "items": [
      "“我能接受两座城市，也能接受你现在不想开始。”",
      "车站咖啡店的电子屏滚动着外地列车时刻。",
      "他摊开自己的工作日历，留出没有标记的空白。"
    ],
    "answer": [
      "stated",
      "observed",
      "observed"
    ],
    "input": "点击排序或使用对应项选择框",
    "max_attempts": 3,
    "skip_allowed": true,
    "success_feedback": "已区分旁白记录与人物陈述；动机和未公开信息仍不据此推定。",
    "failure_feedback": "可重试，也可跳过；不影响主线完成条件。",
    "success_flag": "mg_office_extra24_win",
    "skip_flag": "mg_office_extra24_skip",
    "state_effect": "optional_game_results only; no forced love or chapter gate",
    "instructions": "区分本场的旁白记录和人物本人作出的陈述。",
    "l10n": {
      "zh": {
        "name": "车站咖啡店 · 观察与陈述",
        "items": [
          "“我能接受两座城市，也能接受你现在不想开始。”",
          "车站咖啡店的电子屏滚动着外地列车时刻。",
          "他摊开自己的工作日历，留出没有标记的空白。"
        ],
        "success": "已区分旁白记录与人物陈述；动机和未公开信息仍不据此推定。",
        "instructions": "区分本场的旁白记录和人物本人作出的陈述。",
        "choices": [
          "旁白中的可见记录",
          "人物自己的陈述"
        ]
      },
      "en": {
        "name": "Station Coffee Shop · Observation and testimony",
        "items": [
          "“I can handle two cities. I can also accept that you don't want to start anything right now.”",
          "The electronic board scrolls through departures for other cities.",
          "He opens his work calendar, leaving unmarked space between appointments."
        ],
        "success": "Narrative records and personal statements are separate. Motives and undisclosed information remain unknown.",
        "instructions": "Distinguish the narrative record from statements made by a character.",
        "choices": [
          "Visible narrative record",
          "Character's own statement"
        ]
      },
      "ja": {
        "name": "駅のカフェ · 観察と証言",
        "items": [
          "「別々の街で暮らすこともできます。今は何も始めたくないという気持ちも、受け入れられます」",
          "電光掲示板に他の街へ向かう列車の出発時刻が流れる。",
          "彼は仕事の予定表を開く。予定と予定の間には空白がある。"
        ],
        "success": "語りの記録と本人の発言を分けました。動機や未公開情報は推測しません。",
        "instructions": "語りの記録と人物自身の発言を区別してください。",
        "choices": [
          "語りで示された記録",
          "人物自身の発言"
        ]
      },
      "ko": {
        "name": "역 카페 · 관찰과 진술",
        "items": [
          "“서로 다른 도시에 사는 것도 괜찮아요. 당신이 지금 시작하고 싶지 않아도 받아들일 수 있어요.”",
          "역 카페의 전광판에 다른 도시로 가는 열차 시간이 흘러간다.",
          "그가 자신의 업무 달력을 펼친다. 아무 표시도 없는 빈칸을 남겨 둔다."
        ],
        "success": "서술 기록과 개인 진술을 구분했어요. 동기나 공개되지 않은 정보는 추정하지 않아요.",
        "instructions": "서술 기록과 인물 자신의 진술을 구분하세요.",
        "choices": [
          "서술에 나타난 기록",
          "인물 자신의 진술"
        ]
      },
      "es": {
        "name": "Cafetería de la estación · Observación y testimonio",
        "items": [
          "“Puedo con dos ciudades. También puedo aceptar que ahora no quieras empezar nada.”",
          "El panel electrónico muestra las salidas hacia otras ciudades.",
          "Abre su agenda laboral y deja espacios sin marcar entre las citas."
        ],
        "success": "Los registros narrativos y las declaraciones personales quedan separados. No se deducen motivos ni información privada.",
        "instructions": "Distingue el registro narrativo de las declaraciones de un personaje.",
        "choices": [
          "Registro visible en la narración",
          "Declaración del personaje"
        ]
      }
    },
    "production_derived": true,
    "provenance": {
      "scene_id": "office_c15s02",
      "selection": "Unconditional scene narration/dialogue only; each language uses its authored scene text; conditional branches excluded.",
      "localized_scripts": {
        "zh": "source/office/script.zh-CN.md",
        "en": "source/office/script.en-US.md",
        "ja": "source/office/script.ja.md",
        "ko": "translations/office/script.ko.md",
        "es": "source/office/script.es.md"
      }
    },
    "categories": [
      "observed",
      "stated"
    ]
  },
  {
    "id": "office_extra25",
    "name": "新办公场所 · 场景重建",
    "scene_id": "office_c16s01",
    "mechanic": "sort",
    "items": [
      "旁白记录：同事将新的项目文件递过来，首页清楚列着贡献者。",
      "旁白记录：新的办公桌上，一份署名更正通知与职业安排分别归档。",
      "旁白记录：调查结论不再依赖你与Adrian是否相爱。"
    ],
    "answer": [
      1,
      2,
      0
    ],
    "input": "点击排序或使用对应项选择框",
    "max_attempts": 3,
    "skip_allowed": true,
    "success_feedback": "已按本场呈现的顺序复原记录。复原记录不会替任何人决定关系。",
    "failure_feedback": "可重试，也可跳过；不影响主线完成条件。",
    "success_flag": "mg_office_extra25_win",
    "skip_flag": "mg_office_extra25_skip",
    "state_effect": "optional_game_results only; no forced love or chapter gate",
    "instructions": "按本场出现的顺序排列三张记录卡。",
    "l10n": {
      "zh": {
        "name": "新办公场所 · 场景重建",
        "items": [
          "旁白记录：同事将新的项目文件递过来，首页清楚列着贡献者。",
          "旁白记录：新的办公桌上，一份署名更正通知与职业安排分别归档。",
          "旁白记录：调查结论不再依赖你与Adrian是否相爱。"
        ],
        "success": "已按本场呈现的顺序复原记录。复原记录不会替任何人决定关系。",
        "instructions": "按本场出现的顺序排列三张记录卡。"
      },
      "en": {
        "name": "New Workplace · Reconstruct the scene",
        "items": [
          "Narrative record：A colleague hands you a new project file, with every contributor clearly credited on the first page.",
          "Narrative record：A credit correction notice and your career arrangements are filed separately on the new desk.",
          "Narrative record：The investigation's outcome no longer depends on whether you and Adrian are in love."
        ],
        "success": "The records follow their order in this scene. Reconstructing events does not decide anyone’s relationship.",
        "instructions": "Put the three record cards in the order presented in this scene."
      },
      "ja": {
        "name": "新しい職場 · 場面を復元",
        "items": [
          "語りの記録：同僚が新しいプロジェクトの資料を手渡す。１ページ目には貢献者全員の名前が明記されている。",
          "語りの記録：新しいデスクには、功績の訂正通知とあなたのキャリアに関する書類が別々に保管されている。",
          "語りの記録：調査の結果は、もはやあなたとエイドリアンが恋愛関係にあるかどうかには左右されない。"
        ],
        "success": "この場面で示された順に記録を復元しました。関係を誰かの代わりに決めるものではありません。",
        "instructions": "三枚の記録をこの場面に登場した順に並べてください。"
      },
      "ko": {
        "name": "새로운 일터 · 장면 재구성",
        "items": [
          "서술 기록：동료가 새 프로젝트 서류를 건넨다. 첫 장에 기여자들이 분명히 적혀 있다.",
          "서술 기록：새 책상 위에서 작성자 표기 정정 통지와 진로 계획이 각각 보관된다.",
          "서술 기록：조사 결론은 더 이상 당신과 Adrian이 사랑하는지에 좌우되지 않는다."
        ],
        "success": "이 장면에 제시된 순서로 기록을 복원했어요. 관계를 대신 결정하는 것은 아니에요.",
        "instructions": "세 기록 카드를 이 장면에 나온 순서로 배열하세요."
      },
      "es": {
        "name": "Nuevo lugar de trabajo · Reconstruir la escena",
        "items": [
          "Registro narrativo：Un compañero te entrega el expediente de un nuevo proyecto, con todas las aportaciones reconocidas en la primera página.",
          "Registro narrativo：El aviso de rectificación de autoría y tus planes profesionales están archivados por separado en la nueva mesa.",
          "Registro narrativo：El resultado de la investigación ya no depende de que tú y Adrian estéis enamorados."
        ],
        "success": "Los registros siguen el orden de esta escena. Reconstruir los hechos no decide ninguna relación.",
        "instructions": "Ordena las tres tarjetas según aparecen en esta escena."
      }
    },
    "production_derived": true,
    "provenance": {
      "scene_id": "office_c16s01",
      "selection": "Unconditional scene narration/dialogue only; each language uses its authored scene text; conditional branches excluded.",
      "localized_scripts": {
        "zh": "source/office/script.zh-CN.md",
        "en": "source/office/script.en-US.md",
        "ja": "source/office/script.ja.md",
        "ko": "translations/office/script.ko.md",
        "es": "source/office/script.es.md"
      }
    }
  },
  {
    "id": "office_extra26",
    "name": "酒会露台 · 发言与记录",
    "scene_id": "office_c16s02",
    "mechanic": "match",
    "items": [
      "“我第一次见你的时候，还不知道后来会发生这么多事。”",
      "那座酒店露台重新挂起灯串，活动结束后的宾客渐渐离开。",
      "他站在留有距离的位置，手中是两杯未开封的苏打水。"
    ],
    "answer": [
      1,
      0,
      0
    ],
    "input": "点击排序或使用对应项选择框",
    "max_attempts": 3,
    "skip_allowed": true,
    "success_feedback": "发言来源已对应。人物说过的话仍不等于独立证实的结论。",
    "failure_feedback": "可重试，也可跳过；不影响主线完成条件。",
    "success_flag": "mg_office_extra26_win",
    "skip_flag": "mg_office_extra26_skip",
    "state_effect": "optional_game_results only; no forced love or chapter gate",
    "instructions": "将每张记录对应到旁白或实际发言者。",
    "l10n": {
      "zh": {
        "name": "酒会露台 · 发言与记录",
        "items": [
          "“我第一次见你的时候，还不知道后来会发生这么多事。”",
          "那座酒店露台重新挂起灯串，活动结束后的宾客渐渐离开。",
          "他站在留有距离的位置，手中是两杯未开封的苏打水。"
        ],
        "success": "发言来源已对应。人物说过的话仍不等于独立证实的结论。",
        "instructions": "将每张记录对应到旁白或实际发言者。",
        "choices": [
          "旁白记录",
          "Adrian"
        ]
      },
      "en": {
        "name": "Reception Terrace · Voices and records",
        "items": [
          "“When I met you, I had no idea how much would happen afterward.”",
          "String lights glow again on the hotel terrace. Guests gradually leave as the event ends.",
          "He stands at a comfortable distance, holding two unopened cans of sparkling water."
        ],
        "success": "The sources are matched. A character’s statement is not an independently verified conclusion.",
        "instructions": "Match each record to the narration or the person who actually said it.",
        "choices": [
          "Narrative record",
          "Adrian"
        ]
      },
      "ja": {
        "name": "レセプションのテラス · 発言と記録",
        "items": [
          "「出会ったときは、そのあとこんなにいろんなことが起こるなんて思いもしなかった」",
          "ホテルのテラスにイルミネーションが再び灯る。イベントが終わり、招待客が少しずつ帰っていく。",
          "彼は心地よい距離を保ち、未開封の炭酸水を二缶持って立っている。"
        ],
        "success": "発言元を対応させました。人物の発言は独立した検証による結論ではありません。",
        "instructions": "記録を語り、または実際に発言した人物に対応させてください。",
        "choices": [
          "語りの記録",
          "Adrian"
        ]
      },
      "ko": {
        "name": "리셉션 테라스 · 발언과 기록",
        "items": [
          "“처음 만났을 때는 그 뒤로 이렇게 많은 일이 생길 줄 몰랐어요.”",
          "그 호텔 테라스에 다시 전구 줄이 걸린다. 행사가 끝난 뒤 손님들이 하나둘 떠난다.",
          "그가 거리를 남겨 두고 서 있다. 손에는 아직 개봉하지 않은 탄산수 두 잔이 들려 있다."
        ],
        "success": "발언 출처를 연결했어요. 인물의 말이 독립적으로 검증된 결론은 아니에요.",
        "instructions": "기록을 서술 또는 실제 발언한 인물과 연결하세요.",
        "choices": [
          "서술 기록",
          "Adrian"
        ]
      },
      "es": {
        "name": "Terraza de la recepción · Voces y registros",
        "items": [
          "“Cuando te conocí, no imaginaba todo lo que pasaría después.”",
          "Las guirnaldas vuelven a iluminar la terraza del hotel. Los invitados se van despidiendo al acabar el evento.",
          "Está a una distancia cómoda, con dos latas de agua con gas sin abrir."
        ],
        "success": "Las fuentes están identificadas. Una declaración no equivale a una conclusión verificada de forma independiente.",
        "instructions": "Relaciona cada registro con la narración o con quien lo dijo.",
        "choices": [
          "Registro narrativo",
          "Adrian"
        ]
      }
    },
    "production_derived": true,
    "provenance": {
      "scene_id": "office_c16s02",
      "selection": "Unconditional scene narration/dialogue only; each language uses its authored scene text; conditional branches excluded.",
      "localized_scripts": {
        "zh": "source/office/script.zh-CN.md",
        "en": "source/office/script.en-US.md",
        "ja": "source/office/script.ja.md",
        "ko": "translations/office/script.ko.md",
        "es": "source/office/script.es.md"
      }
    },
    "targets": [
      "旁白记录",
      "Adrian"
    ]
  },
  {
    "id": "friday_extra01",
    "name": "医院更衣室 · 场景重建",
    "scene_id": "friday_c01s01",
    "mechanic": "sort",
    "items": [
      "旁白记录：请柬附了一行私人留言：希望你也能找到自己的幸福。",
      "旁白记录：手术结束后，你已经完成交班，却还穿着那双站了一整天的鞋。",
      "旁白记录：手机弹出一份电子请柬，封面是前夫和他新伴侣的合照。"
    ],
    "answer": [
      1,
      2,
      0
    ],
    "input": "点击排序或使用对应项选择框",
    "max_attempts": 3,
    "skip_allowed": true,
    "success_feedback": "已按本场呈现的顺序复原记录。复原记录不会替任何人决定关系。",
    "failure_feedback": "可重试，也可跳过；不影响主线完成条件。",
    "success_flag": "mg_friday_extra01_win",
    "skip_flag": "mg_friday_extra01_skip",
    "state_effect": "optional_game_results only; no forced love or chapter gate",
    "instructions": "按本场出现的顺序排列三张记录卡。",
    "l10n": {
      "zh": {
        "name": "医院更衣室 · 场景重建",
        "items": [
          "旁白记录：请柬附了一行私人留言：希望你也能找到自己的幸福。",
          "旁白记录：手术结束后，你已经完成交班，却还穿着那双站了一整天的鞋。",
          "旁白记录：手机弹出一份电子请柬，封面是前夫和他新伴侣的合照。"
        ],
        "success": "已按本场呈现的顺序复原记录。复原记录不会替任何人决定关系。",
        "instructions": "按本场出现的顺序排列三张记录卡。"
      },
      "en": {
        "name": "Hospital Locker Room · Reconstruct the scene",
        "items": [
          "Narrative record：His personal message reads: I hope you find your own happiness, too.",
          "Narrative record：Your shift is over and you've handed off your patients, but you're still wearing the shoes you've been standing in all day.",
          "Narrative record：A digital wedding invitation appears on your phone. On the cover are your ex-husband and his new partner."
        ],
        "success": "The records follow their order in this scene. Reconstructing events does not decide anyone’s relationship.",
        "instructions": "Put the three record cards in the order presented in this scene."
      },
      "ja": {
        "name": "病院の更衣室 · 場面を復元",
        "items": [
          "語りの記録：招待状には個人的なメッセージが一行添えられていた。君も幸せを見つけられるといいね。",
          "語りの記録：手術を終え、引き継ぎも済ませたのに、まだ一日中立ちっぱなしだった靴を履いている。",
          "語りの記録：スマホに電子招待状が届く。表紙には元夫と新しいパートナーのツーショット。"
        ],
        "success": "この場面で示された順に記録を復元しました。関係を誰かの代わりに決めるものではありません。",
        "instructions": "三枚の記録をこの場面に登場した順に並べてください。"
      },
      "ko": {
        "name": "병원 탈의실 · 장면 재구성",
        "items": [
          "서술 기록：청첩장에 짧은 개인 메시지가 붙어 있다. 당신도 자신의 행복을 찾길 바라.",
          "서술 기록：수술이 끝나고 인계도 마쳤지만, 당신은 여전히 하루 종일 서 있던 그 신발을 신고 있다.",
          "서술 기록：휴대폰에 전자 청첩장이 뜬다. 표지에는 전남편과 그의 새 연인이 함께 찍은 사진이 있다."
        ],
        "success": "이 장면에 제시된 순서로 기록을 복원했어요. 관계를 대신 결정하는 것은 아니에요.",
        "instructions": "세 기록 카드를 이 장면에 나온 순서로 배열하세요."
      },
      "es": {
        "name": "Vestuario del hospital · Reconstruir la escena",
        "items": [
          "Registro narrativo：Su mensaje personal dice: Espero que tú también encuentres tu felicidad.",
          "Registro narrativo：Tu turno ha terminado y has hecho el relevo de pacientes, pero sigues con los zapatos que llevas puestos todo el día.",
          "Registro narrativo：Aparece una invitación de boda digital en tu teléfono. En la portada están tu exmarido y su nueva pareja."
        ],
        "success": "Los registros siguen el orden de esta escena. Reconstruir los hechos no decide ninguna relación.",
        "instructions": "Ordena las tres tarjetas según aparecen en esta escena."
      }
    },
    "production_derived": true,
    "provenance": {
      "scene_id": "friday_c01s01",
      "selection": "Unconditional scene narration/dialogue only; each language uses its authored scene text; conditional branches excluded.",
      "localized_scripts": {
        "zh": "source/friday/script.zh-CN.md",
        "en": "source/friday/script.en-US.md",
        "ja": "source/friday/script.ja.md",
        "ko": "translations/friday/script.ko.md",
        "es": "source/friday/script.es.md"
      }
    }
  },
  {
    "id": "friday_extra02",
    "name": "医院公共展板 · 场景重建",
    "scene_id": "friday_c02s01",
    "mechanic": "sort",
    "items": [
      "旁白记录：你想起自己三周前递交的意见，指出某条术后转运路线的设计问题。",
      "旁白记录：周一早晨，新楼方案的渲染图在医院入口滚动播放。",
      "旁白记录：署名栏赫然写着Daniel Hayes Architects。"
    ],
    "answer": [
      1,
      2,
      0
    ],
    "input": "点击排序或使用对应项选择框",
    "max_attempts": 3,
    "skip_allowed": true,
    "success_feedback": "已按本场呈现的顺序复原记录。复原记录不会替任何人决定关系。",
    "failure_feedback": "可重试，也可跳过；不影响主线完成条件。",
    "success_flag": "mg_friday_extra02_win",
    "skip_flag": "mg_friday_extra02_skip",
    "state_effect": "optional_game_results only; no forced love or chapter gate",
    "instructions": "按本场出现的顺序排列三张记录卡。",
    "l10n": {
      "zh": {
        "name": "医院公共展板 · 场景重建",
        "items": [
          "旁白记录：你想起自己三周前递交的意见，指出某条术后转运路线的设计问题。",
          "旁白记录：周一早晨，新楼方案的渲染图在医院入口滚动播放。",
          "旁白记录：署名栏赫然写着Daniel Hayes Architects。"
        ],
        "success": "已按本场呈现的顺序复原记录。复原记录不会替任何人决定关系。",
        "instructions": "按本场出现的顺序排列三张记录卡。"
      },
      "en": {
        "name": "Hospital Public Display · Reconstruct the scene",
        "items": [
          "Narrative record：You remember submitting feedback three weeks ago about a problem with the post-operative transport route.",
          "Narrative record：On Monday morning, renderings of the hospital's new building rotate on the entrance screen.",
          "Narrative record：The design is credited to Daniel Hayes Architects."
        ],
        "success": "The records follow their order in this scene. Reconstructing events does not decide anyone’s relationship.",
        "instructions": "Put the three record cards in the order presented in this scene."
      },
      "ja": {
        "name": "病院の公開掲示板 · 場面を復元",
        "items": [
          "語りの記録：三週間前、術後の患者搬送ルートに問題があると指摘した意見書を提出したことを思い出す。",
          "語りの記録：月曜の朝、病院の入口の画面に新棟の完成予想図が次々と表示される。",
          "語りの記録：設計者の欄には、なんとダニエル・ヘイズ建築設計事務所の名前がある。"
        ],
        "success": "この場面で示された順に記録を復元しました。関係を誰かの代わりに決めるものではありません。",
        "instructions": "三枚の記録をこの場面に登場した順に並べてください。"
      },
      "ko": {
        "name": "병원 게시판 · 장면 재구성",
        "items": [
          "서술 기록：당신은 3주 전 제출한 의견을 떠올린다. 수술 후 환자 이송 경로 한 곳의 설계 문제를 지적했었다.",
          "서술 기록：월요일 아침, 병원 입구에서 신관 설계 조감도가 차례로 재생된다.",
          "서술 기록：설계자 칸에 Daniel Hayes Architects라는 이름이 선명하다."
        ],
        "success": "이 장면에 제시된 순서로 기록을 복원했어요. 관계를 대신 결정하는 것은 아니에요.",
        "instructions": "세 기록 카드를 이 장면에 나온 순서로 배열하세요."
      },
      "es": {
        "name": "Panel informativo del hospital · Reconstruir la escena",
        "items": [
          "Registro narrativo：Recuerdas haber enviado hace tres semanas observaciones sobre un problema en el recorrido de traslado posoperatorio.",
          "Registro narrativo：El lunes por la mañana, las imágenes del nuevo edificio del hospital se suceden en la pantalla de la entrada.",
          "Registro narrativo：El diseño lleva la firma de Daniel Hayes Architects."
        ],
        "success": "Los registros siguen el orden de esta escena. Reconstruir los hechos no decide ninguna relación.",
        "instructions": "Ordena las tres tarjetas según aparecen en esta escena."
      }
    },
    "production_derived": true,
    "provenance": {
      "scene_id": "friday_c02s01",
      "selection": "Unconditional scene narration/dialogue only; each language uses its authored scene text; conditional branches excluded.",
      "localized_scripts": {
        "zh": "source/friday/script.zh-CN.md",
        "en": "source/friday/script.en-US.md",
        "ja": "source/friday/script.ja.md",
        "ko": "translations/friday/script.ko.md",
        "es": "source/friday/script.es.md"
      }
    }
  },
  {
    "id": "friday_extra03",
    "name": "建筑展厅 · 观察与陈述",
    "scene_id": "friday_c02s02",
    "mechanic": "categorize",
    "items": [
      "“关于术后转运的那条意见，确实帮了大忙。”",
      "Daniel站在一座两米长的模型前，正在回答访客提问。",
      "他把修订前后的公开平面图放在展示台上。"
    ],
    "answer": [
      "stated",
      "observed",
      "observed"
    ],
    "input": "点击排序或使用对应项选择框",
    "max_attempts": 3,
    "skip_allowed": true,
    "success_feedback": "已区分旁白记录与人物陈述；动机和未公开信息仍不据此推定。",
    "failure_feedback": "可重试，也可跳过；不影响主线完成条件。",
    "success_flag": "mg_friday_extra03_win",
    "skip_flag": "mg_friday_extra03_skip",
    "state_effect": "optional_game_results only; no forced love or chapter gate",
    "instructions": "区分本场的旁白记录和人物本人作出的陈述。",
    "l10n": {
      "zh": {
        "name": "建筑展厅 · 观察与陈述",
        "items": [
          "“关于术后转运的那条意见，确实帮了大忙。”",
          "Daniel站在一座两米长的模型前，正在回答访客提问。",
          "他把修订前后的公开平面图放在展示台上。"
        ],
        "success": "已区分旁白记录与人物陈述；动机和未公开信息仍不据此推定。",
        "instructions": "区分本场的旁白记录和人物本人作出的陈述。",
        "choices": [
          "旁白中的可见记录",
          "人物自己的陈述"
        ]
      },
      "en": {
        "name": "Architecture Exhibition · Observation and testimony",
        "items": [
          "“Your feedback on the post-operative transport route was genuinely helpful.”",
          "Daniel answers visitors' questions beside a six-foot-long scale model.",
          "He places the publicly available before-and-after plans on the display table."
        ],
        "success": "Narrative records and personal statements are separate. Motives and undisclosed information remain unknown.",
        "instructions": "Distinguish the narrative record from statements made by a character.",
        "choices": [
          "Visible narrative record",
          "Character's own statement"
        ]
      },
      "ja": {
        "name": "建築展の会場 · 観察と証言",
        "items": [
          "「術後の患者搬送についてのご意見、本当に助かりました」",
          "ダニエルは二メートルほどの模型の前で、来場者の質問に答えている。",
          "彼は修正前と修正後の公開用平面図を展示台に並べる。"
        ],
        "success": "語りの記録と本人の発言を分けました。動機や未公開情報は推測しません。",
        "instructions": "語りの記録と人物自身の発言を区別してください。",
        "choices": [
          "語りで示された記録",
          "人物自身の発言"
        ]
      },
      "ko": {
        "name": "건축 전시장 · 관찰과 진술",
        "items": [
          "“수술 후 환자 이송에 관한 그 의견은 정말 도움이 됐어요.”",
          "Daniel은 길이 2미터짜리 모형 앞에서 관람객 질문에 답하고 있다.",
          "그가 수정 전후의 공개 평면도를 전시대에 놓는다."
        ],
        "success": "서술 기록과 개인 진술을 구분했어요. 동기나 공개되지 않은 정보는 추정하지 않아요.",
        "instructions": "서술 기록과 인물 자신의 진술을 구분하세요.",
        "choices": [
          "서술에 나타난 기록",
          "인물 자신의 진술"
        ]
      },
      "es": {
        "name": "Exposición de arquitectura · Observación y testimonio",
        "items": [
          "“Tus observaciones sobre el recorrido posoperatorio fueron realmente útiles.”",
          "Daniel responde a los visitantes junto a una maqueta de casi dos metros.",
          "Coloca sobre la mesa los planos públicos de antes y después de la revisión."
        ],
        "success": "Los registros narrativos y las declaraciones personales quedan separados. No se deducen motivos ni información privada.",
        "instructions": "Distingue el registro narrativo de las declaraciones de un personaje.",
        "choices": [
          "Registro visible en la narración",
          "Declaración del personaje"
        ]
      }
    },
    "production_derived": true,
    "provenance": {
      "scene_id": "friday_c02s02",
      "selection": "Unconditional scene narration/dialogue only; each language uses its authored scene text; conditional branches excluded.",
      "localized_scripts": {
        "zh": "source/friday/script.zh-CN.md",
        "en": "source/friday/script.en-US.md",
        "ja": "source/friday/script.ja.md",
        "ko": "translations/friday/script.ko.md",
        "es": "source/friday/script.es.md"
      }
    },
    "categories": [
      "observed",
      "stated"
    ]
  },
  {
    "id": "friday_extra04",
    "name": "河边步道 · 场景重建",
    "scene_id": "friday_c03s02",
    "mechanic": "sort",
    "items": [
      "旁白记录：他抬头看着对岸的灯光，迟迟没有补充。",
      "旁白记录：河边步道的风吹翻了一页食谱，他伸手按住纸角。",
      "Daniel：“五年前我差一点结婚，Elise是我的前未婚妻，也是现在的合伙人。”"
    ],
    "answer": [
      1,
      2,
      0
    ],
    "input": "点击排序或使用对应项选择框",
    "max_attempts": 3,
    "skip_allowed": true,
    "success_feedback": "已按本场呈现的顺序复原记录。复原记录不会替任何人决定关系。",
    "failure_feedback": "可重试，也可跳过；不影响主线完成条件。",
    "success_flag": "mg_friday_extra04_win",
    "skip_flag": "mg_friday_extra04_skip",
    "state_effect": "optional_game_results only; no forced love or chapter gate",
    "instructions": "按本场出现的顺序排列三张记录卡。",
    "l10n": {
      "zh": {
        "name": "河边步道 · 场景重建",
        "items": [
          "旁白记录：他抬头看着对岸的灯光，迟迟没有补充。",
          "旁白记录：河边步道的风吹翻了一页食谱，他伸手按住纸角。",
          "Daniel：“五年前我差一点结婚，Elise是我的前未婚妻，也是现在的合伙人。”"
        ],
        "success": "已按本场呈现的顺序复原记录。复原记录不会替任何人决定关系。",
        "instructions": "按本场出现的顺序排列三张记录卡。"
      },
      "en": {
        "name": "Riverside Walk · Reconstruct the scene",
        "items": [
          "Narrative record：He looks at the lights across the water, taking a while to continue.",
          "Narrative record：A gust flips over the recipe sheet. He reaches out to hold the corner down.",
          "Daniel：“I almost got married five years ago. Elise was my fiancée, and she's still my business partner.”"
        ],
        "success": "The records follow their order in this scene. Reconstructing events does not decide anyone’s relationship.",
        "instructions": "Put the three record cards in the order presented in this scene."
      },
      "ja": {
        "name": "川沿いの遊歩道 · 場面を復元",
        "items": [
          "語りの記録：彼は対岸の明かりを見上げたまま、なかなか続きを口にしない。",
          "語りの記録：川沿いを吹く風がレシピのページをめくる。彼が手を伸ばし、紙の端を押さえる。",
          "Daniel：「五年前、結婚する寸前までいきました。エリーズは元婚約者で、今の共同経営者です」"
        ],
        "success": "この場面で示された順に記録を復元しました。関係を誰かの代わりに決めるものではありません。",
        "instructions": "三枚の記録をこの場面に登場した順に並べてください。"
      },
      "ko": {
        "name": "강변 산책로 · 장면 재구성",
        "items": [
          "서술 기록：그가 고개를 들어 강 건너 불빛을 바라본다. 한동안 말을 덧붙이지 않는다.",
          "서술 기록：강변 산책로의 바람에 레시피 한 장이 뒤집힌다. 그가 손을 뻗어 종이 모서리를 누른다.",
          "Daniel：“5년 전에 결혼할 뻔했어요. Elise는 옛 약혼자이자 지금의 파트너예요.”"
        ],
        "success": "이 장면에 제시된 순서로 기록을 복원했어요. 관계를 대신 결정하는 것은 아니에요.",
        "instructions": "세 기록 카드를 이 장면에 나온 순서로 배열하세요."
      },
      "es": {
        "name": "Paseo junto al río · Reconstruir la escena",
        "items": [
          "Registro narrativo：Mira las luces al otro lado del agua y tarda en continuar.",
          "Registro narrativo：Una ráfaga levanta la hoja de la receta. Él extiende la mano para sujetar una esquina.",
          "Daniel：“Estuve a punto de casarme hace cinco años. Elise era mi prometida y sigue siendo mi socia.”"
        ],
        "success": "Los registros siguen el orden de esta escena. Reconstruir los hechos no decide ninguna relación.",
        "instructions": "Ordena las tres tarjetas según aparecen en esta escena."
      }
    },
    "production_derived": true,
    "provenance": {
      "scene_id": "friday_c03s02",
      "selection": "Unconditional scene narration/dialogue only; each language uses its authored scene text; conditional branches excluded.",
      "localized_scripts": {
        "zh": "source/friday/script.zh-CN.md",
        "en": "source/friday/script.en-US.md",
        "ja": "source/friday/script.ja.md",
        "ko": "translations/friday/script.ko.md",
        "es": "source/friday/script.es.md"
      }
    }
  },
  {
    "id": "friday_extra05",
    "name": "设计展 · 发言与记录",
    "scene_id": "friday_c04s01",
    "mechanic": "match",
    "items": [
      "“二楼的窗是他画的，厨房是我改的，那时候我们还计划住进去。”",
      "设计展上摆着一座精致的双层住宅模型，Elise站在模型旁。",
      "她把模型旋转半圈，露出两个小小的名字缩写。"
    ],
    "answer": [
      1,
      0,
      0
    ],
    "input": "点击排序或使用对应项选择框",
    "max_attempts": 3,
    "skip_allowed": true,
    "success_feedback": "发言来源已对应。人物说过的话仍不等于独立证实的结论。",
    "failure_feedback": "可重试，也可跳过；不影响主线完成条件。",
    "success_flag": "mg_friday_extra05_win",
    "skip_flag": "mg_friday_extra05_skip",
    "state_effect": "optional_game_results only; no forced love or chapter gate",
    "instructions": "将每张记录对应到旁白或实际发言者。",
    "l10n": {
      "zh": {
        "name": "设计展 · 发言与记录",
        "items": [
          "“二楼的窗是他画的，厨房是我改的，那时候我们还计划住进去。”",
          "设计展上摆着一座精致的双层住宅模型，Elise站在模型旁。",
          "她把模型旋转半圈，露出两个小小的名字缩写。"
        ],
        "success": "发言来源已对应。人物说过的话仍不等于独立证实的结论。",
        "instructions": "将每张记录对应到旁白或实际发言者。",
        "choices": [
          "旁白记录",
          "Elise"
        ]
      },
      "en": {
        "name": "Design Exhibition · Voices and records",
        "items": [
          "“He drew the upstairs windows. I redesigned the kitchen. We were planning to live there, back then.”",
          "A beautifully detailed two-story house model sits on display. Elise stands beside it.",
          "She turns the model halfway around, revealing two sets of tiny initials."
        ],
        "success": "The sources are matched. A character’s statement is not an independently verified conclusion.",
        "instructions": "Match each record to the narration or the person who actually said it.",
        "choices": [
          "Narrative record",
          "Elise"
        ]
      },
      "ja": {
        "name": "デザイン展 · 発言と記録",
        "items": [
          "「二階の窓は彼が設計して、キッチンは私が直したの。あの頃は二人で住むつもりだったわ」",
          "デザイン展には精巧な二階建て住宅の模型が置かれ、その隣にエリーズが立っている。",
          "彼女が模型を半回転させると、小さな二人のイニシャルが現れる。"
        ],
        "success": "発言元を対応させました。人物の発言は独立した検証による結論ではありません。",
        "instructions": "記録を語り、または実際に発言した人物に対応させてください。",
        "choices": [
          "語りの記録",
          "Elise"
        ]
      },
      "ko": {
        "name": "건축 전시 · 발언과 기록",
        "items": [
          "“2층 창문은 그가 그렸고, 주방은 제가 고쳤어요. 그때는 함께 들어가 살 생각이었죠.”",
          "디자인 전시에 정교한 2층 주택 모형이 놓여 있다. Elise가 그 옆에 서 있다.",
          "그녀가 모형을 반 바퀴 돌리자 작은 이니셜 두 개가 나타난다."
        ],
        "success": "발언 출처를 연결했어요. 인물의 말이 독립적으로 검증된 결론은 아니에요.",
        "instructions": "기록을 서술 또는 실제 발언한 인물과 연결하세요.",
        "choices": [
          "서술 기록",
          "Elise"
        ]
      },
      "es": {
        "name": "Exposición de diseño · Voces y registros",
        "items": [
          "“Él dibujó las ventanas de arriba. Yo rediseñé la cocina. En aquel entonces pensábamos vivir allí.”",
          "Se exhibe una preciosa maqueta de una casa de dos plantas. Elise está a su lado.",
          "Gira la maqueta a medias y deja ver dos pares de iniciales diminutas."
        ],
        "success": "Las fuentes están identificadas. Una declaración no equivale a una conclusión verificada de forma independiente.",
        "instructions": "Relaciona cada registro con la narración o con quien lo dijo.",
        "choices": [
          "Registro narrativo",
          "Elise"
        ]
      }
    },
    "production_derived": true,
    "provenance": {
      "scene_id": "friday_c04s01",
      "selection": "Unconditional scene narration/dialogue only; each language uses its authored scene text; conditional branches excluded.",
      "localized_scripts": {
        "zh": "source/friday/script.zh-CN.md",
        "en": "source/friday/script.en-US.md",
        "ja": "source/friday/script.ja.md",
        "ko": "translations/friday/script.ko.md",
        "es": "source/friday/script.es.md"
      }
    },
    "targets": [
      "旁白记录",
      "Elise"
    ]
  },
  {
    "id": "friday_extra06",
    "name": "公共咖啡区 · 观察与陈述",
    "scene_id": "friday_c04s02",
    "mechanic": "categorize",
    "items": [
      "“你不能一边签意向书，一边叫所有人等你改变主意。”",
      "公共咖啡区内，Elise将出售工作室的提案摊开。",
      "她的咖啡已经凉了，文件仍然停在签字位置。"
    ],
    "answer": [
      "stated",
      "observed",
      "observed"
    ],
    "input": "点击排序或使用对应项选择框",
    "max_attempts": 3,
    "skip_allowed": true,
    "success_feedback": "已区分旁白记录与人物陈述；动机和未公开信息仍不据此推定。",
    "failure_feedback": "可重试，也可跳过；不影响主线完成条件。",
    "success_flag": "mg_friday_extra06_win",
    "skip_flag": "mg_friday_extra06_skip",
    "state_effect": "optional_game_results only; no forced love or chapter gate",
    "instructions": "区分本场的旁白记录和人物本人作出的陈述。",
    "l10n": {
      "zh": {
        "name": "公共咖啡区 · 观察与陈述",
        "items": [
          "“你不能一边签意向书，一边叫所有人等你改变主意。”",
          "公共咖啡区内，Elise将出售工作室的提案摊开。",
          "她的咖啡已经凉了，文件仍然停在签字位置。"
        ],
        "success": "已区分旁白记录与人物陈述；动机和未公开信息仍不据此推定。",
        "instructions": "区分本场的旁白记录和人物本人作出的陈述。",
        "choices": [
          "旁白中的可见记录",
          "人物自己的陈述"
        ]
      },
      "en": {
        "name": "Public Café Area · Observation and testimony",
        "items": [
          "“You can't sign a letter of intent and expect everyone to wait around while you change your mind.”",
          "Elise spreads out the proposal to sell the studio.",
          "Her coffee has gone cold, and the papers are still open at the signature line."
        ],
        "success": "Narrative records and personal statements are separate. Motives and undisclosed information remain unknown.",
        "instructions": "Distinguish the narrative record from statements made by a character.",
        "choices": [
          "Visible narrative record",
          "Character's own statement"
        ]
      },
      "ja": {
        "name": "共用カフェスペース · 観察と証言",
        "items": [
          "「意向書に署名しておいて、気が変わるまで全員に待ってろなんて言えないでしょう」",
          "共用カフェスペースで、エリーズが事務所売却の提案書を広げる。",
          "彼女のコーヒーはすっかり冷め、書類は署名欄を開いたままだ。"
        ],
        "success": "語りの記録と本人の発言を分けました。動機や未公開情報は推測しません。",
        "instructions": "語りの記録と人物自身の発言を区別してください。",
        "choices": [
          "語りで示された記録",
          "人物自身の発言"
        ]
      },
      "ko": {
        "name": "공개 카페 · 관찰과 진술",
        "items": [
          "“의향서에 서명해 놓고, 모두에게 마음을 바꿀 때까지 기다리라고 할 순 없어.”",
          "공용 카페 구역에서 Elise가 사무소 매각 제안서를 펼친다.",
          "그녀의 커피는 이미 식었다. 문서는 여전히 서명하는 부분에 펼쳐져 있다."
        ],
        "success": "서술 기록과 개인 진술을 구분했어요. 동기나 공개되지 않은 정보는 추정하지 않아요.",
        "instructions": "서술 기록과 인물 자신의 진술을 구분하세요.",
        "choices": [
          "서술에 나타난 기록",
          "인물 자신의 진술"
        ]
      },
      "es": {
        "name": "Cafetería pública · Observación y testimonio",
        "items": [
          "“No puedes firmar una carta de intenciones y esperar que todos aguarden mientras cambias de opinión.”",
          "Elise despliega la propuesta de venta del estudio.",
          "Su café se ha enfriado y los documentos siguen abiertos por la línea de firma."
        ],
        "success": "Los registros narrativos y las declaraciones personales quedan separados. No se deducen motivos ni información privada.",
        "instructions": "Distingue el registro narrativo de las declaraciones de un personaje.",
        "choices": [
          "Registro visible en la narración",
          "Declaración del personaje"
        ]
      }
    },
    "production_derived": true,
    "provenance": {
      "scene_id": "friday_c04s02",
      "selection": "Unconditional scene narration/dialogue only; each language uses its authored scene text; conditional branches excluded.",
      "localized_scripts": {
        "zh": "source/friday/script.zh-CN.md",
        "en": "source/friday/script.en-US.md",
        "ja": "source/friday/script.ja.md",
        "ko": "translations/friday/script.ko.md",
        "es": "source/friday/script.es.md"
      }
    },
    "categories": [
      "observed",
      "stated"
    ]
  },
  {
    "id": "friday_extra07",
    "name": "周五市场 · 场景重建",
    "scene_id": "friday_c05s01",
    "mechanic": "sort",
    "items": [
      "旁白记录：卖花的人把最后一束洋桔梗移到遮阳篷下。",
      "旁白记录：周五市场的橘子堆得像一座小山，Daniel拿着两张食谱。",
      "Daniel：“今天不听我的计划，你可以挑菜单，也可以什么都不买。”"
    ],
    "answer": [
      1,
      2,
      0
    ],
    "input": "点击排序或使用对应项选择框",
    "max_attempts": 3,
    "skip_allowed": true,
    "success_feedback": "已按本场呈现的顺序复原记录。复原记录不会替任何人决定关系。",
    "failure_feedback": "可重试，也可跳过；不影响主线完成条件。",
    "success_flag": "mg_friday_extra07_win",
    "skip_flag": "mg_friday_extra07_skip",
    "state_effect": "optional_game_results only; no forced love or chapter gate",
    "instructions": "按本场出现的顺序排列三张记录卡。",
    "l10n": {
      "zh": {
        "name": "周五市场 · 场景重建",
        "items": [
          "旁白记录：卖花的人把最后一束洋桔梗移到遮阳篷下。",
          "旁白记录：周五市场的橘子堆得像一座小山，Daniel拿着两张食谱。",
          "Daniel：“今天不听我的计划，你可以挑菜单，也可以什么都不买。”"
        ],
        "success": "已按本场呈现的顺序复原记录。复原记录不会替任何人决定关系。",
        "instructions": "按本场出现的顺序排列三张记录卡。"
      },
      "en": {
        "name": "Friday Market · Reconstruct the scene",
        "items": [
          "Narrative record：A florist moves the last bunch of lisianthus beneath the awning.",
          "Narrative record：Oranges are piled high at the Friday market. Daniel holds two recipe cards.",
          "Daniel：“No following my plan today. You can choose the menu, or we can buy nothing at all.”"
        ],
        "success": "The records follow their order in this scene. Reconstructing events does not decide anyone’s relationship.",
        "instructions": "Put the three record cards in the order presented in this scene."
      },
      "ja": {
        "name": "金曜のマーケット · 場面を復元",
        "items": [
          "語りの記録：花屋が最後のトルコキキョウの花束を日よけの下へ移す。",
          "語りの記録：金曜のマーケットにはオレンジが山積みになっている。ダニエルはレシピを二枚持っている。",
          "Daniel：「今日は僕の計画は無視して。メニューを決めてもいいし、何も買わなくてもいい」"
        ],
        "success": "この場面で示された順に記録を復元しました。関係を誰かの代わりに決めるものではありません。",
        "instructions": "三枚の記録をこの場面に登場した順に並べてください。"
      },
      "ko": {
        "name": "금요일 시장 · 장면 재구성",
        "items": [
          "서술 기록：꽃을 파는 사람이 마지막 리시안셔스 한 다발을 차양 밑으로 옮긴다.",
          "서술 기록：금요일 시장의 오렌지가 작은 산처럼 쌓여 있다. Daniel은 레시피 두 장을 들고 있다.",
          "Daniel：“오늘은 내 계획을 따르지 말아요. 메뉴를 골라도 좋고, 아무것도 안 사도 돼요.”"
        ],
        "success": "이 장면에 제시된 순서로 기록을 복원했어요. 관계를 대신 결정하는 것은 아니에요.",
        "instructions": "세 기록 카드를 이 장면에 나온 순서로 배열하세요."
      },
      "es": {
        "name": "Mercado del viernes · Reconstruir la escena",
        "items": [
          "Registro narrativo：Una florista mueve el último ramo de lisianthus bajo el toldo.",
          "Registro narrativo：Las naranjas se amontonan en el mercado del viernes. Daniel sostiene dos tarjetas con recetas.",
          "Daniel：“Hoy no seguimos mi plan. Puedes elegir el menú, o podemos no comprar nada.”"
        ],
        "success": "Los registros siguen el orden de esta escena. Reconstruir los hechos no decide ninguna relación.",
        "instructions": "Ordena las tres tarjetas según aparecen en esta escena."
      }
    },
    "production_derived": true,
    "provenance": {
      "scene_id": "friday_c05s01",
      "selection": "Unconditional scene narration/dialogue only; each language uses its authored scene text; conditional branches excluded.",
      "localized_scripts": {
        "zh": "source/friday/script.zh-CN.md",
        "en": "source/friday/script.en-US.md",
        "ja": "source/friday/script.ja.md",
        "ko": "translations/friday/script.ko.md",
        "es": "source/friday/script.es.md"
      }
    }
  },
  {
    "id": "friday_extra08",
    "name": "医院餐厅 · 场景重建",
    "scene_id": "friday_c06s01",
    "mechanic": "sort",
    "items": [
      "旁白记录：几位同事开始讨论设计师的名字。",
      "旁白记录：医院餐厅的午餐托盘还没撤走，科室主任拿来新中心讨论通知。",
      "主任：“新楼的术后转运动线需要临床反馈，你可以提交书面意见。”"
    ],
    "answer": [
      1,
      2,
      0
    ],
    "input": "点击排序或使用对应项选择框",
    "max_attempts": 3,
    "skip_allowed": true,
    "success_feedback": "已按本场呈现的顺序复原记录。复原记录不会替任何人决定关系。",
    "failure_feedback": "可重试，也可跳过；不影响主线完成条件。",
    "success_flag": "mg_friday_extra08_win",
    "skip_flag": "mg_friday_extra08_skip",
    "state_effect": "optional_game_results only; no forced love or chapter gate",
    "instructions": "按本场出现的顺序排列三张记录卡。",
    "l10n": {
      "zh": {
        "name": "医院餐厅 · 场景重建",
        "items": [
          "旁白记录：几位同事开始讨论设计师的名字。",
          "旁白记录：医院餐厅的午餐托盘还没撤走，科室主任拿来新中心讨论通知。",
          "主任：“新楼的术后转运动线需要临床反馈，你可以提交书面意见。”"
        ],
        "success": "已按本场呈现的顺序复原记录。复原记录不会替任何人决定关系。",
        "instructions": "按本场出现的顺序排列三张记录卡。"
      },
      "en": {
        "name": "Hospital Cafeteria · Reconstruct the scene",
        "items": [
          "Narrative record：Several colleagues begin discussing the architect by name.",
          "Narrative record：Lunch trays are still on the tables when your department head brings a notice about the new center.",
          "Department Head：“We need clinical feedback on the post-operative transport route. You can submit written comments.”"
        ],
        "success": "The records follow their order in this scene. Reconstructing events does not decide anyone’s relationship.",
        "instructions": "Put the three record cards in the order presented in this scene."
      },
      "ja": {
        "name": "病院の食堂 · 場面を復元",
        "items": [
          "語りの記録：同僚たちが設計者の名前について話し始める。",
          "語りの記録：昼食のトレーがまだ片づいていない病院の食堂に、診療科長が新センターについての会議の案内を持ってくる。",
          "診療科長：「新棟の術後搬送の動線について、臨床側の意見が必要です。書面で意見を出してください」"
        ],
        "success": "この場面で示された順に記録を復元しました。関係を誰かの代わりに決めるものではありません。",
        "instructions": "三枚の記録をこの場面に登場した順に並べてください。"
      },
      "ko": {
        "name": "병원 식당 · 장면 재구성",
        "items": [
          "서술 기록：몇몇 동료가 설계자의 이름을 이야기하기 시작한다.",
          "서술 기록：병원 식당의 점심 식판이 아직 치워지지 않았다. 과장이 새 센터 논의 공지를 가져온다.",
          "主任：“신관의 수술 후 환자 이송 동선에 임상 의견이 필요해요. 서면으로 제출할 수 있어요.”"
        ],
        "success": "이 장면에 제시된 순서로 기록을 복원했어요. 관계를 대신 결정하는 것은 아니에요.",
        "instructions": "세 기록 카드를 이 장면에 나온 순서로 배열하세요."
      },
      "es": {
        "name": "Cafetería del hospital · Reconstruir la escena",
        "items": [
          "Registro narrativo：Varios compañeros empiezan a hablar del arquitecto por su nombre.",
          "Registro narrativo：Las bandejas siguen en las mesas cuando el jefe de departamento trae un aviso sobre el nuevo centro.",
          "Jefe de departamento：“Necesitamos comentarios clínicos sobre el recorrido posoperatorio. Puedes presentarlos por escrito.”"
        ],
        "success": "Los registros siguen el orden de esta escena. Reconstruir los hechos no decide ninguna relación.",
        "instructions": "Ordena las tres tarjetas según aparecen en esta escena."
      }
    },
    "production_derived": true,
    "provenance": {
      "scene_id": "friday_c06s01",
      "selection": "Unconditional scene narration/dialogue only; each language uses its authored scene text; conditional branches excluded.",
      "localized_scripts": {
        "zh": "source/friday/script.zh-CN.md",
        "en": "source/friday/script.en-US.md",
        "ja": "source/friday/script.ja.md",
        "ko": "translations/friday/script.ko.md",
        "es": "source/friday/script.es.md"
      }
    }
  },
  {
    "id": "friday_extra09",
    "name": "建筑工作室 · 观察与陈述",
    "scene_id": "friday_c06s02",
    "mechanic": "categorize",
    "items": [
      "“你周五应该早点休息，我原本想订一个郊外的地方。”",
      "建筑工作室里，Daniel听见你当天的工作安排后翻开手机日历。",
      "他说完，手指在预订页面上停下来。"
    ],
    "answer": [
      "stated",
      "observed",
      "observed"
    ],
    "input": "点击排序或使用对应项选择框",
    "max_attempts": 3,
    "skip_allowed": true,
    "success_feedback": "已区分旁白记录与人物陈述；动机和未公开信息仍不据此推定。",
    "failure_feedback": "可重试，也可跳过；不影响主线完成条件。",
    "success_flag": "mg_friday_extra09_win",
    "skip_flag": "mg_friday_extra09_skip",
    "state_effect": "optional_game_results only; no forced love or chapter gate",
    "instructions": "区分本场的旁白记录和人物本人作出的陈述。",
    "l10n": {
      "zh": {
        "name": "建筑工作室 · 观察与陈述",
        "items": [
          "“你周五应该早点休息，我原本想订一个郊外的地方。”",
          "建筑工作室里，Daniel听见你当天的工作安排后翻开手机日历。",
          "他说完，手指在预订页面上停下来。"
        ],
        "success": "已区分旁白记录与人物陈述；动机和未公开信息仍不据此推定。",
        "instructions": "区分本场的旁白记录和人物本人作出的陈述。",
        "choices": [
          "旁白中的可见记录",
          "人物自己的陈述"
        ]
      },
      "en": {
        "name": "Architecture Studio · Observation and testimony",
        "items": [
          "“You should get some rest on Friday. I was going to book somewhere outside the city.”",
          "After hearing about your schedule, Daniel opens his phone calendar.",
          "He stops with his finger hovering over the booking page."
        ],
        "success": "Narrative records and personal statements are separate. Motives and undisclosed information remain unknown.",
        "instructions": "Distinguish the narrative record from statements made by a character.",
        "choices": [
          "Visible narrative record",
          "Character's own statement"
        ]
      },
      "ja": {
        "name": "建築設計事務所 · 観察と証言",
        "items": [
          "「金曜は早く休んだほうがいいですね。郊外にいい場所を予約しようと思ってたんです」",
          "その日の勤務予定を聞いたダニエルが、スマホのカレンダーを開く。",
          "そう言って、予約画面の上で指が止まる。"
        ],
        "success": "語りの記録と本人の発言を分けました。動機や未公開情報は推測しません。",
        "instructions": "語りの記録と人物自身の発言を区別してください。",
        "choices": [
          "語りで示された記録",
          "人物自身の発言"
        ]
      },
      "ko": {
        "name": "건축 작업실 · 관찰과 진술",
        "items": [
          "“금요일에는 일찍 쉬는 게 좋겠어요. 교외에 어디를 예약하려고 했는데.”",
          "건축 작업실에서 Daniel은 당신의 당일 업무 일정을 듣고 휴대폰 달력을 연다.",
          "말을 마친 그의 손가락이 예약 화면 위에서 멈춘다."
        ],
        "success": "서술 기록과 개인 진술을 구분했어요. 동기나 공개되지 않은 정보는 추정하지 않아요.",
        "instructions": "서술 기록과 인물 자신의 진술을 구분하세요.",
        "choices": [
          "서술에 나타난 기록",
          "인물 자신의 진술"
        ]
      },
      "es": {
        "name": "Estudio de arquitectura · Observación y testimonio",
        "items": [
          "“Deberías descansar el viernes. Pensaba reservar un sitio fuera de la ciudad.”",
          "Tras oír tu horario, Daniel abre el calendario del teléfono.",
          "Se detiene con el dedo suspendido sobre la página de reservas."
        ],
        "success": "Los registros narrativos y las declaraciones personales quedan separados. No se deducen motivos ni información privada.",
        "instructions": "Distingue el registro narrativo de las declaraciones de un personaje.",
        "choices": [
          "Registro visible en la narración",
          "Declaración del personaje"
        ]
      }
    },
    "production_derived": true,
    "provenance": {
      "scene_id": "friday_c06s02",
      "selection": "Unconditional scene narration/dialogue only; each language uses its authored scene text; conditional branches excluded.",
      "localized_scripts": {
        "zh": "source/friday/script.zh-CN.md",
        "en": "source/friday/script.en-US.md",
        "ja": "source/friday/script.ja.md",
        "ko": "translations/friday/script.ko.md",
        "es": "source/friday/script.es.md"
      }
    },
    "categories": [
      "observed",
      "stated"
    ]
  },
  {
    "id": "friday_extra10",
    "name": "医院项目公开说明会 · 场景重建",
    "scene_id": "friday_c07s01",
    "mechanic": "sort",
    "items": [
      "旁白记录：Daniel坐在设计方席位，没有与你进行私人交流。",
      "旁白记录：医院公开说明会的模型上，术后转运通道被标成了红色。",
      "项目经理：“削减预算后的方案将重新评估，所有意见进入记录。”"
    ],
    "answer": [
      1,
      2,
      0
    ],
    "input": "点击排序或使用对应项选择框",
    "max_attempts": 3,
    "skip_allowed": true,
    "success_feedback": "已按本场呈现的顺序复原记录。复原记录不会替任何人决定关系。",
    "failure_feedback": "可重试，也可跳过；不影响主线完成条件。",
    "success_flag": "mg_friday_extra10_win",
    "skip_flag": "mg_friday_extra10_skip",
    "state_effect": "optional_game_results only; no forced love or chapter gate",
    "instructions": "按本场出现的顺序排列三张记录卡。",
    "l10n": {
      "zh": {
        "name": "医院项目公开说明会 · 场景重建",
        "items": [
          "旁白记录：Daniel坐在设计方席位，没有与你进行私人交流。",
          "旁白记录：医院公开说明会的模型上，术后转运通道被标成了红色。",
          "项目经理：“削减预算后的方案将重新评估，所有意见进入记录。”"
        ],
        "success": "已按本场呈现的顺序复原记录。复原记录不会替任何人决定关系。",
        "instructions": "按本场出现的顺序排列三张记录卡。"
      },
      "en": {
        "name": "Public Hospital Project Briefing · Reconstruct the scene",
        "items": [
          "Narrative record：Daniel sits with the design team and doesn't initiate a personal conversation with you.",
          "Narrative record：The post-operative transport corridor is highlighted red on the model.",
          "Project Manager：“The revised proposal will be reviewed in light of the budget cuts. All feedback will go on record.”"
        ],
        "success": "The records follow their order in this scene. Reconstructing events does not decide anyone’s relationship.",
        "instructions": "Put the three record cards in the order presented in this scene."
      },
      "ja": {
        "name": "病院プロジェクトの公開説明会 · 場面を復元",
        "items": [
          "語りの記録：ダニエルは設計側の席に座り、あなたとは個人的な会話を交わさない。",
          "語りの記録：病院の公開説明会の模型では、術後の患者搬送ルートが赤く表示されている。",
          "プロジェクト責任者：「予算削減後の案は再評価します。すべての意見を記録に残します」"
        ],
        "success": "この場面で示された順に記録を復元しました。関係を誰かの代わりに決めるものではありません。",
        "instructions": "三枚の記録をこの場面に登場した順に並べてください。"
      },
      "ko": {
        "name": "공개 사업 설명회 · 장면 재구성",
        "items": [
          "서술 기록：Daniel은 설계사 측 자리에 앉아 당신과 사적으로 대화하지 않는다.",
          "서술 기록：병원 공개 설명회의 모형에서 수술 후 환자 이송 통로가 붉게 표시되어 있다.",
          "项目经理：“예산 삭감에 따른 설계안은 재평가합니다. 모든 의견은 기록에 남습니다.”"
        ],
        "success": "이 장면에 제시된 순서로 기록을 복원했어요. 관계를 대신 결정하는 것은 아니에요.",
        "instructions": "세 기록 카드를 이 장면에 나온 순서로 배열하세요."
      },
      "es": {
        "name": "Presentación pública del proyecto del hospital · Reconstruir la escena",
        "items": [
          "Registro narrativo：Daniel está sentado con el equipo de diseño y no inicia una conversación personal contigo.",
          "Registro narrativo：El corredor de traslado posoperatorio está resaltado en rojo en la maqueta.",
          "Responsable de proyecto：“Se revisará la propuesta modificada a la luz de los recortes. Todos los comentarios quedarán registrados.”"
        ],
        "success": "Los registros siguen el orden de esta escena. Reconstruir los hechos no decide ninguna relación.",
        "instructions": "Ordena las tres tarjetas según aparecen en esta escena."
      }
    },
    "production_derived": true,
    "provenance": {
      "scene_id": "friday_c07s01",
      "selection": "Unconditional scene narration/dialogue only; each language uses its authored scene text; conditional branches excluded.",
      "localized_scripts": {
        "zh": "source/friday/script.zh-CN.md",
        "en": "source/friday/script.en-US.md",
        "ja": "source/friday/script.ja.md",
        "ko": "translations/friday/script.ko.md",
        "es": "source/friday/script.es.md"
      }
    }
  },
  {
    "id": "friday_extra11",
    "name": "独立咨询室 · 场景重建",
    "scene_id": "friday_c07s02",
    "mechanic": "sort",
    "items": [
      "旁白记录：她列出回避直接评审的可行路径。",
      "旁白记录：独立咨询室的工作人员把利益冲突说明表与临床反馈表分别递过来。",
      "工作人员：“专业意见可以提交，私人关系不需要披露无关细节。”"
    ],
    "answer": [
      1,
      2,
      0
    ],
    "input": "点击排序或使用对应项选择框",
    "max_attempts": 3,
    "skip_allowed": true,
    "success_feedback": "已按本场呈现的顺序复原记录。复原记录不会替任何人决定关系。",
    "failure_feedback": "可重试，也可跳过；不影响主线完成条件。",
    "success_flag": "mg_friday_extra11_win",
    "skip_flag": "mg_friday_extra11_skip",
    "state_effect": "optional_game_results only; no forced love or chapter gate",
    "instructions": "按本场出现的顺序排列三张记录卡。",
    "l10n": {
      "zh": {
        "name": "独立咨询室 · 场景重建",
        "items": [
          "旁白记录：她列出回避直接评审的可行路径。",
          "旁白记录：独立咨询室的工作人员把利益冲突说明表与临床反馈表分别递过来。",
          "工作人员：“专业意见可以提交，私人关系不需要披露无关细节。”"
        ],
        "success": "已按本场呈现的顺序复原记录。复原记录不会替任何人决定关系。",
        "instructions": "按本场出现的顺序排列三张记录卡。"
      },
      "en": {
        "name": "Independent Consultation Room · Reconstruct the scene",
        "items": [
          "Narrative record：She explains options for recusing yourself from direct evaluation.",
          "Narrative record：A staff member provides separate forms for conflicts of interest and clinical feedback.",
          "Staff Member：“You can submit your professional opinion without disclosing irrelevant details of your private life.”"
        ],
        "success": "The records follow their order in this scene. Reconstructing events does not decide anyone’s relationship.",
        "instructions": "Put the three record cards in the order presented in this scene."
      },
      "ja": {
        "name": "独立相談室 · 場面を復元",
        "items": [
          "語りの記録：彼女は直接審査から外れるために取れる方法を示す。",
          "語りの記録：独立相談室の担当者が利益相反の申告書と臨床意見書を別々に差し出す。",
          "担当者：「専門的なご意見は提出できます。個人的な関係について、無関係な詳細まで明かす必要はありません」"
        ],
        "success": "この場面で示された順に記録を復元しました。関係を誰かの代わりに決めるものではありません。",
        "instructions": "三枚の記録をこの場面に登場した順に並べてください。"
      },
      "ko": {
        "name": "독립 상담실 · 장면 재구성",
        "items": [
          "서술 기록：그녀가 직접 심사에서 회피할 수 있는 절차들을 제시한다.",
          "서술 기록：독립 상담실 직원이 이해충돌 설명서와 임상 의견서를 각각 건넨다.",
          "工作人员：“전문 의견은 제출하셔도 됩니다. 사적인 관계의 무관한 세부 사항까지 공개할 필요는 없어요.”"
        ],
        "success": "이 장면에 제시된 순서로 기록을 복원했어요. 관계를 대신 결정하는 것은 아니에요.",
        "instructions": "세 기록 카드를 이 장면에 나온 순서로 배열하세요."
      },
      "es": {
        "name": "Sala de consulta independiente · Reconstruir la escena",
        "items": [
          "Registro narrativo：Explica las opciones para apartarte de la evaluación directa.",
          "Registro narrativo：Una empleada proporciona formularios separados para conflictos de intereses y observaciones clínicas.",
          "Personal：“Puedes presentar tu opinión profesional sin revelar detalles irrelevantes de tu vida privada.”"
        ],
        "success": "Los registros siguen el orden de esta escena. Reconstruir los hechos no decide ninguna relación.",
        "instructions": "Ordena las tres tarjetas según aparecen en esta escena."
      }
    },
    "production_derived": true,
    "provenance": {
      "scene_id": "friday_c07s02",
      "selection": "Unconditional scene narration/dialogue only; each language uses its authored scene text; conditional branches excluded.",
      "localized_scripts": {
        "zh": "source/friday/script.zh-CN.md",
        "en": "source/friday/script.en-US.md",
        "ja": "source/friday/script.ja.md",
        "ko": "translations/friday/script.ko.md",
        "es": "source/friday/script.es.md"
      }
    }
  },
  {
    "id": "friday_extra12",
    "name": "公共展馆 · 观察与陈述",
    "scene_id": "friday_c08s02",
    "mechanic": "categorize",
    "items": [
      "“他在处理授信续期，不是跟我约会，你不必猜这一点。”",
      "公共展馆里，Elise正在撤下一块事务所的展板。",
      "她将属于自己的文件放进包里，不透露银行的私人资料。"
    ],
    "answer": [
      "stated",
      "observed",
      "observed"
    ],
    "input": "点击排序或使用对应项选择框",
    "max_attempts": 3,
    "skip_allowed": true,
    "success_feedback": "已区分旁白记录与人物陈述；动机和未公开信息仍不据此推定。",
    "failure_feedback": "可重试，也可跳过；不影响主线完成条件。",
    "success_flag": "mg_friday_extra12_win",
    "skip_flag": "mg_friday_extra12_skip",
    "state_effect": "optional_game_results only; no forced love or chapter gate",
    "instructions": "区分本场的旁白记录和人物本人作出的陈述。",
    "l10n": {
      "zh": {
        "name": "公共展馆 · 观察与陈述",
        "items": [
          "“他在处理授信续期，不是跟我约会，你不必猜这一点。”",
          "公共展馆里，Elise正在撤下一块事务所的展板。",
          "她将属于自己的文件放进包里，不透露银行的私人资料。"
        ],
        "success": "已区分旁白记录与人物陈述；动机和未公开信息仍不据此推定。",
        "instructions": "区分本场的旁白记录和人物本人作出的陈述。",
        "choices": [
          "旁白中的可见记录",
          "人物自己的陈述"
        ]
      },
      "en": {
        "name": "Public Exhibition Hall · Observation and testimony",
        "items": [
          "“He's dealing with a credit renewal, not going on a date with me. You don't need to wonder about that.”",
          "Elise is taking down one of the firm's exhibition boards.",
          "She puts her own documents into her bag, without divulging private bank information."
        ],
        "success": "Narrative records and personal statements are separate. Motives and undisclosed information remain unknown.",
        "instructions": "Distinguish the narrative record from statements made by a character.",
        "choices": [
          "Visible narrative record",
          "Character's own statement"
        ]
      },
      "ja": {
        "name": "公開展示会場 · 観察と証言",
        "items": [
          "「彼は融資枠の更新手続きに追われてる。私とデートしてるわけじゃないから、そこは勘ぐらなくていいわ」",
          "公開展示会場で、エリーズが事務所の展示パネルを取り外している。",
          "彼女は自分の書類をバッグにしまい、銀行との非公開情報は明かさない。"
        ],
        "success": "語りの記録と本人の発言を分けました。動機や未公開情報は推測しません。",
        "instructions": "語りの記録と人物自身の発言を区別してください。",
        "choices": [
          "語りで示された記録",
          "人物自身の発言"
        ]
      },
      "ko": {
        "name": "공개 전시장 · 관찰과 진술",
        "items": [
          "“대출 한도 연장을 처리 중이에요. 저와 데이트하는 게 아니니 그 점은 추측하지 않아도 돼요.”",
          "공공 전시관에서 Elise가 사무소 전시판 하나를 내리고 있다.",
          "그녀는 자신의 서류를 가방에 넣는다. 은행의 사적인 자료는 공개하지 않는다."
        ],
        "success": "서술 기록과 개인 진술을 구분했어요. 동기나 공개되지 않은 정보는 추정하지 않아요.",
        "instructions": "서술 기록과 인물 자신의 진술을 구분하세요.",
        "choices": [
          "서술에 나타난 기록",
          "인물 자신의 진술"
        ]
      },
      "es": {
        "name": "Sala de exposiciones pública · Observación y testimonio",
        "items": [
          "“Está resolviendo una renovación de crédito, no saliendo conmigo. No tienes por qué darle vueltas a eso.”",
          "Elise está desmontando uno de los paneles del estudio.",
          "Guarda sus documentos en el bolso sin divulgar información bancaria privada."
        ],
        "success": "Los registros narrativos y las declaraciones personales quedan separados. No se deducen motivos ni información privada.",
        "instructions": "Distingue el registro narrativo de las declaraciones de un personaje.",
        "choices": [
          "Registro visible en la narración",
          "Declaración del personaje"
        ]
      }
    },
    "production_derived": true,
    "provenance": {
      "scene_id": "friday_c08s02",
      "selection": "Unconditional scene narration/dialogue only; each language uses its authored scene text; conditional branches excluded.",
      "localized_scripts": {
        "zh": "source/friday/script.zh-CN.md",
        "en": "source/friday/script.en-US.md",
        "ja": "source/friday/script.ja.md",
        "ko": "translations/friday/script.ko.md",
        "es": "source/friday/script.es.md"
      }
    },
    "categories": [
      "observed",
      "stated"
    ]
  },
  {
    "id": "friday_extra13",
    "name": "工作室 · 场景重建",
    "scene_id": "friday_c09s01",
    "mechanic": "sort",
    "items": [
      "旁白记录：他展示获准分享的员工安排，不把员工的私事交给你。",
      "旁白记录：工作室里，原本摆满模型的车间贴着清理标签。",
      "Daniel：“那台切割机可能要卖掉，这几个人的离职安排也得做。”"
    ],
    "answer": [
      1,
      2,
      0
    ],
    "input": "点击排序或使用对应项选择框",
    "max_attempts": 3,
    "skip_allowed": true,
    "success_feedback": "已按本场呈现的顺序复原记录。复原记录不会替任何人决定关系。",
    "failure_feedback": "可重试，也可跳过；不影响主线完成条件。",
    "success_flag": "mg_friday_extra13_win",
    "skip_flag": "mg_friday_extra13_skip",
    "state_effect": "optional_game_results only; no forced love or chapter gate",
    "instructions": "按本场出现的顺序排列三张记录卡。",
    "l10n": {
      "zh": {
        "name": "工作室 · 场景重建",
        "items": [
          "旁白记录：他展示获准分享的员工安排，不把员工的私事交给你。",
          "旁白记录：工作室里，原本摆满模型的车间贴着清理标签。",
          "Daniel：“那台切割机可能要卖掉，这几个人的离职安排也得做。”"
        ],
        "success": "已按本场呈现的顺序复原记录。复原记录不会替任何人决定关系。",
        "instructions": "按本场出现的顺序排列三张记录卡。"
      },
      "en": {
        "name": "Studio · Reconstruct the scene",
        "items": [
          "Narrative record：He shares staff plans he has permission to discuss, keeping employees' personal affairs private.",
          "Narrative record：Clearance labels cover the workshop that used to be full of models.",
          "Daniel：“We may have to sell that cutting machine. I need to arrange departures for several employees, too.”"
        ],
        "success": "The records follow their order in this scene. Reconstructing events does not decide anyone’s relationship.",
        "instructions": "Put the three record cards in the order presented in this scene."
      },
      "ja": {
        "name": "設計事務所 · 場面を復元",
        "items": [
          "語りの記録：彼は共有が許されている従業員の対応方針だけを見せ、個人的な事情は明かさない。",
          "語りの記録：事務所の、かつて模型でいっぱいだった作業場には、片づけ用のラベルが貼られている。",
          "Daniel：「あのカッティングマシンは売ることになるかもしれません。この人たちの退職手続きも進めないと」"
        ],
        "success": "この場面で示された順に記録を復元しました。関係を誰かの代わりに決めるものではありません。",
        "instructions": "三枚の記録をこの場面に登場した順に並べてください。"
      },
      "ko": {
        "name": "작업실 · 장면 재구성",
        "items": [
          "서술 기록：그는 공유가 허가된 직원 배치 계획을 보여 준다. 직원의 사생활까지 당신에게 넘기지는 않는다.",
          "서술 기록：작업실에서 원래 모형으로 가득했던 작업장에 정리 라벨이 붙어 있다.",
          "Daniel：“저 절단기는 팔아야 할지도 몰라요. 이 직원들의 퇴사 절차도 마련해야 하고요.”"
        ],
        "success": "이 장면에 제시된 순서로 기록을 복원했어요. 관계를 대신 결정하는 것은 아니에요.",
        "instructions": "세 기록 카드를 이 장면에 나온 순서로 배열하세요."
      },
      "es": {
        "name": "Estudio · Reconstruir la escena",
        "items": [
          "Registro narrativo：Comparte los planes de personal que está autorizado a comentar, respetando su intimidad.",
          "Registro narrativo：Las etiquetas de liquidación cubren el taller que antes estaba lleno de maquetas.",
          "Daniel：“Quizá tengamos que vender esa máquina de corte. También debo organizar la salida de varios empleados.”"
        ],
        "success": "Los registros siguen el orden de esta escena. Reconstruir los hechos no decide ninguna relación.",
        "instructions": "Ordena las tres tarjetas según aparecen en esta escena."
      }
    },
    "production_derived": true,
    "provenance": {
      "scene_id": "friday_c09s01",
      "selection": "Unconditional scene narration/dialogue only; each language uses its authored scene text; conditional branches excluded.",
      "localized_scripts": {
        "zh": "source/friday/script.zh-CN.md",
        "en": "source/friday/script.en-US.md",
        "ja": "source/friday/script.ja.md",
        "ko": "translations/friday/script.ko.md",
        "es": "source/friday/script.es.md"
      }
    }
  },
  {
    "id": "friday_extra14",
    "name": "咖啡馆 · 发言与记录",
    "scene_id": "friday_c09s02",
    "mechanic": "match",
    "items": [
      "“如果我接受它，至少不用再担心下个月的工资。”",
      "咖啡馆的桌面铺着两份工作方案，他把芝加哥职位放在最上面。",
      "他揉了揉眉心，承认此前把这件事说得太轻松。"
    ],
    "answer": [
      1,
      0,
      0
    ],
    "input": "点击排序或使用对应项选择框",
    "max_attempts": 3,
    "skip_allowed": true,
    "success_feedback": "发言来源已对应。人物说过的话仍不等于独立证实的结论。",
    "failure_feedback": "可重试，也可跳过；不影响主线完成条件。",
    "success_flag": "mg_friday_extra14_win",
    "skip_flag": "mg_friday_extra14_skip",
    "state_effect": "optional_game_results only; no forced love or chapter gate",
    "instructions": "将每张记录对应到旁白或实际发言者。",
    "l10n": {
      "zh": {
        "name": "咖啡馆 · 发言与记录",
        "items": [
          "“如果我接受它，至少不用再担心下个月的工资。”",
          "咖啡馆的桌面铺着两份工作方案，他把芝加哥职位放在最上面。",
          "他揉了揉眉心，承认此前把这件事说得太轻松。"
        ],
        "success": "发言来源已对应。人物说过的话仍不等于独立证实的结论。",
        "instructions": "将每张记录对应到旁白或实际发言者。",
        "choices": [
          "旁白记录",
          "Daniel"
        ]
      },
      "en": {
        "name": "Café · Voices and records",
        "items": [
          "“If I take this, at least I won't worry about next month's payroll.”",
          "Two career options cover the table. He puts the Chicago position on top.",
          "He rubs his forehead and admits he's made the decision sound easier than it was."
        ],
        "success": "The sources are matched. A character’s statement is not an independently verified conclusion.",
        "instructions": "Match each record to the narration or the person who actually said it.",
        "choices": [
          "Narrative record",
          "Daniel"
        ]
      },
      "ja": {
        "name": "カフェ · 発言と記録",
        "items": [
          "「これを引き受ければ、少なくとも来月の給料をどう払うか悩まずに済みます」",
          "カフェのテーブルに二つの仕事の案が広げられ、彼はシカゴのポストの資料を一番上に置く。",
          "彼は眉間を揉み、これまであまりにも軽く話していたと認める。"
        ],
        "success": "発言元を対応させました。人物の発言は独立した検証による結論ではありません。",
        "instructions": "記録を語り、または実際に発言した人物に対応させてください。",
        "choices": [
          "語りの記録",
          "Daniel"
        ]
      },
      "ko": {
        "name": "카페 · 발언과 기록",
        "items": [
          "“이걸 받아들이면 적어도 다음 달 급여는 더 걱정하지 않아도 돼요.”",
          "카페 탁자 위에 업무 계획 두 개가 펼쳐진다. 그가 시카고 자리 제안을 맨 위에 놓는다.",
          "그가 미간을 문지르며, 전에는 이 일을 너무 가볍게 말했다고 인정한다."
        ],
        "success": "발언 출처를 연결했어요. 인물의 말이 독립적으로 검증된 결론은 아니에요.",
        "instructions": "기록을 서술 또는 실제 발언한 인물과 연결하세요.",
        "choices": [
          "서술 기록",
          "Daniel"
        ]
      },
      "es": {
        "name": "Cafetería · Voces y registros",
        "items": [
          "“Si lo acepto, al menos no me preocuparé por las nóminas del mes que viene.”",
          "Dos opciones profesionales cubren la mesa. Coloca encima el puesto de Chicago.",
          "Se frota la frente y admite que ha presentado la decisión como algo más fácil de lo que era."
        ],
        "success": "Las fuentes están identificadas. Una declaración no equivale a una conclusión verificada de forma independiente.",
        "instructions": "Relaciona cada registro con la narración o con quien lo dijo.",
        "choices": [
          "Registro narrativo",
          "Daniel"
        ]
      }
    },
    "production_derived": true,
    "provenance": {
      "scene_id": "friday_c09s02",
      "selection": "Unconditional scene narration/dialogue only; each language uses its authored scene text; conditional branches excluded.",
      "localized_scripts": {
        "zh": "source/friday/script.zh-CN.md",
        "en": "source/friday/script.en-US.md",
        "ja": "source/friday/script.ja.md",
        "ko": "translations/friday/script.ko.md",
        "es": "source/friday/script.es.md"
      }
    },
    "targets": [
      "旁白记录",
      "Daniel"
    ]
  },
  {
    "id": "friday_extra15",
    "name": "街道 · 观察与陈述",
    "scene_id": "friday_c10s02",
    "mechanic": "categorize",
    "items": [
      "“我有一瞬间想说，我会为了你留下。”",
      "街道的红灯迟迟没有变绿，Daniel捏着折叠伞的手柄。",
      "他看着路面，重新组织了一遍话。"
    ],
    "answer": [
      "stated",
      "observed",
      "observed"
    ],
    "input": "点击排序或使用对应项选择框",
    "max_attempts": 3,
    "skip_allowed": true,
    "success_feedback": "已区分旁白记录与人物陈述；动机和未公开信息仍不据此推定。",
    "failure_feedback": "可重试，也可跳过；不影响主线完成条件。",
    "success_flag": "mg_friday_extra15_win",
    "skip_flag": "mg_friday_extra15_skip",
    "state_effect": "optional_game_results only; no forced love or chapter gate",
    "instructions": "区分本场的旁白记录和人物本人作出的陈述。",
    "l10n": {
      "zh": {
        "name": "街道 · 观察与陈述",
        "items": [
          "“我有一瞬间想说，我会为了你留下。”",
          "街道的红灯迟迟没有变绿，Daniel捏着折叠伞的手柄。",
          "他看着路面，重新组织了一遍话。"
        ],
        "success": "已区分旁白记录与人物陈述；动机和未公开信息仍不据此推定。",
        "instructions": "区分本场的旁白记录和人物本人作出的陈述。",
        "choices": [
          "旁白中的可见记录",
          "人物自己的陈述"
        ]
      },
      "en": {
        "name": "Street · Observation and testimony",
        "items": [
          "“For a moment, I wanted to tell you I'd stay for you.”",
          "The red light takes forever to change. Daniel grips the handle of his folded umbrella.",
          "He looks at the pavement and thinks through his words again."
        ],
        "success": "Narrative records and personal statements are separate. Motives and undisclosed information remain unknown.",
        "instructions": "Distinguish the narrative record from statements made by a character.",
        "choices": [
          "Visible narrative record",
          "Character's own statement"
        ]
      },
      "ja": {
        "name": "通り · 観察と証言",
        "items": [
          "「一瞬、あなたのために残るよって言いそうになったんです」",
          "通りの信号がなかなか青に変わらない。ダニエルは折り畳み傘の柄を握っている。",
          "彼は路面を見つめ、言葉を選び直す。"
        ],
        "success": "語りの記録と本人の発言を分けました。動機や未公開情報は推測しません。",
        "instructions": "語りの記録と人物自身の発言を区別してください。",
        "choices": [
          "語りで示された記録",
          "人物自身の発言"
        ]
      },
      "ko": {
        "name": "거리 · 관찰과 진술",
        "items": [
          "“순간 당신을 위해 남겠다고 말하고 싶었어요.”",
          "거리의 빨간 신호등이 좀처럼 녹색으로 바뀌지 않는다. Daniel이 접이식 우산 손잡이를 쥐고 있다.",
          "그가 노면을 보며 말을 다시 정리한다."
        ],
        "success": "서술 기록과 개인 진술을 구분했어요. 동기나 공개되지 않은 정보는 추정하지 않아요.",
        "instructions": "서술 기록과 인물 자신의 진술을 구분하세요.",
        "choices": [
          "서술에 나타난 기록",
          "인물 자신의 진술"
        ]
      },
      "es": {
        "name": "Calle · Observación y testimonio",
        "items": [
          "“Por un momento quise decirte que me quedaría por ti.”",
          "El semáforo tarda una eternidad en cambiar. Daniel aprieta el mango del paraguas plegado.",
          "Mira al suelo y vuelve a pensar sus palabras."
        ],
        "success": "Los registros narrativos y las declaraciones personales quedan separados. No se deducen motivos ni información privada.",
        "instructions": "Distingue el registro narrativo de las declaraciones de un personaje.",
        "choices": [
          "Registro visible en la narración",
          "Declaración del personaje"
        ]
      }
    },
    "production_derived": true,
    "provenance": {
      "scene_id": "friday_c10s02",
      "selection": "Unconditional scene narration/dialogue only; each language uses its authored scene text; conditional branches excluded.",
      "localized_scripts": {
        "zh": "source/friday/script.zh-CN.md",
        "en": "source/friday/script.en-US.md",
        "ja": "source/friday/script.ja.md",
        "ko": "translations/friday/script.ko.md",
        "es": "source/friday/script.es.md"
      }
    },
    "categories": [
      "observed",
      "stated"
    ]
  },
  {
    "id": "friday_extra16",
    "name": "酒店公共咖啡区 · 场景重建",
    "scene_id": "friday_c11s01",
    "mechanic": "sort",
    "items": [
      "旁白记录：门厅里来往着穿礼服的宾客，咖啡区仍向公众开放。",
      "旁白记录：婚礼酒店的公共咖啡区摆着白色鲜花，电子请柬再次亮起。",
      "旁白记录：前夫的婚礼今天举行，去不去都是你的决定。"
    ],
    "answer": [
      1,
      2,
      0
    ],
    "input": "点击排序或使用对应项选择框",
    "max_attempts": 3,
    "skip_allowed": true,
    "success_feedback": "已按本场呈现的顺序复原记录。复原记录不会替任何人决定关系。",
    "failure_feedback": "可重试，也可跳过；不影响主线完成条件。",
    "success_flag": "mg_friday_extra16_win",
    "skip_flag": "mg_friday_extra16_skip",
    "state_effect": "optional_game_results only; no forced love or chapter gate",
    "instructions": "按本场出现的顺序排列三张记录卡。",
    "l10n": {
      "zh": {
        "name": "酒店公共咖啡区 · 场景重建",
        "items": [
          "旁白记录：门厅里来往着穿礼服的宾客，咖啡区仍向公众开放。",
          "旁白记录：婚礼酒店的公共咖啡区摆着白色鲜花，电子请柬再次亮起。",
          "旁白记录：前夫的婚礼今天举行，去不去都是你的决定。"
        ],
        "success": "已按本场呈现的顺序复原记录。复原记录不会替任何人决定关系。",
        "instructions": "按本场出现的顺序排列三张记录卡。"
      },
      "en": {
        "name": "Hotel Public Café · Reconstruct the scene",
        "items": [
          "Narrative record：Guests in formal clothes pass through the lobby. The café remains open to everyone.",
          "Narrative record：White flowers decorate the hotel's public café. The digital invitation lights up again.",
          "Narrative record：Your ex-husband is getting married today. Whether you attend is up to you."
        ],
        "success": "The records follow their order in this scene. Reconstructing events does not decide anyone’s relationship.",
        "instructions": "Put the three record cards in the order presented in this scene."
      },
      "ja": {
        "name": "ホテルの共用カフェスペース · 場面を復元",
        "items": [
          "語りの記録：エントランスを礼服姿の招待客が行き交う。カフェは一般にも開放されている。",
          "語りの記録：結婚式が開かれるホテルの共用カフェには白い花が飾られている。電子招待状が再び画面に灯る。",
          "語りの記録：今日は元夫の結婚式。出席するかどうかはあなたが決めていい。"
        ],
        "success": "この場面で示された順に記録を復元しました。関係を誰かの代わりに決めるものではありません。",
        "instructions": "三枚の記録をこの場面に登場した順に並べてください。"
      },
      "ko": {
        "name": "호텔 연회장 또는 카페 · 장면 재구성",
        "items": [
          "서술 기록：예복을 입은 하객들이 현관을 오간다. 카페 구역은 여전히 일반인에게 개방되어 있다.",
          "서술 기록：결혼식이 열리는 호텔의 공용 카페에 흰 꽃이 놓여 있다. 전자 청첩장이 다시 켜진다.",
          "서술 기록：전남편의 결혼식이 오늘 열린다. 갈지 말지는 당신의 결정이다."
        ],
        "success": "이 장면에 제시된 순서로 기록을 복원했어요. 관계를 대신 결정하는 것은 아니에요.",
        "instructions": "세 기록 카드를 이 장면에 나온 순서로 배열하세요."
      },
      "es": {
        "name": "Cafetería pública del hotel · Reconstruir la escena",
        "items": [
          "Registro narrativo：Invitados vestidos de gala atraviesan el vestíbulo. La cafetería permanece abierta a todos.",
          "Registro narrativo：Flores blancas decoran la cafetería pública del hotel. La invitación digital vuelve a iluminarse.",
          "Registro narrativo：Tu exmarido se casa hoy. Asistir o no es decisión tuya."
        ],
        "success": "Los registros siguen el orden de esta escena. Reconstruir los hechos no decide ninguna relación.",
        "instructions": "Ordena las tres tarjetas según aparecen en esta escena."
      }
    },
    "production_derived": true,
    "provenance": {
      "scene_id": "friday_c11s01",
      "selection": "Unconditional scene narration/dialogue only; each language uses its authored scene text; conditional branches excluded.",
      "localized_scripts": {
        "zh": "source/friday/script.zh-CN.md",
        "en": "source/friday/script.en-US.md",
        "ja": "source/friday/script.ja.md",
        "ko": "translations/friday/script.ko.md",
        "es": "source/friday/script.es.md"
      }
    }
  },
  {
    "id": "friday_extra17",
    "name": "酒店公共走廊 · 场景重建",
    "scene_id": "friday_c11s02",
    "mechanic": "sort",
    "items": [
      "旁白记录：你可以删掉提醒，也可以把手机暂时放下。",
      "旁白记录：酒店公共走廊通向出口，前夫的短信只写着一句祝福。",
      "前夫（短信）：“希望你过得好，不用为了今天特意赶来。”"
    ],
    "answer": [
      1,
      2,
      0
    ],
    "input": "点击排序或使用对应项选择框",
    "max_attempts": 3,
    "skip_allowed": true,
    "success_feedback": "已按本场呈现的顺序复原记录。复原记录不会替任何人决定关系。",
    "failure_feedback": "可重试，也可跳过；不影响主线完成条件。",
    "success_flag": "mg_friday_extra17_win",
    "skip_flag": "mg_friday_extra17_skip",
    "state_effect": "optional_game_results only; no forced love or chapter gate",
    "instructions": "按本场出现的顺序排列三张记录卡。",
    "l10n": {
      "zh": {
        "name": "酒店公共走廊 · 场景重建",
        "items": [
          "旁白记录：你可以删掉提醒，也可以把手机暂时放下。",
          "旁白记录：酒店公共走廊通向出口，前夫的短信只写着一句祝福。",
          "前夫（短信）：“希望你过得好，不用为了今天特意赶来。”"
        ],
        "success": "已按本场呈现的顺序复原记录。复原记录不会替任何人决定关系。",
        "instructions": "按本场出现的顺序排列三张记录卡。"
      },
      "en": {
        "name": "Hotel Public Corridor · Reconstruct the scene",
        "items": [
          "Narrative record：You can dismiss the reminder or put your phone away for a while.",
          "Narrative record：The corridor leads to the exit. A text from your ex contains just one message.",
          "Ex-husband (text)：“I hope you're doing well. You don't need to make a special trip for today.”"
        ],
        "success": "The records follow their order in this scene. Reconstructing events does not decide anyone’s relationship.",
        "instructions": "Put the three record cards in the order presented in this scene."
      },
      "ja": {
        "name": "ホテルの共用廊下 · 場面を復元",
        "items": [
          "語りの記録：通知を消してもいいし、ひとまずスマホを置いてもいい。",
          "語りの記録：ホテルの共用廊下は出口へ続いている。元夫からのメッセージには一言だけ、あなたを気遣う言葉がある。",
          "元夫（メッセージ）：「元気でいてくれたらそれでいい。今日のためにわざわざ来なくていいから」"
        ],
        "success": "この場面で示された順に記録を復元しました。関係を誰かの代わりに決めるものではありません。",
        "instructions": "三枚の記録をこの場面に登場した順に並べてください。"
      },
      "ko": {
        "name": "호텔 공용 복도 · 장면 재구성",
        "items": [
          "서술 기록：알림을 지워도 되고, 휴대폰을 잠시 내려놓아도 된다.",
          "서술 기록：호텔 공용 복도는 출구로 이어진다. 전남편의 문자에는 짧은 덕담만 적혀 있다.",
          "前夫（短信）：“잘 지내길 바라. 오늘 일 때문에 일부러 올 필요는 없어.”"
        ],
        "success": "이 장면에 제시된 순서로 기록을 복원했어요. 관계를 대신 결정하는 것은 아니에요.",
        "instructions": "세 기록 카드를 이 장면에 나온 순서로 배열하세요."
      },
      "es": {
        "name": "Pasillo público del hotel · Reconstruir la escena",
        "items": [
          "Registro narrativo：Puedes descartar el recordatorio o guardar el teléfono un rato.",
          "Registro narrativo：El pasillo conduce a la salida. Un mensaje de tu ex contiene una sola frase.",
          "Exmarido (mensaje)：“Espero que estés bien. No hace falta que vengas expresamente por lo de hoy.”"
        ],
        "success": "Los registros siguen el orden de esta escena. Reconstruir los hechos no decide ninguna relación.",
        "instructions": "Ordena las tres tarjetas según aparecen en esta escena."
      }
    },
    "production_derived": true,
    "provenance": {
      "scene_id": "friday_c11s02",
      "selection": "Unconditional scene narration/dialogue only; each language uses its authored scene text; conditional branches excluded.",
      "localized_scripts": {
        "zh": "source/friday/script.zh-CN.md",
        "en": "source/friday/script.en-US.md",
        "ja": "source/friday/script.ja.md",
        "ko": "translations/friday/script.ko.md",
        "es": "source/friday/script.es.md"
      }
    }
  },
  {
    "id": "friday_extra18",
    "name": "建筑展 · 观察与陈述",
    "scene_id": "friday_c12s01",
    "mechanic": "categorize",
    "items": [
      "“他当年把每个细节都安排好了，可我想要的不是一份被填满的人生。”",
      "建筑展的旧住宅模型已经贴上撤展标签。",
      "她将自己的名字从模型说明卡上撕下，放进保存袋。"
    ],
    "answer": [
      "stated",
      "observed",
      "observed"
    ],
    "input": "点击排序或使用对应项选择框",
    "max_attempts": 3,
    "skip_allowed": true,
    "success_feedback": "已区分旁白记录与人物陈述；动机和未公开信息仍不据此推定。",
    "failure_feedback": "可重试，也可跳过；不影响主线完成条件。",
    "success_flag": "mg_friday_extra18_win",
    "skip_flag": "mg_friday_extra18_skip",
    "state_effect": "optional_game_results only; no forced love or chapter gate",
    "instructions": "区分本场的旁白记录和人物本人作出的陈述。",
    "l10n": {
      "zh": {
        "name": "建筑展 · 观察与陈述",
        "items": [
          "“他当年把每个细节都安排好了，可我想要的不是一份被填满的人生。”",
          "建筑展的旧住宅模型已经贴上撤展标签。",
          "她将自己的名字从模型说明卡上撕下，放进保存袋。"
        ],
        "success": "已区分旁白记录与人物陈述；动机和未公开信息仍不据此推定。",
        "instructions": "区分本场的旁白记录和人物本人作出的陈述。",
        "choices": [
          "旁白中的可见记录",
          "人物自己的陈述"
        ]
      },
      "en": {
        "name": "Architecture Exhibition · Observation and testimony",
        "items": [
          "“He arranged every detail back then. But I didn't want a life someone else had already filled in for me.”",
          "The old house model has been tagged for removal.",
          "Elise peels her name from the display card and slips it into a storage bag."
        ],
        "success": "Narrative records and personal statements are separate. Motives and undisclosed information remain unknown.",
        "instructions": "Distinguish the narrative record from statements made by a character.",
        "choices": [
          "Visible narrative record",
          "Character's own statement"
        ]
      },
      "ja": {
        "name": "建築展 · 観察と証言",
        "items": [
          "「あの頃、彼は何もかも手配してくれた。でも私が欲しかったのは、誰かに予定を埋め尽くされた人生じゃなかったの」",
          "建築展の古い住宅模型には撤去用のラベルが貼られている。",
          "彼女は模型の説明カードから自分の名前を剥がし、保存用の袋に入れる。"
        ],
        "success": "語りの記録と本人の発言を分けました。動機や未公開情報は推測しません。",
        "instructions": "語りの記録と人物自身の発言を区別してください。",
        "choices": [
          "語りで示された記録",
          "人物自身の発言"
        ]
      },
      "ko": {
        "name": "건축 전시 · 관찰과 진술",
        "items": [
          "“그때 그는 세부 사항을 전부 계획했어요. 하지만 제가 원한 건 남이 빈칸을 다 채워 버린 삶이 아니었어요.”",
          "건축 전시의 옛 주택 모형에 이미 전시 종료 라벨이 붙어 있다.",
          "그녀가 모형 설명 카드에서 자신의 이름을 떼어 보관 봉투에 넣는다."
        ],
        "success": "서술 기록과 개인 진술을 구분했어요. 동기나 공개되지 않은 정보는 추정하지 않아요.",
        "instructions": "서술 기록과 인물 자신의 진술을 구분하세요.",
        "choices": [
          "서술에 나타난 기록",
          "인물 자신의 진술"
        ]
      },
      "es": {
        "name": "Exposición de arquitectura · Observación y testimonio",
        "items": [
          "“Entonces organizaba hasta el último detalle. Pero no quería una vida que otra persona hubiera rellenado por mí.”",
          "La vieja maqueta de la casa lleva una etiqueta para retirarla.",
          "Elise despega su nombre de la tarjeta de exposición y lo guarda en una bolsa."
        ],
        "success": "Los registros narrativos y las declaraciones personales quedan separados. No se deducen motivos ni información privada.",
        "instructions": "Distingue el registro narrativo de las declaraciones de un personaje.",
        "choices": [
          "Registro visible en la narración",
          "Declaración del personaje"
        ]
      }
    },
    "production_derived": true,
    "provenance": {
      "scene_id": "friday_c12s01",
      "selection": "Unconditional scene narration/dialogue only; each language uses its authored scene text; conditional branches excluded.",
      "localized_scripts": {
        "zh": "source/friday/script.zh-CN.md",
        "en": "source/friday/script.en-US.md",
        "ja": "source/friday/script.ja.md",
        "ko": "translations/friday/script.ko.md",
        "es": "source/friday/script.es.md"
      }
    },
    "categories": [
      "observed",
      "stated"
    ]
  },
  {
    "id": "friday_extra19",
    "name": "公共会议室 · 场景重建",
    "scene_id": "friday_c12s02",
    "mechanic": "sort",
    "items": [
      "旁白记录：Daniel将修改后的清单交给记录员。",
      "旁白记录：公共会议室的玻璃板上列着员工交接与债务安排。",
      "Elise：“剩下的问题走正式程序，不要再用婚约时的方式谈生意。”"
    ],
    "answer": [
      1,
      2,
      0
    ],
    "input": "点击排序或使用对应项选择框",
    "max_attempts": 3,
    "skip_allowed": true,
    "success_feedback": "已按本场呈现的顺序复原记录。复原记录不会替任何人决定关系。",
    "failure_feedback": "可重试，也可跳过；不影响主线完成条件。",
    "success_flag": "mg_friday_extra19_win",
    "skip_flag": "mg_friday_extra19_skip",
    "state_effect": "optional_game_results only; no forced love or chapter gate",
    "instructions": "按本场出现的顺序排列三张记录卡。",
    "l10n": {
      "zh": {
        "name": "公共会议室 · 场景重建",
        "items": [
          "旁白记录：Daniel将修改后的清单交给记录员。",
          "旁白记录：公共会议室的玻璃板上列着员工交接与债务安排。",
          "Elise：“剩下的问题走正式程序，不要再用婚约时的方式谈生意。”"
        ],
        "success": "已按本场呈现的顺序复原记录。复原记录不会替任何人决定关系。",
        "instructions": "按本场出现的顺序排列三张记录卡。"
      },
      "en": {
        "name": "Public Meeting Room · Reconstruct the scene",
        "items": [
          "Narrative record：Daniel hands the revised list to the minute-taker.",
          "Narrative record：Staff handover and debt arrangements are listed on the glass board.",
          "Elise：“Let's deal with the rest formally. We can't run a business the way we used to handle our engagement.”"
        ],
        "success": "The records follow their order in this scene. Reconstructing events does not decide anyone’s relationship.",
        "instructions": "Put the three record cards in the order presented in this scene."
      },
      "ja": {
        "name": "共用会議室 · 場面を復元",
        "items": [
          "語りの記録：ダニエルは修正したリストを記録担当者に渡す。",
          "語りの記録：共用会議室のガラスボードに、従業員の引き継ぎと債務の処理方針が並んでいる。",
          "Elise：「残りの問題は正式な手続きで進めましょう。婚約していた頃のやり方で仕事の話をするのはもうやめて」"
        ],
        "success": "この場面で示された順に記録を復元しました。関係を誰かの代わりに決めるものではありません。",
        "instructions": "三枚の記録をこの場面に登場した順に並べてください。"
      },
      "ko": {
        "name": "공개 회의실 · 장면 재구성",
        "items": [
          "서술 기록：Daniel이 수정한 목록을 기록 담당자에게 건넨다.",
          "서술 기록：공용 회의실의 유리판에 직원 인계와 채무 처리 계획이 적혀 있다.",
          "Elise：“남은 문제는 정식 절차로 처리하자. 약혼했을 때 방식으로 사업 얘기하지 말고.”"
        ],
        "success": "이 장면에 제시된 순서로 기록을 복원했어요. 관계를 대신 결정하는 것은 아니에요.",
        "instructions": "세 기록 카드를 이 장면에 나온 순서로 배열하세요."
      },
      "es": {
        "name": "Sala de reuniones pública · Reconstruir la escena",
        "items": [
          "Registro narrativo：Daniel entrega la lista revisada a quien redacta el acta.",
          "Registro narrativo：El traspaso de personal y los acuerdos de deuda están escritos en la pizarra de cristal.",
          "Elise：“Resolvamos formalmente lo que queda. No podemos dirigir un negocio como gestionábamos nuestro compromiso.”"
        ],
        "success": "Los registros siguen el orden de esta escena. Reconstruir los hechos no decide ninguna relación.",
        "instructions": "Ordena las tres tarjetas según aparecen en esta escena."
      }
    },
    "production_derived": true,
    "provenance": {
      "scene_id": "friday_c12s02",
      "selection": "Unconditional scene narration/dialogue only; each language uses its authored scene text; conditional branches excluded.",
      "localized_scripts": {
        "zh": "source/friday/script.zh-CN.md",
        "en": "source/friday/script.en-US.md",
        "ja": "source/friday/script.ja.md",
        "ko": "translations/friday/script.ko.md",
        "es": "source/friday/script.es.md"
      }
    }
  },
  {
    "id": "friday_extra20",
    "name": "医院讲座厅 · 场景重建",
    "scene_id": "friday_c13s01",
    "mechanic": "sort",
    "items": [
      "旁白记录：同事把答辩材料放在空椅子上。",
      "旁白记录：医院讲座厅的投影上出现新中心负责人的任职要求。",
      "主任：“这个岗位需要你投入更多时间，也会有新的自主排班机会。”"
    ],
    "answer": [
      1,
      2,
      0
    ],
    "input": "点击排序或使用对应项选择框",
    "max_attempts": 3,
    "skip_allowed": true,
    "success_feedback": "已按本场呈现的顺序复原记录。复原记录不会替任何人决定关系。",
    "failure_feedback": "可重试，也可跳过；不影响主线完成条件。",
    "success_flag": "mg_friday_extra20_win",
    "skip_flag": "mg_friday_extra20_skip",
    "state_effect": "optional_game_results only; no forced love or chapter gate",
    "instructions": "按本场出现的顺序排列三张记录卡。",
    "l10n": {
      "zh": {
        "name": "医院讲座厅 · 场景重建",
        "items": [
          "旁白记录：同事把答辩材料放在空椅子上。",
          "旁白记录：医院讲座厅的投影上出现新中心负责人的任职要求。",
          "主任：“这个岗位需要你投入更多时间，也会有新的自主排班机会。”"
        ],
        "success": "已按本场呈现的顺序复原记录。复原记录不会替任何人决定关系。",
        "instructions": "按本场出现的顺序排列三张记录卡。"
      },
      "en": {
        "name": "Hospital Lecture Hall · Reconstruct the scene",
        "items": [
          "Narrative record：A colleague places the interview materials on an empty chair.",
          "Narrative record：The screen displays the requirements for leading the new center.",
          "Department Head：“This role demands more of your time, but it offers greater control over your schedule.”"
        ],
        "success": "The records follow their order in this scene. Reconstructing events does not decide anyone’s relationship.",
        "instructions": "Put the three record cards in the order presented in this scene."
      },
      "ja": {
        "name": "病院の講堂 · 場面を復元",
        "items": [
          "語りの記録：同僚が空いている椅子に昇進審査の資料を置く。",
          "語りの記録：病院の講堂のスクリーンに、新センターの責任者に求められる条件が映し出される。",
          "診療科長：「このポストでは今まで以上の時間を割く必要がありますが、勤務日程を自分で調整できる機会も増えます」"
        ],
        "success": "この場面で示された順に記録を復元しました。関係を誰かの代わりに決めるものではありません。",
        "instructions": "三枚の記録をこの場面に登場した順に並べてください。"
      },
      "ko": {
        "name": "병원 강당 · 장면 재구성",
        "items": [
          "서술 기록：동료가 빈 의자 위에 심사 자료를 놓는다.",
          "서술 기록：병원 강연실의 화면에 새 센터 책임자의 자격 요건이 나타난다.",
          "主任：“이 자리는 더 많은 시간을 들여야 하지만, 근무 일정을 자율적으로 정할 새로운 기회도 생겨요.”"
        ],
        "success": "이 장면에 제시된 순서로 기록을 복원했어요. 관계를 대신 결정하는 것은 아니에요.",
        "instructions": "세 기록 카드를 이 장면에 나온 순서로 배열하세요."
      },
      "es": {
        "name": "Auditorio del hospital · Reconstruir la escena",
        "items": [
          "Registro narrativo：Un compañero deja los materiales de la entrevista en una silla vacía.",
          "Registro narrativo：La pantalla muestra los requisitos para dirigir el nuevo centro.",
          "Jefe de departamento：“Este puesto exige más tiempo, pero ofrece mayor control sobre tu horario.”"
        ],
        "success": "Los registros siguen el orden de esta escena. Reconstruir los hechos no decide ninguna relación.",
        "instructions": "Ordena las tres tarjetas según aparecen en esta escena."
      }
    },
    "production_derived": true,
    "provenance": {
      "scene_id": "friday_c13s01",
      "selection": "Unconditional scene narration/dialogue only; each language uses its authored scene text; conditional branches excluded.",
      "localized_scripts": {
        "zh": "source/friday/script.zh-CN.md",
        "en": "source/friday/script.en-US.md",
        "ja": "source/friday/script.ja.md",
        "ko": "translations/friday/script.ko.md",
        "es": "source/friday/script.es.md"
      }
    }
  },
  {
    "id": "friday_extra21",
    "name": "餐厅 · 观察与陈述",
    "scene_id": "friday_c14s01",
    "mechanic": "categorize",
    "items": [
      "“这次我先告诉你事实，再听你想怎么做。”",
      "餐厅仍是最初那张靠窗的桌子，季节菜单已经换过一次。",
      "Daniel把一张写着最终职业选择的纸放在桌边。"
    ],
    "answer": [
      "stated",
      "observed",
      "observed"
    ],
    "input": "点击排序或使用对应项选择框",
    "max_attempts": 3,
    "skip_allowed": true,
    "success_feedback": "已区分旁白记录与人物陈述；动机和未公开信息仍不据此推定。",
    "failure_feedback": "可重试，也可跳过；不影响主线完成条件。",
    "success_flag": "mg_friday_extra21_win",
    "skip_flag": "mg_friday_extra21_skip",
    "state_effect": "optional_game_results only; no forced love or chapter gate",
    "instructions": "区分本场的旁白记录和人物本人作出的陈述。",
    "l10n": {
      "zh": {
        "name": "餐厅 · 观察与陈述",
        "items": [
          "“这次我先告诉你事实，再听你想怎么做。”",
          "餐厅仍是最初那张靠窗的桌子，季节菜单已经换过一次。",
          "Daniel把一张写着最终职业选择的纸放在桌边。"
        ],
        "success": "已区分旁白记录与人物陈述；动机和未公开信息仍不据此推定。",
        "instructions": "区分本场的旁白记录和人物本人作出的陈述。",
        "choices": [
          "旁白中的可见记录",
          "人物自己的陈述"
        ]
      },
      "en": {
        "name": "Restaurant · Observation and testimony",
        "items": [
          "“This time I'll tell you the facts first, then listen to what you want to do.”",
          "It's the same window table where you met. The seasonal menu has changed once since then.",
          "Daniel sets down a sheet with his final career choice written on it."
        ],
        "success": "Narrative records and personal statements are separate. Motives and undisclosed information remain unknown.",
        "instructions": "Distinguish the narrative record from statements made by a character.",
        "choices": [
          "Visible narrative record",
          "Character's own statement"
        ]
      },
      "ja": {
        "name": "レストラン · 観察と証言",
        "items": [
          "「今度はまず事実を伝えます。そのうえで、あなたがどうしたいのか聞かせてください」",
          "レストランは最初に座ったあの窓際のテーブル。季節のメニューは一度変わっている。",
          "ダニエルが仕事についての最終決断を書いた紙をテーブルの端に置く。"
        ],
        "success": "語りの記録と本人の発言を分けました。動機や未公開情報は推測しません。",
        "instructions": "語りの記録と人物自身の発言を区別してください。",
        "choices": [
          "語りで示された記録",
          "人物自身の発言"
        ]
      },
      "ko": {
        "name": "익숙한 식당 · 관찰과 진술",
        "items": [
          "“이번에는 사실부터 말하고, 그다음 당신이 어떻게 하고 싶은지 들을게요.”",
          "식당은 처음의 그 창가 탁자 그대로다. 계절 메뉴는 한 번 바뀌었다.",
          "Daniel이 최종 진로 선택을 적은 종이를 탁자 가장자리에 놓는다."
        ],
        "success": "서술 기록과 개인 진술을 구분했어요. 동기나 공개되지 않은 정보는 추정하지 않아요.",
        "instructions": "서술 기록과 인물 자신의 진술을 구분하세요.",
        "choices": [
          "서술에 나타난 기록",
          "인물 자신의 진술"
        ]
      },
      "es": {
        "name": "Restaurante · Observación y testimonio",
        "items": [
          "“Esta vez te contaré primero los hechos y luego escucharé lo que quieras hacer.”",
          "Es la misma mesa junto a la ventana donde os conocisteis. La carta de temporada ha cambiado una vez desde entonces.",
          "Daniel deja una hoja donde ha escrito su decisión profesional definitiva."
        ],
        "success": "Los registros narrativos y las declaraciones personales quedan separados. No se deducen motivos ni información privada.",
        "instructions": "Distingue el registro narrativo de las declaraciones de un personaje.",
        "choices": [
          "Registro visible en la narración",
          "Declaración del personaje"
        ]
      }
    },
    "production_derived": true,
    "provenance": {
      "scene_id": "friday_c14s01",
      "selection": "Unconditional scene narration/dialogue only; each language uses its authored scene text; conditional branches excluded.",
      "localized_scripts": {
        "zh": "source/friday/script.zh-CN.md",
        "en": "source/friday/script.en-US.md",
        "ja": "source/friday/script.ja.md",
        "ko": "translations/friday/script.ko.md",
        "es": "source/friday/script.es.md"
      }
    },
    "categories": [
      "observed",
      "stated"
    ]
  },
  {
    "id": "friday_extra22",
    "name": "河边 · 场景重建",
    "scene_id": "friday_c14s02",
    "mechanic": "sort",
    "items": [
      "旁白记录：他把纸折回原样，等待你的态度。",
      "旁白记录：河边的灯一盏盏亮起，他拿出自己已经确认的工作安排。",
      "Daniel：“留下或者离开，后果都由我承担。”"
    ],
    "answer": [
      1,
      2,
      0
    ],
    "input": "点击排序或使用对应项选择框",
    "max_attempts": 3,
    "skip_allowed": true,
    "success_feedback": "已按本场呈现的顺序复原记录。复原记录不会替任何人决定关系。",
    "failure_feedback": "可重试，也可跳过；不影响主线完成条件。",
    "success_flag": "mg_friday_extra22_win",
    "skip_flag": "mg_friday_extra22_skip",
    "state_effect": "optional_game_results only; no forced love or chapter gate",
    "instructions": "按本场出现的顺序排列三张记录卡。",
    "l10n": {
      "zh": {
        "name": "河边 · 场景重建",
        "items": [
          "旁白记录：他把纸折回原样，等待你的态度。",
          "旁白记录：河边的灯一盏盏亮起，他拿出自己已经确认的工作安排。",
          "Daniel：“留下或者离开，后果都由我承担。”"
        ],
        "success": "已按本场呈现的顺序复原记录。复原记录不会替任何人决定关系。",
        "instructions": "按本场出现的顺序排列三张记录卡。"
      },
      "en": {
        "name": "Riverside · Reconstruct the scene",
        "items": [
          "Narrative record：He folds the paper again and waits to hear how you feel.",
          "Narrative record：Riverside lights come on one by one as he takes out his confirmed work arrangements.",
          "Daniel：“Whether I stay or go, the consequences are mine.”"
        ],
        "success": "The records follow their order in this scene. Reconstructing events does not decide anyone’s relationship.",
        "instructions": "Put the three record cards in the order presented in this scene."
      },
      "ja": {
        "name": "川辺 · 場面を復元",
        "items": [
          "語りの記録：彼は紙を元どおり折り畳み、あなたの気持ちを待つ。",
          "語りの記録：川辺の明かりが一つずつ灯る。彼は自分で確定した仕事の予定を取り出す。",
          "Daniel：「残っても、離れても、その結果は僕が引き受けます」"
        ],
        "success": "この場面で示された順に記録を復元しました。関係を誰かの代わりに決めるものではありません。",
        "instructions": "三枚の記録をこの場面に登場した順に並べてください。"
      },
      "ko": {
        "name": "강변 · 장면 재구성",
        "items": [
          "서술 기록：그가 종이를 원래대로 접고 당신의 뜻을 기다린다.",
          "서술 기록：강가의 등이 하나둘 켜진다. 그가 이미 확정한 업무 일정을 꺼낸다.",
          "Daniel：“남든 떠나든, 결과는 내가 책임져요.”"
        ],
        "success": "이 장면에 제시된 순서로 기록을 복원했어요. 관계를 대신 결정하는 것은 아니에요.",
        "instructions": "세 기록 카드를 이 장면에 나온 순서로 배열하세요."
      },
      "es": {
        "name": "Orilla del río · Reconstruir la escena",
        "items": [
          "Registro narrativo：Dobla de nuevo el papel y espera a escuchar cómo te sientes.",
          "Registro narrativo：Las luces de la ribera se encienden una a una mientras saca sus acuerdos laborales confirmados.",
          "Daniel：“Me quede o me vaya, las consecuencias son mías.”"
        ],
        "success": "Los registros siguen el orden de esta escena. Reconstruir los hechos no decide ninguna relación.",
        "instructions": "Ordena las tres tarjetas según aparecen en esta escena."
      }
    },
    "production_derived": true,
    "provenance": {
      "scene_id": "friday_c14s02",
      "selection": "Unconditional scene narration/dialogue only; each language uses its authored scene text; conditional branches excluded.",
      "localized_scripts": {
        "zh": "source/friday/script.zh-CN.md",
        "en": "source/friday/script.en-US.md",
        "ja": "source/friday/script.ja.md",
        "ko": "translations/friday/script.ko.md",
        "es": "source/friday/script.es.md"
      }
    }
  },
  {
    "id": "friday_extra23",
    "name": "医院新楼公开展 · 场景重建",
    "scene_id": "friday_c15s01",
    "mechanic": "sort",
    "items": [
      "旁白记录：有人将一张旧模型照片移出展板。",
      "旁白记录：医院新楼的公开展板更新了最终动线与审查流程。",
      "项目经理：“临床意见按独立程序处理，新版本已经进入公示。”"
    ],
    "answer": [
      1,
      2,
      0
    ],
    "input": "点击排序或使用对应项选择框",
    "max_attempts": 3,
    "skip_allowed": true,
    "success_feedback": "已按本场呈现的顺序复原记录。复原记录不会替任何人决定关系。",
    "failure_feedback": "可重试，也可跳过；不影响主线完成条件。",
    "success_flag": "mg_friday_extra23_win",
    "skip_flag": "mg_friday_extra23_skip",
    "state_effect": "optional_game_results only; no forced love or chapter gate",
    "instructions": "按本场出现的顺序排列三张记录卡。",
    "l10n": {
      "zh": {
        "name": "医院新楼公开展 · 场景重建",
        "items": [
          "旁白记录：有人将一张旧模型照片移出展板。",
          "旁白记录：医院新楼的公开展板更新了最终动线与审查流程。",
          "项目经理：“临床意见按独立程序处理，新版本已经进入公示。”"
        ],
        "success": "已按本场呈现的顺序复原记录。复原记录不会替任何人决定关系。",
        "instructions": "按本场出现的顺序排列三张记录卡。"
      },
      "en": {
        "name": "Public Exhibition of the Hospital's New Building · Reconstruct the scene",
        "items": [
          "Narrative record：Someone removes a photograph of the old model from the board.",
          "Narrative record：The public display has been updated with the final circulation plan and review process.",
          "Project Manager：“Clinical feedback was evaluated independently. The new version is now publicly displayed.”"
        ],
        "success": "The records follow their order in this scene. Reconstructing events does not decide anyone’s relationship.",
        "instructions": "Put the three record cards in the order presented in this scene."
      },
      "ja": {
        "name": "病院新棟の公開展示 · 場面を復元",
        "items": [
          "語りの記録：誰かが古い模型の写真を掲示板から外す。",
          "語りの記録：病院新棟の公開掲示が更新され、最終的な動線と審査手続きが示されている。",
          "プロジェクト責任者：「臨床側の意見は独立した手続きで処理されました。最新版はすでに公開されています」"
        ],
        "success": "この場面で示された順に記録を復元しました。関係を誰かの代わりに決めるものではありません。",
        "instructions": "三枚の記録をこの場面に登場した順に並べてください。"
      },
      "ko": {
        "name": "병원 신축 전시 · 장면 재구성",
        "items": [
          "서술 기록：누군가 옛 모형 사진 한 장을 전시판에서 치운다.",
          "서술 기록：병원 신관의 공개 전시판에 최종 동선과 심사 절차가 새로 실린다.",
          "项目经理：“임상 의견은 독립적인 절차로 처리합니다. 새 버전은 이미 공개 고지에 들어갔습니다.”"
        ],
        "success": "이 장면에 제시된 순서로 기록을 복원했어요. 관계를 대신 결정하는 것은 아니에요.",
        "instructions": "세 기록 카드를 이 장면에 나온 순서로 배열하세요."
      },
      "es": {
        "name": "Exposición pública del nuevo edificio del hospital · Reconstruir la escena",
        "items": [
          "Registro narrativo：Alguien retira del panel una foto de la antigua maqueta.",
          "Registro narrativo：El panel público se ha actualizado con el plan definitivo de circulación y el proceso de revisión.",
          "Responsable de proyecto：“Los comentarios clínicos se evaluaron de manera independiente. La nueva versión ya se muestra al público.”"
        ],
        "success": "Los registros siguen el orden de esta escena. Reconstruir los hechos no decide ninguna relación.",
        "instructions": "Ordena las tres tarjetas según aparecen en esta escena."
      }
    },
    "production_derived": true,
    "provenance": {
      "scene_id": "friday_c15s01",
      "selection": "Unconditional scene narration/dialogue only; each language uses its authored scene text; conditional branches excluded.",
      "localized_scripts": {
        "zh": "source/friday/script.zh-CN.md",
        "en": "source/friday/script.en-US.md",
        "ja": "source/friday/script.ja.md",
        "ko": "translations/friday/script.ko.md",
        "es": "source/friday/script.es.md"
      }
    }
  },
  {
    "id": "friday_extra24",
    "name": "公共咖啡店 · 场景重建",
    "scene_id": "friday_c15s02",
    "mechanic": "sort",
    "items": [
      "旁白记录：他没有把未兑现的承诺描述成已经兑现。",
      "旁白记录：公共咖啡店里，Daniel带来新工作日程与已经完成的交接确认。",
      "Daniel：“我答应过不再用失踪处理难题，这是这周我能确认的时间。”"
    ],
    "answer": [
      1,
      2,
      0
    ],
    "input": "点击排序或使用对应项选择框",
    "max_attempts": 3,
    "skip_allowed": true,
    "success_feedback": "已按本场呈现的顺序复原记录。复原记录不会替任何人决定关系。",
    "failure_feedback": "可重试，也可跳过；不影响主线完成条件。",
    "success_flag": "mg_friday_extra24_win",
    "skip_flag": "mg_friday_extra24_skip",
    "state_effect": "optional_game_results only; no forced love or chapter gate",
    "instructions": "按本场出现的顺序排列三张记录卡。",
    "l10n": {
      "zh": {
        "name": "公共咖啡店 · 场景重建",
        "items": [
          "旁白记录：他没有把未兑现的承诺描述成已经兑现。",
          "旁白记录：公共咖啡店里，Daniel带来新工作日程与已经完成的交接确认。",
          "Daniel：“我答应过不再用失踪处理难题，这是这周我能确认的时间。”"
        ],
        "success": "已按本场呈现的顺序复原记录。复原记录不会替任何人决定关系。",
        "instructions": "按本场出现的顺序排列三张记录卡。"
      },
      "en": {
        "name": "Public Coffee Shop · Reconstruct the scene",
        "items": [
          "Narrative record：He doesn't describe unfulfilled promises as accomplishments.",
          "Narrative record：Daniel brings his new work schedule and confirmation of the completed handover.",
          "Daniel：“I promised not to disappear when things got difficult. These are the times I can actually commit to this week.”"
        ],
        "success": "The records follow their order in this scene. Reconstructing events does not decide anyone’s relationship.",
        "instructions": "Put the three record cards in the order presented in this scene."
      },
      "ja": {
        "name": "一般客向けのカフェ · 場面を復元",
        "items": [
          "語りの記録：まだ守っていない約束を、果たしたかのように語ることはない。",
          "語りの記録：一般客向けのカフェに、ダニエルが新しい仕事の予定と、引き継ぎが完了したことを示す記録を持ってくる。",
          "Daniel：「難しいことがあるからって、もう姿を消したりしないと約束しましたよね。今週、確実に空けられるのはこの時間です」"
        ],
        "success": "この場面で示された順に記録を復元しました。関係を誰かの代わりに決めるものではありません。",
        "instructions": "三枚の記録をこの場面に登場した順に並べてください。"
      },
      "ko": {
        "name": "작업실 또는 방문 카페 · 장면 재구성",
        "items": [
          "서술 기록：그는 아직 지키지 않은 약속을 이미 이행한 것처럼 설명하지 않는다.",
          "서술 기록：공용 카페에서 Daniel이 새 업무 일정과 이미 끝난 인계 확인서를 가져온다.",
          "Daniel：“더는 잠적으로 어려운 일을 처리하지 않겠다고 약속했죠. 이번 주에 확실히 말씀드릴 수 있는 시간이에요.”"
        ],
        "success": "이 장면에 제시된 순서로 기록을 복원했어요. 관계를 대신 결정하는 것은 아니에요.",
        "instructions": "세 기록 카드를 이 장면에 나온 순서로 배열하세요."
      },
      "es": {
        "name": "Cafetería pública · Reconstruir la escena",
        "items": [
          "Registro narrativo：No presenta promesas incumplidas como logros.",
          "Registro narrativo：Daniel trae su nuevo horario y la confirmación de que ha terminado el traspaso.",
          "Daniel：“Prometí no desaparecer cuando las cosas se pusieran difíciles. Estas son las horas a las que realmente puedo comprometerme esta semana.”"
        ],
        "success": "Los registros siguen el orden de esta escena. Reconstruir los hechos no decide ninguna relación.",
        "instructions": "Ordena las tres tarjetas según aparecen en esta escena."
      }
    },
    "production_derived": true,
    "provenance": {
      "scene_id": "friday_c15s02",
      "selection": "Unconditional scene narration/dialogue only; each language uses its authored scene text; conditional branches excluded.",
      "localized_scripts": {
        "zh": "source/friday/script.zh-CN.md",
        "en": "source/friday/script.en-US.md",
        "ja": "source/friday/script.ja.md",
        "ko": "translations/friday/script.ko.md",
        "es": "source/friday/script.es.md"
      }
    }
  },
  {
    "id": "friday_extra25",
    "name": "城市清晨 · 场景重建",
    "scene_id": "friday_c16s01",
    "mechanic": "sort",
    "items": [
      "旁白记录：医院排班通知与个人约会提醒分列在两个页面。",
      "旁白记录：城市清晨，咖啡车旁的行人带着各自的早餐奔向地铁。",
      "旁白记录：新的休息时间已经出现在你的个人日历里。"
    ],
    "answer": [
      1,
      2,
      0
    ],
    "input": "点击排序或使用对应项选择框",
    "max_attempts": 3,
    "skip_allowed": true,
    "success_feedback": "已按本场呈现的顺序复原记录。复原记录不会替任何人决定关系。",
    "failure_feedback": "可重试，也可跳过；不影响主线完成条件。",
    "success_flag": "mg_friday_extra25_win",
    "skip_flag": "mg_friday_extra25_skip",
    "state_effect": "optional_game_results only; no forced love or chapter gate",
    "instructions": "按本场出现的顺序排列三张记录卡。",
    "l10n": {
      "zh": {
        "name": "城市清晨 · 场景重建",
        "items": [
          "旁白记录：医院排班通知与个人约会提醒分列在两个页面。",
          "旁白记录：城市清晨，咖啡车旁的行人带着各自的早餐奔向地铁。",
          "旁白记录：新的休息时间已经出现在你的个人日历里。"
        ],
        "success": "已按本场呈现的顺序复原记录。复原记录不会替任何人决定关系。",
        "instructions": "按本场出现的顺序排列三张记录卡。"
      },
      "en": {
        "name": "City at Dawn · Reconstruct the scene",
        "items": [
          "Narrative record：Your hospital shifts and personal plans appear on separate screens.",
          "Narrative record：Morning commuters carry breakfast from a coffee cart toward the subway.",
          "Narrative record：New time off appears in your personal calendar."
        ],
        "success": "The records follow their order in this scene. Reconstructing events does not decide anyone’s relationship.",
        "instructions": "Put the three record cards in the order presented in this scene."
      },
      "ja": {
        "name": "街の朝 · 場面を復元",
        "items": [
          "語りの記録：病院の勤務通知とプライベートな予定の通知は、別々のページに並んでいる。",
          "語りの記録：街の朝。コーヒースタンドのそばを、朝食を手にした人々が地下鉄へ急いでいく。",
          "語りの記録：あなたの個人用カレンダーには、新しい休みの時間が入っている。"
        ],
        "success": "この場面で示された順に記録を復元しました。関係を誰かの代わりに決めるものではありません。",
        "instructions": "三枚の記録をこの場面に登場した順に並べてください。"
      },
      "ko": {
        "name": "새벽 도시 · 장면 재구성",
        "items": [
          "서술 기록：병원 근무표 공지와 개인 데이트 알림은 두 페이지에 따로 놓여 있다.",
          "서술 기록：도시의 아침, 커피 트럭 옆 행인들이 각자 아침거리를 들고 지하철로 서둘러 간다.",
          "서술 기록：당신의 개인 달력에 새로운 휴식 시간이 이미 나타나 있다."
        ],
        "success": "이 장면에 제시된 순서로 기록을 복원했어요. 관계를 대신 결정하는 것은 아니에요.",
        "instructions": "세 기록 카드를 이 장면에 나온 순서로 배열하세요."
      },
      "es": {
        "name": "Ciudad al amanecer · Reconstruir la escena",
        "items": [
          "Registro narrativo：Tus turnos de hospital y tus planes personales aparecen en pantallas distintas.",
          "Registro narrativo：Los viajeros de la mañana llevan el desayuno desde un carrito de café hacia el metro.",
          "Registro narrativo：Aparece tiempo libre en tu calendario personal."
        ],
        "success": "Los registros siguen el orden de esta escena. Reconstruir los hechos no decide ninguna relación.",
        "instructions": "Ordena las tres tarjetas según aparecen en esta escena."
      }
    },
    "production_derived": true,
    "provenance": {
      "scene_id": "friday_c16s01",
      "selection": "Unconditional scene narration/dialogue only; each language uses its authored scene text; conditional branches excluded.",
      "localized_scripts": {
        "zh": "source/friday/script.zh-CN.md",
        "en": "source/friday/script.en-US.md",
        "ja": "source/friday/script.ja.md",
        "ko": "translations/friday/script.ko.md",
        "es": "source/friday/script.es.md"
      }
    }
  },
  {
    "id": "friday_extra26",
    "name": "熟悉餐厅 · 场景重建",
    "scene_id": "friday_c16s02",
    "mechanic": "sort",
    "items": [
      "旁白记录：他把菜单放在桌上，没有预先替你点餐。",
      "旁白记录：熟悉的餐厅里，店员将靠窗桌的预约牌翻到空闲一面。",
      "Daniel：“我以前把这里当成离开工作的出口，后来才发现生活不该只有这一个出口。”"
    ],
    "answer": [
      1,
      2,
      0
    ],
    "input": "点击排序或使用对应项选择框",
    "max_attempts": 3,
    "skip_allowed": true,
    "success_feedback": "已按本场呈现的顺序复原记录。复原记录不会替任何人决定关系。",
    "failure_feedback": "可重试，也可跳过；不影响主线完成条件。",
    "success_flag": "mg_friday_extra26_win",
    "skip_flag": "mg_friday_extra26_skip",
    "state_effect": "optional_game_results only; no forced love or chapter gate",
    "instructions": "按本场出现的顺序排列三张记录卡。",
    "l10n": {
      "zh": {
        "name": "熟悉餐厅 · 场景重建",
        "items": [
          "旁白记录：他把菜单放在桌上，没有预先替你点餐。",
          "旁白记录：熟悉的餐厅里，店员将靠窗桌的预约牌翻到空闲一面。",
          "Daniel：“我以前把这里当成离开工作的出口，后来才发现生活不该只有这一个出口。”"
        ],
        "success": "已按本场呈现的顺序复原记录。复原记录不会替任何人决定关系。",
        "instructions": "按本场出现的顺序排列三张记录卡。"
      },
      "en": {
        "name": "Familiar Restaurant · Reconstruct the scene",
        "items": [
          "Narrative record：He places the menu on the table without ordering for you in advance.",
          "Narrative record：The server turns the window table's reservation sign to available.",
          "Daniel：“I used to think this place was my escape from work. Then I realized life shouldn't have just one escape route.”"
        ],
        "success": "The records follow their order in this scene. Reconstructing events does not decide anyone’s relationship.",
        "instructions": "Put the three record cards in the order presented in this scene."
      },
      "ja": {
        "name": "なじみのレストラン · 場面を復元",
        "items": [
          "語りの記録：彼はメニューをテーブルに置く。あなたの分まで先に注文したりはしない。",
          "語りの記録：なじみのレストランで店員が、窓際のテーブルの予約札を空席の面に返す。",
          "Daniel：「前はここを仕事から逃げるための出口にしていました。でも生活には、出口が一つしかないなんておかしいですよね」"
        ],
        "success": "この場面で示された順に記録を復元しました。関係を誰かの代わりに決めるものではありません。",
        "instructions": "三枚の記録をこの場面に登場した順に並べてください。"
      },
      "ko": {
        "name": "익숙한 식당 · 장면 재구성",
        "items": [
          "서술 기록：그는 당신 대신 미리 주문하지 않고 메뉴를 탁자 위에 놓는다.",
          "서술 기록：익숙한 식당에서 직원이 창가 탁자의 예약 표지를 빈자리 쪽으로 뒤집는다.",
          "Daniel：“예전에는 여길 일에서 벗어나는 출구로 여겼어요. 나중에야 삶에 출구가 이것 하나뿐이어서는 안 된다는 걸 알았죠.”"
        ],
        "success": "이 장면에 제시된 순서로 기록을 복원했어요. 관계를 대신 결정하는 것은 아니에요.",
        "instructions": "세 기록 카드를 이 장면에 나온 순서로 배열하세요."
      },
      "es": {
        "name": "Restaurante conocido · Reconstruir la escena",
        "items": [
          "Registro narrativo：Deja la carta en la mesa sin pedir por ti de antemano.",
          "Registro narrativo：El camarero gira el cartel de reserva de la mesa junto a la ventana para indicar que está libre.",
          "Daniel：“Antes creía que este sitio era mi vía de escape del trabajo. Luego entendí que la vida no debería tener una sola salida.”"
        ],
        "success": "Los registros siguen el orden de esta escena. Reconstruir los hechos no decide ninguna relación.",
        "instructions": "Ordena las tres tarjetas según aparecen en esta escena."
      }
    },
    "production_derived": true,
    "provenance": {
      "scene_id": "friday_c16s02",
      "selection": "Unconditional scene narration/dialogue only; each language uses its authored scene text; conditional branches excluded.",
      "localized_scripts": {
        "zh": "source/friday/script.zh-CN.md",
        "en": "source/friday/script.en-US.md",
        "ja": "source/friday/script.ja.md",
        "ko": "translations/friday/script.ko.md",
        "es": "source/friday/script.es.md"
      }
    }
  },
  {
    "id": "ex_extra01",
    "name": "餐厅私人包间 · 场景重建",
    "scene_id": "ex_c01s01",
    "mechanic": "sort",
    "items": [
      "旁白记录：她把手机扣在桌上，屏幕刚才停在Ryan的社交主页。",
      "旁白记录：Chloe选了她离婚前最喜欢的餐厅，甚至点了当年婚礼上那瓶酒。",
      "Chloe：“六个月了。我以为我会过得很开心，可是我好像还是想他。”"
    ],
    "answer": [
      1,
      2,
      0
    ],
    "input": "点击排序或使用对应项选择框",
    "max_attempts": 3,
    "skip_allowed": true,
    "success_feedback": "已按本场呈现的顺序复原记录。复原记录不会替任何人决定关系。",
    "failure_feedback": "可重试，也可跳过；不影响主线完成条件。",
    "success_flag": "mg_ex_extra01_win",
    "skip_flag": "mg_ex_extra01_skip",
    "state_effect": "optional_game_results only; no forced love or chapter gate",
    "instructions": "按本场出现的顺序排列三张记录卡。",
    "l10n": {
      "zh": {
        "name": "餐厅私人包间 · 场景重建",
        "items": [
          "旁白记录：她把手机扣在桌上，屏幕刚才停在Ryan的社交主页。",
          "旁白记录：Chloe选了她离婚前最喜欢的餐厅，甚至点了当年婚礼上那瓶酒。",
          "Chloe：“六个月了。我以为我会过得很开心，可是我好像还是想他。”"
        ],
        "success": "已按本场呈现的顺序复原记录。复原记录不会替任何人决定关系。",
        "instructions": "按本场出现的顺序排列三张记录卡。"
      },
      "en": {
        "name": "Private Dining Room · Reconstruct the scene",
        "items": [
          "Narrative record：She turns her phone face down. Ryan's social profile was open on the screen.",
          "Narrative record：Chloe has chosen her favorite restaurant from before the divorce, even ordering the wine served at her wedding.",
          "Chloe：“Six months. I thought I'd be happy by now, but I think I still miss him.”"
        ],
        "success": "The records follow their order in this scene. Reconstructing events does not decide anyone’s relationship.",
        "instructions": "Put the three record cards in the order presented in this scene."
      },
      "ja": {
        "name": "個室 · 場面を復元",
        "items": [
          "語りの記録：彼女はスマホを伏せてテーブルに置いた。さっきまで画面にはRyanのSNSプロフィールが映っていた。",
          "語りの記録：Chloeが選んだのは、離婚前にいちばん好きだったレストランだった。結婚式で出したのと同じワインまで注文している。",
          "Chloe：「六か月よ。楽しく暮らせると思ってたのに、まだ彼に会いたいみたい」"
        ],
        "success": "この場面で示された順に記録を復元しました。関係を誰かの代わりに決めるものではありません。",
        "instructions": "三枚の記録をこの場面に登場した順に並べてください。"
      },
      "ko": {
        "name": "레스토랑 룸 · 장면 재구성",
        "items": [
          "서술 기록：그녀는 휴대폰을 뒤집어 탁자에 놓았다. 조금 전까지 화면에는 Ryan의 소셜 프로필이 떠 있었다.",
          "서술 기록：Chloe는 이혼하기 전 가장 좋아하던 레스토랑을 골랐다. 결혼식 때 마셨던 것과 같은 와인까지 주문했다.",
          "Chloe：“벌써 6개월이야. 아주 즐겁게 살 줄 알았는데, 아직도 그 사람이 보고 싶은가 봐.”"
        ],
        "success": "이 장면에 제시된 순서로 기록을 복원했어요. 관계를 대신 결정하는 것은 아니에요.",
        "instructions": "세 기록 카드를 이 장면에 나온 순서로 배열하세요."
      },
      "es": {
        "name": "Comedor privado · Reconstruir la escena",
        "items": [
          "Registro narrativo：Pone el teléfono boca abajo. En la pantalla estaba abierto el perfil de Ryan.",
          "Registro narrativo：Chloe ha elegido su restaurante favorito de antes del divorcio y hasta ha pedido el vino que sirvieron en su boda.",
          "Chloe：“Seis meses. Creía que a estas alturas sería feliz, pero creo que todavía lo echo de menos.”"
        ],
        "success": "Los registros siguen el orden de esta escena. Reconstruir los hechos no decide ninguna relación.",
        "instructions": "Ordena las tres tarjetas según aparecen en esta escena."
      }
    },
    "production_derived": true,
    "provenance": {
      "scene_id": "ex_c01s01",
      "selection": "Unconditional scene narration/dialogue only; each language uses its authored scene text; conditional branches excluded.",
      "localized_scripts": {
        "zh": "source/ex/script.zh-CN.md",
        "en": "source/ex/script.en-US.md",
        "ja": "translations/ex/script.ja.md",
        "ko": "translations/ex/script.ko.md",
        "es": "source/ex/script.es.md"
      }
    }
  },
  {
    "id": "ex_extra02",
    "name": "餐厅吧台 · 发言与记录",
    "scene_id": "ex_c01s02",
    "mechanic": "match",
    "items": [
      "“她跟你说今晚只是吃饭？”",
      "Ryan正在给最后一桌客人结账，抬头看到你，笑容顿了一下。",
      "他望向包间方向，把杯子放回吧台。"
    ],
    "answer": [
      1,
      0,
      0
    ],
    "input": "点击排序或使用对应项选择框",
    "max_attempts": 3,
    "skip_allowed": true,
    "success_feedback": "发言来源已对应。人物说过的话仍不等于独立证实的结论。",
    "failure_feedback": "可重试，也可跳过；不影响主线完成条件。",
    "success_flag": "mg_ex_extra02_win",
    "skip_flag": "mg_ex_extra02_skip",
    "state_effect": "optional_game_results only; no forced love or chapter gate",
    "instructions": "将每张记录对应到旁白或实际发言者。",
    "l10n": {
      "zh": {
        "name": "餐厅吧台 · 发言与记录",
        "items": [
          "“她跟你说今晚只是吃饭？”",
          "Ryan正在给最后一桌客人结账，抬头看到你，笑容顿了一下。",
          "他望向包间方向，把杯子放回吧台。"
        ],
        "success": "发言来源已对应。人物说过的话仍不等于独立证实的结论。",
        "instructions": "将每张记录对应到旁白或实际发言者。",
        "choices": [
          "旁白记录",
          "Ryan"
        ]
      },
      "en": {
        "name": "Restaurant Bar · Voices and records",
        "items": [
          "“Did she tell you tonight was just dinner?”",
          "Ryan is closing the last table's check. When he looks up and sees you, his smile falters.",
          "He glances toward the private room and sets a glass back on the bar."
        ],
        "success": "The sources are matched. A character’s statement is not an independently verified conclusion.",
        "instructions": "Match each record to the narration or the person who actually said it.",
        "choices": [
          "Narrative record",
          "Ryan"
        ]
      },
      "ja": {
        "name": "バーカウンター · 発言と記録",
        "items": [
          "「今夜はただの食事だって聞いて来たの？」",
          "最後のテーブルの会計をしていたRyanが顔を上げる。あなたを見ると、その笑顔が一瞬止まった。",
          "彼は個室の方を見て、グラスをカウンターへ戻した。"
        ],
        "success": "発言元を対応させました。人物の発言は独立した検証による結論ではありません。",
        "instructions": "記録を語り、または実際に発言した人物に対応させてください。",
        "choices": [
          "語りの記録",
          "Ryan"
        ]
      },
      "ko": {
        "name": "레스토랑 바 · 발언과 기록",
        "items": [
          "“오늘 그냥 밥만 먹는 거라고 하던가?”",
          "마지막 테이블의 계산을 하던 Ryan이 고개를 들어 당신을 보더니, 잠깐 미소를 멈췄다.",
          "그는 룸 쪽을 바라보고 잔을 바에 내려놓았다."
        ],
        "success": "발언 출처를 연결했어요. 인물의 말이 독립적으로 검증된 결론은 아니에요.",
        "instructions": "기록을 서술 또는 실제 발언한 인물과 연결하세요.",
        "choices": [
          "서술 기록",
          "Ryan"
        ]
      },
      "es": {
        "name": "Barra del restaurante · Voces y registros",
        "items": [
          "“¿Te dijo que esta noche solo era una cena?”",
          "Ryan está cerrando la cuenta de la última mesa. Al levantar la vista y verte, su sonrisa vacila.",
          "Mira hacia el comedor privado y devuelve un vaso a la barra."
        ],
        "success": "Las fuentes están identificadas. Una declaración no equivale a una conclusión verificada de forma independiente.",
        "instructions": "Relaciona cada registro con la narración o con quien lo dijo.",
        "choices": [
          "Registro narrativo",
          "Ryan"
        ]
      }
    },
    "production_derived": true,
    "provenance": {
      "scene_id": "ex_c01s02",
      "selection": "Unconditional scene narration/dialogue only; each language uses its authored scene text; conditional branches excluded.",
      "localized_scripts": {
        "zh": "source/ex/script.zh-CN.md",
        "en": "source/ex/script.en-US.md",
        "ja": "translations/ex/script.ja.md",
        "ko": "translations/ex/script.ko.md",
        "es": "source/ex/script.es.md"
      }
    },
    "targets": [
      "旁白记录",
      "Ryan"
    ]
  },
  {
    "id": "ex_extra03",
    "name": "餐厅午后 · 观察与陈述",
    "scene_id": "ex_c02s02",
    "mechanic": "categorize",
    "items": [
      "“我当时以为她已经准备离开我。后来我才明白，她其实只想要一份自己的生活。”",
      "午餐结束后，餐厅只剩半排收拾干净的桌子。",
      "他没有替当年的自己找借口，也没有要求你证实任何未经Chloe授权的细节。"
    ],
    "answer": [
      "stated",
      "observed",
      "observed"
    ],
    "input": "点击排序或使用对应项选择框",
    "max_attempts": 3,
    "skip_allowed": true,
    "success_feedback": "已区分旁白记录与人物陈述；动机和未公开信息仍不据此推定。",
    "failure_feedback": "可重试，也可跳过；不影响主线完成条件。",
    "success_flag": "mg_ex_extra03_win",
    "skip_flag": "mg_ex_extra03_skip",
    "state_effect": "optional_game_results only; no forced love or chapter gate",
    "instructions": "区分本场的旁白记录和人物本人作出的陈述。",
    "l10n": {
      "zh": {
        "name": "餐厅午后 · 观察与陈述",
        "items": [
          "“我当时以为她已经准备离开我。后来我才明白，她其实只想要一份自己的生活。”",
          "午餐结束后，餐厅只剩半排收拾干净的桌子。",
          "他没有替当年的自己找借口，也没有要求你证实任何未经Chloe授权的细节。"
        ],
        "success": "已区分旁白记录与人物陈述；动机和未公开信息仍不据此推定。",
        "instructions": "区分本场的旁白记录和人物本人作出的陈述。",
        "choices": [
          "旁白中的可见记录",
          "人物自己的陈述"
        ]
      },
      "en": {
        "name": "Restaurant in the Afternoon · Observation and testimony",
        "items": [
          "“I thought she was getting ready to leave me. Only later did I realize she just wanted a life of her own.”",
          "Lunch service is over. Half a row of freshly cleaned tables remains.",
          "He doesn't make excuses for his past behavior or ask you to confirm anything Chloe hasn't authorized you to share."
        ],
        "success": "Narrative records and personal statements are separate. Motives and undisclosed information remain unknown.",
        "instructions": "Distinguish the narrative record from statements made by a character.",
        "choices": [
          "Visible narrative record",
          "Character's own statement"
        ]
      },
      "ja": {
        "name": "昼下がりのレストラン · 観察と証言",
        "items": [
          "「あのときは、もう僕と別れるつもりなんだと思った。あとになって、自分自身の暮らしが欲しかったんだとわかった」",
          "ランチ営業が終わった店には、片づけられたテーブルが半列ほど残っていた。",
          "彼は当時の自分に言い訳をせず、Chloeの許可がない細部をあなたに証明させようともしなかった。"
        ],
        "success": "語りの記録と本人の発言を分けました。動機や未公開情報は推測しません。",
        "instructions": "語りの記録と人物自身の発言を区別してください。",
        "choices": [
          "語りで示された記録",
          "人物自身の発言"
        ]
      },
      "ko": {
        "name": "오후의 레스토랑 · 관찰과 진술",
        "items": [
          "“그때는 날 떠날 준비를 마친 줄 알았어. 나중에야 자기만의 삶을 원했을 뿐이라는 걸 알았지.”",
          "점심 영업이 끝난 레스토랑에는 깨끗하게 정돈된 탁자 반 줄만 남아 있었다.",
          "그는 당시의 자신을 변명하지 않았고, Chloe의 허락 없는 세부 사항을 당신에게 확인해 달라고 하지도 않았다."
        ],
        "success": "서술 기록과 개인 진술을 구분했어요. 동기나 공개되지 않은 정보는 추정하지 않아요.",
        "instructions": "서술 기록과 인물 자신의 진술을 구분하세요.",
        "choices": [
          "서술에 나타난 기록",
          "인물 자신의 진술"
        ]
      },
      "es": {
        "name": "Restaurante por la tarde · Observación y testimonio",
        "items": [
          "“Creía que se preparaba para dejarme. Solo después entendí que quería una vida propia.”",
          "Ha terminado el servicio de almuerzo. Queda media fila de mesas recién limpiadas.",
          "No justifica su comportamiento anterior ni te pide confirmar nada que Chloe no te haya autorizado a compartir."
        ],
        "success": "Los registros narrativos y las declaraciones personales quedan separados. No se deducen motivos ni información privada.",
        "instructions": "Distingue el registro narrativo de las declaraciones de un personaje.",
        "choices": [
          "Registro visible en la narración",
          "Declaración del personaje"
        ]
      }
    },
    "production_derived": true,
    "provenance": {
      "scene_id": "ex_c02s02",
      "selection": "Unconditional scene narration/dialogue only; each language uses its authored scene text; conditional branches excluded.",
      "localized_scripts": {
        "zh": "source/ex/script.zh-CN.md",
        "en": "source/ex/script.en-US.md",
        "ja": "translations/ex/script.ja.md",
        "ko": "translations/ex/script.ko.md",
        "es": "source/ex/script.es.md"
      }
    },
    "categories": [
      "observed",
      "stated"
    ]
  },
  {
    "id": "ex_extra04",
    "name": "公共活动区 · 场景重建",
    "scene_id": "ex_c03s02",
    "mechanic": "sort",
    "items": [
      "旁白记录：他将宣传样稿翻到贡献名单，不把当年的帮忙说成某种感情承诺。",
      "旁白记录：公共活动区正在举办餐厅周年筹备会，Ryan搬来两把椅子。",
      "Ryan：“你那天帮我找到了第一批客人，我一直记得。”"
    ],
    "answer": [
      1,
      2,
      0
    ],
    "input": "点击排序或使用对应项选择框",
    "max_attempts": 3,
    "skip_allowed": true,
    "success_feedback": "已按本场呈现的顺序复原记录。复原记录不会替任何人决定关系。",
    "failure_feedback": "可重试，也可跳过；不影响主线完成条件。",
    "success_flag": "mg_ex_extra04_win",
    "skip_flag": "mg_ex_extra04_skip",
    "state_effect": "optional_game_results only; no forced love or chapter gate",
    "instructions": "按本场出现的顺序排列三张记录卡。",
    "l10n": {
      "zh": {
        "name": "公共活动区 · 场景重建",
        "items": [
          "旁白记录：他将宣传样稿翻到贡献名单，不把当年的帮忙说成某种感情承诺。",
          "旁白记录：公共活动区正在举办餐厅周年筹备会，Ryan搬来两把椅子。",
          "Ryan：“你那天帮我找到了第一批客人，我一直记得。”"
        ],
        "success": "已按本场呈现的顺序复原记录。复原记录不会替任何人决定关系。",
        "instructions": "按本场出现的顺序排列三张记录卡。"
      },
      "en": {
        "name": "Public Event Space · Reconstruct the scene",
        "items": [
          "Narrative record：He turns the promotional mockup to the list of contributors without treating that old favor as a romantic promise.",
          "Narrative record：An anniversary planning session is underway. Ryan brings over two chairs.",
          "Ryan：“You helped me find my first customers that day. I've never forgotten it.”"
        ],
        "success": "The records follow their order in this scene. Reconstructing events does not decide anyone’s relationship.",
        "instructions": "Put the three record cards in the order presented in this scene."
      },
      "ja": {
        "name": "イベントスペース · 場面を復元",
        "items": [
          "語りの記録：彼は広報の見本を協力者一覧のページへめくる。昔の手助けを、恋愛の約束にすり替えたりはしない。",
          "語りの記録：共有のイベントスペースでは周年行事の準備会が開かれていた。Ryanが椅子を二脚運んでくる。",
          "Ryan：「あの日、最初のお客さんを見つけるのを手伝ってくれた。ずっと覚えてる」"
        ],
        "success": "この場面で示された順に記録を復元しました。関係を誰かの代わりに決めるものではありません。",
        "instructions": "三枚の記録をこの場面に登場した順に並べてください。"
      },
      "ko": {
        "name": "공개 행사장 · 장면 재구성",
        "items": [
          "서술 기록：그는 홍보 시안을 기여자 명단 쪽으로 넘겼다. 당시의 도움을 어떤 감정적 약속인 양 말하지 않았다.",
          "서술 기록：공용 행사 공간에서 레스토랑 기념행사 준비 회의가 열리고 있었다. Ryan이 의자 두 개를 옮겨 왔다.",
          "Ryan：“그날 첫 손님들을 찾아 줬잖아. 계속 기억하고 있어.”"
        ],
        "success": "이 장면에 제시된 순서로 기록을 복원했어요. 관계를 대신 결정하는 것은 아니에요.",
        "instructions": "세 기록 카드를 이 장면에 나온 순서로 배열하세요."
      },
      "es": {
        "name": "Espacio público para eventos · Reconstruir la escena",
        "items": [
          "Registro narrativo：Gira la maqueta promocional hacia la lista de colaboradores sin tratar aquel favor como una promesa romántica.",
          "Registro narrativo：Está en marcha una reunión para planear el aniversario. Ryan acerca dos sillas.",
          "Ryan：“Aquel día me ayudaste a encontrar a mis primeros clientes. Nunca lo he olvidado.”"
        ],
        "success": "Los registros siguen el orden de esta escena. Reconstruir los hechos no decide ninguna relación.",
        "instructions": "Ordena las tres tarjetas según aparecen en esta escena."
      }
    },
    "production_derived": true,
    "provenance": {
      "scene_id": "ex_c03s02",
      "selection": "Unconditional scene narration/dialogue only; each language uses its authored scene text; conditional branches excluded.",
      "localized_scripts": {
        "zh": "source/ex/script.zh-CN.md",
        "en": "source/ex/script.en-US.md",
        "ja": "translations/ex/script.ja.md",
        "ko": "translations/ex/script.ko.md",
        "es": "source/ex/script.es.md"
      }
    }
  },
  {
    "id": "ex_extra05",
    "name": "Chloe工作室 · 发言与记录",
    "scene_id": "ex_c04s01",
    "mechanic": "match",
    "items": [
      "“我想把他追回来，但我不想再回到以前那种生活。”",
      "Chloe的工作室里，一只刚烧好的陶杯裂开了细缝。",
      "她摘下围裙，把驻地邀请放在晾架旁。"
    ],
    "answer": [
      1,
      0,
      0
    ],
    "input": "点击排序或使用对应项选择框",
    "max_attempts": 3,
    "skip_allowed": true,
    "success_feedback": "发言来源已对应。人物说过的话仍不等于独立证实的结论。",
    "failure_feedback": "可重试，也可跳过；不影响主线完成条件。",
    "success_flag": "mg_ex_extra05_win",
    "skip_flag": "mg_ex_extra05_skip",
    "state_effect": "optional_game_results only; no forced love or chapter gate",
    "instructions": "将每张记录对应到旁白或实际发言者。",
    "l10n": {
      "zh": {
        "name": "Chloe工作室 · 发言与记录",
        "items": [
          "“我想把他追回来，但我不想再回到以前那种生活。”",
          "Chloe的工作室里，一只刚烧好的陶杯裂开了细缝。",
          "她摘下围裙，把驻地邀请放在晾架旁。"
        ],
        "success": "发言来源已对应。人物说过的话仍不等于独立证实的结论。",
        "instructions": "将每张记录对应到旁白或实际发言者。",
        "choices": [
          "旁白记录",
          "Chloe"
        ]
      },
      "en": {
        "name": "Chloe's Studio · Voices and records",
        "items": [
          "“I want him back, but I don't want my old life back.”",
          "A freshly fired ceramic cup has developed a hairline crack.",
          "She removes her apron and sets the residency invitation beside the drying rack."
        ],
        "success": "The sources are matched. A character’s statement is not an independently verified conclusion.",
        "instructions": "Match each record to the narration or the person who actually said it.",
        "choices": [
          "Narrative record",
          "Chloe"
        ]
      },
      "ja": {
        "name": "陶芸工房 · 発言と記録",
        "items": [
          "「彼を取り戻したい。でも、以前のあの暮らしには戻りたくない」",
          "Chloeの工房では、焼き上がったばかりの陶器のカップに細いひびが入っていた。",
          "彼女はエプロンを外し、乾燥棚の横に滞在制作の招待状を置いた。"
        ],
        "success": "発言元を対応させました。人物の発言は独立した検証による結論ではありません。",
        "instructions": "記録を語り、または実際に発言した人物に対応させてください。",
        "choices": [
          "語りの記録",
          "Chloe"
        ]
      },
      "ko": {
        "name": "도예 작업실 · 발언과 기록",
        "items": [
          "“그 사람을 되찾고 싶어. 하지만 예전 같은 생활로 돌아가고 싶진 않아.”",
          "Chloe의 작업실에서 막 구워 낸 도자기 잔 하나에 가느다란 금이 갔다.",
          "그녀는 앞치마를 벗고 건조대 옆에 레지던시 초청장을 놓았다."
        ],
        "success": "발언 출처를 연결했어요. 인물의 말이 독립적으로 검증된 결론은 아니에요.",
        "instructions": "기록을 서술 또는 실제 발언한 인물과 연결하세요.",
        "choices": [
          "서술 기록",
          "Chloe"
        ]
      },
      "es": {
        "name": "Estudio de Chloe · Voces y registros",
        "items": [
          "“Quiero recuperarlo, pero no quiero recuperar mi vida de antes.”",
          "Una taza recién salida del horno tiene una grieta fina.",
          "Se quita el delantal y deja la invitación a la residencia junto al estante de secado."
        ],
        "success": "Las fuentes están identificadas. Una declaración no equivale a una conclusión verificada de forma independiente.",
        "instructions": "Relaciona cada registro con la narración o con quien lo dijo.",
        "choices": [
          "Registro narrativo",
          "Chloe"
        ]
      }
    },
    "production_derived": true,
    "provenance": {
      "scene_id": "ex_c04s01",
      "selection": "Unconditional scene narration/dialogue only; each language uses its authored scene text; conditional branches excluded.",
      "localized_scripts": {
        "zh": "source/ex/script.zh-CN.md",
        "en": "source/ex/script.en-US.md",
        "ja": "translations/ex/script.ja.md",
        "ko": "translations/ex/script.ko.md",
        "es": "source/ex/script.es.md"
      }
    },
    "targets": [
      "旁白记录",
      "Chloe"
    ]
  },
  {
    "id": "ex_extra06",
    "name": "餐厅办公室 · 观察与陈述",
    "scene_id": "ex_c04s02",
    "mechanic": "categorize",
    "items": [
      "“分居之后，我才重新注意到你；真正想靠近你，是离婚之后。”",
      "餐厅办公室内，Ryan把婚姻期间的经营日历和离婚日期分开放好。",
      "他没有用前妻的缺点解释自己的感情。"
    ],
    "answer": [
      "stated",
      "observed",
      "observed"
    ],
    "input": "点击排序或使用对应项选择框",
    "max_attempts": 3,
    "skip_allowed": true,
    "success_feedback": "已区分旁白记录与人物陈述；动机和未公开信息仍不据此推定。",
    "failure_feedback": "可重试，也可跳过；不影响主线完成条件。",
    "success_flag": "mg_ex_extra06_win",
    "skip_flag": "mg_ex_extra06_skip",
    "state_effect": "optional_game_results only; no forced love or chapter gate",
    "instructions": "区分本场的旁白记录和人物本人作出的陈述。",
    "l10n": {
      "zh": {
        "name": "餐厅办公室 · 观察与陈述",
        "items": [
          "“分居之后，我才重新注意到你；真正想靠近你，是离婚之后。”",
          "餐厅办公室内，Ryan把婚姻期间的经营日历和离婚日期分开放好。",
          "他没有用前妻的缺点解释自己的感情。"
        ],
        "success": "已区分旁白记录与人物陈述；动机和未公开信息仍不据此推定。",
        "instructions": "区分本场的旁白记录和人物本人作出的陈述。",
        "choices": [
          "旁白中的可见记录",
          "人物自己的陈述"
        ]
      },
      "en": {
        "name": "Restaurant Office · Observation and testimony",
        "items": [
          "“After we separated, I started seeing you differently. It wasn't until after the divorce that I really wanted to get closer to you.”",
          "Ryan separates the business calendar from the records of his divorce date.",
          "He doesn't use his ex-wife's shortcomings to explain his feelings."
        ],
        "success": "Narrative records and personal statements are separate. Motives and undisclosed information remain unknown.",
        "instructions": "Distinguish the narrative record from statements made by a character.",
        "choices": [
          "Visible narrative record",
          "Character's own statement"
        ]
      },
      "ja": {
        "name": "レストラン事務室 · 観察と証言",
        "items": [
          "「別居してから、君のことを改めて意識した。本当に近づきたいと思ったのは、離婚してからだ」",
          "店の事務室で、Ryanは結婚していたころの営業日誌と離婚の日付を分けて整理した。",
          "彼は自分の気持ちを説明するために、元妻の欠点を持ち出さなかった。"
        ],
        "success": "語りの記録と本人の発言を分けました。動機や未公開情報は推測しません。",
        "instructions": "語りの記録と人物自身の発言を区別してください。",
        "choices": [
          "語りで示された記録",
          "人物自身の発言"
        ]
      },
      "ko": {
        "name": "식당 사무실 · 관찰과 진술",
        "items": [
          "“별거한 뒤에야 너를 새삼 의식했어. 정말 가까워지고 싶어진 건 이혼한 뒤였고.”",
          "레스토랑 사무실에서 Ryan은 결혼 생활 중의 영업 일지와 이혼 날짜를 따로 정리했다.",
          "그는 자신의 감정을 설명하려고 전처의 단점을 들먹이지 않았다."
        ],
        "success": "서술 기록과 개인 진술을 구분했어요. 동기나 공개되지 않은 정보는 추정하지 않아요.",
        "instructions": "서술 기록과 인물 자신의 진술을 구분하세요.",
        "choices": [
          "서술에 나타난 기록",
          "인물 자신의 진술"
        ]
      },
      "es": {
        "name": "Despacho del restaurante · Observación y testimonio",
        "items": [
          "“Después de separarnos empecé a verte de otra manera. Hasta después del divorcio no quise de verdad acercarme a ti.”",
          "Ryan separa el calendario laboral de los documentos con la fecha del divorcio.",
          "No utiliza los defectos de su exmujer para explicar sus sentimientos."
        ],
        "success": "Los registros narrativos y las declaraciones personales quedan separados. No se deducen motivos ni información privada.",
        "instructions": "Distingue el registro narrativo de las declaraciones de un personaje.",
        "choices": [
          "Registro visible en la narración",
          "Declaración del personaje"
        ]
      }
    },
    "production_derived": true,
    "provenance": {
      "scene_id": "ex_c04s02",
      "selection": "Unconditional scene narration/dialogue only; each language uses its authored scene text; conditional branches excluded.",
      "localized_scripts": {
        "zh": "source/ex/script.zh-CN.md",
        "en": "source/ex/script.en-US.md",
        "ja": "translations/ex/script.ja.md",
        "ko": "translations/ex/script.ko.md",
        "es": "source/ex/script.es.md"
      }
    },
    "categories": [
      "observed",
      "stated"
    ]
  },
  {
    "id": "ex_extra07",
    "name": "婚礼宴会厅 · 场景重建",
    "scene_id": "ex_c05s01",
    "mechanic": "sort",
    "items": [
      "旁白记录：朋友尴尬地移开桌卡，乐队继续演奏。",
      "旁白记录：婚礼宴会厅里，朋友下意识把Ryan和Chloe的座位并在一起。",
      "Ryan：“我们已经离婚了，今天各自来参加婚礼。”"
    ],
    "answer": [
      1,
      2,
      0
    ],
    "input": "点击排序或使用对应项选择框",
    "max_attempts": 3,
    "skip_allowed": true,
    "success_feedback": "已按本场呈现的顺序复原记录。复原记录不会替任何人决定关系。",
    "failure_feedback": "可重试，也可跳过；不影响主线完成条件。",
    "success_flag": "mg_ex_extra07_win",
    "skip_flag": "mg_ex_extra07_skip",
    "state_effect": "optional_game_results only; no forced love or chapter gate",
    "instructions": "按本场出现的顺序排列三张记录卡。",
    "l10n": {
      "zh": {
        "name": "婚礼宴会厅 · 场景重建",
        "items": [
          "旁白记录：朋友尴尬地移开桌卡，乐队继续演奏。",
          "旁白记录：婚礼宴会厅里，朋友下意识把Ryan和Chloe的座位并在一起。",
          "Ryan：“我们已经离婚了，今天各自来参加婚礼。”"
        ],
        "success": "已按本场呈现的顺序复原记录。复原记录不会替任何人决定关系。",
        "instructions": "按本场出现的顺序排列三张记录卡。"
      },
      "en": {
        "name": "Wedding Ballroom · Reconstruct the scene",
        "items": [
          "Narrative record：A friend awkwardly moves the place cards apart. The band keeps playing.",
          "Narrative record：Friends instinctively arrange Ryan and Chloe's place cards together.",
          "Ryan：“We're divorced. We're here as separate guests today.”"
        ],
        "success": "The records follow their order in this scene. Reconstructing events does not decide anyone’s relationship.",
        "instructions": "Put the three record cards in the order presented in this scene."
      },
      "ja": {
        "name": "披露宴会場 · 場面を復元",
        "items": [
          "語りの記録：友人は気まずそうに席札を移した。バンドの演奏は続いている。",
          "語りの記録：結婚式の披露宴会場で、友人は何気なくRyanとChloeの席を隣り合わせにした。",
          "Ryan：「僕たちはもう離婚してる。今日はそれぞれ結婚式に出席してるんだ」"
        ],
        "success": "この場面で示された順に記録を復元しました。関係を誰かの代わりに決めるものではありません。",
        "instructions": "三枚の記録をこの場面に登場した順に並べてください。"
      },
      "ko": {
        "name": "결혼식 연회장 · 장면 재구성",
        "items": [
          "서술 기록：친구는 어색하게 좌석 카드를 옮겼다. 밴드는 계속 연주했다.",
          "서술 기록：결혼식 연회장에서 친구가 무심코 Ryan과 Chloe의 자리를 나란히 배치했다.",
          "Ryan：“우린 이미 이혼했어. 오늘은 각자 결혼식에 온 거야.”"
        ],
        "success": "이 장면에 제시된 순서로 기록을 복원했어요. 관계를 대신 결정하는 것은 아니에요.",
        "instructions": "세 기록 카드를 이 장면에 나온 순서로 배열하세요."
      },
      "es": {
        "name": "Salón de bodas · Reconstruir la escena",
        "items": [
          "Registro narrativo：Un amigo aparta las tarjetas con incomodidad. La banda sigue tocando.",
          "Registro narrativo：Los amigos colocan instintivamente juntas las tarjetas de sitio de Ryan y Chloe.",
          "Ryan：“Estamos divorciados. Hoy hemos venido como invitados separados.”"
        ],
        "success": "Los registros siguen el orden de esta escena. Reconstruir los hechos no decide ninguna relación.",
        "instructions": "Ordena las tres tarjetas según aparecen en esta escena."
      }
    },
    "production_derived": true,
    "provenance": {
      "scene_id": "ex_c05s01",
      "selection": "Unconditional scene narration/dialogue only; each language uses its authored scene text; conditional branches excluded.",
      "localized_scripts": {
        "zh": "source/ex/script.zh-CN.md",
        "en": "source/ex/script.en-US.md",
        "ja": "translations/ex/script.ja.md",
        "ko": "translations/ex/script.ko.md",
        "es": "source/ex/script.es.md"
      }
    }
  },
  {
    "id": "ex_extra08",
    "name": "酒店公共露台 · 场景重建",
    "scene_id": "ex_c05s02",
    "mechanic": "sort",
    "items": [
      "旁白记录：摄影师喊了一声请大家看镜头，快门声接连响起。",
      "旁白记录：酒店公共露台上，有宾客举起相机记录整个婚礼。",
      "旁白记录：Ryan站在栏杆边，留出足够空间给经过的人。"
    ],
    "answer": [
      1,
      2,
      0
    ],
    "input": "点击排序或使用对应项选择框",
    "max_attempts": 3,
    "skip_allowed": true,
    "success_feedback": "已按本场呈现的顺序复原记录。复原记录不会替任何人决定关系。",
    "failure_feedback": "可重试，也可跳过；不影响主线完成条件。",
    "success_flag": "mg_ex_extra08_win",
    "skip_flag": "mg_ex_extra08_skip",
    "state_effect": "optional_game_results only; no forced love or chapter gate",
    "instructions": "按本场出现的顺序排列三张记录卡。",
    "l10n": {
      "zh": {
        "name": "酒店公共露台 · 场景重建",
        "items": [
          "旁白记录：摄影师喊了一声请大家看镜头，快门声接连响起。",
          "旁白记录：酒店公共露台上，有宾客举起相机记录整个婚礼。",
          "旁白记录：Ryan站在栏杆边，留出足够空间给经过的人。"
        ],
        "success": "已按本场呈现的顺序复原记录。复原记录不会替任何人决定关系。",
        "instructions": "按本场出现的顺序排列三张记录卡。"
      },
      "en": {
        "name": "Hotel Public Terrace · Reconstruct the scene",
        "items": [
          "Narrative record：The photographer calls for everyone to look at the camera, followed by a burst of shutters.",
          "Narrative record：Guests lift cameras to capture the wedding celebrations.",
          "Narrative record：Ryan stands by the railing, leaving room for people to pass."
        ],
        "success": "The records follow their order in this scene. Reconstructing events does not decide anyone’s relationship.",
        "instructions": "Put the three record cards in the order presented in this scene."
      },
      "ja": {
        "name": "ホテルの公共テラス · 場面を復元",
        "items": [
          "語りの記録：写真家がカメラを見るよう声をかけ、シャッター音が次々に響いた。",
          "語りの記録：ホテルの共用テラスでは、招待客がカメラを上げて結婚式の様子を撮っていた。",
          "語りの記録：Ryanは手すりのそばに立ち、通る人のために十分な場所を空けていた。"
        ],
        "success": "この場面で示された順に記録を復元しました。関係を誰かの代わりに決めるものではありません。",
        "instructions": "三枚の記録をこの場面に登場した順に並べてください。"
      },
      "ko": {
        "name": "호텔 테라스 · 장면 재구성",
        "items": [
          "서술 기록：사진가가 다들 카메라를 봐 달라고 외쳤고, 셔터 소리가 연달아 울렸다.",
          "서술 기록：호텔 공용 테라스에서는 하객들이 카메라를 들어 결혼식 전체를 기록하고 있었다.",
          "서술 기록：Ryan은 난간 옆에 서서 지나가는 사람들에게 충분한 공간을 내주었다."
        ],
        "success": "이 장면에 제시된 순서로 기록을 복원했어요. 관계를 대신 결정하는 것은 아니에요.",
        "instructions": "세 기록 카드를 이 장면에 나온 순서로 배열하세요."
      },
      "es": {
        "name": "Terraza pública del hotel · Reconstruir la escena",
        "items": [
          "Registro narrativo：El fotógrafo pide que todos miren a cámara y se oyen varios disparos.",
          "Registro narrativo：Los invitados levantan sus cámaras para fotografiar la celebración.",
          "Registro narrativo：Ryan está junto a la barandilla, dejando espacio para que pase la gente."
        ],
        "success": "Los registros siguen el orden de esta escena. Reconstruir los hechos no decide ninguna relación.",
        "instructions": "Ordena las tres tarjetas según aparecen en esta escena."
      }
    },
    "production_derived": true,
    "provenance": {
      "scene_id": "ex_c05s02",
      "selection": "Unconditional scene narration/dialogue only; each language uses its authored scene text; conditional branches excluded.",
      "localized_scripts": {
        "zh": "source/ex/script.zh-CN.md",
        "en": "source/ex/script.en-US.md",
        "ja": "translations/ex/script.ja.md",
        "ko": "translations/ex/script.ko.md",
        "es": "source/ex/script.es.md"
      }
    }
  },
  {
    "id": "ex_extra09",
    "name": "Chloe公寓 · 观察与陈述",
    "scene_id": "ex_c06s01",
    "mechanic": "categorize",
    "items": [
      "“十年了，我最怕的是最后一个知道的人居然是我。”",
      "Chloe的公寓里，门边还挂着你曾经帮她配过的钥匙。",
      "她看向桌上的婚礼请柬，没有撕掉它。"
    ],
    "answer": [
      "stated",
      "observed",
      "observed"
    ],
    "input": "点击排序或使用对应项选择框",
    "max_attempts": 3,
    "skip_allowed": true,
    "success_feedback": "已区分旁白记录与人物陈述；动机和未公开信息仍不据此推定。",
    "failure_feedback": "可重试，也可跳过；不影响主线完成条件。",
    "success_flag": "mg_ex_extra09_win",
    "skip_flag": "mg_ex_extra09_skip",
    "state_effect": "optional_game_results only; no forced love or chapter gate",
    "instructions": "区分本场的旁白记录和人物本人作出的陈述。",
    "l10n": {
      "zh": {
        "name": "Chloe公寓 · 观察与陈述",
        "items": [
          "“十年了，我最怕的是最后一个知道的人居然是我。”",
          "Chloe的公寓里，门边还挂着你曾经帮她配过的钥匙。",
          "她看向桌上的婚礼请柬，没有撕掉它。"
        ],
        "success": "已区分旁白记录与人物陈述；动机和未公开信息仍不据此推定。",
        "instructions": "区分本场的旁白记录和人物本人作出的陈述。",
        "choices": [
          "旁白中的可见记录",
          "人物自己的陈述"
        ]
      },
      "en": {
        "name": "Chloe's Apartment · Observation and testimony",
        "items": [
          "“Ten years. And the thing I'm most afraid of is finding out I was the last person to know.”",
          "The spare key you once had cut for Chloe still hangs beside the door.",
          "She looks at the wedding invitation on the table without tearing it up."
        ],
        "success": "Narrative records and personal statements are separate. Motives and undisclosed information remain unknown.",
        "instructions": "Distinguish the narrative record from statements made by a character.",
        "choices": [
          "Visible narrative record",
          "Character's own statement"
        ]
      },
      "ja": {
        "name": "Chloeの部屋 · 観察と証言",
        "items": [
          "「十年だよ。いちばん怖かったのは、私が最後に知る人になることだったの」",
          "Chloeの部屋の入口には、あなたが以前合鍵を作るのを手伝ったあの鍵が、まだ掛かっていた。",
          "彼女は机の結婚式の招待状を見たが、破りはしなかった。"
        ],
        "success": "語りの記録と本人の発言を分けました。動機や未公開情報は推測しません。",
        "instructions": "語りの記録と人物自身の発言を区別してください。",
        "choices": [
          "語りで示された記録",
          "人物自身の発言"
        ]
      },
      "ko": {
        "name": "클로이의 집 · 관찰과 진술",
        "items": [
          "“십 년이야. 내가 제일 무서웠던 건, 정작 내가 마지막으로 알게 되는 사람이 되는 거였어.”",
          "Chloe의 아파트 문가에는 당신이 전에 복사하는 것을 도와준 그 열쇠가 아직 걸려 있었다.",
          "그녀는 탁자의 결혼식 초대장을 바라보았다. 찢지는 않았다."
        ],
        "success": "서술 기록과 개인 진술을 구분했어요. 동기나 공개되지 않은 정보는 추정하지 않아요.",
        "instructions": "서술 기록과 인물 자신의 진술을 구분하세요.",
        "choices": [
          "서술에 나타난 기록",
          "인물 자신의 진술"
        ]
      },
      "es": {
        "name": "Apartamento de Chloe · Observación y testimonio",
        "items": [
          "“Diez años. Y lo que más miedo me da es descubrir que fui la última en enterarme.”",
          "La llave de repuesto que una vez mandaste hacer para Chloe sigue colgada junto a la puerta.",
          "Mira la invitación de boda sobre la mesa sin romperla."
        ],
        "success": "Los registros narrativos y las declaraciones personales quedan separados. No se deducen motivos ni información privada.",
        "instructions": "Distingue el registro narrativo de las declaraciones de un personaje.",
        "choices": [
          "Registro visible en la narración",
          "Declaración del personaje"
        ]
      }
    },
    "production_derived": true,
    "provenance": {
      "scene_id": "ex_c06s01",
      "selection": "Unconditional scene narration/dialogue only; each language uses its authored scene text; conditional branches excluded.",
      "localized_scripts": {
        "zh": "source/ex/script.zh-CN.md",
        "en": "source/ex/script.en-US.md",
        "ja": "translations/ex/script.ja.md",
        "ko": "translations/ex/script.ko.md",
        "es": "source/ex/script.es.md"
      }
    },
    "categories": [
      "observed",
      "stated"
    ]
  },
  {
    "id": "ex_extra10",
    "name": "餐厅 · 场景重建",
    "scene_id": "ex_c06s02",
    "mechanic": "sort",
    "items": [
      "旁白记录：他将自己的陈述写给Chloe，不把玩家的私密回答转述给她。",
      "旁白记录：餐厅里，Ryan暂停了当天的周年筹备会。",
      "Ryan：“那是我主动表白的，不是她替我做的选择。”"
    ],
    "answer": [
      1,
      2,
      0
    ],
    "input": "点击排序或使用对应项选择框",
    "max_attempts": 3,
    "skip_allowed": true,
    "success_feedback": "已按本场呈现的顺序复原记录。复原记录不会替任何人决定关系。",
    "failure_feedback": "可重试，也可跳过；不影响主线完成条件。",
    "success_flag": "mg_ex_extra10_win",
    "skip_flag": "mg_ex_extra10_skip",
    "state_effect": "optional_game_results only; no forced love or chapter gate",
    "instructions": "按本场出现的顺序排列三张记录卡。",
    "l10n": {
      "zh": {
        "name": "餐厅 · 场景重建",
        "items": [
          "旁白记录：他将自己的陈述写给Chloe，不把玩家的私密回答转述给她。",
          "旁白记录：餐厅里，Ryan暂停了当天的周年筹备会。",
          "Ryan：“那是我主动表白的，不是她替我做的选择。”"
        ],
        "success": "已按本场呈现的顺序复原记录。复原记录不会替任何人决定关系。",
        "instructions": "按本场出现的顺序排列三张记录卡。"
      },
      "en": {
        "name": "Restaurant · Reconstruct the scene",
        "items": [
          "Narrative record：He writes his own account for Chloe without repeating your private response.",
          "Narrative record：Ryan has postponed the day's anniversary planning meeting.",
          "Ryan：“I'm the one who confessed. She didn't make that choice for me.”"
        ],
        "success": "The records follow their order in this scene. Reconstructing events does not decide anyone’s relationship.",
        "instructions": "Put the three record cards in the order presented in this scene."
      },
      "ja": {
        "name": "レストラン · 場面を復元",
        "items": [
          "語りの記録：彼は自分の説明をChloeに書き送った。プレイヤーの私的な返答は伝えなかった。",
          "語りの記録：店で、Ryanはその日の周年準備会を中止した。",
          "Ryan：「僕から告白したんだ。彼女が僕の代わりに決めたことじゃない」"
        ],
        "success": "この場面で示された順に記録を復元しました。関係を誰かの代わりに決めるものではありません。",
        "instructions": "三枚の記録をこの場面に登場した順に並べてください。"
      },
      "ko": {
        "name": "레스토랑 · 장면 재구성",
        "items": [
          "서술 기록：그는 자신의 설명을 글로 써서 Chloe에게 보냈다. 플레이어의 사적인 답변은 전하지 않았다.",
          "서술 기록：레스토랑에서 Ryan은 그날의 기념행사 준비 회의를 멈췄다.",
          "Ryan：“내가 먼저 고백한 거야. 그 사람이 내 대신 선택한 게 아니야.”"
        ],
        "success": "이 장면에 제시된 순서로 기록을 복원했어요. 관계를 대신 결정하는 것은 아니에요.",
        "instructions": "세 기록 카드를 이 장면에 나온 순서로 배열하세요."
      },
      "es": {
        "name": "Restaurante · Reconstruir la escena",
        "items": [
          "Registro narrativo：Redacta su propia versión para Chloe sin repetir tu respuesta privada.",
          "Registro narrativo：Ryan ha aplazado la reunión de planificación del aniversario de hoy.",
          "Ryan：“Fui yo quien se declaró. Ella no tomó esa decisión por mí.”"
        ],
        "success": "Los registros siguen el orden de esta escena. Reconstruir los hechos no decide ninguna relación.",
        "instructions": "Ordena las tres tarjetas según aparecen en esta escena."
      }
    },
    "production_derived": true,
    "provenance": {
      "scene_id": "ex_c06s02",
      "selection": "Unconditional scene narration/dialogue only; each language uses its authored scene text; conditional branches excluded.",
      "localized_scripts": {
        "zh": "source/ex/script.zh-CN.md",
        "en": "source/ex/script.en-US.md",
        "ja": "translations/ex/script.ja.md",
        "ko": "translations/ex/script.ko.md",
        "es": "source/ex/script.es.md"
      }
    }
  },
  {
    "id": "ex_extra11",
    "name": "餐厅 · 发言与记录",
    "scene_id": "ex_c07s02",
    "mechanic": "match",
    "items": [
      "“我之前总觉得只要正常还款就不会有事。”",
      "餐厅的营业额报表压在杯垫下面，Ryan将计算器放回抽屉。",
      "他联系独立财务顾问评估解除担保的办法。"
    ],
    "answer": [
      1,
      0,
      0
    ],
    "input": "点击排序或使用对应项选择框",
    "max_attempts": 3,
    "skip_allowed": true,
    "success_feedback": "发言来源已对应。人物说过的话仍不等于独立证实的结论。",
    "failure_feedback": "可重试，也可跳过；不影响主线完成条件。",
    "success_flag": "mg_ex_extra11_win",
    "skip_flag": "mg_ex_extra11_skip",
    "state_effect": "optional_game_results only; no forced love or chapter gate",
    "instructions": "将每张记录对应到旁白或实际发言者。",
    "l10n": {
      "zh": {
        "name": "餐厅 · 发言与记录",
        "items": [
          "“我之前总觉得只要正常还款就不会有事。”",
          "餐厅的营业额报表压在杯垫下面，Ryan将计算器放回抽屉。",
          "他联系独立财务顾问评估解除担保的办法。"
        ],
        "success": "发言来源已对应。人物说过的话仍不等于独立证实的结论。",
        "instructions": "将每张记录对应到旁白或实际发言者。",
        "choices": [
          "旁白记录",
          "Ryan"
        ]
      },
      "en": {
        "name": "Restaurant · Voices and records",
        "items": [
          "“I always assumed we'd be fine as long as the payments were made on time.”",
          "Revenue reports are tucked beneath a coaster. Ryan puts his calculator back in a drawer.",
          "He contacts an independent financial adviser to assess ways of releasing the guarantee."
        ],
        "success": "The sources are matched. A character’s statement is not an independently verified conclusion.",
        "instructions": "Match each record to the narration or the person who actually said it.",
        "choices": [
          "Narrative record",
          "Ryan"
        ]
      },
      "ja": {
        "name": "レストラン · 発言と記録",
        "items": [
          "「ちゃんと返済していれば、何も問題はないと思ってた」",
          "店の売上報告がコースターの下に挟まれていた。Ryanは計算機を引き出しに戻す。",
          "彼は独立した財務顧問に連絡し、保証を解除する方法の検討を頼んだ。"
        ],
        "success": "発言元を対応させました。人物の発言は独立した検証による結論ではありません。",
        "instructions": "記録を語り、または実際に発言した人物に対応させてください。",
        "choices": [
          "語りの記録",
          "Ryan"
        ]
      },
      "ko": {
        "name": "레스토랑 · 발언과 기록",
        "items": [
          "“제때 상환만 하면 아무 일도 없을 줄 알았어.”",
          "레스토랑 매출 보고서가 컵 받침 아래에 눌려 있었다. Ryan은 계산기를 서랍에 도로 넣었다.",
          "그는 독립 재무 자문가에게 연락해 보증을 해제할 방법을 검토해 달라고 했다."
        ],
        "success": "발언 출처를 연결했어요. 인물의 말이 독립적으로 검증된 결론은 아니에요.",
        "instructions": "기록을 서술 또는 실제 발언한 인물과 연결하세요.",
        "choices": [
          "서술 기록",
          "Ryan"
        ]
      },
      "es": {
        "name": "Restaurante · Voces y registros",
        "items": [
          "“Siempre di por hecho que todo iría bien mientras pagáramos puntualmente.”",
          "Hay informes de ingresos debajo de un posavasos. Ryan guarda la calculadora en un cajón.",
          "Contacta con un asesor financiero independiente para evaluar cómo liberar el aval."
        ],
        "success": "Las fuentes están identificadas. Una declaración no equivale a una conclusión verificada de forma independiente.",
        "instructions": "Relaciona cada registro con la narración o con quien lo dijo.",
        "choices": [
          "Registro narrativo",
          "Ryan"
        ]
      }
    },
    "production_derived": true,
    "provenance": {
      "scene_id": "ex_c07s02",
      "selection": "Unconditional scene narration/dialogue only; each language uses its authored scene text; conditional branches excluded.",
      "localized_scripts": {
        "zh": "source/ex/script.zh-CN.md",
        "en": "source/ex/script.en-US.md",
        "ja": "translations/ex/script.ja.md",
        "ko": "translations/ex/script.ko.md",
        "es": "source/ex/script.es.md"
      }
    },
    "targets": [
      "旁白记录",
      "Ryan"
    ]
  },
  {
    "id": "ex_extra12",
    "name": "Chloe工作室 · 观察与陈述",
    "scene_id": "ex_c08s01",
    "mechanic": "categorize",
    "items": [
      "“我写过道歉，也写过很多句我当时不敢说的话。”",
      "Chloe工作室里，一封未寄出的信被夹在陶艺图册之间。",
      "她只读出愿意分享的部分，剩下的重新封好。"
    ],
    "answer": [
      "stated",
      "observed",
      "observed"
    ],
    "input": "点击排序或使用对应项选择框",
    "max_attempts": 3,
    "skip_allowed": true,
    "success_feedback": "已区分旁白记录与人物陈述；动机和未公开信息仍不据此推定。",
    "failure_feedback": "可重试，也可跳过；不影响主线完成条件。",
    "success_flag": "mg_ex_extra12_win",
    "skip_flag": "mg_ex_extra12_skip",
    "state_effect": "optional_game_results only; no forced love or chapter gate",
    "instructions": "区分本场的旁白记录和人物本人作出的陈述。",
    "l10n": {
      "zh": {
        "name": "Chloe工作室 · 观察与陈述",
        "items": [
          "“我写过道歉，也写过很多句我当时不敢说的话。”",
          "Chloe工作室里，一封未寄出的信被夹在陶艺图册之间。",
          "她只读出愿意分享的部分，剩下的重新封好。"
        ],
        "success": "已区分旁白记录与人物陈述；动机和未公开信息仍不据此推定。",
        "instructions": "区分本场的旁白记录和人物本人作出的陈述。",
        "choices": [
          "旁白中的可见记录",
          "人物自己的陈述"
        ]
      },
      "en": {
        "name": "Chloe's Studio · Observation and testimony",
        "items": [
          "“I wrote apologies. And a lot of things I didn't dare say at the time.”",
          "An unsent letter is tucked between two ceramics catalogs in Chloe's studio.",
          "She reads only the parts she's willing to share and seals the rest again."
        ],
        "success": "Narrative records and personal statements are separate. Motives and undisclosed information remain unknown.",
        "instructions": "Distinguish the narrative record from statements made by a character.",
        "choices": [
          "Visible narrative record",
          "Character's own statement"
        ]
      },
      "ja": {
        "name": "陶芸工房 · 観察と証言",
        "items": [
          "「謝る言葉も書いたし、あのとき怖くて言えなかったこともたくさん書いた」",
          "Chloeの工房で、出されなかった一通の手紙が陶芸の図録に挟まっていた。",
          "彼女は共有してもいい部分だけを読み、残りは再び封をした。"
        ],
        "success": "語りの記録と本人の発言を分けました。動機や未公開情報は推測しません。",
        "instructions": "語りの記録と人物自身の発言を区別してください。",
        "choices": [
          "語りで示された記録",
          "人物自身の発言"
        ]
      },
      "ko": {
        "name": "도예 작업실 · 관찰과 진술",
        "items": [
          "“사과도 썼고, 그때 무서워서 말하지 못했던 말도 많이 썼어.”",
          "Chloe의 작업실에서 보내지 않은 편지 한 통이 도예 도록 사이에 끼워져 있었다.",
          "그녀는 공유하고 싶은 부분만 읽고, 나머지는 다시 봉했다."
        ],
        "success": "서술 기록과 개인 진술을 구분했어요. 동기나 공개되지 않은 정보는 추정하지 않아요.",
        "instructions": "서술 기록과 인물 자신의 진술을 구분하세요.",
        "choices": [
          "서술에 나타난 기록",
          "인물 자신의 진술"
        ]
      },
      "es": {
        "name": "Estudio de Chloe · Observación y testimonio",
        "items": [
          "“Escribí disculpas. Y muchas cosas que entonces no me atrevía a decir.”",
          "En el estudio de Chloe hay una carta sin enviar entre dos catálogos de cerámica.",
          "Solo lee las partes que quiere compartir y vuelve a cerrar el resto."
        ],
        "success": "Los registros narrativos y las declaraciones personales quedan separados. No se deducen motivos ni información privada.",
        "instructions": "Distingue el registro narrativo de las declaraciones de un personaje.",
        "choices": [
          "Registro visible en la narración",
          "Declaración del personaje"
        ]
      }
    },
    "production_derived": true,
    "provenance": {
      "scene_id": "ex_c08s01",
      "selection": "Unconditional scene narration/dialogue only; each language uses its authored scene text; conditional branches excluded.",
      "localized_scripts": {
        "zh": "source/ex/script.zh-CN.md",
        "en": "source/ex/script.en-US.md",
        "ja": "translations/ex/script.ja.md",
        "ko": "translations/ex/script.ko.md",
        "es": "source/ex/script.es.md"
      }
    },
    "categories": [
      "observed",
      "stated"
    ]
  },
  {
    "id": "ex_extra13",
    "name": "餐厅门外 · 场景重建",
    "scene_id": "ex_c08s02",
    "mechanic": "sort",
    "items": [
      "旁白记录：他承认自己之后用沉默惩罚过这段关系。",
      "旁白记录：餐厅门外，Ryan将营业牌翻到暂时休息。",
      "Ryan：“她去面试驻地那晚，我以为她不想再要这个家。”"
    ],
    "answer": [
      1,
      2,
      0
    ],
    "input": "点击排序或使用对应项选择框",
    "max_attempts": 3,
    "skip_allowed": true,
    "success_feedback": "已按本场呈现的顺序复原记录。复原记录不会替任何人决定关系。",
    "failure_feedback": "可重试，也可跳过；不影响主线完成条件。",
    "success_flag": "mg_ex_extra13_win",
    "skip_flag": "mg_ex_extra13_skip",
    "state_effect": "optional_game_results only; no forced love or chapter gate",
    "instructions": "按本场出现的顺序排列三张记录卡。",
    "l10n": {
      "zh": {
        "name": "餐厅门外 · 场景重建",
        "items": [
          "旁白记录：他承认自己之后用沉默惩罚过这段关系。",
          "旁白记录：餐厅门外，Ryan将营业牌翻到暂时休息。",
          "Ryan：“她去面试驻地那晚，我以为她不想再要这个家。”"
        ],
        "success": "已按本场呈现的顺序复原记录。复原记录不会替任何人决定关系。",
        "instructions": "按本场出现的顺序排列三张记录卡。"
      },
      "en": {
        "name": "Outside the Restaurant · Reconstruct the scene",
        "items": [
          "Narrative record：He admits he punished the relationship with his silence afterward.",
          "Narrative record：Ryan turns the sign to Temporarily Closed.",
          "Ryan：“The night she went to that residency interview, I thought she didn't want our home anymore.”"
        ],
        "success": "The records follow their order in this scene. Reconstructing events does not decide anyone’s relationship.",
        "instructions": "Put the three record cards in the order presented in this scene."
      },
      "ja": {
        "name": "店の外 · 場面を復元",
        "items": [
          "語りの記録：彼はそのあと、沈黙で二人の関係を罰していたと認めた。",
          "語りの記録：店の外で、Ryanは営業札を一時休業に裏返した。",
          "Ryan：「彼女が滞在制作の面接に行った夜、もうこの家庭はいらないんだと思った」"
        ],
        "success": "この場面で示された順に記録を復元しました。関係を誰かの代わりに決めるものではありません。",
        "instructions": "三枚の記録をこの場面に登場した順に並べてください。"
      },
      "ko": {
        "name": "식당 밖 · 장면 재구성",
        "items": [
          "서술 기록：그는 그 뒤 침묵으로 그 관계를 벌주었다고 인정했다.",
          "서술 기록：레스토랑 밖에서 Ryan은 영업 표지판을 잠시 휴업으로 뒤집었다.",
          "Ryan：“걔가 레지던시 면접을 보러 간 날 밤, 더는 이 가정을 원하지 않는 줄 알았어.”"
        ],
        "success": "이 장면에 제시된 순서로 기록을 복원했어요. 관계를 대신 결정하는 것은 아니에요.",
        "instructions": "세 기록 카드를 이 장면에 나온 순서로 배열하세요."
      },
      "es": {
        "name": "Exterior del restaurante · Reconstruir la escena",
        "items": [
          "Registro narrativo：Admite que después castigó la relación con su silencio.",
          "Registro narrativo：Ryan gira el letrero a Cerrado temporalmente.",
          "Ryan：“La noche que fue a aquella entrevista de residencia, creí que ya no quería nuestro hogar.”"
        ],
        "success": "Los registros siguen el orden de esta escena. Reconstruir los hechos no decide ninguna relación.",
        "instructions": "Ordena las tres tarjetas según aparecen en esta escena."
      }
    },
    "production_derived": true,
    "provenance": {
      "scene_id": "ex_c08s02",
      "selection": "Unconditional scene narration/dialogue only; each language uses its authored scene text; conditional branches excluded.",
      "localized_scripts": {
        "zh": "source/ex/script.zh-CN.md",
        "en": "source/ex/script.en-US.md",
        "ja": "translations/ex/script.ja.md",
        "ko": "translations/ex/script.ko.md",
        "es": "source/ex/script.es.md"
      }
    }
  },
  {
    "id": "ex_extra14",
    "name": "公寓公共庭院 · 发言与记录",
    "scene_id": "ex_c09s01",
    "mechanic": "match",
    "items": [
      "“你是什么时候开始对他有不一样的感觉的？”",
      "公寓公共庭院里，Chloe坐在离门口最近的长椅上。",
      "她把手放在膝头，没有替你说出答案。"
    ],
    "answer": [
      1,
      0,
      0
    ],
    "input": "点击排序或使用对应项选择框",
    "max_attempts": 3,
    "skip_allowed": true,
    "success_feedback": "发言来源已对应。人物说过的话仍不等于独立证实的结论。",
    "failure_feedback": "可重试，也可跳过；不影响主线完成条件。",
    "success_flag": "mg_ex_extra14_win",
    "skip_flag": "mg_ex_extra14_skip",
    "state_effect": "optional_game_results only; no forced love or chapter gate",
    "instructions": "将每张记录对应到旁白或实际发言者。",
    "l10n": {
      "zh": {
        "name": "公寓公共庭院 · 发言与记录",
        "items": [
          "“你是什么时候开始对他有不一样的感觉的？”",
          "公寓公共庭院里，Chloe坐在离门口最近的长椅上。",
          "她把手放在膝头，没有替你说出答案。"
        ],
        "success": "发言来源已对应。人物说过的话仍不等于独立证实的结论。",
        "instructions": "将每张记录对应到旁白或实际发言者。",
        "choices": [
          "旁白记录",
          "Chloe"
        ]
      },
      "en": {
        "name": "Shared Apartment Courtyard · Voices and records",
        "items": [
          "“When did you start feeling differently about him?”",
          "Chloe sits on the bench closest to the entrance.",
          "She puts her hands on her knees rather than answering for you."
        ],
        "success": "The sources are matched. A character’s statement is not an independently verified conclusion.",
        "instructions": "Match each record to the narration or the person who actually said it.",
        "choices": [
          "Narrative record",
          "Chloe"
        ]
      },
      "ja": {
        "name": "アパートの中庭 · 発言と記録",
        "items": [
          "「いつから、彼に特別な気持ちを持つようになったの？」",
          "マンションの共用中庭で、Chloeは入口にいちばん近いベンチに座っていた。",
          "彼女は両手を膝に置き、あなたの代わりに答えを決めなかった。"
        ],
        "success": "発言元を対応させました。人物の発言は独立した検証による結論ではありません。",
        "instructions": "記録を語り、または実際に発言した人物に対応させてください。",
        "choices": [
          "語りの記録",
          "Chloe"
        ]
      },
      "ko": {
        "name": "아파트 안뜰 · 발언과 기록",
        "items": [
          "“언제부터 그 사람한테 다른 감정을 느끼기 시작했어?”",
          "아파트 공용 중정에서 Chloe는 문과 가장 가까운 벤치에 앉았다.",
          "그녀는 두 손을 무릎에 얹고, 당신 대신 답을 말하지 않았다."
        ],
        "success": "발언 출처를 연결했어요. 인물의 말이 독립적으로 검증된 결론은 아니에요.",
        "instructions": "기록을 서술 또는 실제 발언한 인물과 연결하세요.",
        "choices": [
          "서술 기록",
          "Chloe"
        ]
      },
      "es": {
        "name": "Patio comunitario del edificio · Voces y registros",
        "items": [
          "“¿Cuándo empezaste a sentir algo distinto por él?”",
          "Chloe se sienta en el banco más cercano a la entrada.",
          "Apoya las manos sobre las rodillas en lugar de responder por ti."
        ],
        "success": "Las fuentes están identificadas. Una declaración no equivale a una conclusión verificada de forma independiente.",
        "instructions": "Relaciona cada registro con la narración o con quien lo dijo.",
        "choices": [
          "Registro narrativo",
          "Chloe"
        ]
      }
    },
    "production_derived": true,
    "provenance": {
      "scene_id": "ex_c09s01",
      "selection": "Unconditional scene narration/dialogue only; each language uses its authored scene text; conditional branches excluded.",
      "localized_scripts": {
        "zh": "source/ex/script.zh-CN.md",
        "en": "source/ex/script.en-US.md",
        "ja": "translations/ex/script.ja.md",
        "ko": "translations/ex/script.ko.md",
        "es": "source/ex/script.es.md"
      }
    },
    "targets": [
      "旁白记录",
      "Chloe"
    ]
  },
  {
    "id": "ex_extra15",
    "name": "工作室 · 观察与陈述",
    "scene_id": "ex_c10s01",
    "mechanic": "categorize",
    "items": [
      "“我可以解释我的作品，不会把婚姻拿来给展览做宣传。”",
      "工作室的样品桌旁，合作方试探着问起Chloe的离婚传闻。",
      "她将新的展品清单推过去，结束了这个话题。"
    ],
    "answer": [
      "stated",
      "observed",
      "observed"
    ],
    "input": "点击排序或使用对应项选择框",
    "max_attempts": 3,
    "skip_allowed": true,
    "success_feedback": "已区分旁白记录与人物陈述；动机和未公开信息仍不据此推定。",
    "failure_feedback": "可重试，也可跳过；不影响主线完成条件。",
    "success_flag": "mg_ex_extra15_win",
    "skip_flag": "mg_ex_extra15_skip",
    "state_effect": "optional_game_results only; no forced love or chapter gate",
    "instructions": "区分本场的旁白记录和人物本人作出的陈述。",
    "l10n": {
      "zh": {
        "name": "工作室 · 观察与陈述",
        "items": [
          "“我可以解释我的作品，不会把婚姻拿来给展览做宣传。”",
          "工作室的样品桌旁，合作方试探着问起Chloe的离婚传闻。",
          "她将新的展品清单推过去，结束了这个话题。"
        ],
        "success": "已区分旁白记录与人物陈述；动机和未公开信息仍不据此推定。",
        "instructions": "区分本场的旁白记录和人物本人作出的陈述。",
        "choices": [
          "旁白中的可见记录",
          "人物自己的陈述"
        ]
      },
      "en": {
        "name": "Studio · Observation and testimony",
        "items": [
          "“I can explain my work. I'm not using my marriage to promote an exhibition.”",
          "At the sample table, Chloe's collaborator cautiously asks about the divorce rumors.",
          "She slides over the new list of pieces, ending the conversation."
        ],
        "success": "Narrative records and personal statements are separate. Motives and undisclosed information remain unknown.",
        "instructions": "Distinguish the narrative record from statements made by a character.",
        "choices": [
          "Visible narrative record",
          "Character's own statement"
        ]
      },
      "ja": {
        "name": "工房 · 観察と証言",
        "items": [
          "「作品についてなら説明します。でも、結婚を展覧会の宣伝に使うつもりはありません」",
          "工房の見本用テーブルのそばで、仕事相手がChloeの離婚の噂について遠慮がちに尋ねた。",
          "彼女は新しい展示品リストを相手へ押し出し、その話題を終えた。"
        ],
        "success": "語りの記録と本人の発言を分けました。動機や未公開情報は推測しません。",
        "instructions": "語りの記録と人物自身の発言を区別してください。",
        "choices": [
          "語りで示された記録",
          "人物自身の発言"
        ]
      },
      "ko": {
        "name": "작업실 · 관찰과 진술",
        "items": [
          "“제 작품은 설명할 수 있어요. 하지만 결혼 생활을 전시 홍보에 쓰진 않을 겁니다.”",
          "작업실 견본 탁자 옆에서 사업 파트너가 조심스럽게 Chloe의 이혼 소문을 물었다.",
          "그녀는 새 전시품 목록을 밀어 주며 그 화제를 끝냈다."
        ],
        "success": "서술 기록과 개인 진술을 구분했어요. 동기나 공개되지 않은 정보는 추정하지 않아요.",
        "instructions": "서술 기록과 인물 자신의 진술을 구분하세요.",
        "choices": [
          "서술에 나타난 기록",
          "인물 자신의 진술"
        ]
      },
      "es": {
        "name": "Estudio · Observación y testimonio",
        "items": [
          "“Puedo explicar mi obra. No voy a utilizar mi matrimonio para promocionar una exposición.”",
          "En la mesa de muestras, el colaborador de Chloe pregunta con cautela por los rumores del divorcio.",
          "Desliza la nueva lista de piezas y pone fin a la conversación."
        ],
        "success": "Los registros narrativos y las declaraciones personales quedan separados. No se deducen motivos ni información privada.",
        "instructions": "Distingue el registro narrativo de las declaraciones de un personaje.",
        "choices": [
          "Registro visible en la narración",
          "Declaración del personaje"
        ]
      }
    },
    "production_derived": true,
    "provenance": {
      "scene_id": "ex_c10s01",
      "selection": "Unconditional scene narration/dialogue only; each language uses its authored scene text; conditional branches excluded.",
      "localized_scripts": {
        "zh": "source/ex/script.zh-CN.md",
        "en": "source/ex/script.en-US.md",
        "ja": "translations/ex/script.ja.md",
        "ko": "translations/ex/script.ko.md",
        "es": "source/ex/script.es.md"
      }
    },
    "categories": [
      "observed",
      "stated"
    ]
  },
  {
    "id": "ex_extra16",
    "name": "餐厅 · 场景重建",
    "scene_id": "ex_c10s02",
    "mechanic": "sort",
    "items": [
      "旁白记录：他删除了任何未经Chloe许可的家庭细节。",
      "旁白记录：餐厅里，Ryan将事实澄清稿与私人婚姻记录分开。",
      "Ryan：“我在婚姻里逃避过问题，这不是另一位女性造成的。”"
    ],
    "answer": [
      1,
      2,
      0
    ],
    "input": "点击排序或使用对应项选择框",
    "max_attempts": 3,
    "skip_allowed": true,
    "success_feedback": "已按本场呈现的顺序复原记录。复原记录不会替任何人决定关系。",
    "failure_feedback": "可重试，也可跳过；不影响主线完成条件。",
    "success_flag": "mg_ex_extra16_win",
    "skip_flag": "mg_ex_extra16_skip",
    "state_effect": "optional_game_results only; no forced love or chapter gate",
    "instructions": "按本场出现的顺序排列三张记录卡。",
    "l10n": {
      "zh": {
        "name": "餐厅 · 场景重建",
        "items": [
          "旁白记录：他删除了任何未经Chloe许可的家庭细节。",
          "旁白记录：餐厅里，Ryan将事实澄清稿与私人婚姻记录分开。",
          "Ryan：“我在婚姻里逃避过问题，这不是另一位女性造成的。”"
        ],
        "success": "已按本场呈现的顺序复原记录。复原记录不会替任何人决定关系。",
        "instructions": "按本场出现的顺序排列三张记录卡。"
      },
      "en": {
        "name": "Restaurant · Reconstruct the scene",
        "items": [
          "Narrative record：He removes any family details Chloe hasn't permitted him to share.",
          "Narrative record：Ryan keeps the factual correction separate from the private marriage records.",
          "Ryan：“I avoided problems in my marriage. Another woman didn't cause that.”"
        ],
        "success": "The records follow their order in this scene. Reconstructing events does not decide anyone’s relationship.",
        "instructions": "Put the three record cards in the order presented in this scene."
      },
      "ja": {
        "name": "レストラン · 場面を復元",
        "items": [
          "語りの記録：彼はChloeの許可がない家庭の細部をすべて削除した。",
          "語りの記録：店で、Ryanは事実の訂正文と、私的な婚姻記録を分けて置いた。",
          "Ryan：「結婚していた間、僕は問題から逃げた。それは別の女性のせいじゃない」"
        ],
        "success": "この場面で示された順に記録を復元しました。関係を誰かの代わりに決めるものではありません。",
        "instructions": "三枚の記録をこの場面に登場した順に並べてください。"
      },
      "ko": {
        "name": "레스토랑 · 장면 재구성",
        "items": [
          "서술 기록：그는 Chloe의 허락이 없는 가정의 세부 사항을 모두 지웠다.",
          "서술 기록：레스토랑에서 Ryan은 사실 해명문과 사적인 결혼 기록을 분리했다.",
          "Ryan：“결혼 생활에서 문제를 피한 건 나야. 다른 여성 때문에 그렇게 된 게 아니야.”"
        ],
        "success": "이 장면에 제시된 순서로 기록을 복원했어요. 관계를 대신 결정하는 것은 아니에요.",
        "instructions": "세 기록 카드를 이 장면에 나온 순서로 배열하세요."
      },
      "es": {
        "name": "Restaurante · Reconstruir la escena",
        "items": [
          "Registro narrativo：Elimina cualquier detalle familiar que Chloe no le haya permitido compartir.",
          "Registro narrativo：Ryan mantiene la rectificación de hechos separada de los registros privados del matrimonio.",
          "Ryan：“Evité los problemas de mi matrimonio. No los causó otra mujer.”"
        ],
        "success": "Los registros siguen el orden de esta escena. Reconstruir los hechos no decide ninguna relación.",
        "instructions": "Ordena las tres tarjetas según aparecen en esta escena."
      }
    },
    "production_derived": true,
    "provenance": {
      "scene_id": "ex_c10s02",
      "selection": "Unconditional scene narration/dialogue only; each language uses its authored scene text; conditional branches excluded.",
      "localized_scripts": {
        "zh": "source/ex/script.zh-CN.md",
        "en": "source/ex/script.en-US.md",
        "ja": "translations/ex/script.ja.md",
        "ko": "translations/ex/script.ko.md",
        "es": "source/ex/script.es.md"
      }
    }
  },
  {
    "id": "ex_extra17",
    "name": "餐厅办公室 · 发言与记录",
    "scene_id": "ex_c11s01",
    "mechanic": "match",
    "items": [
      "“他们要换名字，可能连门口的招牌都要拆掉。”",
      "餐厅办公室的买方意向书夹着一页新品牌方案。",
      "他抬头看向开业那年的合影，又把文件翻回报价部分。"
    ],
    "answer": [
      1,
      0,
      0
    ],
    "input": "点击排序或使用对应项选择框",
    "max_attempts": 3,
    "skip_allowed": true,
    "success_feedback": "发言来源已对应。人物说过的话仍不等于独立证实的结论。",
    "failure_feedback": "可重试，也可跳过；不影响主线完成条件。",
    "success_flag": "mg_ex_extra17_win",
    "skip_flag": "mg_ex_extra17_skip",
    "state_effect": "optional_game_results only; no forced love or chapter gate",
    "instructions": "将每张记录对应到旁白或实际发言者。",
    "l10n": {
      "zh": {
        "name": "餐厅办公室 · 发言与记录",
        "items": [
          "“他们要换名字，可能连门口的招牌都要拆掉。”",
          "餐厅办公室的买方意向书夹着一页新品牌方案。",
          "他抬头看向开业那年的合影，又把文件翻回报价部分。"
        ],
        "success": "发言来源已对应。人物说过的话仍不等于独立证实的结论。",
        "instructions": "将每张记录对应到旁白或实际发言者。",
        "choices": [
          "旁白记录",
          "Ryan"
        ]
      },
      "en": {
        "name": "Restaurant Office · Voices and records",
        "items": [
          "“They want to change the name. They might even take down the sign out front.”",
          "The buyer's letter of intent includes a proposal for a new brand.",
          "He looks at the opening-year group photograph before turning back to the offer."
        ],
        "success": "The sources are matched. A character’s statement is not an independently verified conclusion.",
        "instructions": "Match each record to the narration or the person who actually said it.",
        "choices": [
          "Narrative record",
          "Ryan"
        ]
      },
      "ja": {
        "name": "レストラン事務室 · 発言と記録",
        "items": [
          "「名前を変えるそうだ。入口の看板まで外されるかもしれない」",
          "店の事務室にある買い手の意向書には、新ブランドの計画が一枚挟まれていた。",
          "彼は開店した年の集合写真を見上げ、それから書類を提示額のページへ戻した。"
        ],
        "success": "発言元を対応させました。人物の発言は独立した検証による結論ではありません。",
        "instructions": "記録を語り、または実際に発言した人物に対応させてください。",
        "choices": [
          "語りの記録",
          "Ryan"
        ]
      },
      "ko": {
        "name": "식당 사무실 · 발언과 기록",
        "items": [
          "“이름을 바꾼대. 입구 간판까지 떼어 낼지도 몰라.”",
          "레스토랑 사무실의 매수 의향서에는 새 브랜드 계획 한 장이 끼워져 있었다.",
          "그는 개업하던 해의 단체 사진을 올려다본 뒤 서류를 다시 제안 금액 쪽으로 넘겼다."
        ],
        "success": "발언 출처를 연결했어요. 인물의 말이 독립적으로 검증된 결론은 아니에요.",
        "instructions": "기록을 서술 또는 실제 발언한 인물과 연결하세요.",
        "choices": [
          "서술 기록",
          "Ryan"
        ]
      },
      "es": {
        "name": "Despacho del restaurante · Voces y registros",
        "items": [
          "“Quieren cambiar el nombre. Puede que hasta quiten el letrero de la fachada.”",
          "La carta de intenciones del comprador incluye una propuesta de nueva marca.",
          "Mira la foto de grupo del año de apertura antes de volver a la oferta."
        ],
        "success": "Las fuentes están identificadas. Una declaración no equivale a una conclusión verificada de forma independiente.",
        "instructions": "Relaciona cada registro con la narración o con quien lo dijo.",
        "choices": [
          "Registro narrativo",
          "Ryan"
        ]
      }
    },
    "production_derived": true,
    "provenance": {
      "scene_id": "ex_c11s01",
      "selection": "Unconditional scene narration/dialogue only; each language uses its authored scene text; conditional branches excluded.",
      "localized_scripts": {
        "zh": "source/ex/script.zh-CN.md",
        "en": "source/ex/script.en-US.md",
        "ja": "translations/ex/script.ja.md",
        "ko": "translations/ex/script.ko.md",
        "es": "source/ex/script.es.md"
      }
    },
    "targets": [
      "旁白记录",
      "Ryan"
    ]
  },
  {
    "id": "ex_extra18",
    "name": "艺术展 · 场景重建",
    "scene_id": "ex_c12s01",
    "mechanic": "sort",
    "items": [
      "旁白记录：工作人员在入口处摆出公众开放时间表。",
      "旁白记录：艺术展的墙面挂着Chloe新系列的陶艺作品，标题是《空出来的位置》。",
      "旁白记录：Chloe与策展人核对标签，第一次没有提起Ryan的餐厅。"
    ],
    "answer": [
      1,
      2,
      0
    ],
    "input": "点击排序或使用对应项选择框",
    "max_attempts": 3,
    "skip_allowed": true,
    "success_feedback": "已按本场呈现的顺序复原记录。复原记录不会替任何人决定关系。",
    "failure_feedback": "可重试，也可跳过；不影响主线完成条件。",
    "success_flag": "mg_ex_extra18_win",
    "skip_flag": "mg_ex_extra18_skip",
    "state_effect": "optional_game_results only; no forced love or chapter gate",
    "instructions": "按本场出现的顺序排列三张记录卡。",
    "l10n": {
      "zh": {
        "name": "艺术展 · 场景重建",
        "items": [
          "旁白记录：工作人员在入口处摆出公众开放时间表。",
          "旁白记录：艺术展的墙面挂着Chloe新系列的陶艺作品，标题是《空出来的位置》。",
          "旁白记录：Chloe与策展人核对标签，第一次没有提起Ryan的餐厅。"
        ],
        "success": "已按本场呈现的顺序复原记录。复原记录不会替任何人决定关系。",
        "instructions": "按本场出现的顺序排列三张记录卡。"
      },
      "en": {
        "name": "Art Exhibition · Reconstruct the scene",
        "items": [
          "Narrative record：Staff set out the public opening hours near the entrance.",
          "Narrative record：Chloe's new ceramics series, entitled “The Space Left Behind,” is displayed along the gallery walls.",
          "Narrative record：She checks the labels with the curator without mentioning Ryan's restaurant for once."
        ],
        "success": "The records follow their order in this scene. Reconstructing events does not decide anyone’s relationship.",
        "instructions": "Put the three record cards in the order presented in this scene."
      },
      "ja": {
        "name": "ギャラリー · 場面を復元",
        "items": [
          "語りの記録：スタッフが入口に一般公開の時間表を置いた。",
          "語りの記録：展覧会の壁には、Chloeの新しい陶芸シリーズが展示されていた。題名は『空いた場所』。",
          "語りの記録：Chloeはキュレーターと表示ラベルを確認していた。初めて、Ryanの店の話を口にしない。"
        ],
        "success": "この場面で示された順に記録を復元しました。関係を誰かの代わりに決めるものではありません。",
        "instructions": "三枚の記録をこの場面に登場した順に並べてください。"
      },
      "ko": {
        "name": "갤러리 · 장면 재구성",
        "items": [
          "서술 기록：직원들이 입구에 일반 공개 시간표를 놓았다.",
          "서술 기록：전시 벽에는 Chloe의 새 도예 연작이 걸려 있었다. 제목은 《비워진 자리》였다.",
          "서술 기록：Chloe는 큐레이터와 라벨을 확인했다. 처음으로 Ryan의 레스토랑을 언급하지 않았다."
        ],
        "success": "이 장면에 제시된 순서로 기록을 복원했어요. 관계를 대신 결정하는 것은 아니에요.",
        "instructions": "세 기록 카드를 이 장면에 나온 순서로 배열하세요."
      },
      "es": {
        "name": "Exposición de arte · Reconstruir la escena",
        "items": [
          "Registro narrativo：El personal coloca el horario de apertura cerca de la entrada.",
          "Registro narrativo：La nueva serie de cerámicas de Chloe, titulada «El espacio que queda», se exhibe en las paredes de la galería.",
          "Registro narrativo：Revisa las etiquetas con la comisaria sin mencionar por una vez el restaurante de Ryan."
        ],
        "success": "Los registros siguen el orden de esta escena. Reconstruir los hechos no decide ninguna relación.",
        "instructions": "Ordena las tres tarjetas según aparecen en esta escena."
      }
    },
    "production_derived": true,
    "provenance": {
      "scene_id": "ex_c12s01",
      "selection": "Unconditional scene narration/dialogue only; each language uses its authored scene text; conditional branches excluded.",
      "localized_scripts": {
        "zh": "source/ex/script.zh-CN.md",
        "en": "source/ex/script.en-US.md",
        "ja": "translations/ex/script.ja.md",
        "ko": "translations/ex/script.ko.md",
        "es": "source/ex/script.es.md"
      }
    }
  },
  {
    "id": "ex_extra19",
    "name": "Chloe工作室 · 场景重建",
    "scene_id": "ex_c13s01",
    "mechanic": "sort",
    "items": [
      "旁白记录：她把一只缺口的杯子放进返工架。",
      "旁白记录：Chloe的工作室恢复了安静，新展品的包装纸铺了一地。",
      "Chloe：“我以为追回他，就能证明我没有输给谁。”"
    ],
    "answer": [
      1,
      2,
      0
    ],
    "input": "点击排序或使用对应项选择框",
    "max_attempts": 3,
    "skip_allowed": true,
    "success_feedback": "已按本场呈现的顺序复原记录。复原记录不会替任何人决定关系。",
    "failure_feedback": "可重试，也可跳过；不影响主线完成条件。",
    "success_flag": "mg_ex_extra19_win",
    "skip_flag": "mg_ex_extra19_skip",
    "state_effect": "optional_game_results only; no forced love or chapter gate",
    "instructions": "按本场出现的顺序排列三张记录卡。",
    "l10n": {
      "zh": {
        "name": "Chloe工作室 · 场景重建",
        "items": [
          "旁白记录：她把一只缺口的杯子放进返工架。",
          "旁白记录：Chloe的工作室恢复了安静，新展品的包装纸铺了一地。",
          "Chloe：“我以为追回他，就能证明我没有输给谁。”"
        ],
        "success": "已按本场呈现的顺序复原记录。复原记录不会替任何人决定关系。",
        "instructions": "按本场出现的顺序排列三张记录卡。"
      },
      "en": {
        "name": "Chloe's Studio · Reconstruct the scene",
        "items": [
          "Narrative record：She puts a chipped cup on the shelf for repairs.",
          "Narrative record：The studio is quiet again, with wrapping paper from the new exhibition scattered across the floor.",
          "Chloe：“I thought getting him back would prove I hadn't lost to anybody.”"
        ],
        "success": "The records follow their order in this scene. Reconstructing events does not decide anyone’s relationship.",
        "instructions": "Put the three record cards in the order presented in this scene."
      },
      "ja": {
        "name": "陶芸工房 · 場面を復元",
        "items": [
          "語りの記録：彼女は欠けたカップを、作り直し用の棚に置いた。",
          "語りの記録：Chloeの工房に静けさが戻った。新しい展示品の包装紙が床一面に広がっている。",
          "Chloe：「彼を取り戻せば、誰にも負けてないって証明できると思ってた」"
        ],
        "success": "この場面で示された順に記録を復元しました。関係を誰かの代わりに決めるものではありません。",
        "instructions": "三枚の記録をこの場面に登場した順に並べてください。"
      },
      "ko": {
        "name": "도예 작업실 · 장면 재구성",
        "items": [
          "서술 기록：그녀는 이가 나간 잔을 재작업 선반에 놓았다.",
          "서술 기록：Chloe의 작업실이 다시 조용해졌다. 새 전시품의 포장지가 바닥 가득 펼쳐져 있었다.",
          "Chloe：“그 사람을 되찾으면 누구에게도 지지 않았다는 걸 증명할 수 있을 줄 알았어.”"
        ],
        "success": "이 장면에 제시된 순서로 기록을 복원했어요. 관계를 대신 결정하는 것은 아니에요.",
        "instructions": "세 기록 카드를 이 장면에 나온 순서로 배열하세요."
      },
      "es": {
        "name": "Estudio de Chloe · Reconstruir la escena",
        "items": [
          "Registro narrativo：Coloca una taza desconchada en el estante para repararla.",
          "Registro narrativo：El estudio vuelve a estar en silencio, con papel de embalaje de la exposición esparcido por el suelo.",
          "Chloe：“Creía que recuperarlo demostraría que no había perdido frente a nadie.”"
        ],
        "success": "Los registros siguen el orden de esta escena. Reconstruir los hechos no decide ninguna relación.",
        "instructions": "Ordena las tres tarjetas según aparecen en esta escena."
      }
    },
    "production_derived": true,
    "provenance": {
      "scene_id": "ex_c13s01",
      "selection": "Unconditional scene narration/dialogue only; each language uses its authored scene text; conditional branches excluded.",
      "localized_scripts": {
        "zh": "source/ex/script.zh-CN.md",
        "en": "source/ex/script.en-US.md",
        "ja": "translations/ex/script.ja.md",
        "ko": "translations/ex/script.ko.md",
        "es": "source/ex/script.es.md"
      }
    }
  },
  {
    "id": "ex_extra20",
    "name": "公共咖啡馆 · 发言与记录",
    "scene_id": "ex_c13s02",
    "mechanic": "match",
    "items": [
      "“我以前很多决定都先找你确认，好像你必须永远站在我这里。”",
      "公共咖啡馆里，Chloe将一张十年前的合影放在桌上。",
      "她没有要求你立刻说出原谅。"
    ],
    "answer": [
      1,
      0,
      0
    ],
    "input": "点击排序或使用对应项选择框",
    "max_attempts": 3,
    "skip_allowed": true,
    "success_feedback": "发言来源已对应。人物说过的话仍不等于独立证实的结论。",
    "failure_feedback": "可重试，也可跳过；不影响主线完成条件。",
    "success_flag": "mg_ex_extra20_win",
    "skip_flag": "mg_ex_extra20_skip",
    "state_effect": "optional_game_results only; no forced love or chapter gate",
    "instructions": "将每张记录对应到旁白或实际发言者。",
    "l10n": {
      "zh": {
        "name": "公共咖啡馆 · 发言与记录",
        "items": [
          "“我以前很多决定都先找你确认，好像你必须永远站在我这里。”",
          "公共咖啡馆里，Chloe将一张十年前的合影放在桌上。",
          "她没有要求你立刻说出原谅。"
        ],
        "success": "发言来源已对应。人物说过的话仍不等于独立证实的结论。",
        "instructions": "将每张记录对应到旁白或实际发言者。",
        "choices": [
          "旁白记录",
          "Chloe"
        ]
      },
      "en": {
        "name": "Public Café · Voices and records",
        "items": [
          "“I used to ask you to validate so many of my decisions, as if you always had to be on my side.”",
          "Chloe lays a photograph from ten years ago on the table.",
          "She doesn't ask you to forgive her immediately."
        ],
        "success": "The sources are matched. A character’s statement is not an independently verified conclusion.",
        "instructions": "Match each record to the narration or the person who actually said it.",
        "choices": [
          "Narrative record",
          "Chloe"
        ]
      },
      "ja": {
        "name": "公共カフェ · 発言と記録",
        "items": [
          "「前は何かを決めるたび、まずあなたに確かめてた。あなたはいつでも私の味方でいなきゃいけないみたいに」",
          "共用のカフェで、Chloeは十年前に二人で撮った写真をテーブルに置いた。",
          "彼女は、今すぐ許すと言ってほしいとは求めなかった。"
        ],
        "success": "発言元を対応させました。人物の発言は独立した検証による結論ではありません。",
        "instructions": "記録を語り、または実際に発言した人物に対応させてください。",
        "choices": [
          "語りの記録",
          "Chloe"
        ]
      },
      "ko": {
        "name": "공개 카페 · 발언과 기록",
        "items": [
          "“예전엔 많은 결정을 먼저 너한테 확인받았어. 네가 영원히 내 편이어야 하는 것처럼.”",
          "공용 카페에서 Chloe는 십 년 전 함께 찍은 사진을 탁자에 놓았다.",
          "그녀는 당신이 당장 용서한다고 말해 달라고 요구하지 않았다."
        ],
        "success": "발언 출처를 연결했어요. 인물의 말이 독립적으로 검증된 결론은 아니에요.",
        "instructions": "기록을 서술 또는 실제 발언한 인물과 연결하세요.",
        "choices": [
          "서술 기록",
          "Chloe"
        ]
      },
      "es": {
        "name": "Cafetería pública · Voces y registros",
        "items": [
          "“Antes te pedía que validaras tantas decisiones mías, como si siempre tuvieras que ponerte de mi parte.”",
          "Chloe deja sobre la mesa una foto de hace diez años.",
          "No te pide que la perdones de inmediato."
        ],
        "success": "Las fuentes están identificadas. Una declaración no equivale a una conclusión verificada de forma independiente.",
        "instructions": "Relaciona cada registro con la narración o con quien lo dijo.",
        "choices": [
          "Registro narrativo",
          "Chloe"
        ]
      }
    },
    "production_derived": true,
    "provenance": {
      "scene_id": "ex_c13s02",
      "selection": "Unconditional scene narration/dialogue only; each language uses its authored scene text; conditional branches excluded.",
      "localized_scripts": {
        "zh": "source/ex/script.zh-CN.md",
        "en": "source/ex/script.en-US.md",
        "ja": "translations/ex/script.ja.md",
        "ko": "translations/ex/script.ko.md",
        "es": "source/ex/script.es.md"
      }
    },
    "targets": [
      "旁白记录",
      "Chloe"
    ]
  },
  {
    "id": "ex_extra21",
    "name": "律师会客室 · 场景重建",
    "scene_id": "ex_c14s01",
    "mechanic": "sort",
    "items": [
      "旁白记录：Chloe与Ryan分别签收属于自己的文件。",
      "旁白记录：律师会客室内，银行的书面确认与备用方案分别放在文件夹里。",
      "律师：“只有符合银行条件的解除才算完成，未完成部分继续按书面安排处理。”"
    ],
    "answer": [
      1,
      2,
      0
    ],
    "input": "点击排序或使用对应项选择框",
    "max_attempts": 3,
    "skip_allowed": true,
    "success_feedback": "已按本场呈现的顺序复原记录。复原记录不会替任何人决定关系。",
    "failure_feedback": "可重试，也可跳过；不影响主线完成条件。",
    "success_flag": "mg_ex_extra21_win",
    "skip_flag": "mg_ex_extra21_skip",
    "state_effect": "optional_game_results only; no forced love or chapter gate",
    "instructions": "按本场出现的顺序排列三张记录卡。",
    "l10n": {
      "zh": {
        "name": "律师会客室 · 场景重建",
        "items": [
          "旁白记录：Chloe与Ryan分别签收属于自己的文件。",
          "旁白记录：律师会客室内，银行的书面确认与备用方案分别放在文件夹里。",
          "律师：“只有符合银行条件的解除才算完成，未完成部分继续按书面安排处理。”"
        ],
        "success": "已按本场呈现的顺序复原记录。复原记录不会替任何人决定关系。",
        "instructions": "按本场出现的顺序排列三张记录卡。"
      },
      "en": {
        "name": "Lawyer's Meeting Room · Reconstruct the scene",
        "items": [
          "Narrative record：Chloe and Ryan each acknowledge receipt of their own documents.",
          "Narrative record：The bank's written confirmation and the fallback plan sit in separate folders.",
          "Lawyer：“A guarantee is released only when the bank's conditions are met. Any outstanding matters remain governed by the written arrangements.”"
        ],
        "success": "The records follow their order in this scene. Reconstructing events does not decide anyone’s relationship.",
        "instructions": "Put the three record cards in the order presented in this scene."
      },
      "ja": {
        "name": "法律事務所 · 場面を復元",
        "items": [
          "語りの記録：ChloeとRyanは、それぞれ自分の書類を受領して署名した。",
          "語りの記録：弁護士の応接室で、銀行の確認書と代替案が、それぞれ別のファイルに入っていた。",
          "Lawyer：「銀行の条件を満たした解除だけが完了とみなされます。未完了の部分は、引き続き書面の取り決めに従って処理します」"
        ],
        "success": "この場面で示された順に記録を復元しました。関係を誰かの代わりに決めるものではありません。",
        "instructions": "三枚の記録をこの場面に登場した順に並べてください。"
      },
      "ko": {
        "name": "법률 사무소 · 장면 재구성",
        "items": [
          "서술 기록：Chloe와 Ryan은 각자 자기 서류를 수령하고 서명했다.",
          "서술 기록：변호사 접견실에서 은행의 서면 확인과 예비 방안이 각각 서류철에 들어 있었다.",
          "Lawyer：“은행 조건에 맞는 해제만 완료로 인정됩니다. 미완료 부분은 계속 서면 약정에 따라 처리합니다.”"
        ],
        "success": "이 장면에 제시된 순서로 기록을 복원했어요. 관계를 대신 결정하는 것은 아니에요.",
        "instructions": "세 기록 카드를 이 장면에 나온 순서로 배열하세요."
      },
      "es": {
        "name": "Sala de reuniones del abogado · Reconstruir la escena",
        "items": [
          "Registro narrativo：Chloe y Ryan acusan recibo de sus propios documentos.",
          "Registro narrativo：La confirmación escrita del banco y el plan alternativo están en carpetas separadas.",
          "Abogada：“Un aval solo se libera cuando se cumplen las condiciones del banco. Todo asunto pendiente sigue sujeto a los acuerdos escritos.”"
        ],
        "success": "Los registros siguen el orden de esta escena. Reconstruir los hechos no decide ninguna relación.",
        "instructions": "Ordena las tres tarjetas según aparecen en esta escena."
      }
    },
    "production_derived": true,
    "provenance": {
      "scene_id": "ex_c14s01",
      "selection": "Unconditional scene narration/dialogue only; each language uses its authored scene text; conditional branches excluded.",
      "localized_scripts": {
        "zh": "source/ex/script.zh-CN.md",
        "en": "source/ex/script.en-US.md",
        "ja": "translations/ex/script.ja.md",
        "ko": "translations/ex/script.ko.md",
        "es": "source/ex/script.es.md"
      }
    }
  },
  {
    "id": "ex_extra22",
    "name": "餐厅公共区 · 场景重建",
    "scene_id": "ex_c14s02",
    "mechanic": "sort",
    "items": [
      "旁白记录：他将自己的联系方式留在桌边，允许你不接。",
      "旁白记录：餐厅的公共区域已经整理完毕，Ryan把旧留言墙上的便签妥善归档。",
      "Ryan：“我想和你在一起，不是因为我终于变成了一个值得奖励的人。”"
    ],
    "answer": [
      1,
      2,
      0
    ],
    "input": "点击排序或使用对应项选择框",
    "max_attempts": 3,
    "skip_allowed": true,
    "success_feedback": "已按本场呈现的顺序复原记录。复原记录不会替任何人决定关系。",
    "failure_feedback": "可重试，也可跳过；不影响主线完成条件。",
    "success_flag": "mg_ex_extra22_win",
    "skip_flag": "mg_ex_extra22_skip",
    "state_effect": "optional_game_results only; no forced love or chapter gate",
    "instructions": "按本场出现的顺序排列三张记录卡。",
    "l10n": {
      "zh": {
        "name": "餐厅公共区 · 场景重建",
        "items": [
          "旁白记录：他将自己的联系方式留在桌边，允许你不接。",
          "旁白记录：餐厅的公共区域已经整理完毕，Ryan把旧留言墙上的便签妥善归档。",
          "Ryan：“我想和你在一起，不是因为我终于变成了一个值得奖励的人。”"
        ],
        "success": "已按本场呈现的顺序复原记录。复原记录不会替任何人决定关系。",
        "instructions": "按本场出现的顺序排列三张记录卡。"
      },
      "en": {
        "name": "Restaurant Public Area · Reconstruct the scene",
        "items": [
          "Narrative record：He leaves his contact information on the table, giving you room to decline it.",
          "Narrative record：The public dining area is tidy, and Ryan has carefully archived the old notes from the message wall.",
          "Ryan：“I want to be with you, not because I've finally become someone who deserves a reward.”"
        ],
        "success": "The records follow their order in this scene. Reconstructing events does not decide anyone’s relationship.",
        "instructions": "Put the three record cards in the order presented in this scene."
      },
      "ja": {
        "name": "レストラン · 場面を復元",
        "items": [
          "語りの記録：彼は自分の連絡先をテーブルの端に残した。あなたは受け取らなくてもいい。",
          "語りの記録：店の共用スペースはすっかり整えられ、Ryanは古いメッセージの壁の付箋を丁寧に保管した。",
          "Ryan：「君と一緒にいたい。やっとご褒美をもらうに値する人間になったから、というわけじゃない」"
        ],
        "success": "この場面で示された順に記録を復元しました。関係を誰かの代わりに決めるものではありません。",
        "instructions": "三枚の記録をこの場面に登場した順に並べてください。"
      },
      "ko": {
        "name": "레스토랑 · 장면 재구성",
        "items": [
          "서술 기록：그는 탁자 가장자리에 자신의 연락처를 남겼다. 당신은 받지 않아도 된다.",
          "서술 기록：레스토랑 공용 구역은 정리를 마쳤다. Ryan은 오래된 메시지 벽의 메모를 잘 보관했다.",
          "Ryan：“너랑 함께하고 싶어. 내가 마침내 보상받을 만한 사람이 됐기 때문은 아니야.”"
        ],
        "success": "이 장면에 제시된 순서로 기록을 복원했어요. 관계를 대신 결정하는 것은 아니에요.",
        "instructions": "세 기록 카드를 이 장면에 나온 순서로 배열하세요."
      },
      "es": {
        "name": "Zona pública del restaurante · Reconstruir la escena",
        "items": [
          "Registro narrativo：Deja sus datos de contacto sobre la mesa, dándote espacio para rechazarlos.",
          "Registro narrativo：El comedor público está ordenado y Ryan ha archivado cuidadosamente las notas antiguas del tablón.",
          "Ryan：“Quiero estar contigo, no porque por fin me haya convertido en alguien que merece una recompensa.”"
        ],
        "success": "Los registros siguen el orden de esta escena. Reconstruir los hechos no decide ninguna relación.",
        "instructions": "Ordena las tres tarjetas según aparecen en esta escena."
      }
    },
    "production_derived": true,
    "provenance": {
      "scene_id": "ex_c14s02",
      "selection": "Unconditional scene narration/dialogue only; each language uses its authored scene text; conditional branches excluded.",
      "localized_scripts": {
        "zh": "source/ex/script.zh-CN.md",
        "en": "source/ex/script.en-US.md",
        "ja": "translations/ex/script.ja.md",
        "ko": "translations/ex/script.ko.md",
        "es": "source/ex/script.es.md"
      }
    }
  },
  {
    "id": "ex_extra23",
    "name": "共同好友活动 · 场景重建",
    "scene_id": "ex_c15s01",
    "mechanic": "sort",
    "items": [
      "旁白记录：朋友们把旧的情侣座位标签全部撤下。",
      "旁白记录：共同好友的公共活动入口处，工作人员摆出自由座位区。",
      "旁白记录：这里允许各自出席、分开坐，也允许不参加。"
    ],
    "answer": [
      1,
      2,
      0
    ],
    "input": "点击排序或使用对应项选择框",
    "max_attempts": 3,
    "skip_allowed": true,
    "success_feedback": "已按本场呈现的顺序复原记录。复原记录不会替任何人决定关系。",
    "failure_feedback": "可重试，也可跳过；不影响主线完成条件。",
    "success_flag": "mg_ex_extra23_win",
    "skip_flag": "mg_ex_extra23_skip",
    "state_effect": "optional_game_results only; no forced love or chapter gate",
    "instructions": "按本场出现的顺序排列三张记录卡。",
    "l10n": {
      "zh": {
        "name": "共同好友活动 · 场景重建",
        "items": [
          "旁白记录：朋友们把旧的情侣座位标签全部撤下。",
          "旁白记录：共同好友的公共活动入口处，工作人员摆出自由座位区。",
          "旁白记录：这里允许各自出席、分开坐，也允许不参加。"
        ],
        "success": "已按本场呈现的顺序复原记录。复原记录不会替任何人决定关系。",
        "instructions": "按本场出现的顺序排列三张记录卡。"
      },
      "en": {
        "name": "Mutual Friends' Gathering · Reconstruct the scene",
        "items": [
          "Narrative record：Your friends remove the old couple seating labels.",
          "Narrative record：Staff have set out an open seating area at the public event.",
          "Narrative record：You can attend separately, sit apart, or choose not to attend at all."
        ],
        "success": "The records follow their order in this scene. Reconstructing events does not decide anyone’s relationship.",
        "instructions": "Put the three record cards in the order presented in this scene."
      },
      "ja": {
        "name": "友人の集まり · 場面を復元",
        "items": [
          "語りの記録：友人たちは、昔のカップル用の席札をすべて撤去した。",
          "語りの記録：共通の友人の公開イベントの入口に、スタッフが自由席の案内を置いた。",
          "語りの記録：それぞれで参加しても、離れて座ってもいい。参加しなくてもいい。"
        ],
        "success": "この場面で示された順に記録を復元しました。関係を誰かの代わりに決めるものではありません。",
        "instructions": "三枚の記録をこの場面に登場した順に並べてください。"
      },
      "ko": {
        "name": "친구들의 모임 · 장면 재구성",
        "items": [
          "서술 기록：친구들은 예전 커플 좌석표를 모두 치웠다.",
          "서술 기록：공통 친구의 공개 행사 입구에 직원들이 자유석 구역을 마련했다.",
          "서술 기록：각자 참석해도 되고, 따로 앉아도 되며, 참석하지 않아도 된다."
        ],
        "success": "이 장면에 제시된 순서로 기록을 복원했어요. 관계를 대신 결정하는 것은 아니에요.",
        "instructions": "세 기록 카드를 이 장면에 나온 순서로 배열하세요."
      },
      "es": {
        "name": "Reunión de amigos comunes · Reconstruir la escena",
        "items": [
          "Registro narrativo：Los amigos retiran las antiguas etiquetas de asiento de pareja.",
          "Registro narrativo：El personal ha preparado una zona de asientos libres en el evento público.",
          "Registro narrativo：Puedes asistir por separado, sentarte lejos de los demás o decidir no ir."
        ],
        "success": "Los registros siguen el orden de esta escena. Reconstruir los hechos no decide ninguna relación.",
        "instructions": "Ordena las tres tarjetas según aparecen en esta escena."
      }
    },
    "production_derived": true,
    "provenance": {
      "scene_id": "ex_c15s01",
      "selection": "Unconditional scene narration/dialogue only; each language uses its authored scene text; conditional branches excluded.",
      "localized_scripts": {
        "zh": "source/ex/script.zh-CN.md",
        "en": "source/ex/script.en-US.md",
        "ja": "translations/ex/script.ja.md",
        "ko": "translations/ex/script.ko.md",
        "es": "source/ex/script.es.md"
      }
    }
  },
  {
    "id": "ex_extra24",
    "name": "街角 · 观察与陈述",
    "scene_id": "ex_c15s02",
    "mechanic": "categorize",
    "items": [
      "“它可以留在我这里，也可以还给你，取决于我们现在真实的关系。”",
      "街角的花店旁，Chloe将象征旧友情的钥匙放在信封里。",
      "她不要求你回到随叫随到的日子。"
    ],
    "answer": [
      "stated",
      "observed",
      "observed"
    ],
    "input": "点击排序或使用对应项选择框",
    "max_attempts": 3,
    "skip_allowed": true,
    "success_feedback": "已区分旁白记录与人物陈述；动机和未公开信息仍不据此推定。",
    "failure_feedback": "可重试，也可跳过；不影响主线完成条件。",
    "success_flag": "mg_ex_extra24_win",
    "skip_flag": "mg_ex_extra24_skip",
    "state_effect": "optional_game_results only; no forced love or chapter gate",
    "instructions": "区分本场的旁白记录和人物本人作出的陈述。",
    "l10n": {
      "zh": {
        "name": "街角 · 观察与陈述",
        "items": [
          "“它可以留在我这里，也可以还给你，取决于我们现在真实的关系。”",
          "街角的花店旁，Chloe将象征旧友情的钥匙放在信封里。",
          "她不要求你回到随叫随到的日子。"
        ],
        "success": "已区分旁白记录与人物陈述；动机和未公开信息仍不据此推定。",
        "instructions": "区分本场的旁白记录和人物本人作出的陈述。",
        "choices": [
          "旁白中的可见记录",
          "人物自己的陈述"
        ]
      },
      "en": {
        "name": "Street Corner · Observation and testimony",
        "items": [
          "“It can stay with me, or I can give it back to you. It depends on what our relationship really is now.”",
          "Beside the florist, Chloe puts the key that symbolizes your old friendship into an envelope.",
          "She doesn't ask you to return to the days when you were always on call."
        ],
        "success": "Narrative records and personal statements are separate. Motives and undisclosed information remain unknown.",
        "instructions": "Distinguish the narrative record from statements made by a character.",
        "choices": [
          "Visible narrative record",
          "Character's own statement"
        ]
      },
      "ja": {
        "name": "街角 · 観察と証言",
        "items": [
          "「私が持っていてもいいし、あなたに返してもいい。今の私たちの本当の関係次第だよ」",
          "街角の花屋のそばで、Chloeは昔の友情を象徴する鍵を封筒に入れた。",
          "彼女は、呼べばいつでも来る日々に戻るよう求めなかった。"
        ],
        "success": "語りの記録と本人の発言を分けました。動機や未公開情報は推測しません。",
        "instructions": "語りの記録と人物自身の発言を区別してください。",
        "choices": [
          "語りで示された記録",
          "人物自身の発言"
        ]
      },
      "ko": {
        "name": "거리 · 관찰과 진술",
        "items": [
          "“내가 가지고 있어도 되고, 너한테 돌려줘도 돼. 지금 우리의 진짜 관계에 달려 있어.”",
          "길모퉁이 꽃집 옆에서 Chloe는 옛 우정을 상징하는 열쇠를 봉투에 넣었다.",
          "그녀는 부르면 언제든 달려오던 날들로 돌아가라고 요구하지 않았다."
        ],
        "success": "서술 기록과 개인 진술을 구분했어요. 동기나 공개되지 않은 정보는 추정하지 않아요.",
        "instructions": "서술 기록과 인물 자신의 진술을 구분하세요.",
        "choices": [
          "서술에 나타난 기록",
          "인물 자신의 진술"
        ]
      },
      "es": {
        "name": "Esquina de la calle · Observación y testimonio",
        "items": [
          "“Puede quedarse conmigo o puedo devolvértela. Depende de lo que sea realmente nuestra relación ahora.”",
          "Junto a la floristería, Chloe introduce en un sobre la llave que simboliza vuestra antigua amistad.",
          "No te pide volver a los tiempos en los que estabas siempre disponible."
        ],
        "success": "Los registros narrativos y las declaraciones personales quedan separados. No se deducen motivos ni información privada.",
        "instructions": "Distingue el registro narrativo de las declaraciones de un personaje.",
        "choices": [
          "Registro visible en la narración",
          "Declaración del personaje"
        ]
      }
    },
    "production_derived": true,
    "provenance": {
      "scene_id": "ex_c15s02",
      "selection": "Unconditional scene narration/dialogue only; each language uses its authored scene text; conditional branches excluded.",
      "localized_scripts": {
        "zh": "source/ex/script.zh-CN.md",
        "en": "source/ex/script.en-US.md",
        "ja": "translations/ex/script.ja.md",
        "ko": "translations/ex/script.ko.md",
        "es": "source/ex/script.es.md"
      }
    },
    "categories": [
      "observed",
      "stated"
    ]
  },
  {
    "id": "ex_extra25",
    "name": "城市清晨 · 场景重建",
    "scene_id": "ex_c16s01",
    "mechanic": "sort",
    "items": [
      "旁白记录：街头的咖啡车开始营业，橱窗倒映着往来人群。",
      "旁白记录：城市清晨，新的品牌项目邀请出现在你的工作邮箱。",
      "旁白记录：你的名字独立出现在合同首页，与旧婚姻没有关系。"
    ],
    "answer": [
      1,
      2,
      0
    ],
    "input": "点击排序或使用对应项选择框",
    "max_attempts": 3,
    "skip_allowed": true,
    "success_feedback": "已按本场呈现的顺序复原记录。复原记录不会替任何人决定关系。",
    "failure_feedback": "可重试，也可跳过；不影响主线完成条件。",
    "success_flag": "mg_ex_extra25_win",
    "skip_flag": "mg_ex_extra25_skip",
    "state_effect": "optional_game_results only; no forced love or chapter gate",
    "instructions": "按本场出现的顺序排列三张记录卡。",
    "l10n": {
      "zh": {
        "name": "城市清晨 · 场景重建",
        "items": [
          "旁白记录：街头的咖啡车开始营业，橱窗倒映着往来人群。",
          "旁白记录：城市清晨，新的品牌项目邀请出现在你的工作邮箱。",
          "旁白记录：你的名字独立出现在合同首页，与旧婚姻没有关系。"
        ],
        "success": "已按本场呈现的顺序复原记录。复原记录不会替任何人决定关系。",
        "instructions": "按本场出现的顺序排列三张记录卡。"
      },
      "en": {
        "name": "City at Dawn · Reconstruct the scene",
        "items": [
          "Narrative record：Coffee carts open along the street. Store windows reflect people passing by.",
          "Narrative record：A new branding project invitation appears in your professional inbox.",
          "Narrative record：Your name stands alone on the first page of the contract, unrelated to the old marriage."
        ],
        "success": "The records follow their order in this scene. Reconstructing events does not decide anyone’s relationship.",
        "instructions": "Put the three record cards in the order presented in this scene."
      },
      "ja": {
        "name": "朝の街 · 場面を復元",
        "items": [
          "語りの記録：通りのコーヒーワゴンが営業を始め、ショーウィンドーには行き交う人々が映っていた。",
          "語りの記録：街の朝。新しいブランド事業への依頼が、あなたの仕事用メールに届いた。",
          "語りの記録：契約書の最初のページには、あなたの名前が独立して記されている。昔の婚姻とは関係がない。"
        ],
        "success": "この場面で示された順に記録を復元しました。関係を誰かの代わりに決めるものではありません。",
        "instructions": "三枚の記録をこの場面に登場した順に並べてください。"
      },
      "ko": {
        "name": "새벽 거리 · 장면 재구성",
        "items": [
          "서술 기록：길가 커피 트럭이 영업을 시작했다. 쇼윈도에는 오가는 사람들이 비쳤다.",
          "서술 기록：도시의 아침, 새 브랜드 사업의 의뢰가 당신의 업무 이메일에 도착했다.",
          "서술 기록：계약서 첫 장에는 당신의 이름이 독립적으로 적혀 있었다. 옛 결혼과는 관계가 없었다."
        ],
        "success": "이 장면에 제시된 순서로 기록을 복원했어요. 관계를 대신 결정하는 것은 아니에요.",
        "instructions": "세 기록 카드를 이 장면에 나온 순서로 배열하세요."
      },
      "es": {
        "name": "Ciudad al amanecer · Reconstruir la escena",
        "items": [
          "Registro narrativo：Los carritos de café abren en la calle. Los escaparates reflejan a los transeúntes.",
          "Registro narrativo：Una invitación a un nuevo proyecto de marca aparece en tu correo profesional.",
          "Registro narrativo：Tu nombre figura solo en la primera página del contrato, sin relación con el antiguo matrimonio."
        ],
        "success": "Los registros siguen el orden de esta escena. Reconstruir los hechos no decide ninguna relación.",
        "instructions": "Ordena las tres tarjetas según aparecen en esta escena."
      }
    },
    "production_derived": true,
    "provenance": {
      "scene_id": "ex_c16s01",
      "selection": "Unconditional scene narration/dialogue only; each language uses its authored scene text; conditional branches excluded.",
      "localized_scripts": {
        "zh": "source/ex/script.zh-CN.md",
        "en": "source/ex/script.en-US.md",
        "ja": "translations/ex/script.ja.md",
        "ko": "translations/ex/script.ko.md",
        "es": "source/ex/script.es.md"
      }
    }
  },
  {
    "id": "ex_extra26",
    "name": "独立展馆公共走廊 · 场景重建",
    "scene_id": "ex_c16s02",
    "mechanic": "sort",
    "items": [
      "旁白记录：两人的公开活动时间分别写在不同的海报上。",
      "旁白记录：独立展馆的公共走廊通向陶艺展厅，也通向街边的餐厅。",
      "旁白记录：Chloe的新展览与Ryan的餐厅各自运转，不必再共享同一个人生剧本。"
    ],
    "answer": [
      1,
      2,
      0
    ],
    "input": "点击排序或使用对应项选择框",
    "max_attempts": 3,
    "skip_allowed": true,
    "success_feedback": "已按本场呈现的顺序复原记录。复原记录不会替任何人决定关系。",
    "failure_feedback": "可重试，也可跳过；不影响主线完成条件。",
    "success_flag": "mg_ex_extra26_win",
    "skip_flag": "mg_ex_extra26_skip",
    "state_effect": "optional_game_results only; no forced love or chapter gate",
    "instructions": "按本场出现的顺序排列三张记录卡。",
    "l10n": {
      "zh": {
        "name": "独立展馆公共走廊 · 场景重建",
        "items": [
          "旁白记录：两人的公开活动时间分别写在不同的海报上。",
          "旁白记录：独立展馆的公共走廊通向陶艺展厅，也通向街边的餐厅。",
          "旁白记录：Chloe的新展览与Ryan的餐厅各自运转，不必再共享同一个人生剧本。"
        ],
        "success": "已按本场呈现的顺序复原记录。复原记录不会替任何人决定关系。",
        "instructions": "按本场出现的顺序排列三张记录卡。"
      },
      "en": {
        "name": "Independent Gallery Public Corridor · Reconstruct the scene",
        "items": [
          "Narrative record：Separate posters list their public events.",
          "Narrative record：The gallery's public corridor leads to the ceramics exhibition and out toward the restaurant across the street.",
          "Narrative record：Chloe's new exhibition and Ryan's restaurant run independently. Their lives no longer require a shared script."
        ],
        "success": "The records follow their order in this scene. Reconstructing events does not decide anyone’s relationship.",
        "instructions": "Put the three record cards in the order presented in this scene."
      },
      "ja": {
        "name": "ギャラリーの通路 · 場面を復元",
        "items": [
          "語りの記録：二人の公開行事の時間は、別々のポスターに書かれていた。",
          "語りの記録：独立ギャラリーの共用廊下は、陶芸の展示室へも、通りのレストランへも続いている。",
          "語りの記録：Chloeの新しい展覧会とRyanの店は、それぞれ動いている。もう同じ人生の台本を共有する必要はない。"
        ],
        "success": "この場面で示された順に記録を復元しました。関係を誰かの代わりに決めるものではありません。",
        "instructions": "三枚の記録をこの場面に登場した順に並べてください。"
      },
      "ko": {
        "name": "갤러리 복도 · 장면 재구성",
        "items": [
          "서술 기록：두 사람의 공개 행사 시간은 서로 다른 포스터에 적혔다.",
          "서술 기록：독립 전시관의 공용 복도는 도예 전시장으로도, 길가 레스토랑으로도 이어졌다.",
          "서술 기록：Chloe의 새 전시와 Ryan의 레스토랑은 각자 운영되었다. 더는 하나의 인생 대본을 공유할 필요가 없었다."
        ],
        "success": "이 장면에 제시된 순서로 기록을 복원했어요. 관계를 대신 결정하는 것은 아니에요.",
        "instructions": "세 기록 카드를 이 장면에 나온 순서로 배열하세요."
      },
      "es": {
        "name": "Pasillo público de la galería independiente · Reconstruir la escena",
        "items": [
          "Registro narrativo：Carteles separados anuncian sus eventos públicos.",
          "Registro narrativo：El pasillo de la galería conduce a la exposición de cerámica y a la salida hacia el restaurante de enfrente.",
          "Registro narrativo：La nueva exposición de Chloe y el restaurante de Ryan funcionan de forma independiente. Sus vidas ya no necesitan un guion compartido."
        ],
        "success": "Los registros siguen el orden de esta escena. Reconstruir los hechos no decide ninguna relación.",
        "instructions": "Ordena las tres tarjetas según aparecen en esta escena."
      }
    },
    "production_derived": true,
    "provenance": {
      "scene_id": "ex_c16s02",
      "selection": "Unconditional scene narration/dialogue only; each language uses its authored scene text; conditional branches excluded.",
      "localized_scripts": {
        "zh": "source/ex/script.zh-CN.md",
        "en": "source/ex/script.en-US.md",
        "ja": "translations/ex/script.ja.md",
        "ko": "translations/ex/script.ko.md",
        "es": "source/ex/script.es.md"
      }
    }
  }
];
