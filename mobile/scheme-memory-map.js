/* Accessible, source-driven memory map for the eight existing digital schemes.
 * Labels, forms, rules and examples are rendered from data/core.json; no facts are invented.
 * This is a pedagogical visual layer, not a facsimile of a handwritten page.
 */
const React=require('react');
const {View,Text}=require('react-native');
const COLORS={blue:'#DCEBFA',green:'#DFF1E5',orange:'#FCE9D4',violet:'#ECE4FA',red:'#F9DFDF',ink:'#17324D',muted:'#61758A'};
function SchemeMemoryMap({scheme,index=0}){
 const rows=scheme.rows||scheme.forms||[];
 const examples=(scheme.examples||[]).slice(0,4);
 const formTitle=index<4?'Лица и формы':'Ключевые выражения';
 return <View style={{gap:9,marginVertical:8}}>
  <View style={{alignItems:'center'}}>
   <View style={{backgroundColor:COLORS.blue,borderRadius:15,padding:12,width:'100%',borderWidth:1,borderColor:'#B9D2EB'}}>
    <Text style={{fontSize:10,fontWeight:'800',letterSpacing:1,color:COLORS.ink}}>ЦЕНТРАЛЬНОЕ ПРАВИЛО</Text>
    <Text style={{fontSize:15,fontWeight:'800',color:COLORS.ink,marginTop:4}}>{scheme.name}</Text>
    <Text style={{fontSize:13,color:COLORS.ink,lineHeight:19,marginTop:5}}>{scheme.rule}</Text>
   </View>
   <Text style={{fontSize:17,color:COLORS.muted,fontWeight:'800'}}>↓</Text>
  </View>
  <View style={{backgroundColor:COLORS.green,borderRadius:15,padding:11,borderWidth:1,borderColor:'#B8DCC5',gap:7}}>
   <Text style={{fontSize:10,fontWeight:'800',letterSpacing:1,color:COLORS.ink}}>{formTitle.toLocaleUpperCase('ru')}</Text>
   <View style={{flexDirection:'row',flexWrap:'wrap',gap:7}}>
    {rows.map((row,i)=><View key={i} style={{backgroundColor:'#FFFFFF',borderRadius:10,paddingVertical:8,paddingHorizontal:10,minWidth:'46%',flexGrow:1}}>
     <Text style={{fontSize:12,color:COLORS.muted,fontWeight:'700'}}>{String(row[0])}</Text>
     <Text style={{fontSize:14,color:COLORS.ink,fontWeight:'800',marginTop:3}}>{String(row[1])}</Text>
    </View>)}
   </View>
  </View>
  {examples.length>0&&<>
   <View style={{alignItems:'center'}}><Text style={{fontSize:17,color:COLORS.muted,fontWeight:'800'}}>↓</Text></View>
   <View style={{backgroundColor:COLORS.violet,borderRadius:15,padding:11,borderWidth:1,borderColor:'#D6C8EF',gap:7}}>
    <Text style={{fontSize:10,fontWeight:'800',letterSpacing:1,color:COLORS.ink}}>ПРИМЕРЫ ДЛЯ ЗАПОМИНАНИЯ</Text>
    {examples.map((ex,i)=><View key={i} style={{backgroundColor:'#FFFFFF',borderRadius:10,padding:9,gap:3}}>
     <Text style={{fontSize:14,fontWeight:'800',color:COLORS.ink}}>{Array.isArray(ex)?String(ex[0]):String(ex)}</Text>
     {Array.isArray(ex)&&ex[1]?<Text style={{fontSize:12,color:COLORS.muted}}>{String(ex[1])}</Text>:null}
    </View>)}
   </View>
  </>}
  <View style={{backgroundColor:COLORS.orange,borderRadius:11,padding:9,borderWidth:1,borderColor:'#F1D0A9'}}>
   <Text style={{fontSize:11,color:COLORS.ink,lineHeight:16}}>Как запоминать: правило → форма или конструкция → собственный пример. Сначала воспроизведи без подсказки, затем открой таблицу и проверь себя.</Text>
  </View>
 </View>;
}
module.exports=SchemeMemoryMap;
