export function load(store,key) {
  try {
    const raw=JSON.parse(store.getItem(key));
    if(raw?.version===1&&typeof raw.dark==='boolean')return raw.dark?'dark':'light';
    if(raw?.version===2&&['dark','light','system'].includes(raw.theme)) return raw.theme;
  }catch{}
  return 'system';
}
export function save(store,key,theme){
  if(!['dark','light','system'].includes(theme))throw RangeError('theme');
  store.setItem(key,JSON.stringify({version:2,theme}));
}
