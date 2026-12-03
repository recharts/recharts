import{r as p,R as t}from"./iframe-DWikqvmp.js";import{L as n}from"./LineChart-BxDjFbTd.js";import{R as s}from"./zIndexSlice-DTNGBHVI.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-AnGGtsHX.js";import{X as d}from"./XAxis-A2qswzEs.js";import{Y as y}from"./YAxis-DtKWdtWg.js";import{L as u}from"./Legend-DQL8AOWB.js";import{L as h}from"./Line-BrSlw_xB.js";import{T as g}from"./Tooltip-fK9EAZmA.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-BuKqe1bu.js";import"./resolveDefaultProps-ClJ3kOxQ.js";import"./get-cmkoey9f.js";import"./axisSelectors-DZj-33KK.js";import"./redux-toolkit.esm-UewDMam7.js";import"./index-DpnpWnJi.js";import"./index-txE16xgG.js";import"./polarAxisSelectors-DAwbBHQ2.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-CX9D6-2W.js";import"./index-CxzLPvWJ.js";import"./index-oJHWqKnp.js";import"./renderedTicksSlice-CRAjagEd.js";import"./index-Bnte_b5g.js";import"./fillDefinitions-CbDasDhG.js";import"./CartesianChart-vEbMLi9z.js";import"./chartDataContext-BxqmzaHj.js";import"./CategoricalChart-D8T47uEZ.js";import"./CartesianAxis-DUGVrRdo.js";import"./Layer-vd2ArqB9.js";import"./Text-DE2WDKWu.js";import"./ZIndexLayer-Dl8-v2M1.js";import"./Label-CUnUZJzX.js";import"./types-DIDYRyH8.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./Symbols-CUoyEaoD.js";import"./symbol-CaHCjlsF.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-CqgERjH4.js";import"./uniqBy-Ba6O1dPx.js";import"./iteratee-ANRC2gm5.js";import"./isArguments-D_mRQkS-.js";import"./getRadiusAndStrokeWidthFromDot-BkPsH2to.js";import"./Curve-EnMgUOBp.js";import"./step-0sUE2A1A.js";import"./useZoomAwareAnimation-zwK7HmdI.js";import"./dataEntryStyles-YWzxg0X7.js";import"./ActivePoints-Bi7YhoLZ.js";import"./Dot-kSqdu4eh.js";import"./activeStyles-DrPRUpKO.js";import"./useAnimationId-DB5S-xQy.js";import"./ErrorBarContext-Df0aJK2F.js";import"./SetGraphicalItem-CwVOcWVL.js";import"./ActiveShapeUtils-vYkIrlZq.js";import"./useEffectiveDataKey-Bl8AueY1.js";import"./Cross-DLWXttRI.js";import"./Rectangle-B476fiNh.js";import"./util-Dxo8gN5i.js";import"./Sector-DSAiVP5z.js";const wt={component:n,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(n,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},xt=["ToggleBetweenDataKeys"];var a,i,m;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
