export default function CatCafeteriaApp() {
  const menuItems = [
    {
      name: '樱花西餐厅',
      type: '西餐',
      price: '¥38',
      img: 'https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=1200&auto=format&fit=crop',
    },
    {
      name: '猫爪中餐厅',
      type: '中餐',
      price: '¥22',
      img: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=1200&auto=format&fit=crop',
    },
    {
      name: '喵喵拉面屋',
      type: '拉面',
      price: '¥26',
      img: 'https://images.unsplash.com/photo-1617093727343-374698b1b08d?q=80&w=1200&auto=format&fit=crop',
    },
    {
      name: '奶油甜品店',
      type: '甜品',
      price: '¥18',
      img: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?q=80&w=1200&auto=format&fit=crop',
    },
    {
      name: '星空饮料站',
      type: '饮品',
      price: '¥15',
      img: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?q=80&w=1200&auto=format&fit=crop',
    },
  ]

  const reviewImages = [
    'https://images.unsplash.com/photo-1488477181946-6428a0291777?q=80&w=1200&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?q=80&w=1200&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1515003197210-e0cd71810b5f?q=80&w=1200&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=1200&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1621303837174-89787a7d4729?q=80&w=1200&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1519864600265-abb23847ef2c?q=80&w=1200&auto=format&fit=crop',
  ]

  const rankingUsers = [
    ['草莓奶盖', 42],
    ['奶油小猫', 36],
    ['月亮邮递员', 28],
    ['芝士布丁猫', 24],
    ['樱花气泡水', 22],
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-pink-100 text-gray-700 overflow-hidden relative">
      <div className="absolute inset-0 opacity-20 pointer-events-none bg-[radial-gradient(circle_at_20px_20px,_#f9a8d4_2px,_transparent_0)] bg-[length:60px_60px]" />

      <style>{`
        @keyframes float {
          0% { transform: translateY(0px); }
          50% { transform: translateY(-6px); }
          100% { transform: translateY(0px); }
        }

        .floaty {
          animation: float 3s ease-in-out infinite;
        }
      `}</style>

      <header className="bg-pink-100 border-b border-pink-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-8 flex flex-col lg:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-6">
            <div className="bg-white rounded-3xl p-6 shadow-lg border border-pink-200">
              <h1 className="text-5xl font-black text-pink-400">猫猫食堂</h1>
              <p className="text-pink-500 mt-2">一起分享校园里的美味与快乐 ♡ 🐱</p>
            </div>

            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1574158622682-e40e69881006?q=80&w=1200&auto=format&fit=crop"
                alt="布偶猫"
                className="w-64 h-40 object-cover rounded-3xl border-4 border-white shadow-xl"
              />

              <div className="absolute -bottom-2 left-6 bg-white px-4 py-2 rounded-full text-pink-500 shadow">
                趴在食堂旁边的布偶猫 🐾
              </div>
            </div>
          </div>

          <button className="bg-pink-400 hover:bg-pink-500 transition text-white px-8 py-4 rounded-full text-xl font-bold shadow-lg">
            ✎ 写点评
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8 grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-6">
        <section className="space-y-6">
          <div className="bg-white rounded-3xl p-6 shadow-lg border border-pink-100">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-3xl font-black text-pink-500">🐾 猫猫学校五大食堂菜单</h2>
                <p className="text-gray-500 mt-1">五个食堂 · 上百种料理 · 支持线上外卖</p>
              </div>

              <button className="bg-pink-400 text-white px-5 py-3 rounded-2xl font-bold shadow">
                🛵 美团外卖
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-4">
              {menuItems.map((item, index) => (
                <div
                  key={index}
                  className="bg-pink-50 rounded-3xl overflow-hidden border border-pink-100"
                >
                  <img
                    src={item.img}
                    alt={item.name}
                    className="w-full h-40 object-cover"
                  />

                  <div className="p-4">
                    <div className="font-bold text-pink-500">{item.name}</div>
                    <div className="text-sm text-gray-500 mt-1">{item.type}</div>

                    <div className="flex items-center justify-between mt-3">
                      <span className="text-xl font-black text-pink-500">{item.price}</span>

                      <button className="bg-pink-400 text-white px-3 py-2 rounded-xl text-sm">
                        加入订单
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-3xl p-6 shadow-lg border border-pink-100">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-pink-500">🍰 最新真实点评动态</h2>
              <div className="bg-pink-100 text-pink-500 px-4 py-2 rounded-full">实时发送中</div>
            </div>

            <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-5 mt-6">
              {reviewImages.map((img, index) => (
                <div
                  key={index}
                  className="bg-pink-50 rounded-3xl overflow-hidden border border-pink-100"
                >
                  <img src={img} alt="食物" className="w-full h-52 object-cover" />

                  <div className="p-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={`https://api.dicebear.com/7.x/anime/svg?seed=user${index}`}
                        alt="头像"
                        className="w-10 h-10 rounded-full bg-white"
                      />

                      <div>
                        <div className="font-semibold">猫咪同学_{index + 1}</div>
                        <div className="text-xs text-gray-400">刚刚发布</div>
                      </div>
                    </div>

                    <p className="mt-3 text-sm text-gray-600 leading-7">
                      这个也太好吃了吧！！已经准备下次再来吃了 🐱💕
                    </p>

                    <div className="flex items-center justify-between mt-4">
                      <div className="text-pink-500 font-bold">⭐ 8.{index}</div>

                      <button className="bg-white border border-pink-200 px-3 py-2 rounded-xl text-sm">
                        查看评论
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-3xl p-6 shadow-lg border border-pink-100">
            <div className="flex gap-5 flex-col xl:flex-row">
              <img
                src="https://images.unsplash.com/photo-1621303837174-89787a7d4729?q=80&w=1200&auto=format&fit=crop"
                alt="草莓蛋糕"
                className="w-full xl:w-60 h-60 object-cover rounded-3xl"
              />

              <div className="flex-1">
                <div className="flex items-center gap-3">
                  <img
                    src="https://api.dicebear.com/7.x/anime/svg?seed=strawberrycat"
                    alt="头像"
                    className="w-12 h-12 rounded-full"
                  />

                  <div>
                    <div className="font-bold text-lg">草莓奶盖</div>
                    <div className="text-xs text-gray-400">今天 12:30</div>
                  </div>
                </div>

                <p className="mt-4 leading-8 text-gray-700">
                  今天的猫咪草莓蛋糕太可爱了吧！奶油超级绵密，草莓也超新鲜！
                </p>

                <div className="grid grid-cols-5 gap-4 mt-5 text-center">
                  {[
                    ['口味', 9],
                    ['温度', 8],
                    ['外观', 10],
                    ['排队', 6],
                    ['平均', 8.3],
                  ].map(([label, value]) => (
                    <div key={String(label)}>
                      <div className="text-sm text-gray-500">{label}</div>
                      <div className="mt-2 text-pink-500 font-bold text-xl">{value}</div>
                    </div>
                  ))}
                </div>

                <div className="mt-5 flex gap-3">
                  <input
                    className="flex-1 rounded-full border border-pink-200 px-5 py-3"
                    placeholder="写下你的评论..."
                  />

                  <button className="bg-pink-400 text-white px-6 rounded-full">
                    发送
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        <aside className="space-y-6">
          <div className="bg-white rounded-3xl p-6 shadow-lg border border-pink-100 sticky top-4">
            <h2 className="text-2xl font-bold text-pink-500">写点评</h2>

            <div className="mt-6">
              <div className="font-semibold mb-3">上传图片</div>

              <div className="border-2 border-dashed border-pink-200 rounded-2xl h-36 flex flex-col items-center justify-center text-pink-300 text-sm bg-pink-50">
                ☁ 点击上传图片
                <div className="mt-2 text-xs">Claude AI 会检测是否为食物照片</div>
              </div>
            </div>

            <div className="mt-6">
              <div className="font-semibold mb-2">点评内容</div>

              <textarea
                className="w-full rounded-2xl border border-pink-200 p-4 h-32"
                placeholder="分享你的用餐体验吧～"
              />
            </div>

            <div className="space-y-5 mt-6">
              {[
                ['口味', 8],
                ['温度', 8],
                ['外观', 9],
                ['排队等待时间', 5],
              ].map(([label, value]) => (
                <div key={String(label)}>
                  <div className="flex justify-between text-sm mb-2">
                    <span>{label}</span>
                    <span className="text-pink-500 font-bold">{value}</span>
                  </div>

                  <input
                    type="range"
                    min="0"
                    max="10"
                    defaultValue={Number(value)}
                    className="w-full accent-pink-400"
                  />
                </div>
              ))}
            </div>

            <button className="w-full mt-6 bg-pink-400 hover:bg-pink-500 text-white py-3 rounded-2xl font-bold">
              发布点评
            </button>
          </div>

          <div className="bg-white rounded-3xl p-6 shadow-lg border border-pink-100">
            <h3 className="text-xl font-bold text-pink-500 mb-4">
              本周排行榜 🏆（全站上千名用户）
            </h3>

            <div className="space-y-4">
              {rankingUsers.map(([name, count], index) => (
                <div
                  key={String(name)}
                  className="flex items-center gap-3 bg-pink-50 rounded-2xl p-3"
                >
                  <div className="w-10 h-10 rounded-full bg-pink-300 text-white flex items-center justify-center font-bold">
                    {index + 1}
                  </div>

                  <img
                    src={`https://api.dicebear.com/7.x/anime/svg?seed=rank${index}`}
                    alt="头像"
                    className="w-12 h-12 rounded-full bg-white"
                  />

                  <div>
                    <div className="font-semibold">{name}</div>
                    <div className="text-sm text-gray-400">{count} 条点评</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-gradient-to-b from-pink-100 to-white rounded-3xl p-6 shadow-lg border border-pink-100 text-center">
            <img
              src="https://images.unsplash.com/photo-1518791841217-8f162f1e1131?q=80&w=1200&auto=format&fit=crop"
              alt="猫咪"
              className="w-44 h-44 rounded-full mx-auto object-cover border-4 border-white shadow-xl floaty"
            />

            <div className="mt-4 text-pink-500 font-bold text-lg">
              猫猫食堂里有上千名同学正在分享新的美食点评～
            </div>

            <div className="text-sm text-gray-500 mt-2">
              每 30 秒都会有新的猫咪甜品和梦幻饮料上传！
            </div>
          </div>
        </aside>
      </main>
    </div>
  )
}
