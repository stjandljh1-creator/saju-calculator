(function (root) {
  "use strict";
  var STEMS = "\u7532\u4e59\u4e19\u4e01\u620a\u5df1\u5e9a\u8f9b\u58ec\u7678";
  var BRANCHES = "\u5b50\u4e11\u5bc5\u536f\u8fb0\u5df3\u5348\u672a\u7533\u9149\u620c\u4ea5";
  var STEM_EL = [0, 0, 1, 1, 2, 2, 3, 3, 4, 4];
  var BR_EL = [4, 2, 0, 0, 2, 1, 1, 2, 3, 3, 2, 4];
  var BR_YIN = [0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1];
  var SEASON = [3, 3, 0, 0, 0, 1, 1, 1, 2, 2, 2, 3];
  var HEAD = {
    "\u7532": ["\ud55c\ubc88 \uc815\ud55c \uae38\uc740 \ub05d\uae4c\uc9c0 \ubc00\uace0 \uac00\ub294, \uace7\uac8c \uc790\ub77c\ub294 \uc0ac\ub78c\uc774\uc5d0\uc694.", "\uc55e\uc5d0 \uc11c\uc11c \uc0ac\ub78c\ub4e4\uc744 \uc774\ub04c \ub54c \uac00\uc7a5 \ube5b\ub098\ub294 \uc0ac\ub78c\uc774\uc5d0\uc694.", "\uaebe\uc77c \ub4ef\ud574\ub3c4 \uacb0\uad6d \ub2e4\uc2dc \uace7\uac8c \uc11c\ub294, \ubc84\ud2f0\ub294 \ud798\uc774 \uac15\ud55c \uc0ac\ub78c\uc774\uc5d0\uc694.", "\uc870\uc6a9\ud788 \uc900\ube44\ud558\ub2e4\uac00 \ub54c\uac00 \uc624\uba74 \ud55c \ubc88\uc5d0 \ubed7\uc5b4 \ub098\uac00\ub294 \uc0ac\ub78c\uc774\uc5d0\uc694."],
    "\u4e59": ["\uc5b4\ub514\uc11c\ub4e0 \ubfcc\ub9ac\ub97c \ub0b4\ub9ac\uace0 \uae08\uc138 \uc790\ub9ac\ub97c \uc7a1\ub294 \uc0ac\ub78c\uc774\uc5d0\uc694.", "\ubc14\ub78c\uc5d0 \ub9de\ucdb0 \ub215\ub294 \ucc99\ud558\ub2e4\uac00 \uacb0\uad6d \ub0b4 \uae38\ub85c \ub3cc\uc544\uc624\ub294 \uc0ac\ub78c\uc774\uc5d0\uc694.", "\ubd80\ub4dc\ub7ec\uc6cc \ubcf4\uc5ec\ub3c4 \uc18d\uc740 \ub204\uad6c\ubcf4\ub2e4 \ub2e8\ub2e8\ud55c \uc0ac\ub78c\uc774\uc5d0\uc694.", "\ubc30\uc6b0\uace0 \uac00\ub974\uce58\uba70 \uc0ac\ub78c \uc0ac\uc774\ub97c \uc787\ub294 \ub370\uc11c \ube5b\ub098\ub294 \uc0ac\ub78c\uc774\uc5d0\uc694."],
    "\u4e19": ["\uc788\ub294 \uac83\ub9cc\uc73c\ub85c \uc8fc\ubcc0\uc744 \ud658\ud558\uac8c \ub9cc\ub4dc\ub294 \uc0ac\ub78c\uc774\uc5d0\uc694.", "\ud558\uace0 \uc2f6\uc740 \uac74 \ud574\uc57c \uc9c1\uc131\uc774 \ud480\ub9ac\ub294, \ub728\uac81\uace0 \uc194\uc9c1\ud55c \uc0ac\ub78c\uc774\uc5d0\uc694.", "\ub2a6\uac8c \ud53c\uc5b4\ub3c4 \uc624\ub798 \ube5b\ub098\ub294, \ub048\uae30 \uc788\ub294 \uc0ac\ub78c\uc774\uc5d0\uc694.", "\ub0a8\uc744 \uba3c\uc800 \ub370\uc6b0\ub290\ub77c \uc815\uc791 \ub0b4 \ubaab\uc740 \ub298 \ub4a4\ub85c \ubbf8\ub8e8\ub294 \uc0ac\ub78c\uc774\uc5d0\uc694."],
    "\u4e01": ["\ud55c \uc0ac\ub78c \ud55c \uc0ac\ub78c\uc744 \uc138\uc2ec\ud558\uac8c \ucc59\uae30\ub294, \ub530\ub73b\ud55c \uc0ac\ub78c\uc774\uc5d0\uc694.", "\uac89\uc740 \uc870\uc6a9\ud574\ub3c4 \uc18d\uc5d0 \ub728\uac70\uc6b4 \ub73b\uc744 \ud488\uc740 \uc0ac\ub78c\uc774\uc5d0\uc694.", "\uc5b4\ub450\uc6b4 \uc790\ub9ac\uc5d0\uc11c \uae38\uc744 \ube44\ucdb0 \uc8fc\ub294, \ubbff\uc74c\uc9c1\ud55c \uc0ac\ub78c\uc774\uc5d0\uc694.", "\uc791\uc740 \ubd88\uc528 \ud558\ub098\ub85c \ub05d\uae4c\uc9c0 \ubc84\ud2f0\ub294, \uc18d\uc774 \ub2e8\ub2e8\ud55c \uc0ac\ub78c\uc774\uc5d0\uc694."],
    "\u620a": ["\ubb35\ubb35\ud788 \ubc1b\uccd0 \uc8fc\ub2e4 \ubcf4\uba74 \uc5b4\ub290\uc0c8 \ubaa8\ub450\uac00 \uae30\ub300\ub294 \uc0ac\ub78c\uc774\uc5d0\uc694.", "\ud55c\ubc88 \ub9c8\uc74c\uba39\uc73c\uba74 \ud754\ub4e4\ub9ac\uc9c0 \uc54a\ub294, \ub69d\uc2ec \uc788\ub294 \uc0ac\ub78c\uc774\uc5d0\uc694.", "\uc313\uc544 \uc628 \uac83\uc744 \ud558\ub098\uc529 \uac70\ub46c\ub4e4\uc774\ub294, \uc2e4\uc18d \uc788\ub294 \uc0ac\ub78c\uc774\uc5d0\uc694.", "\ub9d0\uc218\ub294 \uc801\uc5b4\ub3c4 \uacc1\uc5d0 \uc788\uc73c\uba74 \ub4e0\ub4e0\ud55c \uc0ac\ub78c\uc774\uc5d0\uc694."],
    "\u5df1": ["\uc0ac\ub78c\uacfc \uc77c\uc744 \uae38\ub7ec \ub0b4\ub294 \ub370 \uc7ac\uc8fc\uac00 \uc788\ub294 \uc0ac\ub78c\uc774\uc5d0\uc694.", "\uc190\uc774 \ub2ff\ub294 \uacf3\ub9c8\ub2e4 \uc77c\uc774 \uc790\ub77c\ub294, \ubd80\uc9c0\ub7f0\ud55c \uc0ac\ub78c\uc774\uc5d0\uc694.", "\uaf3c\uaf3c\ud558\uac8c \ucc59\uae30\uace0 \ub098\ub204\ub294, \uc0b4\ub9bc \uc19c\uc528\uac00 \uc88b\uc740 \uc0ac\ub78c\uc774\uc5d0\uc694.", "\uac89\uc73c\ub860 \uc870\uc6a9\ud574\ub3c4 \uc18d\uc73c\ub85c \ucc28\uace1\ucc28\uace1 \uc313\uc544 \uac00\ub294 \uc0ac\ub78c\uc774\uc5d0\uc694."],
    "\u5e9a": ["\uc544\ub2c8\ub2e4 \uc2f6\uc73c\uba74 \ubc14\ub85c \ub9d0\ud558\ub294, \uc2dc\uc6d0\uc2dc\uc6d0\ud55c \uc0ac\ub78c\uc774\uc5d0\uc694.", "\ub728\uac70\uc6b4 \uc790\ub9ac\uc5d0\uc11c \ub2e8\ub828\ub420\uc218\ub85d \ub354 \ub2e8\ub2e8\ud574\uc9c0\ub294 \uc0ac\ub78c\uc774\uc5d0\uc694.", "\ub9fa\uace0 \ub04a\uc74c\uc774 \ubd84\uba85\ud55c, \uc758\ub9ac \uc788\ub294 \uc0ac\ub78c\uc774\uc5d0\uc694.", "\ucc28\ubd84\ud558\uac8c \ub530\uc838 \ubcf4\uace0 \ud55c \ubc88\uc5d0 \uacb0\uc815\ud558\ub294 \uc0ac\ub78c\uc774\uc5d0\uc694."],
    "\u8f9b": ["\uc12c\uc138\ud55c \ub208\uc73c\ub85c \ub0a8\uc774 \ubabb \ubcf4\ub294 \uac83\uc744 \ucc3e\uc544\ub0b4\ub294 \uc0ac\ub78c\uc774\uc5d0\uc694.", "\ud798\ub4e0 \ub54c\ub97c \uc9c0\ub098\uba70 \ub354 \ube5b\uc744 \ub0b4\ub294 \uc0ac\ub78c\uc774\uc5d0\uc694.", "\uc790\uae30\ub9cc\uc758 \uae30\uc900\uc774 \ubd84\uba85\ud55c, \uae54\ub054\ud55c \uc0ac\ub78c\uc774\uc5d0\uc694.", "\uc870\uc6a9\ud788 \ube5b\ub098\uba70 \uc624\ub798 \uae30\uc5b5\ub418\ub294 \uc0ac\ub78c\uc774\uc5d0\uc694."],
    "\u58ec": ["\uc0dd\uac01\uc774 \ub113\uace0 \uc77c\uc744 \ud06c\uac8c \ubc8c\uc77c \uc904 \uc544\ub294 \uc0ac\ub78c\uc774\uc5d0\uc694.", "\uc5b4\ub5a4 \uc0c1\ud669\uc5d0\uc11c\ub3c4 \uae38\uc744 \ucc3e\uc544 \ud758\ub7ec\uac00\ub294, \uba38\ub9ac \ud68c\uc804\uc774 \ube60\ub978 \uc0ac\ub78c\uc774\uc5d0\uc694.", "\ub9ce\uc774 \uc54c\uace0 \uae4a\uc774 \uc0dd\uac01\ud558\ub294, \uc18d\uc774 \ub113\uc740 \uc0ac\ub78c\uc774\uc5d0\uc694.", "\ud55c\ubc88 \uc6c0\uc9c1\uc774\uba74 \uc544\ubb34\ub3c4 \ubabb \ub9c9\ub294, \ud798\uc774 \uc13c \uc0ac\ub78c\uc774\uc5d0\uc694."],
    "\u7678": ["\uc870\uc6a9\ud788 \uc2a4\uba70\ub4e4\uc5b4 \uc8fc\ubcc0\uc744 \uc0b4\ub9ac\ub294 \uc0ac\ub78c\uc774\uc5d0\uc694.", "\ub208\uce58\uac00 \ube60\ub974\uace0 \ubd84\uc704\uae30\ub97c \uc2dc\uc6d0\ud558\uac8c \ubc14\uafd4 \uc8fc\ub294 \uc0ac\ub78c\uc774\uc5d0\uc694.", "\ucc28\ubd84\ud558\uac8c \ub4e3\uace0 \uc815\ud655\ud558\uac8c \uc9da\uc5b4 \uc8fc\ub294 \uc0ac\ub78c\uc774\uc5d0\uc694.", "\uc18d\ub9c8\uc74c\uc744 \uc27d\uac8c \ubcf4\uc774\uc9c0 \uc54a\uc9c0\ub9cc \uae4a\uc774 \uc0dd\uac01\ud558\ub294 \uc0ac\ub78c\uc774\uc5d0\uc694."]
  };
  var STEM_PARA = {
    "\u7532": "\ucc98\uc74c \ubcf4\ub294 \uc0ac\ub78c\ub3c4 \ub2f9\uc2e0\uc744 '\ubbff\uc744 \ub9cc\ud55c \uc0ac\ub78c'\uc73c\ub85c \uae30\uc5b5\ud574\uc694. \ubb34\uc5c7\uc774\ub4e0 \uc2dc\uc791\uc744 \ub9e1\uc73c\uba74 \ub05d\uae4c\uc9c0 \ucc45\uc784\uc9c0\ub824 \ud558\uc8e0. \ub300\uc2e0 \uad7d\ud788\ub294 \uac8c \uc11c\ud234\ub7ec\uc11c, \ud55c \ubc88 \ubd80\ub52a\uce5c \uc77c\uc740 \uc624\ub798 \ub9c8\uc74c\uc5d0 \ub0a8\uae30\ub3c4 \ud574\uc694.",
    "\u4e59": "\ucc98\uc74c\uc5d4 \ubd84\uc704\uae30\uc5d0 \ub9de\ucdb0 \uc8fc\uc9c0\ub9cc, \ub3cc\uc544\ubcf4\uba74 \uc77c\uc740 \uacb0\uad6d \ub2f9\uc2e0\uc774 \ubc14\ub77c\ub358 \ucabd\uc73c\ub85c \uac00 \uc788\uace4 \ud574\uc694. \uc5b4\ub5a4 \uc790\ub9ac\ub4e0 \ub4e4\uc5b4\uc11c\uace0 \uba87 \ubd84\uc774\uba74 \ubd84\uc704\uae30\ub97c \uc77d\uc5b4 \ub0b4\uc694.",
    "\u4e19": "\ucc98\uc74c \ub9cc\ub09c \uc0ac\ub78c\ub3c4 \ub2f9\uc2e0 \uacc1\uc5d0\uc120 \uae08\uc138 \ub9c8\uc74c\uc744 \uc5fd\ub2c8\ub2e4. \ud06c\uac8c \ubf50\ub0b4\uc9c0 \uc54a\uc544\ub3c4 \uc0ac\ub78c\ub4e4\uc774 \uadf8 \uc628\uae30 \uacc1\uc73c\ub85c \ubaa8\uc5ec\uc694.",
    "\u4e01": "\ub9d0 \ud55c\ub9c8\ub514, \uc791\uc740 \uc120\ubb3c \ud558\ub098\uc5d0\ub3c4 \ub9c8\uc74c\uc744 \ub2f4\ub294 \uc0ac\ub78c\uc774\uc5d0\uc694. \uadf8\ub798\uc11c \ub2f9\uc2e0\uc5d0\uac8c \uace0\ub9c8\uc6c0\uc744 \uae30\uc5b5\ud558\ub294 \uc0ac\ub78c\uc774 \uc0dd\uac01\ubcf4\ub2e4 \ub9ce\uc544\uc694.",
    "\u620a": "\uae09\ud560\uc218\ub85d \ub2f9\uc2e0\uc744 \ucc3e\ub294 \uc0ac\ub78c\uc774 \ub9ce\uc544\uc694. \uc6ec\ub9cc\ud55c \uc77c\uc5d4 \ud754\ub4e4\ub9ac\uc9c0 \uc54a\ub294 \ubaa8\uc2b5\uc774 \uc8fc\ubcc0\uc744 \uc548\uc2ec\uc2dc\ud0a4\uc8e0. \ub300\uc2e0 \uc18d\ub9c8\uc74c\uc744 \uc798 \uaebc\ub0b4\uc9c0 \uc54a\uc544 '\ubb34\uc2a8 \uc0dd\uac01\uc778\uc9c0 \ubaa8\ub974\uaca0\ub2e4'\ub294 \ub9d0\uc744 \ub4e3\uae30\ub3c4 \ud574\uc694.",
    "\u5df1": "\ub204\uac00 \uc2dc\ud0a4\uc9c0 \uc54a\uc544\ub3c4 \ube48\uc790\ub9ac\ub97c \uba3c\uc800 \ucc44\uc6b0\ub294 \uc0ac\ub78c\uc774\uc5d0\uc694. \uc0ac\ub78c\uc744 \ud0a4\uc6b0\uace0 \uc77c\uc744 \uac00\uafb8\ub294 \ub370 \uc7ac\uc8fc\uac00 \uc788\uc5b4\uc694. \ub2e4\ub9cc \uac71\uc815\uc744 \ud63c\uc790 \ud488\uace0 \uc788\ub2e4\uac00 \ub2a6\uac8c \ud138\uc5b4\ub193\ub294 \ud3b8\uc774\uc5d0\uc694.",
    "\u5e9a": "\uc633\uace0 \uadf8\ub984\uc774 \ubd84\uba85\ud574\uc11c, \ub2f9\uc2e0 \ub9d0 \ud55c\ub9c8\ub514\uc5d0 \uc77c\uc774 \uc815\ub9ac\ub418\uace4 \ud574\uc694. \ud55c\ubc88 \ub0b4 \uc0ac\ub78c\uc774\ub2e4 \uc2f6\uc73c\uba74 \ub05d\uae4c\uc9c0 \ucc59\uaca8\uc694. \ub2e4\ub9cc \ub9d0\uc774 \uace7\uc544\uc11c \ub73b\ubcf4\ub2e4 \uc138\uac8c \ub4e4\ub9b4 \ub54c\uac00 \uc788\uc5b4\uc694.",
    "\u8f9b": "\uc791\uc740 \ucc28\uc774\ub3c4 \ub193\uce58\uc9c0 \uc54a\ub294 \ub208\uc744 \uac00\uc84c\uc5b4\uc694. \ub300\ucda9 \ub118\uc5b4\uac00\ub294 \uac78 \uc2eb\uc5b4\ud574\uc11c \ub9e1\uc740 \uc77c\uc758 \ub9c8\ubb34\ub9ac\uac00 \ub298 \uae54\ub054\ud574\uc694. \ub300\uc2e0 \ub9c8\uc74c\uc5d0 \uac78\ub9b0 \ub9d0\uc740 \uc624\ub798 \uae30\uc5b5\ud558\ub294 \ud3b8\uc774\uc5d0\uc694.",
    "\u58ec": "\ud55c \uac00\uc9c0\uc5d0 \uba38\ubb3c\uae30\ubcf4\ub2e4 \uc5ec\ub7ec \uae38\uc744 \ub113\uac8c \ubcf4\ub294 \uc0ac\ub78c\uc774\uc5d0\uc694. \ub0af\uc120 \uacf3, \uc0c8\ub85c\uc6b4 \uc0ac\ub78c \uc55e\uc5d0\uc11c\ub3c4 \uae08\ubc29 \uae38\uc744 \ucc3e\uc544\uc694. \ub2e4\ub9cc \uc0dd\uac01\uc774 \uc55e\uc11c \uac00 \ubab8\uc774 \uc9c0\uce60 \ub54c\uac00 \uc788\uc5b4\uc694.",
    "\u7678": "\ub9d0\ubcf4\ub2e4 \ub208\ube5b\uc73c\ub85c \uba3c\uc800 \uc54c\uc544\ucc44\ub294 \uc0ac\ub78c\uc774\uc5d0\uc694. \ub0a8\uc758 \ub9c8\uc74c\uc744 \uc798 \uc77d\uc5b4\uc11c \uc870\uc6a9\ud788 \ud544\uc694\ud55c \uac78 \uac74\ub124\uace4 \ud574\uc694. \ub300\uc2e0 \ub0b4 \ub9c8\uc74c\uc740 \uc798 \ub4dc\ub7ec\ub0b4\uc9c0 \uc54a\uc544 \ud63c\uc790 \ub059\ub059 \uc553\uae30\ub3c4 \ud574\uc694."
  };
  var STEM_PARA2 = {
    "\u7532": "\ub9d0\ubcf4\ub2e4 \ud589\ub3d9\uc73c\ub85c \ubbff\uc74c\uc744 \uc313\ub294 \ud3b8\uc774\uc5d0\uc694. \ud798\ub4e0 \ub54c\uc77c\uc218\ub85d \ub354 \uaf3f\uaf3f\ud558\uac8c \ubc84\ud2f0\ub294\ub370, \uadf8\ub9cc\ud07c '\ub3c4\uc640 \ub2ec\ub77c'\ub294 \ub9d0\uc740 \ub2a6\uac8c \ub098\uc640\uc694.",
    "\u4e59": "\uc88b\uc740 \uc120\uc0dd\ub2d8, \uc88b\uc740 \ucc45, \uc88b\uc740 \uc870\uc5b8\uc744 \uc544\ub07c\ub294 \ub9c8\uc74c\uc774 \uae4a\uc5b4\uc694. \ubb34\uc5b8\uac00\ub97c \ubc30\uc6b0\uac70\ub098, \ub0a8\uc774 \uc774\ud574\ud558\ub3c4\ub85d \ub3c4\uc6b8 \ub54c \uc77c\uc774 \uac00\uc7a5 \uc990\uac70\uc6b8 \uac70\uc608\uc694.",
    "\u4e19": "\uc5b4\ub514\uc11c\ub4e0 \ubd84\uc704\uae30\ub97c \ub370\uc6b0\ub294 \uc5ed\ud560\uc744 \ub9e1\uac8c \ub3fc\uc694. \ub2e4\ub9cc \ub0a8\uc744 \ucc59\uae30\ub2e4 \uc815\uc791 \ub0b4 \uc77c\uc740 \ubc24\ub2a6\uac8c\uc57c \uc190\ub300\ub294 \ub0a0\uc774 \ub9ce\uc544\uc694.",
    "\u4e01": "\uac89\uc73c\ub85c\ub294 \ub2f4\ub2f4\ud574\ub3c4 \ud55c\ubc88 \uc815\uc744 \uc900 \uc0ac\ub78c\uc740 \ub05d\uae4c\uc9c0 \ucc59\uaca8\uc694. \uc5b4\ub824\uc6b4 \ub54c \uacc1\uc5d0 \ub0a8\uc544 \uc8fc\ub294 \uc0ac\ub78c\uc73c\ub85c \uae30\uc5b5\ub418\ub294 \ud3b8\uc774\uc5d0\uc694.",
    "\u620a": "\ud55c\ubc88 \ub9e1\uc73c\uba74 \ub05d\uae4c\uc9c0 \uc9c0\ud0a4\ub294 \uc0ac\ub78c\uc774\uc5d0\uc694. \uc11c\ub450\ub974\uc9c0 \uc54a\uace0 \ucc28\uadfc\ucc28\uadfc \uc313\uc544\uc11c, \uc2dc\uac04\uc774 \uc9c0\ub0a0\uc218\ub85d \ubbff\ub294 \uc0ac\ub78c\uc774 \ub298\uc5b4\ub098\uc694.",
    "\u5df1": "\uc54c\ub730\ud558\uac8c \ubaa8\uc73c\uace0 \uaf3c\uaf3c\ud558\uac8c \ucc59\uae30\ub294 \uc19c\uc528\uac00 \uc788\uc5b4\uc694. \ub300\uc2e0 \ub0b4 \ubaab\uc744 \ub9d0\ud558\ub294 \ub370\ub294 \uc11c\ud234\ub7ec \uc190\ud574\ub97c \ubcf4\uace0\ub3c4 \uc6c3\uc5b4\ub118\uae30\uace4 \ud574\uc694.",
    "\u5e9a": "\uac89\uc740 \ucc28\uac00\uc6cc \ubcf4\uc5ec\ub3c4 \uc18d\uc815\uc774 \uae4a\uc5b4\uc694. \uc544\ub2c8\ub2e4 \uc2f6\uc740 \uc77c\uc5d4 \uc120\uc744 \uae0b\uc9c0\ub9cc, \ub0b4 \uc0ac\ub78c \uc77c\uc774\ub77c\uba74 \uc55e\uc7a5\uc11c\uc11c \ub9c9\uc544 \uc918\uc694.",
    "\u8f9b": "\uc790\uae30\ub9cc\uc758 \ucde8\ud5a5\uacfc \uae30\uc900\uc774 \ub610\ub837\ud574\uc694. \ub300\ucda9 \uace0\ub978 \ubb3c\uac74\ubcf4\ub2e4 \uc624\ub798 \uc4f8 \ud558\ub098\ub97c \uace0\ub974\ub294 \uc0ac\ub78c\uc774\uace0, \uc0ac\ub78c\ub3c4 \uadf8\ub807\uac8c \uc0ac\uadc0\uc5b4\uc694.",
    "\u58ec": "\uc18d\uc774 \uae4a\uace0 \uc0dd\uac01\uc774 \uba40\ub9ac \uac00\uc694. \ub0a8\ub4e4\uc774 \uc9c0\uae08\uc744 \ubcfc \ub54c \ub2f9\uc2e0\uc740 \uba87 \uac78\uc74c \ub4a4\ub97c \uba3c\uc800 \ubd10\uc11c, \uacb0\uc815\uc774 \ub2a6\uc5b4 \ubcf4\uc77c \ub54c\uac00 \uc788\uc5b4\uc694.",
    "\u7678": "\uc870\uc6a9\ud788 \ub4e3\ub2e4\uac00 \uaf2d \ud544\uc694\ud55c \ud55c\ub9c8\ub514\ub97c \uac74\ub124\ub294 \uc0ac\ub78c\uc774\uc5d0\uc694. \uadf8 \ud55c\ub9c8\ub514\ub97c \uc624\ub798 \uae30\uc5b5\ud558\ub294 \uc0ac\ub78c\uc774 \uc0dd\uac01\ubcf4\ub2e4 \ub9ce\uc544\uc694."
  };
  var BR_PARA = {
    "\u5b50": "\ubc24\uc5d0 \uc0dd\uac01\uc774 \ub9ce\uc544\uc9c0\ub294 \ud3b8\uc774\uc5d0\uc694. \uba38\ub9ac\uac00 \ube68\ub9ac \ub3cc\uc544\uc11c \ub0a8\ubcf4\ub2e4 \ud55c\ubc1c \uba3c\uc800 \ub2f5\uc744 \ucc3e\uc9c0\ub9cc, \uadf8\ub9cc\ud07c \uac71\uc815\ub3c4 \uc55e\uc11c\uc694.",
    "\u4e11": "\ud55c\ubc88 \ub9e1\uc740 \uc77c\uc740 \ubb35\ubb35\ud788 \ub05d\uae4c\uc9c0 \ud574\ub0b4\uc694. \ub290\ub824 \ubcf4\uc5ec\ub3c4 \ub3cc\uc544\ubcf4\uba74 \uac00\uc7a5 \uba40\ub9ac \uac00 \uc788\ub294 \uc0ac\ub78c\uc774 \ub2f9\uc2e0\uc774\uc5d0\uc694.",
    "\u5bc5": "\ub0a8\uc758 \ub9d0\ub9cc \ub4e3\uace0 \uc6c0\uc9c1\uc774\uc9c4 \uc54a\uc544\uc694. \uc9c1\uc811 \ud655\uc778\ud574\uc57c \ub9c8\uc74c\uc774 \ub193\uc774\uace0, \ub290\ub080 \uac74 \ubc14\ub85c \ub9d0\ub85c \uaebc\ub0b4\ub294 \ud3b8\uc774\uc5d0\uc694. \uadf8\ub798\uc11c '\uc194\uc9c1\ud574\uc11c \uc88b\ub2e4'\ub294 \ub9d0\uacfc '\uc65c \uadf8\ub807\uac8c\uae4c\uc9c0 \ub9d0\ud574' \uc18c\ub9ac\ub97c \uac19\uc774 \ub4e3\uae30\ub3c4 \ud574\uc694.",
    "\u536f": "\uc778\uc0dd\uc758 \ud070 \uac08\ub9bc\uae38\uc740 \uacc4\ud68d\ubcf4\ub2e4 \uc0ac\ub78c\uc744 \ud1b5\ud574 \uc654\uc744 \uac70\uc608\uc694. \uadf8\ub798\uc11c \ub204\uad6c\ub97c \uacc1\uc5d0 \ub450\ub290\ub0d0\uac00 \ub2f9\uc2e0\uc5d0\uac90 \ud2b9\ud788 \uc911\uc694\ud574\uc694.",
    "\u8fb0": "\uafc8\uc774 \ud06c\uace0 \ud488\uc774 \ub113\uc5b4\uc694. \uc5ec\ub7ec \uc77c\uc744 \ud55c\uaebc\ubc88\uc5d0 \ubc8c\uc5ec\ub3c4 \uacb0\uad6d \ud558\ub098\ub85c \ubb36\uc5b4 \ub0b4\ub294 \ud798\uc774 \uc788\uc5b4\uc694.",
    "\u5df3": "\uac89\uc73c\ub860 \ucc28\ubd84\ud574\ub3c4 \uba38\ub9bf\uc18d\uc740 \ub298 \ubc14\ube60\uc694. \ud55c\ubc88 \ubaa9\ud45c\ub97c \uc815\ud558\uba74 \uc870\uc6a9\ud788, \uadf8\ub7ec\ub098 \ub05d\uae4c\uc9c0 \ud30c\uace0\ub4e4\uc5b4\uc694.",
    "\u5348": "\ub9c8\uc74c\uc774 \uc5bc\uad74\uc5d0 \ubc14\ub85c \ub4dc\ub7ec\ub098\ub294 \uc0ac\ub78c\uc774\uc5d0\uc694. \uc88b\uc73c\uba74 \uc88b\ub2e4, \uc2eb\uc73c\uba74 \uc2eb\ub2e4\uac00 \ubd84\uba85\ud574\uc11c \uacc1\uc5d0 \uc788\uc73c\uba74 \uc2dc\uc6d0\ud574\uc694.",
    "\u672a": "\uc815\uc774 \ub9ce\uc544\uc11c \ud55c\ubc88 \ub9fa\uc740 \uc778\uc5f0\uc744 \uc27d\uac8c \ub193\uc9c0 \ubabb\ud574\uc694. \ub0a8\uc758 \uc0ac\uc815\uc744 \ub4e3\ub2e4 \ubcf4\uba74 \uc5b4\ub290\uc0c8 \ub0b4 \uc77c\ucc98\ub7fc \ucc59\uae30\uace0 \uc788\uc5b4\uc694.",
    "\u7533": "\uc190\uc774 \ube60\ub974\uace0 \uc7ac\uc8fc\uac00 \ub9ce\uc544\uc694. \ub9c9\ud78c \uc77c\ub3c4 \uc774\ub9ac\uc800\ub9ac \uad81\ub9ac\ud574\uc11c \uacb0\uad6d \uae38\uc744 \ub0b4\ub294 \uc0ac\ub78c\uc774\uc5d0\uc694.",
    "\u9149": "\ub208\uc55e\uc758 \uc0ac\ub78c\uc5d0 \ub9de\ucdb0 \ub9d0\ud22c\uac00 \ubc14\ub00c\ub294 \uac78 \uc2a4\uc2a4\ub85c\ub3c4 \ubaa8\ub97c \ub54c\uac00 \uc788\uc5b4\uc694. \uadf8\ub9cc\ud07c \ub204\uad6c\uc640\ub3c4 \uae08\ubc29 \ub9d0\uc774 \ud1b5\ud558\uace0, \ucc98\uc74c \ub9cc\ub09c \uc790\ub9ac\ub3c4 \uae08\uc138 \ud3b8\ud558\uac8c \ub9cc\ub4e4\uc5b4\uc694.",
    "\u620c": "\uc758\ub9ac\ub97c \uc9c0\ud0a4\ub294 \uc0ac\ub78c\uc774\uc5d0\uc694. \ub0b4 \uc0ac\ub78c\uc774 \uc5b5\uc6b8\ud55c \uc77c\uc744 \ub2f9\ud558\uba74 \ub0b4 \uc77c\ubcf4\ub2e4 \ub354 \ub9c8\uc74c\uc744 \uc368\uc694.",
    "\u4ea5": "\ub9c8\uc74c\uc774 \ub113\uace0 \uc798 \ubca0\ud478\ub294 \ud3b8\uc774\uc5d0\uc694. \uc5b4\ub514\uc11c\ub4e0 \uc0ac\ub78c\uc774 \ubaa8\uc774\uc9c0\ub9cc, \uc815\uc791 \ud63c\uc790\ub9cc\uc758 \uc2dc\uac04\uc774 \uc788\uc5b4\uc57c \ud798\uc774 \ub2e4\uc2dc \ucc28\uc694."
  };
  var STRENGTH_PARA = {
    "\uc2e0\uac15": ["\ub2e4\ub9cc \ub098\ub97c \ubc1b\uccd0 \uc8fc\ub294 \ud798\uc774 \ub109\ub109\ud55c \ud3b8\uc774\ub77c, \uc5b4\ub290\uc0c8 \ub0b4 \ubc29\uc2dd\ub9cc \uace0\uc9d1\ud558\uace0 \uc788\uc744 \uc218 \uc788\uc5b4\uc694. \uac00\ub054\uc740 \uacc1\uc758 \ub9d0\uc744 \ub05d\uae4c\uc9c0 \ub4e4\uc5b4 \ubcf4\uc138\uc694.",
             "\uc6ec\ub9cc\ud55c \uc77c\uc5d4 \ud63c\uc790\uc11c\ub3c4 \ubc84\ud2f0\ub294 \ud798\uc774 \uc788\uc5b4\uc694. \uadf8\ub798\uc11c \ub0a8\uc5d0\uac8c \uae30\ub300\ub294 \ubc95\uc744 \uc78a\uae30 \uc26c\uc6cc\uc694. \uc791\uc740 \uc77c \ud558\ub098\ub294 \uc77c\ubd80\ub7ec \ub9e1\uaca8 \ubcf4\uc138\uc694.",
             "\ud55c\ubc88 \uc815\ud558\uba74 \ubc00\uace0 \ub098\uac00\ub294 \ud798\uc774 \ucee4\uc694. \uadf8 \ud798\uc774 \ube5b\ub0a0 \ub54c\ub3c4 \ub9ce\uc9c0\ub9cc, \ubc29\ud5a5\uc744 \ud2c0\uc5b4\uc57c \ud560 \ub54c\ub294 \ud55c \ubc15\uc790 \ub2a6\uc744 \uc218 \uc788\uc5b4\uc694."],
    "\uc2e0\uc57d": ["\ub0a8\uc758 \uae30\ub300\uc5d0 \ub9de\ucd94\ub2e4 \uc27d\uac8c \uc9c0\uce58\ub294 \ud3b8\uc774\uc5d0\uc694. \uac70\uc808 \ud55c \ubc88\uc774 \ub098\ub97c \uc9c0\ud0a4\ub294 \ud798\uc774 \ub3fc\uc694. \uc26c\ub294 \uc2dc\uac04\uacfc \ub0b4 \ud3b8\uc778 \uc0ac\ub78c\uc744 \ubbf8\ub9ac \ucc59\uaca8 \ub450\uc138\uc694.",
             "\uacc1\uc5d0 \ub204\uac00 \uc788\ub290\ub0d0\uc5d0 \ub530\ub77c \ud798\uc774 \ud06c\uac8c \ub2ec\ub77c\uc9c0\ub294 \uc0ac\ub78c\uc774\uc5d0\uc694. \ub098\ub97c \ubd81\ub3cb\uc544 \uc8fc\ub294 \uc0ac\ub78c\uc744 \uac00\uae4c\uc774 \ub450\uc138\uc694.",
             "\ub9c8\uc74c\uc774 \uc5ec\ub9b0 \ub9cc\ud07c \ub0a8\uc758 \uc544\ud514\uc744 \uc798 \uc54c\uc544\ubd10\uc694. \ub2e4\ub9cc \ub0a8 \uac71\uc815\uc744 \ub0b4 \uac71\uc815\ubcf4\ub2e4 \uc55e\uc5d0 \ub450\uc9c0 \uc54a\ub294\uc9c0 \uac00\ub054 \uc0b4\ud3b4\ubcf4\uc138\uc694."],
    "\uc911\ud654": ["\uc5b4\ub290 \ud55c\ucabd\uc73c\ub85c \ud06c\uac8c \uae30\uc6b8\uc9c0 \uc54a\uc544 \uc5b4\ub514\uc11c\ub4e0 \uc81c \ubaab\uc744 \ud574\ub0b4\uc694. \uadf8\ub798\uc11c \uc5ec\ub7ff \uc0ac\uc774\uc5d0\uc11c \uc911\uc2ec\uc744 \uc7a1\ub294 \uc790\ub9ac\ub97c \uc790\uc8fc \ub9e1\uac8c \ub3fc\uc694.",
             "\ub204\uad6c\uc640 \uc788\uc5b4\ub3c4 \ud06c\uac8c \ubd80\ub52a\uce58\uc9c0 \uc54a\ub294 \uade0\ud615 \uac10\uac01\uc774 \uc788\uc5b4\uc694. \uadf8\ub798\uc11c \uc911\uac04\uc5d0\uc11c \ub2e4\ub9ac\ub97c \ub193\ub294 \uc5ed\ud560\uc744 \uc790\uc8fc \ub9e1\uac8c \ub3fc\uc694.",
             "\uae09\ud560 \ub54c\uc640 \ub290\uae0b\ud560 \ub54c\ub97c \uc798 \uac00\ub9ac\ub294 \ud3b8\uc774\uc5d0\uc694. \uc57d\uc18d \uc7a5\uc18c\ub4e0 \uc800\ub141 \uba54\ub274\ub4e0, \uc774\ubc88 \uc8fc\uc5d0 \ub0b4\uac00 \uc815\ud560 \uac83 \ud558\ub098\ub97c \uba3c\uc800 \uace8\ub77c \ubcf4\uc138\uc694."]
  };
  var HOUR_PARA = [
    "\ub098\uc774\uac00 \ub4e4\uc218\ub85d \uc0c8\ub85c \uc2dc\uc791\ud558\ub294 \uc77c\uc774 \ub298\uc5b4\ub098\ub294 \ud3b8\uc774\uc5d0\uc694. \ub2a6\uc5c8\ub2e4 \uc2f6\uc744 \ub54c\uac00 \ub2f9\uc2e0\uc5d0\uac90 \uc2dc\uc791\ud558\uae30 \uc88b\uc740 \ub54c\uc608\uc694.",
    "\ub098\uc774\uac00 \ub4e4\uc218\ub85d \uc774\ub984\uc774 \uc54c\ub824\uc9c0\uace0 \ucc3e\ub294 \uc0ac\ub78c\uc774 \ub9ce\uc544\uc9c0\ub294 \ud3b8\uc774\uc5d0\uc694.",
    "\ub098\uc774\uac00 \ub4e4\uc218\ub85d \uc313\uc544 \ub454 \uac83\uc774 \uc5f4\ub9e4\ub85c \ub3cc\uc544\uc624\ub294 \ud3b8\uc774\uc5d0\uc694. \uc9c0\uae08 \uc544\ub07c\ub294 \uc2b5\uad00\uc774 \ub098\uc911\uc5d0 \ud070 \ud798\uc774 \ub3fc\uc694.",
    "\ub098\uc774\uac00 \ub4e4\uc218\ub85d \ub9c8\uc74c\uc774 \uae4a\uc5b4\uc9c0\uace0, \uc870\uc6a9\ud788 \ucc3e\uc544\uc640 \ubb3b\ub294 \uc0ac\ub78c\uc774 \ub9ce\uc544\uc9c0\ub294 \ud3b8\uc774\uc5d0\uc694."
  ];
  var PEOPLE = {
    "\u5b50": "\ub9d0 \uc5c6\uc774\ub3c4 \ub0b4 \uac71\uc815\uc744 \uc54c\uc544\uc8fc\ub294 \uc0ac\ub78c \uacc1\uc5d0\uc11c \uac00\uc7a5 \ud3b8\uc548\ud574\uc694.",
    "\u4e11": "\uc7ac\ucd09\ud558\uc9c0 \uc54a\uace0 \uae30\ub2e4\ub824 \uc8fc\ub294 \uc0ac\ub78c \uacc1\uc5d0\uc11c \uac00\uc7a5 \ud3b8\uc548\ud574\uc694.",
    "\u5bc5": "\ucc28\ubd84\ud558\uace0 \uc0ac\ub824 \uae4a\uc740 \uc0ac\ub78c \uacc1\uc5d0\uc11c \uac00\uc7a5 \ud3b8\uc548\ud574\uc694.",
    "\u536f": "\ub0b4 \uacf5\uac04\uacfc \uc18d\ub3c4\ub97c \uc9c0\ucf1c \uc8fc\ub294 \uc0ac\ub78c \uacc1\uc5d0\uc11c \uac00\uc7a5 \ud3b8\uc548\ud574\uc694.",
    "\u8fb0": "\ub0b4 \ud070 \uafc8\uc744 \uc6c3\uc5b4\ub118\uae30\uc9c0 \uc54a\uace0 \ub4e4\uc5b4 \uc8fc\ub294 \uc0ac\ub78c \uacc1\uc5d0\uc11c \uac00\uc7a5 \ud3b8\uc548\ud574\uc694.",
    "\u5df3": "\uc57d\uc18d\uc744 \uaf2d \uc9c0\ud0a4\ub294 \uc0ac\ub78c \uacc1\uc5d0\uc11c \uac00\uc7a5 \ud3b8\uc548\ud574\uc694.",
    "\u5348": "\uc194\uc9c1\ud558\uac8c \ub9c8\uc74c\uc744 \ub9d0\ud574 \uc8fc\ub294 \uc0ac\ub78c \uacc1\uc5d0\uc11c \uac00\uc7a5 \ud3b8\uc548\ud574\uc694.",
    "\u672a": "\ubc1b\uc740 \ub9cc\ud07c \ub9c8\uc74c\uc744 \ub3cc\ub824\uc8fc\ub294 \uc0ac\ub78c \uacc1\uc5d0\uc11c \uac00\uc7a5 \ud3b8\uc548\ud574\uc694.",
    "\u7533": "\uc0c8\ub85c\uc6b4 \uac78 \uac19\uc774 \ud574 \ubcf4\uc790\uace0 \ud558\ub294 \uc0ac\ub78c \uacc1\uc5d0\uc11c \uac00\uc7a5 \ud3b8\uc548\ud574\uc694.",
    "\u9149": "\ub9d0\ud55c \ub300\ub85c \ud589\ub3d9\ud558\ub294 \uc0ac\ub78c\uc774 \ub2f9\uc2e0 \uacc1\uc5d0 \uc624\ub798 \ub0a8\ub294 \uc0ac\ub78c\uc774\uc5d0\uc694.",
    "\u620c": "\ud55c\ubc88 \ud55c \ub9d0\uc744 \ubc14\uafb8\uc9c0 \uc54a\ub294 \uc0ac\ub78c \uacc1\uc5d0\uc11c \uac00\uc7a5 \ud3b8\uc548\ud574\uc694.",
    "\u4ea5": "\ud63c\uc790 \uc788\uc744 \uc2dc\uac04\uc744 \uc774\ud574\ud574 \uc8fc\ub294 \uc0ac\ub78c \uacc1\uc5d0\uc11c \uac00\uc7a5 \ud3b8\uc548\ud574\uc694."
  };
  var YEAR_STEM = ["\ub098\uc640 \ub2ee\uc740 \uc0ac\ub78c\uc774 \uacc1\uc5d0 \ub298\uace0", "\uc190\uc7ac\uc8fc\uc640 \ub9d0\uc19c\uc528\uac00 \ub4dc\ub7ec\ub098\uae30 \uc27d\uace0", "\ub3c8\uacfc \uc77c\uc774 \uc190\uc5d0 \uc7a1\ud788\uae30 \uc27d\uace0", "\ub9e1\ub294 \uc77c\uacfc \ucc45\uc784\uc774 \ucee4\uc9c0\uae30 \uc27d\uace0", "\ubc30\uc6b0\uace0 \ub3c4\uc6c0 \ubc1b\uc744 \uc77c\uc774 \ub298\uace0"];
  var YEAR_BR = ["\ub0b4 \ud3b8\uc774 \ub418\uc5b4 \uc904 \uc0ac\ub78c\uc774 \ubaa8\uc774\ub294 \ud574\uc608\uc694.", "\ud558\uace0 \uc2f6\uc740 \ub9d0\uacfc \ud574 \ubcf4\uace0 \uc2f6\uc740 \uc77c\uc774 \ub9ce\uc544\uc9c0\ub294 \ud574\uc608\uc694.", "\ud558\ub358 \uc77c\uc5d0\uc11c \ub208\uc5d0 \ubcf4\uc774\ub294 \uacb0\uacfc\uac00 \ub098\uc624\uae30 \uc26c\uc6b4 \ud574\uc608\uc694.", "\uc790\ub9ac\uc640 \uc774\ub984\uc774 \ud55c \ub2e8\uacc4 \uc62c\ub77c\uac00\uae30 \uc26c\uc6b4 \ud574\uc608\uc694.", "\uc11c\ub958\u00b7\uc790\uaca9\u00b7\uc9d1 \ubb38\uc81c\ucc98\ub7fc \ubc14\ud0d5\uc744 \ub2e4\uc9c0\uae30 \uc88b\uc740 \ud574\uc608\uc694."];
  var MONEY = {
    "2a": "\ub73b\ubc16\uc758 \ub3c8\uc774 \ub4e4\uc5b4\uc624\uace0 \ub098\uac00\uae30 \uc26c\uc6b4 \ud574\ub77c, \ub4e4\uc5b4\uc628 \ub3c8\uc740 \ubc14\ub85c \uc4f0\uc9c0 \ub9d0\uace0 \ud55c \ub2ec \ubb35\ud600 \ub450\uc138\uc694.",
    "2b": "\uc190\uc5d0 \uc950\ub294 \ub3c8\uc774 \ucee4\uc9c0\uae30 \uc26c\uc6b4 \ud750\ub984\uc774\ub77c, \uc4f0\uae30 \uc804\uc5d0 3\ubd84\uc758 1\uc740 \ub530\ub85c \ub5bc\uc5b4 \ub450\uc138\uc694.",
    "0": "\ud568\uaed8 \ubc84\ub294 \uc0ac\ub78c\uc774 \ub298\uc5b4\ub098\ub294 \ud574\ub77c, \ub3c8\uc744 \ub098\ub220 \uc4f0\ub294 \uc77c(\ube4c\ub824\uc8fc\uae30\u00b7\uac19\uc774 \ud22c\uc790)\uc740 \uae00\ub85c \ub0a8\uaca8 \ub450\uc138\uc694. \uc5ed\ud560\uc774 \ubd84\uba85\ud55c \uc790\ub9ac\uc5d0\uc11c \ub354 \ud798\uc774 \ub098\uc694.",
    "3": "\uc77c\uc5d0\uc11c \ub9e1\ub294 \ubaab\uc774 \ucee4\uc9c0\ub294 \ud574\ub77c, \ubc1b\ub294 \ub9cc\ud07c\uc758 \uc77c\uc778\uc9c0 \ud55c \ubc88 \ub530\uc838 \ubcf4\uace0 \ub9e1\uc73c\uc138\uc694. \uc2b9\uc9c4\u00b7\uc774\uc9c1 \uc774\uc57c\uae30\ub97c \uaebc\ub0b4 \ubcf4\uae30 \uc88b\uc544\uc694.",
    "1": "\uc7ac\uc8fc\uac00 \ub3c8\uc774 \ub418\uae30 \uc26c\uc6b4 \ud574\ub77c, \uc791\uac8c\ub77c\ub3c4 \ub0b4 \uc774\ub984\uc73c\ub85c \ud574 \ubcf4\ub294 \uc77c\uc744 \ud558\ub098 \uc2dc\uc791\ud574 \ubcf4\uc138\uc694.",
    "4": "\ub2f9\uc7a5 \ubc84\ub294 \ub3c8\ubcf4\ub2e4 \ubc30\uc6b0\uace0 \uc900\ube44\ud558\ub294 \ub370 \uc4f0\ub294 \ub3c8\uc774 \ub098\uc911\uc5d0 \ub3cc\uc544\uc624\ub294 \ud574\uc608\uc694. \uc790\uaca9\u00b7\uacf5\ubd80\uc5d0 \uc4f0\ub294 \ub3c8\uc740 \uc544\ub07c\uc9c0 \ub9c8\uc138\uc694."
  };
  var BR_PARA_V = [{
    "\u5b50": "\ud558\ub8e8\ub97c \uc2dc\uc791\ud558\uae30 \uc804\uc5d0 \ud560 \uc77c\uc758 \ud070 \uc904\uae30\ub97c \uba3c\uc800 \uadf8\ub824 \ub450\ub294 \ud3b8\uc774\uc5d0\uc694. \uadf8\ub798\uc11c \uac11\uc790\uae30 \ubc14\ub00c\ub294 \uc77c\uc5d0\ub3c4 \ub35c \ud754\ub4e4\ub824\uc694.",
    "\u4e11": "\uc790\ub9ac\ub97c \uc7a1\uc744 \ub54c\uae4c\uc9c0\ub294 \uc2e0\uc911\ud558\uc9c0\ub9cc, \ud55c\ubc88 \uc790\ub9ac \uc7a1\uc73c\uba74 \uc8fc\ubcc0\uae4c\uc9c0 \ud568\uaed8 \ud0a4\uc6cc \ub0b4\ub294 \uc0ac\ub78c\uc774\uc5d0\uc694.",
    "\u5bc5": "\uc0c8\ub85c \uc2dc\uc791\ud558\ub294 \uc77c \uc55e\uc5d0\uc11c \uac00\uc7a5 \ud798\uc774 \ub098\uc694. \uc9c1\uc811 \ud574 \ubd10\uc57c \ub9c8\uc74c\uc774 \ub193\uc774\ub294 \ud3b8\uc774\ub77c, \uba3c\uc800 \uc190\uc744 \ub4e4\uace4 \ud574\uc694.",
    "\u536f": "\uc0ac\ub78c\uacfc \ud568\uaed8\ud560 \ub54c \ub354 \uba40\ub9ac \uac00\ub294 \uc0ac\ub78c\uc774\uc5d0\uc694. \uae30\ub300\uae30\ubcf4\ub2e4 \ub098\ub780\ud788 \uac77\ub294 \ucabd\uc744 \uc88b\uc544\ud574\uc694.",
    "\u8fb0": "\uad00\uc2ec \uac00\ub294 \uacf3\uc774 \ub9ce\uc544 \uc5ec\ub7ec \uc77c\uc5d0 \uc190\uc744 \ub300\uc694. \uadf8\uc911 \uc624\ub798 \ubd99\ub4e0 \ud558\ub098\uac00 \uacb0\uad6d \ub2f9\uc2e0 \uc774\ub984\uc774 \ub3fc\uc694.",
    "\u5df3": "\ubc30\uc6b0\uace0 \uc2f6\uc740 \uac8c \uc0dd\uae30\uba74 \uae08\uc138 \ub0b4 \uc7ac\uc8fc\ub85c \ud480\uc5b4\ub0b4\uc694. \uc190\ub05d\uc5d0\uc11c \ub098\uc628 \uacb0\uacfc\ub85c \uc0ac\ub78c\ub4e4\uc744 \ub180\ub77c\uac8c \ud558\uace4 \ud574\uc694.",
    "\u5348": "\ud558\uace0 \uc2f6\uc740 \uc77c\uc774 \uc0dd\uae30\uba74 \ub9dd\uc124\uc784 \uc5c6\uc774 \ub6f0\uc5b4\ub4dc\ub294 \ud3b8\uc774\uc5d0\uc694. \uadf8 \ud798\uc73c\ub85c \uc77c\uc744 \uc5f4\uace0, \uc26c\ub294 \ub54c\uae4c\uc9c0 \ucc59\uae30\uba74 \ub354 \uba40\ub9ac \uac00\uc694.",
    "\u672a": "\uac00\uafb8\ub294 \uc77c\uc5d0 \uc7ac\uc8fc\uac00 \uc788\uc5b4\uc694. \ud654\ubd84 \ud558\ub098, \ubaa8\uc784 \ud558\ub098\ub3c4 \ub2f9\uc2e0 \uc190\uc744 \uac70\uce58\uba74 \uc624\ub798 \uac00\uc694.",
    "\u7533": "\ub204\uac00 \ub9d0\ub824\ub3c4 \uc633\ub2e4\uace0 \ubbff\ub294 \ucabd\uc73c\ub85c \uace7\uac8c \uac00\uc694. \ubd80\ub52a\ud600 \ubcf8 \ub4a4\uc5d0 \ub354 \ub2e8\ub2e8\ud574\uc9c0\ub294 \uc0ac\ub78c\uc774\uc5d0\uc694.",
    "\u9149": "\ub2e4\ub4ec\uc5b4\uc9c8\uc218\ub85d \ube5b\ub098\ub294 \uc0ac\ub78c\uc774\uc5d0\uc694. \uc4f4\uc18c\ub9ac\ub97c \ubc1b\uc544 \ub0b8 \ub9cc\ud07c \uc2e4\ub825\uc774 \ub298\uc5b4\uc694.",
    "\u620c": "\ud568\uaed8 \uc2ec\uc740 \uac83\uc744 \uc624\ub798 \ub3cc\ubcf4\ub294 \uc0ac\ub78c\uc774\uc5d0\uc694. \uc2dc\uc791\ud55c \uc77c\uacfc \ub9fa\uc740 \uc0ac\ub78c\uc744 \uc27d\uac8c \ub0b4\ub824\ub193\uc9c0 \uc54a\uc544\uc694.",
    "\u4ea5": "\ubc1b\uc740 \ub3c4\uc6c0\uc744 \uc624\ub798 \uae30\uc5b5\ud558\uace0 \uaf2d \uac1a\uc73c\ub824 \ud574\uc694. \uadf8\ub798\uc11c \ub2f9\uc2e0 \uacc1\uc5d4 \uc11c\ub85c \ub3d5\ub294 \uc0ac\ub78c\uc774 \ubaa8\uc5ec\uc694."
  }, null, {
    "\u5b50": "\ud560 \uc77c\uc744 \uba38\ub9bf\uc18d\uc5d0 \uba3c\uc800 \uc904 \uc138\uc6cc \ub450\ub294 \ud3b8\uc774\uc5d0\uc694. \ucc28\ub840\uac00 \uc7a1\ud600\uc57c \ub9c8\uc74c\uc774 \ub193\uc774\uace0, \uadf8\ub798\uc11c \ub0a8\ubcf4\ub2e4 \uba3c\uc800 \uc900\ube44\ub97c \ub05d\ub0b4\uc694.",
    "\u4e11": "\ub9d0\ubcf4\ub2e4 \uc313\uc544 \ub454 \uacb0\uacfc\ub85c \ubcf4\uc5ec \uc8fc\ub294 \uc0ac\ub78c\uc774\uc5d0\uc694. \uc2dc\uac04\uc774 \uac78\ub824\ub3c4 \ud55c \ubc88 \ub9cc\ub4e0 \uac74 \uc624\ub798 \uac00\uc694.",
    "\u5bc5": "\uc0c8 \uc77c \uc55e\uc5d0\uc11c \ucc45\uc784\uc9c8 \uc218 \uc788\ub294 \ubc94\uc704\ubd80\ud130 \uac00\ub2a0\ud558\ub294 \ud3b8\uc774\uc5d0\uc694. \uadf8\ub798\ub3c4 \ub9e1\uae30\ub85c \ud558\uba74 \ub05d\uae4c\uc9c0 \uc9c0\ucf1c\uc694.",
    "\u536f": "\ud63c\uc790 \ud558\ub294 \uc77c\ubcf4\ub2e4 \uc0ac\ub78c\uacfc \uc5ee\uc778 \uc77c\uc5d0\uc11c \ub354 \uc798 \ud480\ub9ac\ub294 \ud3b8\uc774\uc5d0\uc694. \uc88b\uc740 \uc0ac\ub78c \ud558\ub098\uac00 \ub2f9\uc2e0 \uc77c\uc758 \ud06c\uae30\ub97c \ubc14\uafd4\uc694.",
    "\u8fb0": "\uc0b4\ub9bc\uc774\ub4e0 \uc77c\uc774\ub4e0 \uacf3\uac04\uc744 \ucc44\uc6b0\ub294 \ub370 \uc7ac\uc8fc\uac00 \uc788\uc5b4\uc694. \ubaa8\uc544 \ub454 \uac83\uc774 \uc313\uc77c\uc218\ub85d \ub9c8\uc74c\ub3c4 \ub4e0\ub4e0\ud574\uc838\uc694.",
    "\u5df3": "\ubaa9\ud45c\ub97c \uc815\ud558\uba74 \uc21c\uc11c\ubd80\ud130 \uc138\uc6b0\ub294 \uc0ac\ub78c\uc774\uc5d0\uc694. \ud574\uc57c \ud560 \uc77c\uc744 \ud558\ub098\uc529 \uc9c0\uc6cc \uac08 \ub54c \ub9c8\uc74c\uc774 \uac00\uc7a5 \ud3b8\ud574\uc694.",
    "\u5348": "\ud3c9\uc18c\uc5d4 \ucc28\ubd84\ud574\ub3c4 \uc544\ub2c8\ub2e4 \uc2f6\uc740 \uc77c \uc55e\uc5d0\uc120 \ubaa9\uc18c\ub9ac\uac00 \ub610\ub837\ud574\uc838\uc694. \uadf8\ub798\uc11c '\uc870\uc6a9\ud55c \uc904 \uc54c\uc558\ub294\ub370 \ud560 \ub9d0\uc740 \ud558\ub294 \uc0ac\ub78c'\uc73c\ub85c \uae30\uc5b5\ub3fc\uc694.",
    "\u672a": "\ud55c\ubc88 \ub9e1\uc740 \uc0ac\ub78c\uacfc \uc77c\uc740 \ub05d\uae4c\uc9c0 \ucc59\uaca8\uc694. \ub0a8\uc758 \uc9d0\uae4c\uc9c0 \ub4e4\uc5b4 \uc8fc\ub2e4 \ub0b4 \ubaab\uc774 \ub2a6\uc5b4\uc9c8 \ub54c\uac00 \uc788\uc5b4\uc694.",
    "\u7533": "\uc77c\uc744 \ube60\ub974\uace0 \uae54\ub054\ud558\uac8c \ub05d\ub0b4\ub294 \uc190\uc744 \uac00\uc84c\uc5b4\uc694. \uac19\uc740 \uc77c\ub3c4 \ub2f9\uc2e0\uc774 \ud558\uba74 \uc2dc\uac04\uc774 \uc904\uc5b4\ub4e4\uc5b4\uc694.",
    "\u9149": "\uc790\ub9ac\uc5d0 \ub9de\ub294 \ub9d0\uc744 \uace0\ub974\ub294 \ub370 \ub2a5\ud574\uc694. \ucc98\uc74c \ub9cc\ub09c \uc0ac\ub78c\uacfc\ub3c4 \uc120\uc744 \uc9c0\ud0a4\uba70 \uae08\ubc29 \uac00\uae4c\uc6cc\uc838\uc694.",
    "\u620c": "\uc57d\uc18d\uacfc \uc758\ub9ac\ub97c \ubb34\uc5c7\ubcf4\ub2e4 \ubb34\uac81\uac8c \uc5ec\uaca8\uc694. \ud55c\ubc88 \ub0b4 \ud3b8\uc774\uba74 \uc190\ud574\ub97c \ubcf4\ub354\ub77c\ub3c4 \uacc1\uc744 \uc9c0\ucf1c\uc694.",
    "\u4ea5": "\ubca0\ud480 \ub54c\ub3c4 \uc148\uc774 \ubd84\uba85\ud574\uc11c \ubc1b\ub294 \uc0ac\ub78c\uc774 \ubd80\ub2f4\uc744 \ub35c \ub290\uaef4\uc694. \uadf8\ub798\uc11c \ub2f9\uc2e0 \uacc1\uc5d4 \uc624\ub798 \uac00\ub294 \uc0ac\ub78c\uc774 \ub9ce\uc544\uc694."
  }, {
    "\u5b50": "\uba38\ub9bf\uc18d\uc73c\ub85c \uc633\uace0 \uadf8\ub984\uc744 \uba3c\uc800 \uac00\ub974\uace0 \uc6c0\uc9c1\uc5ec\uc694. \ud310\ub2e8\uc774 \ube60\ub978 \ub9cc\ud07c \ubc24\uc5d0 \ub2e4\uc2dc \uacf1\uc539\ub294 \ub0a0\ub3c4 \uc788\uc5b4\uc694.",
    "\u4e11": "\ub9e1\uc740 \uc77c\uc744 \uad70\ub354\ub354\uae30 \uc5c6\uc774 \ud574\ub0b4\ub294 \uc0ac\ub78c\uc774\uc5d0\uc694. \ub9d0\ubcf4\ub2e4 \ub9c8\ubb34\ub9ac\ub85c \ubbff\uc74c\uc744 \uc5bb\uc5b4\uc694.",
    "\u5bc5": "\uc544\ub2c8\ub2e4 \uc2f6\uc73c\uba74 \ucc98\uc74c\ubd80\ud130 \uc120\uc744 \uae0b\ub294 \ud3b8\uc774\uc5d0\uc694. \ub300\uc2e0 \ud558\uae30\ub85c \ud55c \uc77c\uc740 \ub9dd\uc124\uc784 \uc5c6\uc774 \ubc00\uace0 \uac00\uc694.",
    "\u536f": "\ub9c8\uc74c\uc744 \uc5ec\ub294 \uc0ac\ub78c\uc774 \ub9ce\uc9c0 \uc54a\uc740 \ub300\uc2e0, \ud55c\ubc88 \uc0ac\uadc4 \uc0ac\ub78c\uacfc\ub294 \uc624\ub798 \uac00\uc694. \uadf8 \uba87 \uc0ac\ub78c\uc5d0\uac8c \ubc1b\uc740 \ud798\uc774 \ucee4\uc694.",
    "\u8fb0": "\uc5ec\ub7ff\uc774 \ud754\ub4e4\ub9b4 \ub54c \uae30\uc900\uc744 \uc138\uc6b0\ub294 \uc5ed\ud560\uc774 \ub2f9\uc2e0\uc5d0\uac8c \ub3cc\uc544\uc640\uc694. \ub9d0\ubcf4\ub2e4 \uc815\ub9ac\ub41c \uc21c\uc11c\ub85c \uc0ac\ub78c\uc744 \uc6c0\uc9c1\uc5ec\uc694.",
    "\u5df3": "\ucc45\uc784\uc774 \ubb34\uac70\uc6b4 \uc790\ub9ac\uc5d0\uc11c \uc624\ud788\ub824 \ucc28\ubd84\ud574\uc9c0\ub294 \uc0ac\ub78c\uc774\uc5d0\uc694. \uc555\ubc15\uc774 \ud074 \ub54c \uae30\uc900\uc774 \ub354 \ub610\ub837\ud574\uc838\uc694.",
    "\u5348": "\ud560 \ub9d0\uc740 \uc9e7\uace0 \ubd84\uba85\ud558\uac8c \ud558\ub294 \ud3b8\uc774\uc5d0\uc694. \uac89\uc740 \ucc28\uac00\uc6cc \ubcf4\uc5ec\ub3c4 \ub9c8\uc74c\uc744 \uc815\ud55c \uc77c\uc5d4 \ub728\uac81\uac8c \ub9e4\ub2ec\ub824\uc694.",
    "\u672a": "\uaf3c\uaf3c\ud558\uac8c \ub530\uc838 \ubcf4\uace0 \ud55c\ubc88 \uc815\ud558\uba74 \uc624\ub798 \uc9c0\ucf1c\uc694. \ub0a8\uc758 \uc0ac\uc815\ub3c4 \uadf8\ub0e5 \ub118\uae30\uc9c0 \ubabb\ud574 \ucc59\uae30\uac8c \ub3fc\uc694.",
    "\u7533": "\ud310\ub2e8\uc774 \ube60\ub974\uace0 \uae54\ub054\ud574\uc694. \uc77c\uc774 \uc5c9\ud0a4\uba74 \uad70\ub354\ub354\uae30\ubd80\ud130 \ub35c\uc5b4 \ub0b4\uace0 \ub2e4\uc2dc \uc2dc\uc791\ud574\uc694.",
    "\u9149": "\uae30\uc900\uc774 \ub610\ub837\ud574\uc11c \ub300\ucda9 \ub118\uc5b4\uac00\ub294 \uac78 \ubabb \uacac\ub38c\uc694. \uadf8\ub9cc\ud07c \ub9e1\uc740 \uc77c\uc758 \ub05d\uc774 \ub298 \uae54\ub054\ud574\uc694.",
    "\u620c": "\uacf5\uacfc \uc0ac\ub97c \ub610\ub837\ud558\uac8c \ub098\ub220\uc694. \uadf8\ub798\uc11c \uc77c\ub85c \ub9cc\ub09c \uc0ac\ub78c\ub3c4 \ub2f9\uc2e0\uc744 \uacf5\uc815\ud55c \uc0ac\ub78c\uc73c\ub85c \uae30\uc5b5\ud574\uc694.",
    "\u4ea5": "\uac89\uc740 \ub2e8\ub2e8\ud574\ub3c4 \uc18d\uc740 \uc5ec\ub9b0 \ud3b8\uc774\uc5d0\uc694. \uc11c\uc6b4\ud55c \uc77c\uc740 \ub9d0\ub85c \uaebc\ub0b4\uc57c \uc624\ub798 \ub0a8\uc9c0 \uc54a\uc544\uc694."
  }, {
    "\u5b50": "\uc870\uc6a9\ud55c \ubc24\uc5d0 \uc0dd\uac01\uc774 \uac00\uc7a5 \ub610\ub837\ud574\uc9c0\ub294 \ud3b8\uc774\uc5d0\uc694. \ub0a8\ub4e4\uc774 \uc7a0\ub4e0 \uc0ac\uc774 \ub2f5\uc744 \ucc3e\uc544 \ub450\uc9c0\ub9cc, \uadf8\ub9cc\ud07c \uc7a0\uc774 \ub2a6\uc5b4\uc9c0\ub294 \ub0a0\ub3c4 \ub9ce\uc544\uc694.",
    "\u4e11": "\uc18d\ub3c4\ub294 \ub290\ub824\ub3c4 \uc27d\uac8c \uc9c0\uce58\uc9c0 \uc54a\uc544\uc694. \ub0a8\ub4e4\uc774 \uadf8\ub9cc\ub458 \ub54c\ucbe4 \ub2f9\uc2e0\uc740 \uc544\uc9c1 \uac77\uace0 \uc788\uc5b4\uc694.",
    "\u5bc5": "\uc18d\uc73c\ub85c\ub294 \uc774\ubbf8 \ub2e4\uc74c \uc77c\uc744 \uadf8\ub9ac\uace0 \uc788\ub294 \uc0ac\ub78c\uc774\uc5d0\uc694. \uac89\uc73c\ub85c \uaebc\ub0b4\ub294 \uac74 \ub9c8\uc74c\uc774 \ub2e4 \uc815\ud574\uc9c4 \ub4a4\uc608\uc694.",
    "\u536f": "\uac00\uae4c\uc6b4 \uc0ac\ub78c \uba87\uc5d0\uac8c\ub9cc \uc18d\uc744 \uc5ec\ub294 \ud3b8\uc774\uc5d0\uc694. \uadf8 \ub300\uc2e0 \uadf8 \uc0ac\ub78c\ub4e4 \uc55e\uc5d0\uc120 \ub204\uad6c\ubcf4\ub2e4 \uc194\uc9c1\ud574\uc694.",
    "\u8fb0": "\ub9c8\uc74c\uc18d \uacc4\ud68d\uc774 \ud06c\uace0 \uae30\uc138\ub3c4 \uc788\uc5b4\uc694. \ub54c\uac00 \uc654\ub2e4 \uc2f6\uc73c\uba74 \ud55c \ubc88\uc5d0 \ud3bc\uccd0 \ubcf4\uc774\ub294 \uc0ac\ub78c\uc774\uc5d0\uc694.",
    "\u5df3": "\ub0a8\uc758 \ub9d0 \uc18d \uc228\uc740 \ub73b\uc744 \ube68\ub9ac \uc54c\uc544\ucc44\uc694. \uadf8\ub798\uc11c \uaf2d \ud544\uc694\ud55c \uc21c\uac04\uc5d0 \ud55c\ub9c8\ub514\ub85c \ubd84\uc704\uae30\ub97c \ubc14\uafd4\uc694.",
    "\u5348": "\uac89\uc740 \ub2f4\ub2f4\ud574\ub3c4 \uc18d\uc740 \uc0dd\uac01\ubcf4\ub2e4 \ub728\uac70\uc6b4 \uc0ac\ub78c\uc774\uc5d0\uc694. \ub9c8\uc74c\uc774 \uc6c0\uc9c1\uc774\uba74 \uc870\uc6a9\ud788, \uadf8\ub7ec\ub098 \ub05d\uae4c\uc9c0 \ubc00\uace0 \uac00\uc694.",
    "\u672a": "\uc815\uc774 \uae4a\uc5b4\ub3c4 \uac89\uc73c\ub85c\ub294 \uc798 \ud2f0 \ub0b4\uc9c0 \uc54a\uc544\uc694. \uc624\ub798 \ubcf8 \uc0ac\ub78c\ub9cc \ub2f9\uc2e0\uc774 \uc5bc\ub9c8\ub098 \ucc59\uae30\ub294\uc9c0 \uc54c\uc544\uc694.",
    "\u7533": "\ub9c9\ud78c \uc77c \uc55e\uc5d0\uc11c \ub0a8\ub4e4\uc774 \uc548 \ubcf4\ub294 \uc606\uae38\uc744 \uba3c\uc800 \ucc3e\uc544\ub0b4\uc694. \uc0dd\uac01\uc774 \ube68\ub77c \ub9d0\uc774 \ubbf8\ucc98 \ub530\ub77c\uac00\uc9c0 \ubabb\ud560 \ub54c\ub3c4 \uc788\uc5b4\uc694.",
    "\u9149": "\ucc98\uc74c \ub9cc\ub09c \uc790\ub9ac\uc5d0\uc11c\ub294 \ud55c \ubc1c \ubb3c\ub7ec\uc11c\uc11c \uc0ac\ub78c\uc744 \uba3c\uc800 \uc0b4\ud3b4\uc694. \ub9c8\uc74c\uc744 \uc815\ud55c \ub4a4\uc5d4 \uc624\ub798 \uacc1\uc5d0 \ub450\ub294 \ud3b8\uc774\uc5d0\uc694.",
    "\u620c": "\ub9d0\uc5c6\uc774 \ub0b4 \uc0ac\ub78c\uc744 \uc9c0\ud0a4\ub294 \ud3b8\uc774\uc5d0\uc694. \uc5b5\uc6b8\ud55c \uc77c\uc744 \ubcf4\uba74 \uac89\uc73c\ub860 \uc870\uc6a9\ud574\ub3c4 \uc624\ub798 \ub9c8\uc74c\uc5d0 \ub46c\uc694.",
    "\u4ea5": "\ub113\uac8c \ud488\uc5b4 \uc8fc\uc9c0\ub9cc \ud63c\uc790 \uc788\ub294 \uc2dc\uac04\uc774 \uaf2d \uc788\uc5b4\uc57c \ud574\uc694. \uadf8 \uc2dc\uac04\uc774 \uc788\uc5b4\uc57c \ub2e4\uc2dc \uc0ac\ub78c \uacc1\uc73c\ub85c \ub3cc\uc544\uac08 \ud798\uc774 \ub098\uc694."
  }];
  var PEOPLE_V = [{
    "\u5b50": "\uc0c8 \uacc4\ud68d\uc744 \uac19\uc774 \uadf8\ub824 \uc8fc\ub294 \uc0ac\ub78c \uacc1\uc5d0\uc11c \ud798\uc774 \ub098\uc694.",
    "\u4e11": "\ucc9c\ucc9c\ud788 \uc790\ub77c\ub294 \uac78 \uae30\ub2e4\ub824 \uc8fc\ub294 \uc0ac\ub78c \uacc1\uc5d0\uc11c \uac00\uc7a5 \ud3b8\uc548\ud574\uc694.",
    "\u5bc5": "\uba3c\uc800 \ud574 \ubcf4\ub77c\uace0 \ub4f1\uc744 \ubc00\uc5b4 \uc8fc\ub294 \uc0ac\ub78c \uacc1\uc5d0\uc11c \ud798\uc774 \ub098\uc694.",
    "\u536f": "\ud568\uaed8 \ubc30\uc6b0\uba70 \uc790\ub77c\ub294 \uc0ac\ub78c \uacc1\uc5d0\uc11c \uac00\uc7a5 \ud3b8\uc548\ud574\uc694.",
    "\u8fb0": "\ub0b4\uac00 \ubc8c\uc778 \uc77c\uc744 \ud568\uaed8 \ub05d\uae4c\uc9c0 \ucc59\uaca8 \uc8fc\ub294 \uc0ac\ub78c \uacc1\uc5d0\uc11c \ud798\uc774 \ub098\uc694.",
    "\u5df3": "\ubc30\uc6b4 \uac83\uc744 \ub098\ub20c \uc218 \uc788\ub294 \uc0ac\ub78c \uacc1\uc5d0\uc11c \uac00\uc7a5 \uc990\uac70\uc6cc\uc694.",
    "\u5348": "\ub0b4 \uc18d\ub3c4\ub97c \uc874\uc911\ud558\uba74\uc11c \uc26c\uc790\uace0 \ub9d0\ud574 \uc8fc\ub294 \uc0ac\ub78c \uacc1\uc5d0\uc11c \uac00\uc7a5 \ud3b8\uc548\ud574\uc694.",
    "\u672a": "\uc624\ub798 \uc54c\uace0 \uc9c0\ub0b8 \uc0ac\ub78c \uacc1\uc5d0\uc11c \uac00\uc7a5 \ud3b8\uc548\ud574\uc694.",
    "\u7533": "\ubd80\ub52a\uccd0\ub3c4 \ub4a4\ub05d \uc5c6\ub294 \uc0ac\ub78c \uacc1\uc5d0\uc11c \uac00\uc7a5 \ud3b8\uc548\ud574\uc694.",
    "\u9149": "\uc88b\uc740 \uc810\uc740 \uc88b\ub2e4\uace0, \uc544\uc26c\uc6b4 \uc810\uc740 \uc544\uc27d\ub2e4\uace0 \ub9d0\ud574 \uc8fc\ub294 \uc0ac\ub78c \uacc1\uc5d0\uc11c \uc624\ub798 \uac00\uc694.",
    "\u620c": "\uc0c8\ub85c \uc2dc\uc791\ud55c \uc77c\uc744 \uac19\uc774 \uae30\ubed0\ud574 \uc8fc\ub294 \uc0ac\ub78c \uacc1\uc5d0\uc11c \ud798\uc774 \ub098\uc694.",
    "\u4ea5": "\uac19\uc774 \ubc30\uc6b0\ub7ec \ub2e4\ub2d0 \uc218 \uc788\ub294 \uc0ac\ub78c \uacc1\uc5d0\uc11c \ud558\ub8e8\uac00 \uc990\uac70\uc6cc\uc694."
  }, null, {
    "\u5b50": "\ud560 \uc77c\uc744 \uac19\uc774 \uc815\ub9ac\ud574 \uc8fc\ub294 \uc0ac\ub78c \uacc1\uc5d0\uc11c \ub9c8\uc74c\uc774 \ub193\uc5ec\uc694.",
    "\u4e11": "\ud55c\ubc88 \ub9e1\uae34 \uc77c\uc744 \ub05d\uae4c\uc9c0 \ubbff\uc5b4 \uc8fc\ub294 \uc0ac\ub78c \uacc1\uc5d0\uc11c \ud798\uc774 \ub098\uc694.",
    "\u5bc5": "\uc0ac\uc2e4\uc744 \ucc28\ubd84\ud788 \uc9da\uc5b4 \uc8fc\ub294 \uc0ac\ub78c \uacc1\uc5d0\uc11c \uc77c\uc774 \uc798 \ud480\ub824\uc694.",
    "\u536f": "\uc88b\uc740 \uc0ac\ub78c\uc744 \uc774\uc5b4 \uc8fc\ub294 \uc0ac\ub78c \uacc1\uc5d0\uc11c \uc77c\uc774 \ub113\uc5b4\uc838\uc694.",
    "\u8fb0": "\ud070 \uc77c\uc744 \ud568\uaed8 \ub098\ub220 \ub9e1\uc744 \uc218 \uc788\ub294 \uc0ac\ub78c \uacc1\uc5d0\uc11c \ud798\uc774 \ub098\uc694.",
    "\u5df3": "\uacc4\ud68d\uc744 \ud568\uaed8 \uc138\uc6cc \uc8fc\ub294 \uaf3c\uaf3c\ud55c \uc0ac\ub78c \uacc1\uc5d0\uc11c \ub9c8\uc74c\uc774 \ub193\uc5ec\uc694.",
    "\u5348": "\ud560 \ub9d0\uc744 \ub3cc\ub824 \ub9d0\ud558\uc9c0 \uc54a\ub294 \uc0ac\ub78c \uacc1\uc5d0\uc11c \ub9c8\uc74c\uc774 \ub193\uc5ec\uc694.",
    "\u672a": "\uace0\ub9d9\ub2e4\ub294 \ub9d0\uc744 \uc544\ub07c\uc9c0 \uc54a\ub294 \uc0ac\ub78c \uacc1\uc5d0\uc11c \ud798\uc774 \ub098\uc694.",
    "\u7533": "\uc77c\uc744 \uae54\ub054\ud558\uac8c \ub098\ub220 \ub9e1\ub294 \uc0ac\ub78c \uacc1\uc5d0\uc11c \uc190\ubc1c\uc774 \uc798 \ub9de\uc544\uc694.",
    "\u9149": "\uc608\uc758\uc640 \uc120\uc744 \uc9c0\ud0a4\ub294 \uc0ac\ub78c \uacc1\uc5d0\uc11c \uc624\ub798 \ud3b8\uc548\ud574\uc694.",
    "\u620c": "\uc758\ub9ac\ub97c \uc544\ub294 \uc0ac\ub78c \uacc1\uc5d0\uc11c \ud798\uc774 \ub098\uc694.",
    "\u4ea5": "\uc8fc\uace0\ubc1b\ub294 \uac8c \ubd84\uba85\ud55c \uc0ac\ub78c \uacc1\uc5d0\uc11c \ub9c8\uc74c\uc774 \ud3b8\ud574\uc694."
  }, {
    "\u5b50": "\ub9d0\uc744 \uc544\ub07c\ub418 \uc815\ud655\ud558\uac8c \ud558\ub294 \uc0ac\ub78c \uacc1\uc5d0\uc11c \ud3b8\uc548\ud574\uc694.",
    "\u4e11": "\ub9e1\uc740 \uc77c\uc744 \ub05d\uae4c\uc9c0 \ud558\ub294 \uc0ac\ub78c \uacc1\uc5d0\uc11c \ub9c8\uc74c\uc774 \ub193\uc5ec\uc694.",
    "\u5bc5": "\uacb0\uc815\uc744 \ubbf8\ub8e8\uc9c0 \uc54a\ub294 \uc0ac\ub78c \uacc1\uc5d0\uc11c \uc77c\uc774 \uc798 \ud480\ub824\uc694.",
    "\u536f": "\uc624\ub798 \ub450\uace0 \uc0ac\uadc4 \uba87 \uc0ac\ub78c \uacc1\uc5d0\uc11c \uac00\uc7a5 \ud3b8\uc548\ud574\uc694.",
    "\u8fb0": "\uae30\uc900\uc774 \uac19\uc740 \uc0ac\ub78c \uacc1\uc5d0\uc11c \ud798\uc774 \ub098\uc694.",
    "\u5df3": "\uc555\ubc15 \uc18d\uc5d0\uc11c\ub3c4 \uce68\ucc29\ud55c \uc0ac\ub78c \uacc1\uc5d0\uc11c \ub9c8\uc74c\uc774 \ub193\uc5ec\uc694.",
    "\u5348": "\uac89\ub9d0\ubcf4\ub2e4 \uc18d\ub73b\uc744 \uc54c\uc544\uc8fc\ub294 \uc0ac\ub78c \uacc1\uc5d0\uc11c \uac00\uc7a5 \ud3b8\uc548\ud574\uc694.",
    "\u672a": "\uc57d\uc18d\ud55c \ub0a0\uc9dc\ub97c \uc9c0\ud0a4\ub294 \uc0ac\ub78c \uacc1\uc5d0\uc11c \ub9c8\uc74c\uc774 \ud3b8\ud574\uc694.",
    "\u7533": "\ud575\uc2ec\ub9cc \uc9e7\uac8c \ub9d0\ud558\ub294 \uc0ac\ub78c \uacc1\uc5d0\uc11c \uc190\ubc1c\uc774 \uc798 \ub9de\uc544\uc694.",
    "\u9149": "\ub300\ucda9 \ub118\uae30\uc9c0 \uc54a\ub294 \uc0ac\ub78c \uacc1\uc5d0\uc11c \uc624\ub798 \ud3b8\uc548\ud574\uc694.",
    "\u620c": "\ubbff\uc74c\uc744 \ud589\ub3d9\uc73c\ub85c \ubcf4\uc5ec \uc8fc\ub294 \uc0ac\ub78c \uacc1\uc5d0\uc11c \uac00\uc7a5 \ud3b8\uc548\ud574\uc694.",
    "\u4ea5": "\ud63c\uc790 \ucd94\uc2a4\ub97c \uc2dc\uac04\uc744 \uc8fc\ub294 \uc0ac\ub78c \uacc1\uc5d0\uc11c \uac00\uc7a5 \ud3b8\uc548\ud574\uc694."
  }, {
    "\u5b50": "\ub2a6\uc740 \ubc24 \uc774\uc57c\uae30\ub97c \ub05d\uae4c\uc9c0 \ub4e4\uc5b4 \uc8fc\ub294 \uc0ac\ub78c \uacc1\uc5d0\uc11c \ub9c8\uc74c\uc774 \ud480\ub824\uc694.",
    "\u4e11": "\ub9d0\uc774 \uc801\uc5b4\ub3c4 \uafb8\uc900\ud788 \uacc1\uc5d0 \uc788\ub294 \uc0ac\ub78c \uacc1\uc5d0\uc11c \ud798\uc774 \ub098\uc694.",
    "\u5bc5": "\ub0b4 \uacc4\ud68d\uc744 \uce90\ubb3b\uc9c0 \uc54a\ub294 \uc0ac\ub78c \uacc1\uc5d0\uc11c \ub9c8\uc74c\uc774 \ub193\uc5ec\uc694.",
    "\u536f": "\uc791\uc740 \ube44\ubc00\ub3c4 \uc9c0\ucf1c \uc8fc\ub294 \uc0ac\ub78c \uacc1\uc5d0\uc11c \uac00\uc7a5 \ud3b8\uc548\ud574\uc694.",
    "\u8fb0": "\ud070 \uacc4\ud68d\uc744 \uc6c3\uc9c0 \uc54a\uace0 \uac19\uc774 \ub530\uc838 \uc8fc\ub294 \uc0ac\ub78c \uacc1\uc5d0\uc11c \uc77c\uc774 \uc798 \ud480\ub824\uc694.",
    "\u5df3": "\uc0dd\uac01\ud560 \uc2dc\uac04\uc744 \ub109\ub109\ud788 \uc8fc\ub294 \uc0ac\ub78c \uacc1\uc5d0\uc11c \uac00\uc7a5 \ud3b8\uc548\ud574\uc694.",
    "\u5348": "\ub0b4 \uc18d\ub9c8\uc74c\uc744 \uc11c\ub450\ub974\uc9c0 \uc54a\uace0 \uae30\ub2e4\ub824 \uc8fc\ub294 \uc0ac\ub78c \uacc1\uc5d0\uc11c \uac00\uc7a5 \ud3b8\uc548\ud574\uc694.",
    "\u672a": "\ub9d0\uc5c6\uc774 \ub0b4 \uc218\uace0\ub97c \uc54c\uc544\ubd10 \uc8fc\ub294 \uc0ac\ub78c \uacc1\uc5d0\uc11c \uc624\ub798 \ud3b8\ud574\uc694.",
    "\u7533": "\uc5c9\ub6b1\ud55c \uc0dd\uac01\ub3c4 \uc7ac\ubbf8\uc788\uc5b4\ud574 \uc8fc\ub294 \uc0ac\ub78c \uacc1\uc5d0\uc11c \ud798\uc774 \ub098\uc694.",
    "\u9149": "\uc788\ub294 \uadf8\ub300\ub85c\uc758 \ub098\ub97c \ud3b8\ud558\uac8c \ub300\ud574 \uc8fc\ub294 \uc0ac\ub78c \uacc1\uc5d0\uc11c \uac00\uc7a5 \ud3b8\uc548\ud574\uc694.",
    "\u620c": "\uc5b5\uc6b8\ud55c \uc77c\uc744 \uac19\uc774 \uc18d\uc0c1\ud574\ud574 \uc8fc\ub294 \uc0ac\ub78c \uacc1\uc5d0\uc11c \ub9c8\uc74c\uc774 \ud480\ub824\uc694.",
    "\u4ea5": "\ud63c\uc790\ub9cc\uc758 \uc2dc\uac04\uc744 \uc11c\uc6b4\ud574\ud558\uc9c0 \uc54a\ub294 \uc0ac\ub78c \uacc1\uc5d0\uc11c \uac00\uc7a5 \ud3b8\uc548\ud574\uc694."
  }];
  function grp(ds) { return STEM_EL[STEMS.indexOf(ds)]; }
  var SIX_HE = { 0: 1, 1: 0, 2: 11, 11: 2, 3: 10, 10: 3, 4: 9, 9: 4, 5: 8, 8: 5, 6: 7, 7: 6 };
  var SAN_HE = [[8, 0, 4], [11, 3, 7], [2, 6, 10], [5, 9, 1]];
  function sanHeGroup(b) { for (var i = 0; i < 4; i++) if (SAN_HE[i].indexOf(b) >= 0) return i; return -1; }
  function clash(a, b) { return (a + 6) % 12 === b; }
  function rel(dayEl, xEl) {
    if (xEl === dayEl) return 0;
    if ((dayEl + 1) % 5 === xEl) return 1;
    if ((dayEl + 2) % 5 === xEl) return 2;
    if ((xEl + 2) % 5 === dayEl) return 3;
    return 4;
  }
  var JIE = ["\u7acb\u6625", "\u60ca\u86f0", "\u6e05\u660e", "\u7acb\u590f", "\u8292\u79cd", "\u5c0f\u6691", "\u7acb\u79cb", "\u767d\u9732", "\u5bd2\u9732", "\u7acb\u51ac", "\u5927\u96ea", "\u5c0f\u5bd2"];
  function monthStarts(Solar, year) {
    var t = Solar.fromYmd(year, 6, 1).getLunar().getJieQiTable();
    var t2 = Solar.fromYmd(year + 1, 3, 1).getLunar().getJieQiTable();
    var out = [];
    for (var i = 0; i < 12; i++) {
      var s = (i === 11 ? (t2["\u5c0f\u5bd2"] || t2["XIAO_HAN"]) : t[JIE[i]]);
      var d = new Date(Date.UTC(s.getYear(), s.getMonth() - 1, s.getDay(), s.getHour(), s.getMinute()) + 3600000);
      out.push({ m: d.getUTCMonth() + 1, d: d.getUTCDate() });
    }
    return out;
  }
  function part(x) { return x.m + "\uc6d4 " + (x.d <= 10 ? "\ucd08" : x.d <= 20 ? "\uc911\uc21c" : "\ub9d0"); }
  function span(a, b) { var x = part(a), y = part(b); return (b.m - a.m + 12) % 12 === 1 ? x + "\ubd80\ud130 \ud55c \ub2ec" : x + "~" + y; }
  function build(Core, Solar, input, today) {
    var r = Core.calculate(input);
    var P = r.pillars;
    var ds = P.day.charAt(0), db = BRANCHES.indexOf(P.day.charAt(1));
    var mb = BRANCHES.indexOf(P.month.charAt(1)), yb = BRANCHES.indexOf(P.year.charAt(1));
    var dEl = STEM_EL[STEMS.indexOf(ds)];
    var dYin = STEMS.indexOf(ds) % 2;
    var now = today || new Date();
    var Y = now.getMonth() + 1 >= 11 ? now.getFullYear() + 1 : now.getFullYear();
    var ygz = Solar.fromYmd(Y, 6, 1).getLunar().getYearInGanZhi();
    var ysi = STEMS.indexOf(ygz.charAt(0)), ybi = BRANCHES.indexOf(ygz.charAt(1));
    var gS = rel(dEl, STEM_EL[ysi]), gB = rel(dEl, BR_EL[ybi]);
    var yearLine = Y + "\ub144\uc5d4 " + [YEAR_STEM, ["\ub73b\uc774 \ub9de\ub294 \uc0ac\ub78c\uacfc \uc190\uc7a1\uc744 \uc77c\uc774 \uc0dd\uae30\uace0", "\ub0b4 \uc0dd\uac01\uc744 \ub0b4\ubcf4\uc77c \uc790\ub9ac\uac00 \ub298\uace0", "\uc560\uc4f4 \ub9cc\ud07c \uc190\uc5d0 \ub0a8\ub294 \uac83\uc774 \ub298\uace0", "\ubbff\uace0 \ub9e1\uae30\ub294 \uc77c\uc774 \ub298\uace0", "\ubc30\uc6c0\uacfc \uc900\ube44\uc5d0 \uc4f0\ub294 \uc2dc\uac04\uc774 \ub298\uace0"], ["\uac19\uc740 \uae38\uc744 \uac00\ub294 \ub3d9\ub8cc\uac00 \uc0dd\uae30\uae30 \uc27d\uace0", "\ub9d0\uacfc \uc190\uc7ac\uc8fc\ub85c \uae30\ud68c\ub97c \uc5bb\uae30 \uc27d\uace0", "\uc77c\uac70\ub9ac\uc640 \uc218\uc785\uc774 \ud568\uaed8 \ub298\uae30 \uc27d\uace0", "\uc790\ub9ac\uc640 \ucc45\uc784\uc774 \ud568\uaed8 \ucee4\uc9c0\uae30 \uc27d\uace0", "\uacc1\uc5d0\uc11c \uc774\ub04c\uc5b4 \uc8fc\ub294 \uc0ac\ub78c\uc744 \ub9cc\ub098\uae30 \uc27d\uace0"]][STEMS.indexOf(ds) % 3][gS] + ", " + YEAR_BR[gB];
    if (SIX_HE[mb] === ybi || (mb !== ybi && sanHeGroup(mb) === sanHeGroup(ybi))) yearLine += " \uacc1\uc5d0\uc11c \ubc00\uc5b4 \uc8fc\ub294 \uc0ac\ub78c\uc774 \uc0dd\uae30\uae30 \uc26c\uc6b0\ub2c8, \ud55c \uac00\uc9c0\ub294 \ub098\ub220 \ub9e1\uaca8 \ubcf4\uc138\uc694.";
    else if (clash(mb, ybi)) yearLine += " \uc0dd\ud65c \ub9ac\ub4ec\uc774 \ud55c \ubc88 \ud06c\uac8c \ubc14\ub00c\uae30 \uc26c\uc6b4 \ud574\ub77c, \uc774\uc0ac\u00b7\uc774\uc9c1\uc740 \uc11c\ub450\ub974\uc9c0 \ub9d0\uace0 \ucda9\ubd84\ud788 \ub530\uc838 \ubcf4\uc138\uc694.";
    else if (mb === ybi) yearLine += " \uc9c0\uae08 \ud558\ub358 \uc77c\uc774 \ud55c \ubc88 \ub354 \uad73\uc5b4\uc9c0\ub294 \ud574\ub77c, \uc0c8\ub85c \ubc8c\uc774\uae30\ubcf4\ub2e4 \ub2e4\uc9c0\ub294 \ucabd\uc774 \uc774\ub4dd\uc774\uc5d0\uc694.";
    var moneyKey;
    if (gS === 2 || gB === 2) {
      moneyKey = (r.strength && r.strength.verdict === "\uc2e0\uac15") ? "2a" : "2b";
    } else if (gS === 0 || gB === 0) moneyKey = "0";
    else if (gS === 3 || gB === 3) moneyKey = "3";
    else if (gS === 1 || gB === 1) moneyKey = "1";
    else moneyKey = "4";
    var starts = monthStarts(Solar, Y);
    var months = [];
    for (var i = 0; i < 11; i++) months.push({ b: (2 + i) % 12, start: starts[i], end: starts[i + 1] });
    var good = [], bad = [];
    var g = sanHeGroup(db);
    months.forEach(function (mo) {
      if (SIX_HE[db] === mo.b) good.push({ mo: mo, kind: "he" });
    });
    months.forEach(function (mo) {
      if (mo.b !== db && sanHeGroup(mo.b) === g && SIX_HE[db] !== mo.b) {
        if (clash(mo.b, mb) || clash(mo.b, yb)) return;
        good.push({ mo: mo, kind: "san" });
      }
    });
    good = good.slice(0, 2);
    var goodB = good.map(function (x) { return x.mo.b; });
    [["day", db], ["month", mb], ["year", yb]].forEach(function (pr) {
      months.forEach(function (mo) {
        if (bad.length >= 2) return;
        if (!clash(mo.b, pr[1])) return;
        if (goodB.indexOf(mo.b) >= 0) return;
        if (bad.some(function (x) { return x.mo.b === mo.b; })) return;
        bad.push({ mo: mo, kind: pr[0] });
      });
    });
    function byTime(a, b) { return (a.mo.b + 10) % 12 - (b.mo.b + 10) % 12; }
    good.sort(byTime); bad.sort(byTime);
    var GOOD_TXT = [
      "\uc0ac\ub78c \uc77c\uc774 \uc798 \ud480\ub9ac\uae30 \uc26c\uc6b4 \ub54c\uc608\uc694. \ubbf8\ub904 \ub454 \ubd80\ud0c1\u00b7\uc81c\uc548\uc740 \uc774\ub54c \uaebc\ub0b4 \ubcf4\uc138\uc694. \uc0c8 \uc778\uc5f0\uc744 \ub9cc\ub098\uac70\ub098 \ub9c8\uc74c\uc744 \uc804\ud574 \ubcf4\uae30\uc5d0\ub3c4 \uc88b\uc544\uc694.",
      "\uc7ac\uc8fc\uc640 \ub9d0\uc774 \uc798 \uba39\ud788\ub294 \ub54c\uc608\uc694. \ubc1c\ud45c\u00b7\uc81c\uc548\u00b7\uc0c8 \uc77c \uc2dc\uc791\uc740 \uc774\ub54c \ud574 \ubcf4\uc138\uc694.",
      "\uc77c\uacfc \ub3c8\uc774 \uc190\uc5d0 \uc7a1\ud788\uae30 \uc26c\uc6b4 \ub54c\uc608\uc694. \uacc4\uc57d\u00b7\uc774\uc9c1 \uc774\uc57c\uae30\ub294 \uc774\ub54c \uaebc\ub0b4 \ubcf4\uc138\uc694.",
      "\uc790\ub9ac\uc640 \ud3c9\uac00\uac00 \uc624\ub974\uae30 \uc26c\uc6b4 \ub54c\uc608\uc694. \uc2b9\uc9c4\u00b7\uba74\uc811\u00b7\uc9c0\uc6d0\uc11c\ub294 \uc774\ub54c \ub123\uc5b4 \ubcf4\uc138\uc694.",
      "\ub3c4\uc6c0\uacfc \uc11c\ub958 \uc77c\uc774 \uc220\uc220 \ud480\ub9ac\uae30 \uc26c\uc6b4 \ub54c\uc608\uc694. \uc2e0\uccad\u00b7\uacf5\ubd80 \uc2dc\uc791\uc740 \uc774\ub54c \ud574 \ubcf4\uc138\uc694."
    ];
    var BAD_DAY = [
      "\uc0ac\ub78c \uc0ac\uc774 \ub9d0\uc774 \uc5c7\uac08\ub9ac\uae30 \uc26c\uc6b4 \ub54c\uc608\uc694. \ub3c8 \uac70\ub798\u00b7\uac19\uc774 \ud558\ub294 \uc77c\uc740 \uae00\ub85c \ub0a8\uaca8 \ub450\uc138\uc694.",
      "\ub9d0\uc774 \uc55e\uc11c\uae30 \uc26c\uc6b4 \ub54c\uc608\uc694. \ud558\uace0 \uc2f6\uc740 \ub9d0\uc740 \ud558\ub8e8 \ubb35\ud614\ub2e4\uac00 \ud558\uc138\uc694.",
      "\uc9c0\ucd9c\uc774 \ub298\uae30 \uc26c\uc6b4 \ub54c\uc608\uc694. \ud070 \uc9c0\ucd9c\u00b7\ube4c\ub824\uc8fc\uae30\ub294 \ud55c \ub2ec \ubbf8\ub904 \ub450\uba74 \ub9c8\uc74c\uc774 \ud3b8\ud574\uc694.",
      "\ubab8\uacfc \ub9c8\uc74c\uc774 \uc27d\uac8c \uc9c0\uce58\ub294 \ub54c\uc608\uc694. \uc57d\uc18d\uc744 \ud558\ub098 \uc904\uc774\uc138\uc694.",
      "\ub9c8\uc74c\uc774 \uc27d\uac8c \ud754\ub4e4\ub9ac\uace0 \uacb0\uc815\uc774 \uaf2c\uc774\uae30 \uc26c\uc6cc\uc694. \ud070 \uacb0\uc815\uc740 \ud55c \uc8fc \ubbf8\ub904 \ubcf4\uc138\uc694."
    ];
    var BAD_TXT = {
      month: "\uc9d1\uc548\u00b7\uc77c\uc0c1 \ub9ac\ub4ec\uc774 \ud754\ub4e4\ub9ac\uae30 \uc26c\uc6cc\uc694. \uc7a0\uacfc \ubc25 \uc2dc\uac04\ub9cc \uc9c0\ucf1c \uc8fc\uc138\uc694.",
      year: "\uc9d1\uc548\u00b7\uc624\ub798\ub41c \uc77c\uc774 \ub2e4\uc2dc \ubd88\uac70\uc9c0\uae30 \uc26c\uc6cc\uc694. \uc9d1\uc548 \uc77c \uacb0\uc815\uc740 \uc2dd\uad6c\uc640 \ud55c \ubc88 \ub354 \uc774\uc57c\uae30\ud558\uace0 \uc815\ud558\uc138\uc694."
    };
    function godOf(b) { return rel(dEl, BR_EL[b]); }
    var vv = STEMS.indexOf(ds) % 3;
    GOOD_TXT = [GOOD_TXT, ["\uc0ac\ub78c \uc0ac\uc774 \uc77c\uc774 \uc798 \ud480\ub9ac\ub294 \ub54c\uc608\uc694. \uc5f0\ub77d\uc774 \ub04a\uae34 \uc0ac\ub78c \ud55c \uba85\uc5d0\uac8c \uc548\ubd80 \ubb38\uc790\ub97c \ubcf4\ub0b4 \ubcf4\uc138\uc694.", "\ub0b4 \uc0dd\uac01\uc744 \uaebc\ub0b4 \ubcf4\uc774\uae30 \uc88b\uc740 \ub54c\uc608\uc694. \uae00\u00b7\uc0ac\uc9c4\u00b7\uc81c\uc548\uc11c\ucc98\ub7fc \ub0a8\uc5d0\uac8c \ubcf4\uc5ec \uc904 \uac83\uc744 \uc774\ub54c \ub0b4\ub193\uc544 \ubcf4\uc138\uc694.", "\uc560\uc4f4 \ub9cc\ud07c \uc190\uc5d0 \ub0a8\uae30 \uc26c\uc6b4 \ub54c\uc608\uc694. \uac12 \ud765\uc815\u00b7\uc870\uac74 \uc774\uc57c\uae30\ub294 \uc774\ub54c \ud574 \ubcf4\uc138\uc694.", "\ub9e1\uc740 \uc77c\uc774 \ub208\uc5d0 \ub744\uae30 \uc26c\uc6b4 \ub54c\uc608\uc694. \ud574 \uc628 \uc77c\uc744 \uc815\ub9ac\ud574 \uc717\uc0ac\ub78c\uc5d0\uac8c \ubcf4\uc5ec \uc8fc\uc138\uc694.", "\ubc30\uc6b4 \uac83\uc774 \uc3d9\uc3d9 \ub4e4\uc5b4\uc624\ub294 \ub54c\uc608\uc694. \ubbf8\ub904 \ub454 \uc790\uaca9\u00b7\uc218\uc5c5 \ub4f1\ub85d\uc740 \uc774\ub54c \ud574 \ubcf4\uc138\uc694."], ["\uacc1\uc5d0\uc11c \uac70\ub4e4\uc5b4 \uc8fc\ub294 \uc190\uc774 \ub9ce\uc544\uc9c0\ub294 \ub54c\uc608\uc694. \ud63c\uc790 \ub4e4\ub358 \uc77c\uc744 \ub098\ub220 \ub9e1\uaca8 \ubcf4\uc138\uc694.", "\ub9d0\uc19c\uc528\uc640 \uc190\uc7ac\uc8fc\uac00 \ube5b\ub098\ub294 \ub54c\uc608\uc694. \uc791\uac8c\ub77c\ub3c4 \ub0b4 \uc774\ub984\uc73c\ub85c \ud558\ub294 \uc77c\uc744 \uc2dc\uc791\ud574 \ubcf4\uc138\uc694.", "\ub4e4\uc5b4\uc624\ub294 \uc77c\uc774 \ub298\uae30 \uc26c\uc6b4 \ub54c\uc608\uc694. \uc77c\uac70\ub9ac\ub97c \uace0\ub97c \uae30\uc900\uc744 \ud55c \uc904 \uc801\uc5b4 \ub450\uace0 \ub9de\ub294 \uac83\ub9cc \uc7a1\uc73c\uc138\uc694.", "\ubbff\uace0 \ub9e1\uaca8 \uc8fc\ub294 \uc0ac\ub78c\uc774 \uc0dd\uae30\uae30 \uc26c\uc6b4 \ub54c\uc608\uc694. \uc790\ub9ac \uc774\uc57c\uae30\u00b7\uc9c0\uc6d0\uc740 \uc774\ub54c \ub123\uc5b4 \ubcf4\uc138\uc694.", "\uc11c\ub958 \uc77c\uc774 \ub9c9\ud798\uc5c6\uc774 \ub118\uc5b4\uac00\uae30 \uc26c\uc6b4 \ub54c\uc608\uc694. \uc2e0\uccad\u00b7\uacc4\uc57d \uc11c\ub958\ub294 \uc774\ub54c \ub9c8\ubb34\ub9ac\ud574 \ubcf4\uc138\uc694."]][vv];
    BAD_DAY = [BAD_DAY, ["\uc624\ud574\uac00 \uc0dd\uae30\uae30 \uc26c\uc6b4 \ub54c\uc608\uc694. \uc911\uc694\ud55c \uc57d\uc18d\uc740 \ub9d0\ub85c \ub05d\ub0b4\uc9c0 \ub9d0\uace0 \ubb38\uc790\ub85c \ud55c \ubc88 \ub354 \ub0a8\uaca8 \ub450\uc138\uc694.", "\ub9d0\uc774 \uc138\uac8c \ub098\uac00\uae30 \uc26c\uc6b4 \ub54c\uc608\uc694. \ub2f5\uc7a5\uc740 \ud55c \ubc88 \ub2e4\uc2dc \uc77d\uace0 \ubcf4\ub0b4\uc138\uc694.", "\uc9c0\uac11\uc774 \uc27d\uac8c \uc5f4\ub9ac\ub294 \ub54c\uc608\uc694. \uc0ac\uace0 \uc2f6\uc740 \uac83\uc740 \uc7a5\ubc14\uad6c\ub2c8\uc5d0 \ud558\ub8e8 \ub2f4\uc544 \ub450\uc5c8\ub2e4\uac00 \uc815\ud558\uc138\uc694.", "\ub9e1\uc740 \uc9d0\uc774 \ubb34\uac81\uac8c \ub290\uaef4\uc9c0\ub294 \ub54c\uc608\uc694. \uc774 \ub2ec\uc5d4 \uc0c8 \uc77c\uc744 \ud558\ub098 \ub35c \ub9e1\uc544 \ubcf4\uc138\uc694.", "\uc0dd\uac01\uc774 \ub9ce\uc544\uc838 \uc7a0\uc774 \uc595\uc544\uc9c0\uae30 \uc26c\uc6b4 \ub54c\uc608\uc694. \ud070 \uacb0\uc815\uc740 \ub2e4\uc74c \ub2ec\ub85c \ub118\uaca8 \ubcf4\uc138\uc694."], ["\uac00\uae4c\uc6b4 \uc0ac\uc774\uc5d0 \uc11c\uc6b4\ud568\uc774 \uc313\uc774\uae30 \uc26c\uc6b4 \ub54c\uc608\uc694. \ud568\uaed8 \ud558\ub294 \uc77c\uc758 \ubaab\uc744 \ubbf8\ub9ac \ub098\ub220 \uc815\ud574 \ub450\uc138\uc694.", "\ud558\uace0 \uc2f6\uc740 \ub9d0\uc774 \ub9ce\uc544\uc9c0\ub294 \ub54c\uc608\uc694. \ud68c\uc758\u00b7\ubaa8\uc784\uc5d0\uc120 \ub4e3\ub294 \ucabd\uc744 \ud55c \ubc88 \ub354 \ud0dd\ud574 \ubcf4\uc138\uc694.", "\ub73b\ubc16\uc758 \uc9c0\ucd9c\uc774 \uc0dd\uae30\uae30 \uc26c\uc6b4 \ub54c\uc608\uc694. \uc774 \ub2ec \uc4f8 \ub3c8\uc758 \ud55c\ub3c4\ub97c \uba3c\uc800 \uc815\ud574 \ub450\uc138\uc694.", "\uc26c\ub294 \uc2dc\uac04\uc774 \uc904\uc5b4\ub4e4\uae30 \uc26c\uc6b4 \ub54c\uc608\uc694. \uc77c\uc8fc\uc77c\uc5d0 \ud558\ub8e8\ub294 \uc77c\uc815 \uc5c6\ub294 \ub0a0\ub85c \ube44\uc6cc \ub450\uc138\uc694.", "\ub0a8\uc758 \ub9d0\uc5d0 \ub9c8\uc74c\uc774 \ud754\ub4e4\ub9ac\uae30 \uc26c\uc6b4 \ub54c\uc608\uc694. \uacc4\uc57d\u00b7\ud070 \uad6c\ub9e4\ub294 \ud55c \ubc88 \uc790\uace0 \uc77c\uc5b4\ub098\uc11c \uc815\ud558\uc138\uc694."]][vv];
    BAD_TXT = { month: [BAD_TXT.month, "\uc0dd\ud65c \ubc15\uc790\uac00 \uc5b4\uae0b\ub098\uae30 \uc26c\uc6b4 \ub54c\uc608\uc694. \uc544\uce68 \uc77c\uc5b4\ub098\ub294 \uc2dc\uac04 \ud558\ub098\ub9cc \uc9c0\ucf1c \ubcf4\uc138\uc694.", "\uc790\uc798\ud55c \uc77c\uc774 \uacb9\uce58\uae30 \uc26c\uc6b4 \ub54c\uc608\uc694. \ud560 \uc77c \ubaa9\ub85d\uc744 \uc138 \uc904\ub85c \uc904\uc5ec \ubcf4\uc138\uc694."][vv], year: [BAD_TXT.year, "\ubbf8\ub904 \ub454 \uc77c\uc774 \ub2e4\uc2dc \ub208\uc5d0 \ub744\uae30 \uc26c\uc6b4 \ub54c\uc608\uc694. \uadf8\uc911 \ud558\ub098\ub9cc \uace8\ub77c \uc774\ub54c \ub05d\ub0b4 \ub450\uba74 \ud55c\uacb0 \uac00\ubcbc\uc6cc\uc838\uc694.", "\uc2dd\uad6c\ub098 \uc624\ub79c \uce5c\uad6c \uc0ac\uc774 \uc77c\uc774 \ub2e4\uc2dc \ud654\uc81c\uac00 \ub418\uae30 \uc26c\uc6b4 \ub54c\uc608\uc694. \uc815\ud558\uae30 \uc804\uc5d0 \uc11c\ub85c \ubc14\ub77c\ub294 \uac83\ubd80\ud130 \ub4e4\uc5b4 \ubcf4\uc138\uc694."][vv] };
    var goodLines = [];
    good.forEach(function (x) {
      var last = goodLines[goodLines.length - 1];
      var t = GOOD_TXT[godOf(x.mo.b)];
      if (last && last.endB === (x.mo.b + 11) % 12) { last.to = x.mo.end; last.endB = x.mo.b; if (x.kind === "he") last.txt = t; return; }
      goodLines.push({ from: x.mo.start, to: x.mo.end, endB: x.mo.b, txt: t });
    });
    function mergeSame(list) {
      var out = [];
      list.forEach(function (x) {
        var hit = out.filter(function (o) { return o.txt === x.txt; })[0];
        if (hit) hit.when += ", " + x.when; else out.push(x);
      });
      return out;
    }
    var goodOut = mergeSame(goodLines.map(function (l) { return { when: span(l.from, l.to), txt: l.txt }; }));
    var badOut = mergeSame(bad.map(function (x) { return { when: span(x.mo.start, x.mo.end), txt: x.kind === "day" ? BAD_DAY[godOf(x.mo.b)] : BAD_TXT[x.kind] }; }));
    var g = grp(ds);
    var people = (g !== 1 ? PEOPLE_V[g] : PEOPLE)[P.day.charAt(1)];
    if (clash(ybi, yb) || clash(ybi, db)) people += " \uc62c\ud574\ub294 \uc624\ub798 \uc54c\ub358 \uc0ac\ub78c\u00b7\uc9d1\uc548 \uc77c\uc774 \ud55c \ubc88\ucbe4 \ub2e4\uc2dc \ub098\uc62c \uc218 \uc788\uc5b4\uc694. \ubc18\uac00\uc6b4 \ub9cc\ud07c \uc57d\uc18d\uc740 \uae00\ub85c \ub0a8\uaca8 \ub450\uc138\uc694.";
    var sp = STRENGTH_PARA[r.strength && r.strength.verdict] || STRENGTH_PARA["\uc911\ud654"];
    var paras = [(g !== 1 ? BR_PARA_V[g] : BR_PARA)[P.day.charAt(1)], (SEASON[mb] >= 2 ? STEM_PARA2 : STEM_PARA)[ds], sp[(yb + 2 + STEMS.indexOf(ds)) % 3]];
    paras.push("\ud0dc\uc5b4\ub09c \ub0a0 \uae00\uc790\uac00 \uac19\uc740 \uc0ac\ub78c\ub07c\ub9ac\ub294 \uc131\uaca9 \uacb0\uc774 \ube44\uc2b7\ud558\uac8c \ub098\uc640\uc694. \uc544\ub798 \uc2dc\uae30\uc640 \ub3c8 \uc774\uc57c\uae30\ub294 \ud0dc\uc5b4\ub09c \ud574\uc640 \ub2ec\uae4c\uc9c0 \ub123\uc5b4 \uc0ac\ub78c\ub9c8\ub2e4 \ub2ec\ub77c\uc838\uc694.");
    if (P.time) paras.splice(paras.length - 1, 0, HOUR_PARA[SEASON[BRANCHES.indexOf(P.time.charAt(1))]]);
    var ANI = ["\uc950", "\uc18c", "\ud638\ub791\uc774", "\ud1a0\ub07c", "\uc6a9", "\ubc40", "\ub9d0", "\uc591", "\uc6d0\uc22d\uc774", "\ub2ed", "\uac1c", "\ub3fc\uc9c0"];
    var RAW = { dEl: dEl, gS: gS, gB: gB, strength: r.strength && r.strength.verdict, moneyKey: moneyKey, db: db, mb: mb, yb: yb, ybi: ybi,
      yClashMonth: clash(mb, ybi), yHeMonth: (SIX_HE[mb] === ybi || (mb !== ybi && sanHeGroup(mb) === sanHeGroup(ybi))), ySameMonth: mb === ybi,
      yClashDay: clash(ybi, db), yHeDay: SIX_HE[db] === ybi, yClashYear: clash(ybi, yb),
      goodM: good.map(function (x) { return { m: x.mo.start.m, when: span(x.mo.start, x.mo.end), god: godOf(x.mo.b), kind: x.kind }; }),
      badM: bad.map(function (x) { return { m: x.mo.start.m, when: span(x.mo.start, x.mo.end), god: godOf(x.mo.b), kind: x.kind }; }),
      allM: months.map(function (mo) { return { m: mo.start.m, when: span(mo.start, mo.end), god: godOf(mo.b), clash: clash(mo.b, db) || clash(mo.b, mb) || clash(mo.b, yb) }; }) };
    return {
      raw: RAW,
      year: Y,
      animal: ANI[yb],
      head: "\ud55c\ub9c8\ub514\ub85c, " + HEAD[ds][(SEASON[mb] + yb) % HEAD[ds].length],
      paras: paras,
      yearLine: yearLine,
      good: goodOut,
      bad: badOut,
      money: [MONEY, {"2a": "\ub4e4\uc5b4\uc624\uace0 \ub098\uac00\ub294 \ub3c8\uc774 \ud070 \ud574\ub77c, \ud1b5\uc7a5\uc744 \ud558\ub098 \ub354 \ub9cc\ub4e4\uc5b4 \uc0dd\ud65c\ube44\uc640 \ubaa8\uc744 \ub3c8\uc744 \ub098\ub220 \ub450\uc138\uc694.", "2b": "\ubc84\ub294 \ud798\uc774 \ucee4\uc9c0\ub294 \ud750\ub984\uc774\ub77c, \uc6d4\uae09\ub0a0 \ubc14\ub85c \ubaa8\uc744 \ub3c8\ubd80\ud130 \uc62e\uaca8 \ub450\uc138\uc694.", "0": "\uac19\uc774 \uc77c\ud558\uace0 \uac19\uc774 \ubc84\ub294 \uc77c\uc774 \ub298\uc5b4\ub098\ub294 \ud574\ub77c, \ub098\ub20c \ubaab\uc740 \uc2dc\uc791\ud560 \ub54c \ubbf8\ub9ac \uc815\ud574 \ub450\uc138\uc694.", "3": "\ub9e1\ub294 \uc77c\uc774 \ucee4\uc9c0\ub294 \ud574\ub77c, \ub298\uc5b4\ub09c \uc77c\ub9cc\ud07c \ubc1b\ub294 \ubaab\ub3c4 \uc774\uc57c\uae30\ud574 \ubcf4\uae30 \uc88b\uc544\uc694.", "1": "\uc7ac\uc8fc\uac00 \ub3c8\uc774 \ub418\uae30 \uc26c\uc6b4 \ud574\ub77c, \uc798\ud558\ub294 \uac83 \ud558\ub098\ub97c \uc791\uac8c \ud314\uc544 \ubcf4\uac70\ub098 \uc54c\ub824 \ubcf4\uc138\uc694.", "4": "\ubc30\uc6b0\ub294 \ub370 \uc4f4 \ub3c8\uc774 \ub098\uc911\uc5d0 \ub3cc\uc544\uc624\ub294 \ud574\uc608\uc694. \uc62c\ud574 \ubc30\uc6b8 \uac83 \ud558\ub098\ub97c \uc815\ud574 \uac70\uae30\uc5d0 \uba3c\uc800 \uc4f0\uc138\uc694."}, {"2a": "\ub73b\ubc16\uc758 \ub3c8\uc774 \uc624\uac00\uae30 \uc26c\uc6b4 \ud574\ub77c, \ud070\ub3c8\uc774 \ub4e4\uc5b4\uc624\uba74 \ud55c \ub2ec \uadf8\ub300\ub85c \ub450\uace0 \uc4f8 \uacf3\uc744 \uc815\ud558\uc138\uc694.", "2b": "\uc190\uc5d0 \uc950\ub294 \ub3c8\uc774 \ub298\uae30 \uc26c\uc6b4 \ud574\ub77c, \uc4f0\uae30 \uc804\uc5d0 \ubaa8\uc744 \ubaab\uc744 \uba3c\uc800 \ub5bc\uc5b4 \ub450\uc138\uc694.", "0": "\ub3c8\uc744 \ud568\uaed8 \ub2e4\ub8e8\ub294 \uc0ac\ub78c\uc774 \uc0dd\uae30\uae30 \uc26c\uc6b4 \ud574\ub77c, \ube4c\ub824\uc8fc\uac70\ub098 \uac19\uc774 \ub123\ub294 \ub3c8\uc740 \uae00\ub85c \ub0a8\uaca8 \ub450\uc138\uc694.", "3": "\ucc45\uc784\uc774 \ucee4\uc9c0\ub294 \ub9cc\ud07c \ub300\uac00\ub3c4 \ub530\ub77c\uc624\uae30 \uc26c\uc6b4 \ud574\ub77c, \uc2b9\uc9c4\u00b7\uc774\uc9c1 \uc774\uc57c\uae30\ub97c \uaebc\ub0b4 \ubcf4\uae30 \uc88b\uc544\uc694.", "1": "\ub9d0\uacfc \uc190\uc7ac\uc8fc\uac00 \uc218\uc785\uc73c\ub85c \uc774\uc5b4\uc9c0\uae30 \uc26c\uc6b4 \ud574\ub77c, \uc791\uc740 \ubd80\uc5c5\uc774\ub098 \uc7ac\ub2a5 \ub098\ub214\uc744 \ud558\ub098 \ud574 \ubcf4\uc138\uc694.", "4": "\ub2f9\uc7a5 \ubc84\ub294 \ub3c8\ubcf4\ub2e4 \uc2e4\ub825\uc744 \uc313\ub294 \ub3c8\uc774 \ub0a8\ub294 \ud574\uc608\uc694. \uc790\uaca9\u00b7\uacf5\ubd80\uc5d0 \uc4f0\ub294 \ub3c8\uc740 \uc544\ub07c\uc9c0 \ub9c8\uc138\uc694."}][STEMS.indexOf(ds) % 3][moneyKey],
      people: people,
      chips: [P.year, P.month, P.day].concat(P.time ? [P.time] : []).map(function (z) { return [STEM_EL[STEMS.indexOf(z.charAt(0))], BR_EL[BRANCHES.indexOf(z.charAt(1))]]; }),
      marks: months.map(function (mo) { return { m: mo.start.m, k: goodB.indexOf(mo.b) >= 0 ? "g" : bad.some(function (x) { return x.mo.b === mo.b; }) ? "c" : "" }; })
    };
  }
  root.KsRead = { build: build };
})(typeof window !== "undefined" ? window : this);
;
(function (root) {
  var Q = {
    love:  { ko: "Love & relationships", gods: [2, 3], he: true, aMin: 3, shake: "yClashDay", whyGods: { 2: "romance", 3: "romance" } },
    exam:  { ko: "Exams & applications", gods: [3, 4] },
    money: { ko: "Money & business",   gods: [2],    rob: true },
    work:  { ko: "Job change & work",   gods: [2, 3], move: "yClashMonth" },
    home:  { ko: "Home & moving",   gods: [4, 2], move: "yClashMonth", fam: "yClashYear" },
    body:  { ko: "Health & pace",      gods: [] },
    people:{ ko: "Friends, family & coworkers", gods: [0],    shake: "yClashDay" },
    all:   { ko: "Overview", gods: [] }
  };
  var HEAD = {
    work:  { A: "A good year to make a move. {G} is a good time to start the conversation.", B: "A change of position tends to come up this year. Check the terms twice before you decide \u2014 {g} is a good window.", C: "Pick your timing and job moves can go well. {G} looks like the best window.",
             D: "Changes at work tend to come up this year, so it's a year to prepare.", Dn: "Changes at work tend to come up this year, so it's a year to prepare. Look at moving again in {n}.",
             E: "This year tends to favor building skills over switching jobs.", En: "This year tends to favor building skills over switching jobs. What you build now tends to pay off in {n}." },
    home:  { A: "A good year to go ahead with home plans. {G} suits contracts and paperwork.", B: "A move tends to come up this year. Double-check before you commit \u2014 {g} is a good window.", C: "Pick your timing and home plans can go well. {G} looks best for signing.",
             D: "Changes at home tend to come up this year, so it helps to start looking early.", Dn: "Changes at home tend to come up this year, so it helps to start looking early. Big decisions tend to sit better in {n}.",
             E: "This is a year for research and quiet preparation.", En: "This is a year for research and quiet preparation. The final decision tends to feel easier in {n}." },
    love:  { A: "A year when someone special tends to come along. {G} is a good time to reach out first.", B: "New connections tend to appear, but close ones may shift this year. From {g}, getting to know someone slowly works better.", C: "Pick your moment to share how you feel. {G} looks like the best window.", C2: "Romance tends to stir this year. {G} is a good time to show up somewhere new.",
             D: "Close relationships tend to shift this year, so it's a year to look after the ones you have.", Dn: "Close relationships tend to shift this year, so it's a year to look after the ones you have. Look at new connections again in {n}.",
             E: "This year suits settling your own heart more than rushing into love.", En: "This year suits settling your own heart more than rushing into love. Widening your circle now tends to pay off in {n}." },
    money: { A: "Money matters tend to move this year. {G} may be a good time to look at bigger money choices.", B: "Money tends to come in, and some people may want a share, so take extra care with lending or partnerships. {G} is a good window.", C: "Pick your timing and money plans can go well. {G} looks like the best window.",
             D: "Money tends to get split this year, so it helps to decide what you most want to hold on to.", Dn: "Money tends to get split this year, so it helps to decide what you most want to hold on to. Look at bigger money choices again in {n}.",
             E: "This is a year for laying groundwork.", En: "This is a year for laying groundwork. What you set aside now tends to serve you better in {n}." },
    exam:  { A: "A year that tends to favor your studies. {G} is a good time to send applications and have interviews.", B: "Chances come up, but focus tends to waver this year. Keep your prep steady in the weeks before {g}.", C: "Pick your timing and exams can go well. {G} looks like the best window.",
             D: "This year, it helps to build your skills alongside any exams you take.", Dn: "This year, it helps to build your skills alongside any exams you take. {n} tends to be a stronger year for this.",
             E: "This is a year for building the basics.", En: "This is a year for building the basics. That work tends to show results in {n}." },
    people:{ A: "Good people tend to gather around you this year. {G} is a good time to reach out first.", B: "Your circle grows, but close relationships tend to shift. From {g}, it helps to put agreements in writing.", C: "Pick your timing and meeting people can go well. {G} looks like the best window.",
             D: "Close relationships tend to shift this year, so look after your closest few first.", Dn: "Close relationships tend to shift this year, so look after your closest few first. {n} tends to be better for widening your circle.",
             E: "This year, caring for the people already near you tends to work better than meeting new ones.", En: "This year, caring for the people already near you tends to work better than meeting new ones. {n} tends to be better for widening your circle." },
    body:  { ok: "This year tends to feel fairly comfortable if you don't overdo it. {C} is a good stretch to ease off.", care: "A year to pace yourself. From {c}, try dropping one thing from your schedule." },
    all:   {}
  };
  var WHY = {
    gods: ["friendship and peers", "speaking up and showing your talents", "money and results", "position, recognition and responsibility", "paperwork, learning and support"],
    move: "Your birth month and this year pull in different directions, so changes in your daily setup tend to come up.",
    fam: "Your birth year and this year pull in different directions, so family matters tend to resurface.",
    heDay: "This year's pattern tends to support your closest ties, so connection may come your way.",
    shake: "This year's pattern tends to stir up your closest ties, so they may shift.",
    rob: "This year tends to bring people much like you into your life, and some may want a share of your money, so a little extra care helps.",
    weak: { work: "That said, pacing yourself usually helps, so take on only what you can sustain.", home: "That said, pacing yourself usually helps, so don't push too hard on home matters either.", love: "That said, pacing yourself usually helps, so give your heart only as much as you can carry.", money: "That said, pacing yourself usually helps, so keep money moves to a size you're comfortable with.", exam: "That said, pacing yourself usually helps, so keep your study load steady rather than heavy.", people: "That said, pacing yourself usually helps, so see only as many people as you have room for." },
    str: { "\uc2e0\uac15": "You tend to have plenty of staying power this year, so a busy stretch is manageable.", "\uc911\ud654": "Keep your rhythm and the year tends to flow well.", "\uc2e0\uc57d": "Pacing yourself usually helps \u2014 try setting your rest days first." },
    none: { work: "This year touches work only lightly, so steadying what you have tends to suit you better than expanding.", home: "This year touches home matters only lightly, so researching tends to suit you better.",
            love: "This year touches romance only lightly, so settling yourself tends to suit you better than rushing.", money: "This year touches money only lightly, so saving a little tends to suit you better than expanding.",
            exam: "This year touches exams only lightly, so building the basics tends to suit you better.", people: "This year touches new connections only lightly, so caring for those near you tends to suit you better." }
  };
  var TRY = {
    work: ["Write down three things you've achieved in your current job.", "Before you pick where to go, ask someone who works there."],
    home: ["Jot down prices in the area you like once a month.", "Read the contract one more time, and keep dates and amounts in writing."],
    love: ["Try one new gathering or place each month.", "If it feels right, say what you feel, even briefly."],
    money: ["Try keeping a clear line between everyday spending and what you set aside.", "Talk it over with someone you trust before lending money or co-signing."],
    exam: ["Set a small daily study goal and stick with it.", "In the month before the exam, try keeping your schedule lighter."],
    people: ["Send a hello to one person you haven't talked to in a while.", "Confirm important plans once more by text."],
    body: ["Try keeping one small thing steady, like your bedtime.", "In busy months, try dropping one plan."]
  };
  var MN = ["", "January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  var PT = { "\ucd08": "early", "\uc911\uc21c": "mid-", "\ub9d0": "late" };
  function enPart(m, p) { return p === "\uc911\uc21c" ? "mid-" + MN[m] : PT[p] + " " + MN[m]; }
  function enWhen(k) {
    var a = /^(\d+)\uc6d4 (\ucd08|\uc911\uc21c|\ub9d0)\ubd80\ud130 \ud55c \ub2ec$/.exec(k);
    if (a) { var m = +a[1], n = m % 12 + 1; return enPart(m, a[2]) + " to " + enPart(n, a[2]); }
    var b = /^(\d+)\uc6d4 (\ucd08|\uc911\uc21c|\ub9d0)~(\d+)\uc6d4 (\ucd08|\uc911\uc21c|\ub9d0)$/.exec(k);
    if (b) return enPart(+b[1], b[2]) + " to " + enPart(+b[3], b[4]);
    return k;
  }
  function cap(t) { return t ? t.charAt(0).toUpperCase() + t.slice(1) : t; }
  function has(gods, g) { return gods.indexOf(g) >= 0; }
  function score(raw, q) {
    var d = Q[q], s = 0, why = [];
    [["gS", "\ud558\ub298"], ["gB", "\ub545"]].forEach(function (p) { if (has(d.gods, raw[p[0]])) { s++; why.push(p[0]); } });
    var gm = raw.goodM.filter(function (x) { return has(d.gods, x.god); });
    if (d.he) { if (raw.yHeDay) { s++; why.push("heDay"); } gm = raw.goodM.filter(function (x) { return x.kind === "he" || has(d.gods, x.god); }); }
    if (gm.length) s++;
    if (raw.strength === "\uc2e0\uc57d" && ((has([2, 3], raw.gS) && has(d.gods, raw.gS)) || (has([2, 3], raw.gB) && has(d.gods, raw.gB)))) { s = Math.max(0, s - 1); why.push("weak"); }
    var c = false;
    ["move", "fam", "shake"].forEach(function (k) { if (d[k] && raw[d[k]]) { c = true; why.push(k); } });
    if (d.rob && raw.strength !== "\uc2e0\uc57d" && (raw.gS === 0 || raw.gB === 0)) { c = true; why.push("rob"); }
    var bm = raw.badM.filter(function (x) { return has(d.gods, x.god); });
    return { s: s, c: c, gm: gm, bm: bm, why: why };
  }
  function verdict(x, q) { var aMin = (q && Q[q].aMin) || 2; return x.s >= aMin && !x.c ? "A" : x.s >= 1 && x.c ? "B" : x.s >= 1 ? "C" : x.c ? "D" : "E"; }
  function answer(raw, q, Y, rawNext) {
    if (q === "all") return null;
    var x = score(raw, q), out = { q: q, ko: Q[q].ko, year: Y };
    var pick = x.gm.slice(), related = true;
    if (pick.length < 2 && raw.allM && Q[q].gods.length) raw.allM.forEach(function (m) {
      if (pick.length >= 2 || m.clash || !has(Q[q].gods, m.god)) return;
      if (pick.some(function (p) { return p.m === m.m; }) || raw.badM.some(function (b) { return b.m === m.m; })) return;
      pick.push(m);
    });
    if (!pick.length) { pick = raw.goodM.slice(); related = false; }
    var good = pick.map(function (m) { return enWhen(m.when); });
    var careOwn = x.bm.length > 0;
    var careM = (careOwn ? x.bm : raw.badM).map(function (m) { return enWhen(m.when); });
    var nx = rawNext ? score(rawNext, q) : null, nextBetter = !!(nx && nx.s > x.s && !nx.c);
    var nText = String(Y + 1);
    if (q === "body") {
      var care = (raw.strength === "\uc2e0\uc57d" && (raw.badM.some(function (m) { return m.god === 3; }) || raw.yClashMonth || raw.yClashDay)) || (raw.strength !== "\uc2e0\uac15" && raw.yClashMonth && raw.yClashDay) || (raw.strength === "\uc2e0\uc57d" && raw.gS === 3);
      out.v = care ? "care" : "ok";
      out.head = HEAD.body[out.v].replace("{c}", careM[0] || "your busy months").replace("{C}", cap(careM[0] || "your busy months"));
      out.why = [WHY.str[raw.strength] || WHY.str["\uc911\ud654"]];
      out.note = "If you're unwell, see a doctor first. This reading is only a guide to your daily rhythm.";
    } else {
      out.v = verdict(x, q);
      if (q === "love" && out.v === "C" && (x.why.indexOf("gS") >= 0 || x.why.indexOf("gB") >= 0)) out.v = "C2";
      var key = (out.v === "D" || out.v === "E") && nextBetter ? out.v + "n" : out.v;
      var gTxt = (related && good[0]) ? ((good.length > 1 && HEAD[q][key].indexOf("\uac00\uc7a5") < 0 && HEAD[q][key].indexOf("{g}\uae4c\uc9c0") < 0 ? "" : "") + good[0]) : "a calmer stretch";
      out.head = HEAD[q][key].replace("{g}", gTxt).replace("{G}", cap(gTxt)).replace("{n}", nText);
      if ((out.v === "D" || out.v === "E") && good[0] && related) out.head += " Even so, " + good[0] + " tends to bring a small opening.";
      out.why = [];
      x.why.forEach(function (k) {
        if (k === "gS" || k === "gB") out.why.push("In " + Y + ", themes of " + ((Q[q].whyGods || {})[raw[k]] || WHY.gods[raw[k]]) + " tend to come forward.");
        else if (k === "weak") out.why.push(WHY.weak[q] || WHY.weak.work);
        else out.why.push(WHY[k]);
      });
      if (nextBetter && (out.v === "D" || out.v === "E")) out.why.push((Y + 1) + " tends to be a smoother year for this than " + Y + ".");
      if (!out.why.length) out.why.push(WHY.none[q]);
      out.why = out.why.filter(function (v, i, a) { return a.indexOf(v) === i; }).slice(0, 4);
    }
    out.when = { good: good, care: careM, careCommon: !careOwn };
    out.try = TRY[q];
    return out;
  }
  root.KSajuAskEn = { Q: Q, answer: answer, score: score, verdict: verdict };
})(typeof window !== "undefined" ? window : this);
;
(function () {
  "use strict";
  var ORDER = [["love", "Love & relationships"], ["exam", "Exams & applications"], ["money", "Money & business"], ["work", "Job change & work"], ["home", "Home & moving"], ["body", "Health & pace"], ["people", "Friends, family & coworkers"], ["all", "Overview"]];
  var LEGAL = "Saju is a traditional way of reading tendencies and life rhythms, not a scientifically proven prediction. Use this as a prompt for reflection; for important decisions about health, law, money or career, please talk to a qualified professional.";
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  var MN = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  function mon(x) { var best = 99, at = 1e9; for (var i = 0; i < 12; i++) { var j = x.indexOf(MN[i]); if (j >= 0 && j < at) { at = j; best = i + 1; } } return best; }
  function mname(m) { return MN[m - 1] ? MN[m - 1].slice(0, 3) : ""; }
  function byMon(a) { return a.slice().sort(function (p, q) { return mon(p) - mon(q); }); }
  var QF = { q: null, out: null, inp: null };
  function label(k, y) { for (var i = 0; i < ORDER.length; i++) if (ORDER[i][0] === k) return k === "all" ? "Your " + y + " overview" : ORDER[i][1]; return k; }
  QF.picker = function (box) {
    var y = new Date().getMonth() === 11 ? new Date().getFullYear() + 1 : new Date().getFullYear();
    var h = '<legend>What\'s on your mind? <small>(pick one, or skip)</small></legend><div class="qf-btns">';
    ORDER.forEach(function (o) { h += '<button type="button" data-q="' + o[0] + '" aria-pressed="false">' + esc(o[0] === "all" ? "Your " + y + " overview" : o[1]) + "</button>"; });
    box.innerHTML = h + "</div>";
    box.addEventListener("click", function (e) {
      var b = e.target.closest("button[data-q]"); if (!b) return;
      var on = b.getAttribute("aria-pressed") !== "true";
      box.querySelectorAll("button[data-q]").forEach(function (x) { x.setAttribute("aria-pressed", "false"); });
      if (on) b.setAttribute("aria-pressed", "true");
      QF.q = on ? b.getAttribute("data-q") : null;
    });
  };
  function ans(q) {
    var R = window.KsRead, C = window.KsCore, S = window.Solar;
    var o = R.build(C, S, QF.inp), on = R.build(C, S, QF.inp, new Date(o.year, 0, 15 + 365));
    return window.KSajuAskEn.answer(o.raw, q, o.year, on.raw);
  }
  function bar(a) {
    var g = a.when.good.map(mon), c = a.when.care.map(mon), h = '<div class="qf-bar" role="img" aria-label="' + a.year + ' month by month. Good windows: ' + g.map(function (m) { return MN[m - 1]; }).join(" and ") + ". Take it easy: " + c.map(function (m) { return MN[m - 1]; }).join(" and ") + '.">';
    for (var m = 1; m <= 12; m++) h += '<div class="qf-m ' + (g.indexOf(m) >= 0 ? "g" : c.indexOf(m) >= 0 ? "c" : "") + '"><i></i><span>' + m + "</span></div>";
    return h + '</div><div class="qf-key"><b class="kg"></b>Good window <b class="kc"></b>Take it easy <em>Windows begin early in the month and run about a month</em></div>';
  }
  function care(a) {
    if (a.when.careCommon) return '<div class="qf-common"><b class="tc">Slower months</b><span>' + byMon(a.when.care).map(function (x) { return mname(mon(x)); }).join(", ") + " <em>\u00b7 same for every question</em></span></div>";
    return '<div class="qf-wl"><b class="tc">Take it easy</b><ul>' + byMon(a.when.care).map(function (x) { return "<li>" + esc(x.charAt(0).toUpperCase() + x.slice(1)) + "</li>"; }).join("") + "</ul></div>";
  }
  QF.answerHtml = function (q) {
    var a = ans(q);
    var h = '<div class="qf-chip">Your question \u00b7 ' + esc(label(q, a.year)) + "</div>";
    h += '<section class="qf-ans"><p class="qf-lbl">' + a.year + ", in one line</p><h2>" + esc(a.head) + "</h2>" + bar(a) + "</section>";
    h += '<p class="qf-legal">' + esc(LEGAL) + "</p>";
    h += '<section class="qf-sec"><h3>Why we read it this way</h3><ul class="qf-why">' + a.why.map(function (w) { return "<li>" + esc(w) + "</li>"; }).join("") + "</ul></section>";
    h += '<section class="qf-sec"><h3>When</h3><div class="qf-wl"><b class="tg">Good window</b><ul>' + byMon(a.when.good).map(function (x) { return "<li>" + esc(x.charAt(0).toUpperCase() + x.slice(1)) + "</li>"; }).join("") + "</ul></div>" + care(a) + "</section>";
    h += '<section class="qf-sec"><h3>Things to try until then</h3><ol class="qf-try">' + a.try.map(function (t, i) { return "<li><b>" + (i + 1) + "</b>" + esc(t) + "</li>"; }).join("") + "</ol>" + (a.note ? '<p class="qf-note">' + esc(a.note) + "</p>" : "") + "</section>";
    h += '<section class="qf-again"><h3>Curious about something else?</h3><div class="qf-btns sm">' + ORDER.map(function (o) { return '<button type="button" data-qa="' + o[0] + '"' + (o[0] === q ? ' class="now" aria-current="true"' : "") + ">" + esc(label(o[0], a.year)) + (o[0] === q ? " \u00b7 Viewing now" : "") + "</button>"; }).join("") + "</div></section>";
    return h;
  };
  QF.wrap = function (full, inp) {
    QF.inp = inp;
    if (!QF.q || QF.q === "all") return full;
    return '<div id="qf-box">' + QF.answerHtml(QF.q) + '</div><details class="qf-more"><summary>See your full reading</summary>' + full + "</details>";
  };
  QF.bind = function (res) {
    var box = res.querySelector("#qf-box"); if (!box) return;
    box.addEventListener("click", function (e) {
      var b = e.target.closest("button[data-qa]"); if (!b || b.classList.contains("now")) return;
      if (b.getAttribute("data-qa") === "all") { var d = res.querySelector(".qf-more"); if (d) { d.open = true; d.scrollIntoView({ behavior: "smooth", block: "start" }); } return; }
      box.innerHTML = QF.answerHtml(b.getAttribute("data-qa")); box.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  };
  window.KSajuQF = QF;
})();
;
(function () {
  var QF = window.KSajuQF; if (!QF) return;
  var st = document.createElement("style"); st.textContent = "/* qf */\n.qf-pick{--line:#3A352B;--acc:#E6C27A;--card:#1A1915;--fg:#EDE6D6}\n.qf-pick legend small{font-weight:400;font-size:14px;color:#A39B8B}\n.qf-btns{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:8px;word-break:keep-all}\n.qf-btns button{font:700 17px \"Noto Sans KR\",sans-serif;padding:15px 8px;border-radius:10px;border:1.5px solid #3A352B;background:#1A1915;color:#EDE6D6;cursor:pointer}\n.qf-btns button:first-child,.qf-btns button:last-child{grid-column:span 2}\n.qf-btns button[aria-pressed=\"true\"]{border-color:#E6C27A;box-shadow:inset 0 0 0 1.5px #E6C27A;background:#2A2418}\n.qf-btns.sm{gap:8px}.qf-btns.sm button{font-size:15px;padding:11px 6px}\n.qf-btns.sm button.now{opacity:.55;border-style:dashed;cursor:default}\n#qf-box{word-break:keep-all;color:#EDE6D6}\n.qf-chip{display:inline-block;background:#3A3222;border-radius:999px;padding:6px 14px;font-weight:700;font-size:15px;margin-bottom:12px}\n.qf-ans{background:#1A1915;border:1.5px solid #E6C27A;border-radius:12px;padding:16px 16px 14px}\n.qf-lbl{font-size:14px;font-weight:700;color:#E6C27A;margin:0}\n.qf-ans h2{font-family:\"Noto Serif KR\",serif;font-size:23px;line-height:1.42;margin:6px 0 14px}\n.qf-bar{display:grid;grid-template-columns:repeat(12,1fr);gap:3px}\n.qf-m i{display:block;height:22px;border-radius:4px;background:#3A352B;opacity:.55}\n.qf-m.g i{background:#8FCB9F;opacity:1}.qf-m.c i{background:#E58E7E;opacity:.85}\n.qf-m span{display:block;text-align:center;font-size:13px;color:#A39B8B;margin-top:3px}\n.qf-m.g span{color:#8FCB9F;font-weight:700}.qf-m.c span{color:#E58E7E;font-weight:700}\n.qf-key{font-size:13px;color:#A39B8B;margin-top:6px;display:flex;align-items:center;gap:5px;flex-wrap:wrap}\n.qf-key b{display:inline-block;width:12px;height:12px;border-radius:3px}.qf-key .kg{background:#8FCB9F}.qf-key .kc{background:#E58E7E;margin-left:6px}\n.qf-key em{font-style:normal;margin-left:auto}\n.qf-legal{font-size:14px;line-height:1.6;color:#A39B8B;border-left:3px solid #3A352B;padding:4px 0 4px 10px;margin:10px 0 0}\n.qf-sec{margin-top:18px}.qf-sec h3,.qf-again h3{font-size:15px;color:#E6C27A;margin:0 0 6px}\n.qf-why{list-style:none;padding:0;margin:0}.qf-why li{font-size:17px;line-height:1.6;color:#CFC6B4;padding-left:14px;position:relative;margin-bottom:4px}\n.qf-why li:before{content:\"\";position:absolute;left:0;top:.72em;width:5px;height:5px;border-radius:50%;background:#E6C27A}\n.qf-wl{display:flex;gap:10px;align-items:flex-start;margin-bottom:8px}.qf-wl ul{list-style:none;padding:0;margin:0}.qf-wl li{font-size:17px;line-height:1.55;color:#CFC6B4}\n.qf-wl b,.qf-common b{flex:none;font-size:13px;padding:3px 9px;border-radius:999px;min-width:86px;text-align:center;margin-top:3px}\n.qf-sec .tg{background:#23392B;color:#8FCB9F}.qf-sec .tc{background:#3D2621;color:#E58E7E}\n.qf-common{display:flex;gap:10px;align-items:center;margin-top:4px;padding-top:10px;border-top:1px dashed #3A352B}.qf-common span{font-size:16px;color:#CFC6B4}.qf-common em{font-style:normal;font-size:14px;color:#A39B8B;margin-left:6px}\n.qf-try{list-style:none;padding:0;margin:0}.qf-try li{display:flex;gap:10px;font-size:17px;line-height:1.55;color:#CFC6B4;margin-bottom:8px}\n.qf-try li b{flex:none;width:24px;height:24px;border-radius:50%;background:#EDE6D6;color:#111111;font-size:14px;display:grid;place-items:center;margin-top:2px}\n.qf-note{font-size:15px;color:#A39B8B;margin-top:4px}\n.qf-again{margin-top:20px}\n.qf-more{margin-top:18px;border:1.5px solid #3A352B;border-radius:10px;padding:14px 16px}\n.qf-more>summary{font-size:16px;font-weight:700;cursor:pointer;list-style:none;display:flex;justify-content:space-between;min-height:24px}\n.qf-more>summary::-webkit-details-marker{display:none}.qf-more>summary:after{content:\"\uff0b\";color:#E6C27A}.qf-more[open]>summary:after{content:\"\uff0d\"}\n#result,#qf-box,.qf-more{scroll-margin-top:140px}\n\n.qf-pick{border:0;padding:0;margin:14px 0}.qf-pick legend{font-size:17px;font-weight:700;color:#EDE6D6;margin-bottom:4px}\n#qf-full-btn{margin-top:18px;width:100%;border:1.5px solid #3A352B;border-radius:10px;padding:14px 16px;font-weight:700;font-size:16px;background:#1A1915;color:#EDE6D6;display:flex;justify-content:space-between;cursor:pointer}#qf-full-btn:after{content:\"\uff0b\";color:#E6C27A}#qf-full-btn[aria-expanded=\"true\"]:after{content:\"\uff0d\"}\n\n#qf-wrap,#qf-pick{scroll-margin-top:110px}" + "\n#scw-result.qf-hide{display:none!important}\n#qf-wrap ul,#qf-wrap ol{list-style:none!important;padding:0!important;margin:0!important}#qf-wrap li{list-style:none!important;margin-left:0!important}#qf-wrap li::marker{content:none}#qf-wrap .qf-wl li:before,#qf-wrap .qf-try li:before{content:none!important;display:none!important}#qf-wrap h3{font-size:15px!important;line-height:1.4!important;border:0!important;padding:0!important;margin:0 0 6px!important;color:#E6C27A!important;font-weight:700!important;background:none!important}#qf-wrap h3:before,#qf-wrap h3:after{content:none!important;display:none!important}#qf-wrap .qf-legal{margin-top:12px!important;font-size:14px!important;color:#A39B8B!important;line-height:1.6!important}#qf-wrap .qf-try li b{color:#111111!important}#qf-wrap p{margin-bottom:0}"; document.head.appendChild(st);
  function boot() {
    var sub = document.getElementById("scw-submit"), root = document;
    if (!sub || !window.KSajuCore || !window.Solar || !window.KsRead || !window.KSajuAskEn) return false;
    if (document.getElementById("qf-pick")) return true;
    window.KsCore = window.KsCore || window.KSajuCore;
    var fs = document.createElement("fieldset"); fs.className = "qf-pick"; fs.id = "qf-pick"; sub.parentNode.insertBefore(fs, sub); QF.picker(fs);
    function v(id) { var e = document.getElementById(id); return e ? e.value : ""; }
    sub.addEventListener("click", function () {
      setTimeout(function () {
        var res = document.getElementById("scw-result"); if (!res) return;
        var old = document.getElementById("qf-wrap"); if (old) old.outerHTML = "";
        res.classList.remove("qf-hide");
        if (!QF.q || QF.q === "all") return;
        if (res.hidden || getComputedStyle(res).display === "none") return;
        var ct = root.querySelector('input[name="scw-caltype"]:checked'), tuE = document.getElementById("scw-hour-unknown"), tu = tuE ? tuE.checked : true;
        var inp = { year: +v("scw-year"), month: +v("scw-month"), day: +v("scw-day"), calendar: ct ? ct.value : "solar", isLeapMonth: !!(document.getElementById("scw-leap") || {}).checked,
          timeUnknown: tu, hour: tu ? 0 : +v("scw-hour"), minute: tu ? 0 : +v("scw-minute"), city: v("scw-city") || "seoul" };
        var wrap = document.createElement("div"); wrap.id = "qf-wrap";
        try { QF.inp = inp; wrap.innerHTML = '<div id="qf-box">' + QF.answerHtml(QF.q) + '</div><button type="button" id="qf-full-btn" aria-expanded="false" aria-controls="scw-result">See your full reading</button>'; }
        catch (e) { return; }
        res.parentNode.insertBefore(wrap, res); res.classList.add("qf-hide");
        var fb = document.getElementById("qf-full-btn");
        fb.addEventListener("click", function () { var o = fb.getAttribute("aria-expanded") !== "true"; fb.setAttribute("aria-expanded", String(o)); fb.textContent = o ? "Hide full reading" : "See your full reading"; res.classList.toggle("qf-hide", !o); });
        wrap.addEventListener("click", function (e) {
          var b = e.target.closest("button[data-qa]"); if (!b || b.classList.contains("now")) return;
          if (b.getAttribute("data-qa") === "all") { fb.setAttribute("aria-expanded", "true"); fb.textContent = "Hide full reading"; res.classList.remove("qf-hide"); res.scrollIntoView({ behavior: "smooth", block: "start" }); return; }
          document.getElementById("qf-box").innerHTML = QF.answerHtml(b.getAttribute("data-qa"));
        });
        wrap.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 80);
    });
    return true;
  }
  if (!boot()) { var n = 0, t = setInterval(function () { if (boot() || ++n > 40) clearInterval(t); }, 250); }
})();
