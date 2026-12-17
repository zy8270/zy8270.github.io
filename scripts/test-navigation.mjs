// node scripts/test-navigation.mjs
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import vm from 'node:vm'

const html = readFileSync(new URL('../docs/public/nav/index.html', import.meta.url), 'utf8')
const script = html.match(/<script>([\s\S]+?)<\/script>/)[1]
function scan(search, canCopy = true) {
  const elements = {}
  function getElementById(id) {
    return elements[id] ??= { hidden: true, addEventListener(type, cb) { this[type] = cb } }
  }
  const clipboard = { async writeText(value) {
    if (!canCopy) throw Error('Clipboard unavailable')
    this.text = value
  } }
  vm.runInNewContext(script, {
    document: {getElementById}, location: {search}, URLSearchParams,
    navigator: {clipboard, userAgent: 'MicroMessenger'}, setTimeout() {}, clearTimeout() {},
  })
  return {elements, clipboard}
}

// 前两列是水印和复制值，后两列是旧版已经验证过的地图终点。
const samples = [
  ['23.129112', '113.264385', '23.126435', '113.269715'],
  ['33.610160', '119.015285', '33.608765', '119.020742'],
  ['20.031971', '110.331190', '20.029924', '110.335561'],
  ['22.319303', '114.169361', '22.316554', '114.174328'],
  ['22.198745', '113.543873', '22.195806', '113.548976'],
  ['39.915000', '116.404000', '39.916404', '116.410244'],
  ['39.9150', '116.4040', '39.916404', '116.410244'],
  ['39.91500', '116.40400', '39.916404', '116.410244'],
]
async function check(lat, lng, mapLat, mapLng, flag) {
  const query = '?lat=' + lat + '&lng=' + lng + flag
  const {elements: el, clipboard} = scan(query)
  assert.equal(el.page.hidden, false)
  assert.equal(el.lat.textContent, lat)
  assert.equal(el.lng.textContent, lng)
  await el.copy.click()
  assert.equal(clipboard.text, lat + ',' + lng)
  const fallback = scan(query, false).elements
  await fallback.copy.click()
  assert.equal(fallback.manual.textContent, '请长按复制 ' + lat + ',' + lng)
  for (const [id, key] of [['amap','to'], ['baidu','location'], ['tencent','tocoord'], ['apple','daddr']]) {
    const url = new URL(el[id].href)
    assert.equal(url.searchParams.get(key), id === 'amap' ? mapLng + ',' + mapLat : mapLat + ',' + mapLng)
  }
}
for (const [lat, lng, mapLat, mapLng] of samples) {
  await check(lat, lng, mapLat, mapLng, '&map=gcj02')
  await check(mapLat, mapLng, mapLat, mapLng, '') // 旧照片不重复转换
}
await check('-23.125000', '-113.250000', '-23.125000', '-113.250000', '')
for (const query of ['?lat=0&lng=0', '?lat=91&lng=10', '?lat=1&lat=2&lng=0', '?lat=23&lng=114&map=x',
  '?lat=23&lng=114&map=gcj02&map=gcj02', '?lat=90&lng=100&map=gcj02']) {
  assert.equal(scan(query).elements.error.hidden, false)
}
console.log('Navigation page checks passed')
