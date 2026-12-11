// ルール説明のシートの中身(文と台本)。もとは design/90_rule_sheets.md §2・§2-2(12/11 02:55 の版)。文を直す時は 90 を直してから、ここへ写す。
// 読む所:sheet.html(シートの型)と board.html?sheet=<id>(見本を流す盤)、board.html(どのステージでどのシートを開くか)。
// 文:no=番号、title=題、tech=技法の名前(無ければ出さない)、desc=説明、game=ゲームでは。stages=このシートを出すステージ(名前の一部)
// 台本の命令(90 §0-2):['stage',名前か番号] ['pre',カード…] ['place',カード] ['remove'] ['wait',秒] ['play'] ['focus',区画] ['gap',マス] ['loop']
// opt:cards:false=映像の枠を出さない(S3)/ghost:false=2つ目の家を出さない/hand=出す手札をこれだけにする(判定の「全部置いた」は、元の手札の枚数で見る)
window.SHEETS={
  S1:{no:'S1',title:'道をつなげる',tech:'アクションつなぎ',desc:'動きがつながると道もつながる',game:'つないだ映像のマスは、隣同士になる',stages:['はじめての2枚'],
    opt:{ghost:false,hand:{rStreet:1}},
    script:[['stage','まっすぐの通り'],['focus','home'],['wait',1.2],['place','rStreet'],['play'],['wait',1.5],['remove'],['wait',1.0],['loop']]},
  S2:{no:'S2',title:'家を一つにする',tech:'同ポジション',desc:'風景が同じなら場所も同じ',game:'最後の家のマスを、最初の家のマスに重ねればクリア',stages:['はじめての2枚'],
    opt:{},
    script:[['stage','はじめての2枚'],['pre','wCornerA','wCornerB'],['wait',1.5],['place','wCornerC'],['wait',2.0],['place','wCornerD'],['play'],['wait',2.0],['remove'],['remove'],['loop']]},
  S3:{no:'S3',title:'経路の伸び縮み',tech:'省略',desc:'どれくらい歩いたか、映像だけではわからない',game:'マスとマスの間は、0〜4マスで伸び縮みする',stages:['角を曲がって帰る'],
    opt:{ghost:false,hand:{wCornerA:1,wCornerB:1},cards:false},
    script:[['stage','角を曲がって帰る'],['pre','wCornerA','wCornerB'],['wait',1.0],['gap',4],['wait',1.2],['gap',0],['wait',1.2],['gap',2],['wait',1.2],['gap',3],['wait',1.2],['gap',1],['wait',1.2],['loop']]},
  S4:{no:'S4',title:'隣町',tech:'創造的地理',desc:'街並みが変われば、その間に道がある',game:'街並みが違うマスの間は、1マス以上あく',stages:['犬の散歩'],
    opt:{hand:{rBank:1}},
    script:[['stage','犬の散歩'],['wait',1.0],['place','rBank'],['wait',3.0],['remove'],['wait',0.8],['loop']]},
  S5:{no:'S5',title:'向きの違い',tech:'イマジナリーライン(180度ルール)',desc:'左右の向きを合わせよう',game:'左右の向きが逆の映像は、道がつながらない',stages:['画面の向き'],
    opt:{hand:{wCornerA:1,wInsideL:1}},
    script:[['stage','画面の向き'],['pre','wCornerA'],['wait',1.2],['place','wInsideL'],['wait',3.0],['remove'],['wait',0.8],['loop']]},
  S6:{no:'S6',title:'見た先へ',tech:'アイラインマッチ',desc:'視線の先は向かい側',game:'見ている映像のすぐ後の映像は、通りの向かい側のマスになる',stages:['車道の向こう側'],
    opt:{hand:{rLookX:1,rDoorX:1}},
    script:[['stage','車道の向こう側'],['wait',1.0],['place','rLookX'],['wait',1.5],['place','rDoorX'],['play'],['wait',2.0],['remove'],['remove'],['loop']]},
  S7:{no:'S7',title:'切り返し',tech:'アクションつなぎ',desc:'奥へ行く映像と手前に来る映像はうまくつながる',game:'手前に来る映像の後に奥へ行く映像を置くと、間をあけずにつながる',stages:['車道の向こう側'],
    opt:{},
    script:[['stage','車道の向こう側'],['pre','wCornerA','rLookX','rDoorX','wRightA'],['wait',1.5],['place','wFaceRoad'],['play'],['wait',2.0],['remove'],['loop']]},
  // S8:閉じる並びは、最後の1枚の前にもう塔が重なっている(判定が、塔の同一視を成り立つかぎり成り立たせるため)。そこで、まず塔B を塔A のすぐ後に置いて塔が2つに分かれる所を見せ、外して、閉じる並びで重なる所を見せる(90 §3)
  S8:{no:'S8',title:'目印は一つだけ',tech:'',desc:'特徴的な場所は世界に一つだけ',game:'同じ目印が映るマスは、ぴったり重ねないといけない',stages:['塔を2か所から'],
    opt:{},
    script:[['stage','塔を2か所から'],['pre','cCornerA','cCornerA','cLongL','rTowerA'],['wait',1.5],['place','rTowerB'],['wait',2.5],['remove'],['wait',0.6],['place','cCornerA'],['wait',0.8],['place','rTowerB'],['wait',3.0],['remove'],['remove'],['loop']]}
};
