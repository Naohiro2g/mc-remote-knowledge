# マイクラの世界定数

- y_groundは地面に立つプレイヤーの下半身の標高
- y_sea, y_lavaはそのひとつ下のブロックの標高
- y_cloudは雲（厚さ4ブロック）の最下段ブロックの標高（26.xで雲の底面は192.33で、ブロック192の中にある。雲に触れない最上段の空気は191）
- y_steve_min, y_steve_maxはプレイヤー下半身の標高の最小値・最大値
- y_steve_maxは（今の所）常にy_max + 1である。
- ブロックを置ける高さは、y_minからy_maxまで（両端を含む）。McRemoteから置ける範囲も、プレイヤーが手で置ける範囲も同じ。
  Paperの`World#getMinHeight()`は-64、`World#getMaxHeight()`は320で、上端を含まない。McRemoteでは`Y_MIN=-64`、`Y_MAX=319`
  （human owner 2026-11-14）
- helloの`dimension_constants`（protocol `24.1.0`から）は、serverにあるdimensionごとに、下の表の`y_fluid`を除くkeyを、いつも全部返す。高さ（`y_min`、`y_max`、`y_steve_min`、`y_steve_max`）は稼働中のworldから、地形（`y_ground`、`y_sea`、`y_lava`、`y_cloud`）は表の`modern`の行から出し、表に無いdimensionの地形は`null`（`2026-12-09-04`）。helloの`world_constants`は`y_sea`だけのまま。
- **スーパーフラットは非対応**：Paper サーバ API では稼働中ワールドが superflat かどうかを高信頼に自己判定できず、hello の `world_constants` は world_type を問わず通常世代表（`overworld.modern` 等）の該当行のみを返す。`overworld_superflat` 系列の行は非対応系列の参考値であり、superflat を使う利用者は Y オフセット等の食い違いを自分で扱う（`2026-07-30-02`）。

コーディングの際は基本的にこれらの実値そのものを意識する必要はないが、クライアント側に通知されて、実ファイル化などによりIDEで補完可能状態になっていれば、知りたいときに確認できるようになる。
人間がこのファイルを直接読めば良い、ということかも知れない。

{
  "minecraft_world_constants": {
    "overworld": {
      "modern": {
        "description": "1.18 - latest",
        "y_steve_max": 320,
        "y_max": 319,
        "y_cloud": 192,
        "y_ground": 63,
        "y_sea": 62,
        "y_min": -64,
        "y_steve_min": -64
      },
      "legacy": {
        "description": "1.12.2 - 1.17",
        "y_steve_max": 256,
        "y_max": 255,
        "y_cloud": 128,
        "y_ground": 63,
        "y_sea": 62,
        "y_min": 0,
        "y_steve_min": 0
      },
      "mcpi": {
        "description": "Raspberry Pi Edition",
        "y_steve_max": 64,
        "y_cloud": 64,
        "y_max": 63,
        "y_ground": 0,
        "y_sea": -1,
        "y_min": -64,
        "y_steve_min": -64
      }
    },
    "overworld_superflat": {
      "modern": {
        "description": "1.18 - latest - classic",
        "y_steve_max": 320,
        "y_max": 319,
        "y_cloud": 192,
        "y_ground": -60,
        "y_sea": null,
        "y_min": -64,
        "y_steve_min": -64
      },
      "legacy": {
        "description": "1.12.2 - 1.17 - classic",
        "y_steve_max": 256,
        "y_max": 255,
        "y_cloud": 128,
        "y_ground": 4,
        "y_sea": null,
        "y_min": 0,
        "y_steve_min": 0
      },
      "mcpi": null
    },
    "nether": {
      "modern": {
        "description": "1.18 - latest",
        "y_steve_max": 256,
        "y_max": 255,
        "y_cloud": null,
        "y_ground": 32,
        "y_lava": 31,
        "y_min": 0,
        "y_steve_min": 0
      },
      "legacy": {
        "description": "1.12.2 - 1.17",
        "y_steve_max": 256,
        "y_max": 255,
        "y_cloud": null,
        "y_ground": 32,
        "y_lava": 31,
        "y_min": 0,
        "y_steve_min": 0
      },
      "mcpi": null
    },
    "the_end": {
      "modern": {
        "description": "1.18 - latest",
        "y_steve_max": 256,
        "y_max": 255,
        "y_cloud": null,
        "y_ground": null,
        "y_fluid": null,
        "y_min": 0,
        "y_steve_min": 0
      },
      "legacy": {
        "description": "1.12.2 - 1.17",
        "y_steve_max": 256,
        "y_max": 255,
        "y_cloud": null,
        "y_ground": null,
        "y_fluid": null,
        "y_min": 0,
        "y_steve_min": 0
      },
      "mcpi": null
    }
  }
}
