/* Pure, offline index of the existing original-derived digital grammar.
 * No fabricated content, automatic source-page pairing or progress mutation.
 */
const atlas=require('./content/course.json').atlas;
const normalize=value=>String(value??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLocaleLowerCase().replace(/\s+/g,' ').trim();
const ITEMS=Object.freeze(atlas.flatMap((section,sectionIndex)=>section.tables.map((table,tableIndex)=>Object.freeze({
 id:table.id,sectionIndex,tableIndex,sectionTitle:section.title,title:table.title,
 haystack:normalize([section.title,table.title,...table.headers,...table.rows.flat()].join(' ')),
 preview:table.rows.length?table.rows[0].map(String).join(' · '):''
}))));
function search(query,limit=25){
 const tokens=normalize(query).split(' ').filter(Boolean);
 if(!tokens.length)return [];
 return ITEMS.filter(item=>tokens.every(term=>item.haystack.includes(term))).slice(0,limit);
}
function adjacent(sectionIndex,tableIndex,direction){
 if(![-1,1].includes(direction))throw Error('Unsupported table direction');
 const index=ITEMS.findIndex(item=>item.sectionIndex===sectionIndex&&item.tableIndex===tableIndex);
 if(index<0)throw Error('Unknown grammar table');
 const target=ITEMS[index+direction];
 return target?{sectionIndex:target.sectionIndex,tableIndex:target.tableIndex}:null;
}
module.exports={ITEMS,normalize,search,adjacent};
