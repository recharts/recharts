import{r as p,R as t}from"./iframe-DV7-KJSx.js";import{L as n}from"./LineChart-CZoin-F0.js";import{R as s}from"./zIndexSlice-BX-FNFKo.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-Dy0m4THJ.js";import{X as d}from"./XAxis-CWg10vwF.js";import{Y as y}from"./YAxis-CaW_QLvv.js";import{L as u}from"./Legend-DPAyAkMB.js";import{L as h}from"./Line-CApTR9wR.js";import{T as g}from"./Tooltip-S1EQ3zYh.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-B_NxzQRx.js";import"./resolveDefaultProps-D9KwF8z6.js";import"./get-cmkoey9f.js";import"./axisSelectors-D6iD5DXq.js";import"./redux-toolkit.esm-CTvN3wE2.js";import"./index-plkk5vgN.js";import"./index-DhnASElW.js";import"./polarAxisSelectors-rRjvEIYq.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dk7V-rFc.js";import"./index-DtVVjHqx.js";import"./index-BOJpi634.js";import"./renderedTicksSlice-DNVUfpXw.js";import"./index-C7d3wQaH.js";import"./fillDefinitions-CKTX8Tg1.js";import"./CartesianChart-B-A2zarN.js";import"./chartDataContext-CWZz3HuY.js";import"./CategoricalChart-BS2Sd1SW.js";import"./CartesianAxis-DJMFNrOM.js";import"./Layer-WnYy3uL7.js";import"./Text-DE_W-Fa1.js";import"./ZIndexLayer-BHa7X-10.js";import"./Label-B9gyEyJe.js";import"./types-B40HeHlZ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./Symbols--PLDsx3C.js";import"./symbol-Clm1PgNH.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-CoFXUqrN.js";import"./uniqBy-BLirxoNh.js";import"./iteratee-Db5Ik611.js";import"./isArguments-D_mRQkS-.js";import"./getRadiusAndStrokeWidthFromDot-Dy_APaZE.js";import"./Curve-BTdYZY5e.js";import"./step-CFKiNRYt.js";import"./useZoomAwareAnimation-lC40LMy4.js";import"./dataEntryStyles-S7Caorka.js";import"./ActivePoints-JZYnSVcK.js";import"./Dot-BbTJ-Ckj.js";import"./activeStyles-C-aYWAFP.js";import"./useAnimationId-BJnVgzhV.js";import"./ErrorBarContext-D75ubHHR.js";import"./SetGraphicalItem-B50L_B__.js";import"./ActiveShapeUtils-BostS4sA.js";import"./useEffectiveDataKey-DNc5fRdV.js";import"./Cross-U9q7lmor.js";import"./Rectangle-DA1CxwdS.js";import"./util-Dxo8gN5i.js";import"./Sector-DVQcn0u9.js";const wt={component:n,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(n,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},xt=["ToggleBetweenDataKeys"];var a,i,m;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
