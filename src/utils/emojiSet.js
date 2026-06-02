// 角色图片资源集合
// 22 张素材图 (02.png ~ 23.png)
const ALL_IMAGES = [
  '02', '03', '04', '05', '06',
  '07', '08', '09', '10', '11',
  '12', '13', '14', '15', '16',
  '17', '18', '19', '20', '21',
  '22', '23',
]

// 根据需要的数量随机选取图片 ID
export function getEmojiSet(count) {
  const shuffled = [...ALL_IMAGES].sort(() => Math.random() - 0.5)
  return shuffled.slice(0, count)
}

// 获取图片路径
export function getImagePath(id) {
  return `/assets/${id}.png`
}

export { ALL_IMAGES }
