import { BeltIcon, C1Badge, WrestlerPicker } from "../components";

export default function StablesPage({
  filteredStables, stableFilter, setStableFilter,
  expandStable, setExpandStable, editingStable, setEditingStable,
  createStableOpen, setCreateStableOpen, stableForm, setStableForm,
  saveStable, startEditStable, deleteStable,
  records, status, getHotCold, getChampionBelts, getContenderBelts,
  PP,
}) {
  return (
    <div className="fi">
      <button className="btn" onClick={()=>{setCreateStableOpen(o=>!o);setEditingStable(null);setStableForm({name:"",members:["",""]});}} style={{width:"100%",background:"#1a1a2e",color:"#888",border:"1px solid #252535",fontSize:10,padding:"8px",marginBottom:createStableOpen?8:14}}>
        {createStableOpen?"▲ CANCEL":"+ CREATE STABLE / TAG TEAM"}
      </button>
      {createStableOpen&&(
        <div style={{background:"#0d0f1a",border:"1px solid #1e6bff33",borderRadius:8,padding:14,marginBottom:14}}>
          <div style={{fontSize:8,color:"#555",letterSpacing:2,marginBottom:8}}>NEW STABLE / TAG TEAM</div>
          <input className="inp" placeholder="Name..." value={stableForm.name} onChange={e=>setStableForm(p=>({...p,name:e.target.value}))} style={{marginBottom:8}} />
          <div style={{fontSize:8,color:"#555",letterSpacing:2,marginBottom:6}}>MEMBERS (min 2)</div>
          {stableForm.members.map((m,i)=>(
            <div key={i} style={{display:"flex",gap:5,alignItems:"flex-start",marginBottom:4}}>
              <div style={{flex:1}}><WrestlerPicker label={null} value={m} onSelect={v=>setStableForm(p=>({...p,members:p.members.map((x,j)=>j===i?v:x)}))} accentColor="#1e6bff" {...PP} /></div>
              {stableForm.members.length>2&&<button className="btn" onClick={()=>setStableForm(p=>({...p,members:p.members.filter((_,j)=>j!==i)}))} style={{background:"transparent",color:"#ff444455",border:"1px solid #ff444422",fontSize:11,padding:"7px 8px",flexShrink:0}}>✕</button>}
            </div>
          ))}
          <button className="btn" onClick={()=>setStableForm(p=>({...p,members:[...p.members,""]}))} style={{background:"#1a1a2e",color:"#666",border:"1px solid #252535",fontSize:9,padding:"5px 12px",width:"100%",marginBottom:8}}>+ ADD MEMBER</button>
          <button className="btn" onClick={saveStable} disabled={!stableForm.name.trim()||stableForm.members.filter(Boolean).length<2} style={{width:"100%",background:stableForm.name.trim()&&stableForm.members.filter(Boolean).length>=2?"#1e6bff":"#1a1a2e",color:stableForm.name.trim()&&stableForm.members.filter(Boolean).length>=2?"#fff":"#444",border:"none",fontSize:11,padding:"9px",fontWeight:900}}>✓ CREATE</button>
        </div>
      )}
      <div style={{display:"flex",gap:5,flexWrap:"wrap",marginBottom:14}}>
        {[["all","ALL"],["tag","TAG TEAMS"],["stable","STABLES"]].map(([v,l])=>(
          <button key={v} className="btn" onClick={()=>setStableFilter(v)} style={{background:stableFilter===v?"#1e6bff":"#0d0f1a",color:stableFilter===v?"#fff":"#444",border:`1px solid ${stableFilter===v?"#1e6bff":"#1a1a2e"}`,fontSize:9,padding:"4px 9px"}}>{l}</button>
        ))}
      </div>
      <div style={{display:"flex",flexDirection:"column",gap:6,marginBottom:20}}>
        {filteredStables.map(stable=>{
          const isOpen=expandStable===stable.id; const isEditing=editingStable===stable.id;
          return (
            <div key={stable.id} style={{background:"#0d0f1a",border:`1px solid ${isEditing?"#1e6bff44":"#1a1a2e"}`,borderRadius:7,overflow:isEditing?"visible":"hidden"}}>
              <div onClick={()=>!isEditing&&setExpandStable(isOpen?null:stable.id)} style={{padding:"10px 12px",display:"flex",alignItems:"center",gap:8,cursor:isEditing?"default":"pointer"}}>
                <div style={{flex:1}}>
                  <div style={{display:"flex",alignItems:"center",gap:6,marginBottom:2}}>
                    <span style={{fontSize:14,fontWeight:700,color:"#ddd"}}>{stable.name}</span>
                    <span style={{fontSize:7,background:stable.type==="Tag Team"?"#1e6bff22":"#f0b40022",color:stable.type==="Tag Team"?"#7eb8ff":"#f0b400",border:`1px solid ${stable.type==="Tag Team"?"#1e6bff33":"#f0b40033"}`,padding:"1px 5px",borderRadius:2,letterSpacing:1}}>{stable.type.toUpperCase()}</span>
                  </div>
                  <div style={{fontSize:10,color:"#555"}}>{stable.members.filter(Boolean).map((m,i)=>(
                    <span key={i}><span style={{color:getHotCold(m)==="hot"?"#ff8844":getHotCold(m)==="cold"?"#88aaff":status[m]?.injured?"#884444":"#666"}}>{m}</span>{i<stable.members.filter(Boolean).length-1&&<span style={{color:"#333"}}> · </span>}</span>
                  ))}</div>
                </div>
                {!isEditing&&(
                  <div style={{display:"flex",gap:5,flexShrink:0}}>
                    <button className="btn" onClick={e=>{e.stopPropagation();startEditStable(stable);}} style={{background:"#1a1a2e",color:"#888",border:"1px solid #252535",fontSize:9,padding:"4px 8px"}}>✏</button>
                    <button className="btn" onClick={e=>{e.stopPropagation();deleteStable(stable.id);}} style={{background:"transparent",color:"#ff444455",border:"1px solid #ff444422",fontSize:9,padding:"4px 8px"}}>✕</button>
                    <span style={{fontSize:10,color:"#333",alignSelf:"center"}}>{isOpen?"▲":"▼"}</span>
                  </div>
                )}
              </div>
              {isEditing&&(
                <div style={{borderTop:"1px solid #1e6bff33",padding:12,background:"#0a0c18"}}>
                  <div style={{fontSize:8,color:"#7eb8ff",letterSpacing:2,marginBottom:8}}>EDITING</div>
                  <input className="inp" value={stableForm.name} onChange={e=>setStableForm(p=>({...p,name:e.target.value}))} style={{marginBottom:8}} />
                  {stableForm.members.map((m,i)=>(
                    <div key={i} style={{display:"flex",gap:5,alignItems:"flex-start",marginBottom:4}}>
                      <div style={{flex:1}}><WrestlerPicker label={null} value={m} onSelect={v=>{setStableForm(p=>({...p,members:p.members.map((x,j)=>j===i?v:x)}))}} accentColor="#1e6bff" {...PP} /></div>
                      {stableForm.members.length>2&&<button className="btn" onClick={()=>setStableForm(p=>({...p,members:p.members.filter((_,j)=>j!==i)}))} style={{background:"transparent",color:"#ff444455",border:"1px solid #ff444422",fontSize:11,padding:"7px 8px",flexShrink:0}}>✕</button>}
                    </div>
                  ))}
                  <button className="btn" onClick={()=>setStableForm(p=>({...p,members:[...p.members,""]}))} style={{background:"#1a1a2e",color:"#666",border:"1px solid #252535",fontSize:9,padding:"5px 12px",width:"100%",marginBottom:8}}>+ ADD MEMBER</button>
                  <div style={{display:"flex",gap:6}}>
                    <button className="btn" onClick={saveStable} disabled={!stableForm.name.trim()||stableForm.members.filter(Boolean).length<2} style={{flex:1,background:stableForm.name.trim()&&stableForm.members.filter(Boolean).length>=2?"#1e6bff":"#1a1a2e",color:stableForm.name.trim()&&stableForm.members.filter(Boolean).length>=2?"#fff":"#444",border:"none",fontSize:11,padding:"8px",fontWeight:900}}>✓ SAVE</button>
                    <button className="btn" onClick={()=>{setEditingStable(null);setStableForm({name:"",members:["",""]});}} style={{background:"#1a1a2e",color:"#888",border:"1px solid #252535",fontSize:10,padding:"8px 12px"}}>CANCEL</button>
                  </div>
                </div>
              )}
              {isOpen&&!isEditing&&(
                <div style={{borderTop:"1px solid #1a1a2e",padding:"10px 12px"}}>
                  {stable.members.filter(Boolean).map(name=>{
                    const r=records[name]||{w:0,l:0,d:0}; const hc=getHotCold(name); const inj=status[name]?.injured;
                    const belts=getChampionBelts(name); const contenderOf=getContenderBelts(name);
                    return (
                      <div key={name} style={{display:"flex",alignItems:"center",gap:8,padding:"6px 0",borderBottom:"1px solid #14141e"}}>
                        <div style={{flex:1}}>
                          <div style={{display:"flex",alignItems:"center",gap:4,flexWrap:"wrap",marginBottom:2}}>
                            <span style={{fontSize:13,fontWeight:700,color:inj?"#884444":"#ccc"}}>{name}</span>
                            {hc==="hot"&&<span style={{fontSize:12}}>🔥</span>}{hc==="cold"&&<span style={{fontSize:12}}>🥶</span>}
                            {inj&&<span style={{fontSize:12}}>🤕</span>}
                            {belts.map(t=><span key={t.id} style={{display:"inline-flex",alignItems:"center",verticalAlign:"middle"}}><BeltIcon id={t.id} size={14} /></span>)}
                            {contenderOf.map(t=><C1Badge key={t.id} style={{fontSize:9}} />)}
                          </div>
                          {inj&&status[name]?.injuryNote&&<div style={{fontSize:9,color:"#aa5555",fontStyle:"italic"}}>{status[name].injuryNote}</div>}
                        </div>
                        <div style={{display:"flex",gap:0,borderRadius:3,overflow:"hidden"}}>
                          {[["W",r.w,"#1a3a1a","#66cc88"],["L",r.l,"#3a1a1a","#cc5555"],["D",r.d,"#2a2200","#ccaa44"]].map(([label,val,bg,col])=>(
                            <div key={label} style={{background:bg,padding:"3px 7px",textAlign:"center",borderRight:"1px solid #0d0f1a"}}>
                              <div style={{fontSize:12,fontWeight:900,color:col,lineHeight:1}}>{val}</div>
                              <div style={{fontSize:6,color:col,opacity:0.5,letterSpacing:1}}>{label}</div>
                            </div>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
        {filteredStables.length===0&&<div style={{color:"#333",textAlign:"center",padding:"20px 0",fontSize:12}}>No stables found</div>}
      </div>
    </div>
  );
}
