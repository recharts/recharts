import{r as p,R as t}from"./iframe-DZfJTIw5.js";import{L as n}from"./LineChart-DnT9m7Gd.js";import{R as s}from"./zIndexSlice-D367QOeS.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-CpJIfyhj.js";import{X as d}from"./XAxis-_3_5SKUf.js";import{Y as y}from"./YAxis-DmoDHip2.js";import{L as u}from"./Legend-vKDq1fjh.js";import{L as h}from"./Line-bjnK2tQS.js";import{T as g}from"./Tooltip-B689odrR.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-BEpzi2wv.js";import"./resolveDefaultProps-VdIrAHVm.js";import"./get-cmkoey9f.js";import"./axisSelectors-DQQ2XRDG.js";import"./redux-toolkit.esm-DtDLN2J2.js";import"./index-C-BlHFhq.js";import"./index-Djj6N2wC.js";import"./polarAxisSelectors-9RuZC31O.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Bsd-0iIx.js";import"./index-BN7SKSKb.js";import"./index-CtNa1L9u.js";import"./renderedTicksSlice-BxobEBa_.js";import"./index-Cuoh9Zc5.js";import"./fillDefinitions-DZb5YOkT.js";import"./CartesianChart-zD24zNja.js";import"./chartDataContext-Bix_x1zR.js";import"./CategoricalChart-BCTl5kZt.js";import"./CartesianAxis-D6RAxW2s.js";import"./Layer-B8c99vFy.js";import"./Text-BQ0n2fZH.js";import"./ZIndexLayer-DUU0vSL6.js";import"./Label-QsOIE7RM.js";import"./types-Df2-yJs-.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./Symbols-DgtzncYt.js";import"./symbol-DCpgrEzt.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-8va201Xo.js";import"./uniqBy-CRMy7MOl.js";import"./iteratee-DhEQ_70a.js";import"./isArguments-D_mRQkS-.js";import"./getRadiusAndStrokeWidthFromDot-Bcj9647d.js";import"./Curve-Cvm_Dosf.js";import"./step-nHfyiVnw.js";import"./useZoomAwareAnimation-BiA7zD04.js";import"./dataEntryStyles-C9umQAxh.js";import"./ActivePoints-CPSiLayl.js";import"./Dot-B7pOq736.js";import"./activeStyles-DXo_cwT8.js";import"./useAnimationId-CnkN0GWo.js";import"./ErrorBarContext-BMyx3_cT.js";import"./SetGraphicalItem-N1IQmC9t.js";import"./ActiveShapeUtils-CCxREJgy.js";import"./useEffectiveDataKey-LrghfKU9.js";import"./Cross-Fe_YVVmT.js";import"./Rectangle-FPaNB4Xd.js";import"./util-Dxo8gN5i.js";import"./Sector-DXVzFlQW.js";const wt={component:n,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(n,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},xt=["ToggleBetweenDataKeys"];var a,i,m;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
