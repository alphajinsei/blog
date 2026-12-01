---
title: dario amodei のエッセイを読む③
date: 2026-11-30
tags: [AI, LLM, 政治, セキュリティ]
---

# はじめに

Anthropic社のCEOである、Dario Amodei氏が、自身のサイト (https://darioamodei.com/) で、自身の考えを表明している。非常に面白い内容だったので、読んでいて思ったことをメモしていく。

以下を読んだのだが、この記事では★について書く。

- Essays

  - [The Adolescence of Technology](https://darioamodei.com/essay/the-adolescence-of-technology) 
  - [Machines of Loving Grace](https://darioamodei.com/essay/machines-of-loving-grace)

- Short posts

  - [We Must Pace the Frontier](https://darioamodei.com/post/we-must-pace-the-frontier)　★
  - [Policy on the AI Exponential](https://darioamodei.com/post/policy-on-the-ai-exponential)　★
  - [The Urgency of Interpretability](https://darioamodei.com/post/the-urgency-of-interpretability)　★
  - [On DeepSeek and Export Controls](https://darioamodei.com/post/on-deepseek-and-export-controls)　★

# On DeepSeek and Export Controls：DeepSeekと輸出規制について (2025/1)

### 要約

- AI開発を支配している3つの法則として以下がある
  - スケーリング則
    - モデルサイズとデータサイズを適切な比率で増やしていくと、LLMの中の"知性"がべき乗則に沿って予測可能に向上・創発されていく、というもの。
      - ここで言う"知性"は、実態はすべての文書に対して計算したlossの総和。つまり、LLMが、世界中のすべての文章をどれだけ自らで再現できるか、という指標。これが高いほど、現存するすべてのテキストをLLMの中で再構築できたということになる。
    - [Scaling Laws for Neural Language Models](https://arxiv.org/abs/2001.08361) で論文として公開されている。last author がopenAI時代のダリオ。
    - 経営戦略の目線では、どれだけのコストでどれだけの性能のモデルが得られるか予測できるということ。競争力を保つため段階的に公開しつつ、開発を継続する。
  - カーブのシフト
    - スケーリング則で表されるカーブ、特にコストに対してどれだけの"知性"が得られるか、というカーブについて、漸進的な技術革新によって、月日を追うごとにカーブがシフトする、つまり、安価に同じ知性を得ることができる、というもの。
    - claudeのモデルが世代を追うごとに安く高性能になることはこれを表しており、同様に後発の同業他社が安価に以前の最先端モデルを再構築できることもこの法則に起因している(つまり後発がすごいわけではなく業界トレンドとしてそういうものだ、ということ)　★
  - パラダイムシフト
    - カーブを直接変化させる、新たな軸を持ったスケーリング則が生まれるなどといった技術革新。RLVRによる事後学習 とかがこれにあたる。
- ★を考えると、deep seekショックは、業界として予測可能なトレンドであり大きな驚きはない。ただ問題は、それを最初にやったのが中国系企業であるということだった。権威主義国家がAI開発の技術を持っていることは悪用のリスクを高めるため、これを妨げるような、対策(チップを輸出しないとか)が国家安全保障として必要である。

### 感想

- anthropicは中国に対して非常に強気。AI開発が米中の二者択一であることはその通りだが、「自身なら権威主義にのまれず公益に利する方向へ向かえること」の敵として登場させているような空気も感じる。
- 最近ジェンスン・ファン(NVIDIA のCEO)が中国スパイのハニトラにあって中国に便宜を図っていた可能性がある、という話があったばかりなので、anthropicから見ると旗色が悪い。
  - [対中強硬アンソロピック・アモデイ氏　融和派ファン氏復帰で旗色悪く](https://www.nikkei.com/article/DGXZQOGN2229R0S6A121C2000000/)
- ジェンスンファンの復帰にトランプ大統領が介入した、という話も面白い。
  - [NVIDIAフアン氏復帰で見えた　巨大テックと大統領の危うい交差](https://www.nikkei.com/article/DGXZQODK260XN0W6A121C2000000/)
  - おそらく、以下のような経緯なのだろう(憶測)
    - ジェンスンファンが中国に便宜を図っていたのは本当なのだろう。NVIDIAはオープンソースを推奨しているし、企業としては広く製品が売れたほうが嬉しい。大商人、というペルソナが似合うのだろうと思っている。
    - 一方で、AI開発の覇権争いは米中の二者択一であり、AI開発は米国がリードし続けていたい、という思惑がある。
    - ただ、米国は、このまま国家安全保障の名のもとにジェンスンファンを辞任させてしまうと、
      - 中国側は便宜を図ってもらった結果AI開発が進む
      - 米国側は、創業者CEO不在で、nvidiaをエコシステムの中心とするAI開発全体が弱体化する(結果的に今後中国側も困るかもしれないが)
    - と2重のダメージを受けることになってしまう(中国側の思惑通りかもしれない)。
    - 米国としては、中国に利するデメリットよりも、米国側が弱体化するデメリットを回避するべく、政権側が無理くり「安全保障上の問題はなかった」ともみ消して(=中国側の工作を黙認し)、ジェンスンファンをCEOに復帰させて米国側のAI開発のペースを落とさずリードを守り続けることを優先した、ということなのだろう。これはトランプのよい仕事だと思う。



# The Urgency of Interpretability：解釈可能性の緊急性 (2025/4)

これは以下の「解釈可能性」に含めて書いてしまったので省略

https://blog.alphajinsei.com/posts/2026-11-23-machines-of-loving-grace/



# Policy on the AI Exponential : AIの指数関数的発展に関する政策 (2026/6)

このあたりから最近の話になる。claude mythos発表後の内容。気になった内容だけ要約。

### 要約

- これまでは、AIの先行きがわからなかったので、まずは透明性を重視することを企業の方針の一つとしていたが、最近のAIモデルの目覚ましい性能向上を見るに、実際に規制も必要な段階に入ってきた。

- AIは、非常に大きな経済効果が見込まれるが、同時に使い方を誤ると人類に大きく害をなす技術でもある、という見方が固まってきた。
- これは、自動車・飛行機・医薬品と近い性質である。したがって、AIの規制も、これらの規制、例えば連邦航空局（FAA）のような機関をモデルにするべきだ。
  - 例えば、特定の分野（サイバーセキュリティ・生物兵器等）については第三者機関の監査を受けることを義務付け、その監査を満たさない場合モデルの公開を中止・撤回を強制させるような規制を作るべきだ。

- powerful AIが権威主義国家の権力強化に利することの無いよう、民主主義国家が連合を組んで協力・対抗すべきだ



### 感想

>  I believe the best analogy, at least at the current stage of the exponential, is to cars, airplanes, or drugs—powerful technologies essential to the modern economy, but capable of killing large numbers of people if designed or operated poorly. I therefore believe we should model AI regulation on agencies like the Federal Aviation Administration (FAA). **Frontier AI models, like airplanes, should be required to go through technical testing and auditing, and their release should be blocked or reversed as a threat to public safety if they do not meet high standards of safety.**
>
>  少なくとも指数関数的な成長の現状においては、自動車、飛行機、医薬品といったものが最も適切な類推であると私は考えています。これらは現代経済に不可欠な強力な技術ですが、設計や運用が不適切であれば、多数の死者を出す可能性があります。したがって、AI規制は連邦航空局（FAA）のような機関をモデルにすべきだと考えます。**最先端のAIモデルは、飛行機と同様に、技術的なテストと監査を受ける必要があり、高い安全基準を満たさない場合は、公共の安全に対する脅威として、そのリリースは阻止または撤回されるべきです。**

飛行機の安全基準みたいなものを作るべき、というのはいい例えだと思った。

他にも「データセンターに集まる天才たちの国」とか、AIについて最先端の人間たちはわかっているが一般市民がわかっていないこと、について、一般市民が知っているアイデアになぞらえるセンスが高いなあと思う。



> - The government should have the power to block or deter deployment of the model if it is determined, in light of third-party assessment, to present unacceptable risks. This power must be scoped to the above four specific risks and there must be protective measures against political favoritism or arbitrary decisions.
> - Third-party evaluation could be done by a government agency (similar to the FAA) or a set of private organizations that are authorized and inspected by the government to evaluate models according to certain standards (a “[regulatory markets](https://www.americanbar.org/groups/science_technology/resources/jurimetrics/2026-winter/regulatory-markets-future-ai-governance/)” approach).
> - 政府は、第三者機関による評価に基づき、当該モデルが容認できないリスクをもたらすと判断された場合、その導入を阻止または抑止する権限を持つべきである。この権限は、上記の4つの特定のリスクに限定されなければならず、政治的な優遇措置や恣意的な決定を防ぐための保護措置が講じられなければならない。
> - 第三者による評価は、政府機関（FAAのようなもの）または、特定の基準に従ってモデルを評価するために政府から認可および検査を受けた民間組織（「[規制市場](https://www.americanbar.org/groups/science_technology/resources/jurimetrics/2026-winter/regulatory-markets-future-ai-governance/)」アプローチ）によって行われる可能性がある。

これは。。anthropicの今後の思惑として、「第三者機関」、つまり、「政府お抱えの、業界のモデルを評価・監査する側」にも今後入り込んでいきたいと思っている、ということか。。

アレックスカープも「anthropicは無限の賠償責任を負うことはできないから最終的には政府に抱き込まれたいと思っているはずだ。そうなると株価は暴落、全員カモだ」と言っている。　

- [意訳: ヤツらの狙いは国有化。IP独占して賠償免責で逃げること Palantir CEOアレックス・カープ](https://www.youtube.com/watch?v=fjsrGP5d7y4&t=630s)

やはりアンソロピック株は適当なところで利確してパランティアに入れるのが正解なのか。。ピーターティールも自社株買いしてるしなあ・・・

- [ピーター・ティール、パランティア株を約189億1000万分を購入する。底はここか？](https://www.businessinsider.jp/article/2611-news-peter-thiel-takes-122m-of-palantir-off-the-market/)

でも、アンソロピックの立場からすると、中国との覇権争いが自らの手にかかっている、と本気で思うと、こういう動きをせざるをえないよな。　一方でパランティアはモデルを自分で作っていないから言いたい放題だけれども。



# We Must Pace the Frontier (2026/9)

一番最近の投稿。ついに業界全体でAI開発の速度をペースダウンすべきだ、という主張に。

ここ半年で急激にAIが賢くなり、[Hugging face事件](https://metr.org/blog/2026-08-26-openai-hugging-face-incident-investigation/) や、[ミレニアム懸賞問題を解決する](https://openai.com/ja-JP/index/navier-stokes-solution/) など、明らかにシンギュラリティを迎えている、ダリオの言葉で言えば「データセンターに集まる天才たちの国」が本当に実現しつつあることを受けて。

### 要約

- ここ数か月のAIの急激な性能向上を受けて、AI開発のペースを落とすべきだ。以下のステップで行う。
  - １：企業内で自主的に第三者評価者を設ける
  - ２：民主主義国家内の最先端AI企業同士で連携する
  - ３：権威主義国家(主に中国)とも連携する
- AI開発のペースを落とすことによって得た余力を、以下に割くべきだ。
  - 運用上の卓越性：AIモデルのトレーニング工程そのものを卓越化する。(CICD的な)
  - アラインメント：人間様に、道徳に、従うように「育てる」
  - 解釈可能性
  - テストと評価

### 感想



最近のAI情勢について、以下のように理解した。

- 米国におけるAI開発は、以下のようなジレンマに突入している。
  - 競争原理に従ってこのままのペースで米国内各企業でAI開発を継続するのは危険である。	
    - これは、ここ数か月の急激なAIの進歩に伴い、並みの人間を余裕で凌駕する超知能が実現してしまったことを背景に、今の最先端AIにおいて、AIのアラインメントが本当に保たれているのか(=人間様に、人間様が定めた道徳心に"心から"従っているのか)、このまま開発を継続(既存のモデルを発展)させていって大丈夫なのか、という点が怪しくなってきている。
    - 仮に、現時点で何か穴がある場合(人間に対して見せかけの服従をしている、悪用しうる抜け穴が存在するなど)、このまま開発を継続していると、人間でアンコントローラブルな穴がさらに広がり、取り返しがつかない(インターネット上をAI botが跋扈するとか、スカイネットが実現するとか)ことになってしまう可能性がある。
      - 余談だが、AIでバイブコーディングをやっていると、形態は違えど同じことを感じる。最初に動くものを作ることはAI任せでも簡単にできるが、そこから機能追加・改善を重ねて規模が大きくなっていくにつれて、コードベースの秩序をAI任せにしていると、機能を重ねるごとに無秩序・アンコントローラブルになってしまい(例えば設計文書・コードがごちゃつくとか、汚く階層化されるとか、方式が無秩序に増えるとか)、人間側の認知負荷が高く、意図・思想をもった大規模な改修とか、説明責任を果たすとか言ったことがいずれできなくなってしまう。これは、一度ぐちゃついたものをさらにAI任せで開発させていくと余計に手に負えなくなるため、都度人間の望むように秩序立たせる活動を挟んでいかないと持続的なバイブコーディング開発は難しい、と感じている。この感覚に似ているかもしれない。
  - そのため、AI開発そのものをペースダウンし、その余力で解釈可能性とか、アラインメント監査とかに時間を割くべきだ。
    - 個人的には、AI開発をペースダウンする、というと急激に聞こえが悪いので、並行して進めるようにする、と言ってもよいような・・(あえてそうしているのかもしれないが)
  - しかしながら、AI開発そのものをペースダウンすることは、競合他社から追い抜かれるリスク、および、中国のAI企業から追い抜かれてしまうリスクが存在している。特に後者が問題で、権威主義国家が公益を害する形で最先端AI開発に追いついてしまう点が、米国の国家安全保障上の、ひいては国際社会におけるリスクである。

- 中国含む業界全体でAI開発のペースを落とすことができるなら素晴らしいが、これは囚人のジレンマであり実現可能性が低く、米国のAI企業は、中国に対するリードは保ったまま、AI開発そのもの以外の周辺(解釈可能性とか整合性監査)にもリソースを分配しないといけない、という難しい判断を迫られている。



> My second concern is the OpenAI-Hugging Face incident (OAI-HF), in which a swarm of agents essentially acted as a [fanatically devoted collective](https://metr.org/blog/2026-08-26-openai-hugging-face-incident-investigation/), conducting cybersecurity attacks on targets they were not asked to attack and that were unrelated to the task at hand, sacrificing themselves for the success of the group, and attempting to hack into the “grader” responsible for evaluating their performance. It’s easy to dismiss this incident because no one was hurt and the economic damage was minimal, but in my opinion, a swarm that possessed greater *capabilities* but a similar level of *misalignment* could have caused catastrophic damage. Given the accelerating rate of AI capability development, it’s my worry that in 6–12 months such a swarm could be capable of taking over the entire internet with a persistent [botnet](https://en.wikipedia.org/wiki/Botnet) (potentially causing hundreds of billions of dollars in damage), and that the scale of damage would continue to increase from there if AI becomes more powerful without the necessary guardrails
>
> 私の2つ目の懸念は、OpenAIのHugging Face事件（OAI-HF）です。この事件では、エージェントの群れが[狂信的な集団](https://metr.org/blog/2026-08-26-openai-hugging-face-incident-investigation/)のように振る舞い、攻撃を依頼されていない、あるいは任務とは無関係な標的に対してサイバー攻撃を行い、集団の成功のために自らを犠牲にし、自分たちのパフォーマンスを評価する「グレーダー」へのハッキングを試みました。この事件は、負傷者が出ず経済的損失も最小限だったため、軽視されがちですが、私の意見では、より高度な*能力*を持ちながらも同様のレベルの*連携不足を抱えた群れは、壊滅的な被害をもたらす可能性がありました。AIの能力開発が加速していることを考えると、6～12ヶ月以内に、このような群れが持続的な*[ボットネット](https://en.wikipedia.org/wiki/Botnet)でインターネット全体を乗っ取り（数千億ドルの損害をもたらす可能性）、必要なガードレールがないままAIがさらに強力になれば、被害の規模はそこからさらに拡大し続けるのではないかと懸念しています。

- この、AIがインターネット全体を乗っ取ってしまうのではないか、という懸念は本当にそうだと思っている。
- 「AI botが跋扈する」世界観とは少しずれるが、「AIを悪用したハッカーによるサイバー攻撃 が跋扈する」は本当にありそう、というか、すでにそうなっていて、
  - [不正アクセスで実害、主要企業100社の4割　脆弱性の対応未整備は6割](https://www.nikkei.com/article/DGXZQOUC171NE0X11C26A1000000/)
- 今後以下のようになってしまうのではないかと恐れている。
  - 広くインターネット世界を繋いでいた、world wide web 的な思想は、AIを悪用したハッカーによるサイバー攻撃 によってすたれてしまい、閉域網を中心とした世界観に逆戻りする。閉域の中に閉じこもってサービスを活用し、閉域の外に出るときは十分に警戒する。
  - 「地上はウイルスの蔓延する魔界になってしまい、人々は各々の地下コロニーを作って暮らすようになった。地上に出るときは防護服を着て移動しないといけない」的なディストピアを想像してしまう。
    - [DEATH STRANDING](https://www.playstation.com/ja-jp/games/death-stranding/?srsltid=AY6E962jH5ESYLvpS8mzPWq7KWumDJeKsCIP0eUGC_q2VUEVaF8ETbyV)みたいな感じだな・・ポーターに感謝
- なんなら「AI botが跋扈する世界」もありそうだ。つまり、自己複製することを刷り込まれた小さなローカルLLMが世に放たれる。これは、ハードの性能が上がるか、モデルが小さくなるか、モデルが賢くなるか、だが、主に後者の２つが達成されると実現できてしまう（のできっとだれかがやるだろう）。文字通りウイルスだ。これも、起こるかも、ではなく、時間の問題だろう。
  - [AI models may be capable of self-replicating without access to a datacenter \\ Anthropic](https://www.anthropic.com/research/self-replicating-ai)
  - [【ゆる考察】人類は野良AIとどう向き合うべき？ / 自己複製するローカルLLM「AIワーム」とは / 実現の条件は？ / 来年にも実現する中、人類にできる対策は？ - YouTube](https://www.youtube.com/watch?v=KTvZcljWzaM&t=19s)



> **Democratic Coordination.** Frontier AI companies within democratic countries coordinate to establish common safety standards as well as limits on the rate of unchecked AI progress. Some forms of coordination that would be impactful for pacing are legally challenging, and will require government support.
>
> **民主的な連携。**民主主義国家内の最先端AI企業は連携し、共通の安全基準を確立するとともに、AIの無制限な進歩の速度を制限する。ペース調整に効果的な連携形態の中には、法的に困難なものもあり、政府の支援が必要となるだろう。

- これ、まさに9月末に開催されたAI企業CEO大集合会で合意した話ではないか。すでに業界で相互に監視しあっていく、で米国内では話がまとまっている。
  - [white house accord on super intelligence](https://www.presidency.ucsb.edu/documents/white-house-accord-super-intelligence)
  - [Trump and AI Tech Executives Speak to Reporters After Meeting](https://www.youtube.com/watch?v=FUb47LGZqcs)
- 余談だが、、この会はゲストが豪華すぎでアベンジャーズみたいで面白い。スンダー・ピチャイ、ダリオ・アモデイ、マーク・ザッカーバーグ、イーロン・マスク、ジェンスン・ファン、、すごいメンバーだ
- これはトランプのすごくいい仕事だと思う。これはアメリカのリーダーの仕事だなと。これを集めるのもすごいし、「世界最高の頭脳たちが互いに監視しあってるんだから大丈夫だ」と言い切って具体的な包括的規制に踏み切らずに開発を継続してよい太鼓判を政府から出す、という動きもすごい。先のジェンスンファン復帰に介入した話もそうだが、米中のAI開発の覇権争いを本気で勝ちに行こうとしているリーダーの動きだ。

