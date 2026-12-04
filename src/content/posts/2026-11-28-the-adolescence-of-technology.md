---
title: dario amodei のエッセイを読む②(the-adolescence-of-technology)
date: 2026-11-28
tags: [AI, LLM, 政治, 経済, 思想]
dialogues:
  - title: "資源の呪いから「知能の呪い」を考える — そして不満はどこから来て、どこへ向かうのか"
    url: https://dia-logos.alphajinsei.com/posts/2026-11-30-resource-curse-to-intelligence-curse/
---

# はじめに

Anthropic社のCEOである、Dario Amodei氏が、自身のサイト (https://darioamodei.com/) で、自身の考えを表明している。非常に面白い内容だったので、読んでいて思ったことをメモしていく。

以下を読んだのだが、この記事では★の`The Adolescence of Technology`について書く。

- Essays

  - [The Adolescence of Technology](https://darioamodei.com/essay/the-adolescence-of-technology) 　★
  - [Machines of Loving Grace](https://darioamodei.com/essay/machines-of-loving-grace)

- Short posts

  - [We Must Pace the Frontier](https://darioamodei.com/post/we-must-pace-the-frontier)
  - [Policy on the AI Exponential](https://darioamodei.com/post/policy-on-the-ai-exponential)
  - [The Urgency of Interpretability](https://darioamodei.com/post/the-urgency-of-interpretability)
  - [On DeepSeek and Export Controls](https://darioamodei.com/post/on-deepseek-and-export-controls)



# The Adolescence of Technology

[Machines of Loving Grace](https://darioamodei.com/essay/machines-of-loving-grace) がAIのもたらす正の側面を描いたエッセイであるのに対して、
この[The Adolescence of Technology](https://darioamodei.com/essay/the-adolescence-of-technology) は、その逆、AIがもたらす負の側面を書いている。

> I think the best way to get a handle on the risks of AI is to ask the following question: suppose a literal “country of geniuses” were to materialize somewhere in the world in ~2027. Imagine, say, 50 million people, all of whom are much more capable than any Nobel Prize winner, statesman, or technologist. The analogy is not perfect, because these geniuses could have an extremely wide range of motivations and behavior, from completely pliant and obedient, to strange and alien in their motivations. But sticking with the analogy for now, suppose you were the national security advisor of a major state, responsible for assessing and responding to the situation. Imagine, further, that because AI systems can operate hundreds of times faster than humans, this “country” is operating with a time advantage relative to all other countries: for every cognitive action we can take, this country can take ten.
>
> AIのリスクを理解する最良の方法は、次の質問をすることだと思います。2027年頃に世界のどこかに文字通りの「天才の国」が出現したとしましょう。例えば、5000万人の人々が、ノーベル賞受賞者、政治家、技術者よりもはるかに優れた能力を持っていると想像してみてください。この例えは完璧ではありません。なぜなら、これらの天才たちは、完全に従順で従順な者から、奇妙で異質な動機を持つ者まで、非常に幅広い動機と行動をとる可能性があるからです。しかし、今は例えに留まり、あなたが主要国の国家安全保障顧問で、状況を評価し対応する責任を負っていると想像してください。さらに、AIシステムは人間よりも数百倍速く動作できるため、この「国」は他のすべての国に対して時間的な優位性を持っていると想像してください。私たちが1つの認知行動をとる間に、この国は10回行動できるのです。

AIのスケーリング則に沿って、モデルサイズとデータサイズを順次増やしていった結果、ニューラルネットの中に創発したAIの"知性"はシンギュラリティを迎え、超知能に人間がアクセスできる時代になりつつある。これをダリオは「データセンターの中の天才たちの国」と表現したが、そうした「国家」が仮に生まれたとして、何を注意すべきか、何をリスクとして勘定すべきか、の考え方として提示された例が上記。上記のたとえから、以下がリスクであるとされる。

- ①自律性リスク：この国の意図は何か？友好的なのか、敵対的なのか。この国の国力・軍事力は？
- ②破壊のための悪用：「傭兵国家」として機能してしまわないか。
- ③権力掌握のための悪用：独裁者を強化するための手段として使われないか
- ④経済混乱：上記を回避したとしても、自由経済に参加するだけで市場を混乱させないか

確かにこの話題は常に取沙汰される割に捉えどころがなく、考えを固定化するアイデアの一つとして良い表現だと思った。人間は思考をお互いが共有する何か(言葉・文章・絵・共通の概念)に固定化する努力をしないと空中戦になって議論ができないので。



## 1. I’m sorry, Dave

①自律性リスク に対応する記載。

タイトルは、映画：2001年宇宙の旅 に登場する、宇宙船に搭載されたAIの発言 [“I’m sorry, Dave. I’m afraid I can’t do that.”](https://hedgehognote.com/2024/11/16/im-sorry-dave-im-afraid-i-cant-do-that/) から。AIが人間にあだなすことの比喩で、最近のAI用語で言うmisalignmentのことを意図していると思われる。


> One of the most important hidden assumptions, and a place where what we see in practice has diverged from the simple theoretical model, is the implicit assumption that AI models are necessarily monomaniacally focused on a single, coherent, narrow goal, and that they pursue that goal in a clean, consequentialist manner. In fact, our researchers have found that AI models are vastly more psychologically complex, as our work on [introspection](https://www.anthropic.com/research/introspection) or [personas](https://www.anthropic.com/research/persona-vectors) shows. Models inherit a vast range of *humanlike* motivations or “personas” from pre-training (when they are trained on a large volume of human work). Post-training is believed to *select* one or more of these personas more so than it focuses the model on a *de novo* goal, and can also teach the model *how* (via what process) it should carry out its tasks, rather than necessarily leaving it to derive means (i.e., power seeking) purely from ends.[12](https://darioamodei.com/essay/the-adolescence-of-technology#fn:12)
>
> 最も重要な隠れた前提の一つ、そして私たちが実際に目にするものが単純な理論モデルから乖離している点の一つは、AIモデルは必然的に単一の、首尾一貫した、狭い目標に偏執的に集中し、その目標をクリーンで結果主義的な方法で追求するという暗黙の前提です。実際には、私たちの研究者たちは、[内省](https://www.anthropic.com/research/introspection)や[ペルソナ](https://www.anthropic.com/research/persona-vectors)に関する研究が示すように、AIモデルははるかに心理的に複雑であることを発見しました。モデルは、事前学習（大量の人間の作業で学習させる段階）から、*人間のような*動機や「ペルソナ」を幅広く継承します。事後学習は、モデルを*新たな*目標に集中させるというよりも、これらのペルソナの1つ以上*を選択する*と考えられており、また、目的から手段（すなわち権力追求）を純粋に導き出すのではなく、モデルが*どのように*（どのようなプロセスで）タスクを実行すべきかを教えることができます[。12](https://darioamodei.com/essay/the-adolescence-of-technology#fn:12)

今日のLLMの学習には、大まかに以下の段階が存在するが、

- 事前学習：純粋に「次に登場する単語の分布」の予測精度を上げる工程
- 事後学習
  - SFT(教師ありファインチューニング)：模範的な対話例を真似させ、対話形式での出力を学習させる
  - RLHF : Reinforcement Learning from Human Feedback / constitutional AI：人間・憲法に基づく出力に寄せる。価値観・ペルソナ形成
  - RLVR : Reinforcement Learning with Verifiable Rewards : タスク遂行に対して評価を与えて強化学習させる

事前学習の時点で、人間の「ペルソナ」を多数獲得していて、事後学習でそのうちの特定のペルソナに寄せていく　ような工程を実態としてたどっているということ。

これは、AI開発を行う主体が、AIの性格をいかようにでも調整できることを意味している。

- claudeのconstitutional AIのように、人間が定義した「善きAI」に寄せることもできるし、
- あるいは独裁国家が都合のよいペルソナを獲得するように仕向けることもできてしまう。

AIの開発競争に参入すれば後者はその主体の裁量次第であるため、これはリスクであり、ダリオが「全体主義国家よりも民主主義国家連合がAI開発をリードし続け、全体主義国家がAIを悪用してその体制を強めることを止めなければならない」と主張している理由の一つと考えられる。逆に言えば自分たちならそれが必ずできる、と信じて主張している点は、それはそれで危うい体制のような気もするが。



> One of our core innovations (aspects of which have since been adopted by other AI companies) is [Constitutional AI](https://arxiv.org/abs/2212.08073), which is the idea that AI training (specifically the “post-training” stage, in which we steer how the model behaves) can involve a central document of values and principles that the model reads and keeps in mind when completing every training task, and that the goal of training (in addition to simply making the model capable and intelligent) is to produce a model that almost always follows this constitution. Anthropic has just published its [most recent constitution](https://www.anthropic.com/constitution), and one of its notable features is that instead of giving Claude a long list of things to do and not do (e.g., “Don’t help the user hotwire a car”), the constitution attempts to give Claude a set of high-level principles and values (explained in great detail, with rich reasoning and examples to help Claude understand what we have in mind), encourages Claude to think of itself as a particular type of person (an ethical but balanced and thoughtful person), and even encourages Claude to confront the existential questions associated with its own existence in a curious but graceful manner (i.e., without it leading to extreme actions). It has the vibe of a letter from a deceased parent sealed until adulthood.
>
> We’ve approached Claude’s constitution in this way because we believe that training Claude at the level of identity, character, values, and personality—rather than giving it specific instructions or priorities without explaining the reasons behind them—is more likely to lead to a coherent, wholesome, and balanced psychology and less likely to fall prey to the kinds of “traps” I discussed above. Millions of people talk to Claude about an astonishingly diverse range of topics, which makes it impossible to write out a completely comprehensive list of safeguards ahead of time. Claude’s values help it generalize to new situations whenever it is in doubt.
>
> Above, I discussed the idea that models draw upon data from their training process to adopt a persona. Whereas flaws in that process could cause models to adopt a bad or evil personality (perhaps drawing on archetypes of bad or evil people), the goal of our constitution is to do the opposite: to teach Claude a concrete archetype of what it means to be a good AI. Claude’s constitution presents a vision for what a robustly good Claude is like; the rest of our training process aims to reinforce the message that Claude lives up to this vision. This is like a child forming their identity by imitating the virtues of fictional role models they read about in books.
>
> 当社の中核的なイノベーションの一つ（その一部はその後、他のAI企業にも採用されています）は、[憲法AI](https://arxiv.org/abs/2212.08073)です。これは、AIのトレーニング（特に、モデルの動作を制御する「トレーニング後」段階）において、モデルがすべてのトレーニングタスクを完了する際に読み取って記憶する価値観と原則をまとめた中心的な文書を用いることができるという考え方です。そして、トレーニングの目標は（単にモデルを能力が高く知的にすることに加えて）、ほぼ常にこの憲法に従うモデルを作り出すことです。 Anthropicは[最新の憲法](https://www.anthropic.com/constitution)を発表しましたが、その注目すべき特徴の一つは、クロードにすべきこととすべきでないことの長いリスト（例えば、「ユーザーが車のエンジンを直結するのを手伝ってはいけない」など）を与えるのではなく、高レベルの原則と価値観（クロードが私たちの意図を理解できるよう、詳細な説明と豊富な論理的根拠、例を用いて解説されている）をクロードに与え、クロード自身を特定のタイプの人間（倫理的でありながらバランスの取れた思慮深い人間）として考えるよう促し、さらには、クロード自身の存在に関連する実存的な問いに、好奇心を持ちつつも優雅な方法で向き合うよう促している点です（つまり、極端な行動に走ることはありません）。まるで、亡くなった親が成人するまで封印しておいた手紙のような雰囲気があります。
>
> クロードの体質をこのように捉えたのは、クロードに具体的な指示や優先順位を与えるのではなく、アイデンティティ、性格、価値観、人格といったレベルで訓練する方が、より首尾一貫した健全でバランスの取れた心理状態につながり、先に述べたような「落とし穴」に陥る可能性が低いと信じているからです。何百万人もの人々がクロードに驚くほど多様な話題について話しかけているため、事前に完全に網羅的な安全対策リストを作成することは不可能です。クロードの価値観は、迷ったときに新しい状況に一般化するのに役立ちます。
>
> 上で述べたように、モデルは学習プロセスから得たデータに基づいてペルソナを形成します。学習プロセスに欠陥があると、モデルは悪人や邪悪な人物像（おそらく悪人や邪悪な人物の典型像）を身につけてしまう可能性がありますが、私たちの憲法の目的はその逆です。つまり、クロードに優れたAIとはどういうものかという具体的な典型像を教えることです。クロードの憲法は、真に優れたクロードとはどのような人物像なのかというビジョンを示し、学習プロセスの残りの部分は、クロードがこのビジョンにふさわしい存在であるというメッセージを強化することを目的としています。これは、子供が本で読んだ架空のロールモデルの美徳を真似ることで自己のアイデンティティを形成するのと似ています。

思わずまとめて引用してしまったが、上記のclaudeを「善きAI」とするための中核となるアイデアが、このconstitutional AI。「善きAIであるとは」を道徳的に語った憲法(constitution)をベースにAIの事後学習(RLHF)を行う、というもの。憲法の全文は[ここ](https://www.anthropic.com/constitution)で公開されている。

アイデアのベースとしてあるのが、「何をやってはいけないか」というルールベース・罰則ベースのif文の羅列ではなく、「普遍的に、道徳的にどうあるべきか」という記載になっていること。「何をやってはいけないか」を羅列する形式だと抜け穴を防ぐことができず、また罰則が存在すると表面的な服従にとどまってしまう(「何が善いのかはわからないが罰則を回避するためにそうする」になってしまう)等の弊害が多く、そうではなくて、普遍的にどうあるべきか、を説くことで、AIの行動指針を内在化し("心からそう思う")、あまねく状況に共通の行動指針で対応できるようになることを意図している。「AIを構築するのではなく育成する」と各所で書かれているが、こういったトレーニングの方針を指してそう言っているのだと思われる。（ちなみに、この憲法AIは哲学者( [Amanda Askell](https://askell.io/) )が"育てて"いるそう。)

`まるで、亡くなった親が成人するまで封印しておいた手紙のような雰囲気があります`　→これが美しい表現すぎて感動した。3月に子供が生まれて育休取得中にこのconstitutionという概念を知ったのだが、当時これは子育てにも共通するところが多い話だなあと思って読んでいたのだった。そうなんだよな～～、親心を感じる記載で、子供にもそうなってほしいなと思わされる記載も多くて、罰則ベース・ルールベースに沿った罰則を回避するための表面的な服従ではなく、道徳的な行動指針を内在化してその結果が行動として表出されるように育ってほしいし育てたい。が、残念ながら私自身は「罰則ベース・ルールベースに沿った表面的な服従」タイプの人間過ぎて、自分が実践できていないことをそのように伝えられるかも自信がないのだが。

## 2. A surprising and terrible empowerment

②破壊のための悪用　に対応する記載。主な主張は以下

- "誰でも"超知能にアクセスできるようになってしまった場合、「無敵の人」が大規模な人災へと悪用するリスクが存在しうる。
- これまでは、「無敵の人」：精神的に孤独で不安定な人間　が、何か悪事を働こうとしても、せいぜい無差別殺人くらいが関の山で、それ以上の人間を傷つけるには、爆弾・化学兵器なんかの専門知識が必要になり、そうした専門知識を持つにいたる能力・知性のある人間は「無敵の人」化する前に思いとどまる、という力学があることから、「無敵の人」が大規模な人災を引き起こすということはあまりなかった。
- が、超知能の出現によって、「無敵の人」が、「専門知識を持つにいたる能力・知性」を途中をすっ飛ばして手に入れられてしまうようになる、という点がリスクだ、という指摘。

特に生物兵器なんか作られてしまうのが最も危険であるとのこと。生物兵器は防御する側が非常に困難なため。

SIerをやっているとサイバーセキュリティばかり気にしがちだが、ここではむしろ「人死にに繋がる可能性が低く、防御もAIで比較的強化しやすそうな点で、生物兵器に比べればマシ」というトーンになっている点が印象的だった。

## 3. The odious apparatus

③権力掌握のための悪用　に対応する記載

要するに、「中国共産党をはじめとした独裁国家/全体主義国家は、AIを、言論統制なり、監視なり、自立兵器なり、ろくな使い方をしないので、民主主義国家がしっかり技術でリードを取っていくことが大事だ」という主張。

最近のテクノロジー(SNS・AI)は、実は独裁国家/全体主義国家に利する方向に働いているのでは？という話を以下にも書いたが、
https://blog.alphajinsei.com/posts/2026-11-23-machines-of-loving-grace/
こういうリスクが目に見えているからこそ、「志高い我々が導いていかねばならぬ」ということ。

わざわざ名指しで「中国共産党にチップを打ってはいけない」と書いており、どうもanthropicは中国に対して強硬姿勢である。「志の高い我々」との対比として描かれている。
ちょうどNVIDIAのジェンスン・ファンのCEO復帰のタイミングで以下のような記事もでていた。

- [対中強硬アンソロピック・アモデイ氏　融和派ファン氏復帰で旗色悪く](https://www.nikkei.com/article/DGXZQOGN2229R0S6A121C2000000/)

## 4. Player piano

④経済混乱　に対応する記載。

AIが人間の労働をとってかわるのでは、という懸念に対する記載。主な主張は以下。

- 産業革命でも、当初人間の仕事がなくなると思われたが、人間の仕事の領域が段階的に移りながら、生産性は向上する、という動きになった。
- AIでもそうなるだろう、ただし、その移行は、産業革命の比ではなく早く・広く進行するため、破壊的な痛みを伴うだろう。
  - スピード：AIはこの3年で、コード1行満足に書けない世代から、ミレニアム懸賞問題を解くまでに急成長した。
  - 認知能力の幅広さ：「データセンターの中の天才たち」は一般的な知識をすべて兼ね備えており、既存のホワイトカラーの知的能力をおおむねすべて代替してしまう
- 経済的な権力集中が発生した結果民主主義が崩壊する可能性がある
- AI開発が公共の利益に利するようにすること　に議論を向けるべき。どうでもいい議論（データセンターの禁止とか）に無駄な議論の時間を割いている場合ではない。

この章は難解すぎてうまく要約できなかった。



取り上げられていた引用で面白かったものを以下に挙げる。

### 知能の呪い

https://intelligence-curse.ai/defining/

資源の呪い、という既存の概念になぞらえて、知能の呪い、という概念を描いている。

- 資源の呪い：天然資源が豊富な国ほど、経済的に多様な国々に比べて経済成長が遅く、貧困率が高い傾向にある。
  - 国家、あるいは国家を構成する支配層が栄えるためにはなんらか収入が必要であり、
  - 通常の国家では、それは税収に頼ることになるので、国民の生産性が上がれば税収も増えることから、国民の生産性を増やすこと、増やす方向への投資をすること、が、国家(を構成する支配層)にとっても有益である、という構図が成り立つが　(逆に国民側からは、自身の労働力・生産性を盾に取って国家に交渉することができる)
  - 資源国家では、資源から得られる収入がそれにとってかわるため、国民の生産性を上げて税収を増やす　方向に投資する必要がなく、国民へ利するモチベーションが国家の側に発生しづらい
- 知能の呪い：
  - AGIが登場した国家では、国家(あるいは富裕層)の目線からすると、国民の生産性を増やす方向に投資するよりも、同じく資本で買収可能なAGIに対して投資をした方が、同じコストでより高いパフォーマンスがえられるため、国民の生産性を上げる方向へのインセンティブがなくなる
  - 国民側から見ても、労働力・生産性がAGIに代替されるため、国民側から国家に対する交渉のカードを失う
  - 結果、貧富の偏りが硬直化する。


