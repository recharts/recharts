import{r as p,R as t}from"./iframe-xSamMAt2.js";import{L as n}from"./LineChart-b4BQYKQH.js";import{R as s}from"./zIndexSlice-B6D6nz-k.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-B4aimlQm.js";import{X as d}from"./XAxis-BWXm8WcY.js";import{Y as y}from"./YAxis-5PmpudOZ.js";import{L as u}from"./Legend-gyu4i9r7.js";import{L as h}from"./Line-TMllpal6.js";import{T as g}from"./Tooltip-DZsyM_AL.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-D6nDSK0V.js";import"./resolveDefaultProps-CtACSbDX.js";import"./get-cmkoey9f.js";import"./axisSelectors-DpYndHRi.js";import"./redux-toolkit.esm-CSe0YdrT.js";import"./index-BzYhw7Lt.js";import"./index-CWLdq_UW.js";import"./polarAxisSelectors-YAUNslfK.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DFzsg-L-.js";import"./index-CEUvqRlK.js";import"./index-COYBghZ-.js";import"./renderedTicksSlice-CDedQplA.js";import"./index-l1LLXQv5.js";import"./fillDefinitions-DCVd5027.js";import"./CartesianChart-DeImSvwo.js";import"./chartDataContext-Cw90ouW-.js";import"./CategoricalChart-hgi4u2Cj.js";import"./CartesianAxis-BmjIZ0ze.js";import"./Layer-CTGc-K0x.js";import"./Text-Bj5BgFXV.js";import"./ZIndexLayer-CcrcQCA5.js";import"./Label-BmcTDRwN.js";import"./types-Dtqsw26i.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./Symbols-8NcEaW1n.js";import"./symbol-CaD_siND.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-DjkJSqwp.js";import"./uniqBy-CSMnZM2x.js";import"./iteratee-DE2nildX.js";import"./isArguments-D_mRQkS-.js";import"./getRadiusAndStrokeWidthFromDot-CJL8Ut-m.js";import"./Curve-DX4EHsBg.js";import"./step-CGNkKFow.js";import"./useZoomAwareAnimation-C-5zgueW.js";import"./dataEntryStyles-7xRwLWjJ.js";import"./ActivePoints-o7DdhO5e.js";import"./Dot-ByAvfgcx.js";import"./activeStyles-DhY_mseZ.js";import"./useAnimationId-MZK6ttd2.js";import"./ErrorBarContext-DbhMGC4y.js";import"./SetGraphicalItem-Jn4xtAjv.js";import"./ActiveShapeUtils-8tt5vLaA.js";import"./useEffectiveDataKey-Cw5fZiBr.js";import"./Cross-D5BWuDBs.js";import"./Rectangle-B103WnDL.js";import"./util-Dxo8gN5i.js";import"./Sector-DF2JgEQk.js";const wt={component:n,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(n,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},xt=["ToggleBetweenDataKeys"];var a,i,m;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
  render: () => {
    const [dataKey, setDataKey] = useState('pv');
    return <>
        <button type="button" onClick={() => {
        if (dataKey === 'pv') {
          setDataKey('uv');
        } else {
          setDataKey('pv');
        }
      }}>
          Change Data Key
        </button>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart width={500} height={400} data={pageData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Legend />
            <Line type="monotone" dataKey={dataKey} stroke="#8884d8" activeDot={{
            r: 8
          }} />
            <Tooltip />
          </LineChart>
        </ResponsiveContainer>
      </>;
  }
}`,...(m=(i=e.parameters)==null?void 0:i.docs)==null?void 0:m.source}}};export{e as ToggleBetweenDataKeys,xt as __namedExportsOrder,wt as default};
