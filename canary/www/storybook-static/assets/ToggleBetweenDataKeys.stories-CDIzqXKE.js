import{r as p,R as t}from"./iframe-B1rh26qW.js";import{L as n}from"./LineChart-Bot1yi-P.js";import{R as s}from"./zIndexSlice-mDaYgFlZ.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-Cp3U8H2-.js";import{X as d}from"./XAxis-DyUQVZRu.js";import{Y as y}from"./YAxis-CjnKEFA4.js";import{L as u}from"./Legend-DK4Q0Hrb.js";import{L as h}from"./Line-CWItODRm.js";import{T as g}from"./Tooltip-Bx066_pO.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-C7_2bUi3.js";import"./resolveDefaultProps-Ddv0H6ka.js";import"./get-CjriyByo.js";import"./axisSelectors-DBxyQiC8.js";import"./redux-toolkit.esm-CStM7vcm.js";import"./index-BkLny695.js";import"./index-MACeGViL.js";import"./polarAxisSelectors-CNE2gBU_.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-ofJedHDY.js";import"./index-DlcTQlGm.js";import"./index-CwrkLW2j.js";import"./renderedTicksSlice-C5FwlGON.js";import"./index-lGbgSyl6.js";import"./fillDefinitions-CB6ODKpU.js";import"./CartesianChart-BoO7uN4R.js";import"./chartDataContext-B2Ghfr9a.js";import"./CategoricalChart-BoRiGxtj.js";import"./CartesianAxis-BMOxvPm7.js";import"./Layer-Cv8DtRp2.js";import"./Text-DCOL0BFE.js";import"./ZIndexLayer-BrFJwXPf.js";import"./Label-fbl5B6nE.js";import"./types-CAdpgzKq.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./Symbols-CJlmdDUA.js";import"./symbol-Pp9KhHFU.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-CGWZxqQo.js";import"./uniqBy-B7G4NB7d.js";import"./iteratee-DNjZ1U1z.js";import"./isArguments-yB-y1yaH.js";import"./getRadiusAndStrokeWidthFromDot-BEdMPbom.js";import"./Curve--ePLOkjK.js";import"./step-CJynUSv_.js";import"./dataEntryStyles-CWEXq3fG.js";import"./ActivePoints-G8HUSxQX.js";import"./Dot-DoLapO-Q.js";import"./activeStyles-DKf40fOA.js";import"./useAnimationId-BR5hZ7pm.js";import"./ErrorBarContext-rb27wD4A.js";import"./SetGraphicalItem-DFewucHT.js";import"./ActiveShapeUtils-Cfi_X05V.js";import"./useEffectiveDataKey-CKAeLjpW.js";import"./Cross-c2T533Xz.js";import"./Rectangle-DDshvVGt.js";import"./util-Dxo8gN5i.js";import"./Sector-D06DPz17.js";const Lt={component:n,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(n,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},wt=["ToggleBetweenDataKeys"];var a,i,m;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
}`,...(m=(i=e.parameters)==null?void 0:i.docs)==null?void 0:m.source}}};export{e as ToggleBetweenDataKeys,wt as __namedExportsOrder,Lt as default};
