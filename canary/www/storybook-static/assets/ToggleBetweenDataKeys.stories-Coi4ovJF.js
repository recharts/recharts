import{r as p,R as t}from"./iframe-SyaU68yF.js";import{L as n}from"./LineChart-D0bYNHH1.js";import{R as s}from"./zIndexSlice-CtNrcv30.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-B-HD3ijd.js";import{X as d}from"./XAxis-CLZvhB6l.js";import{Y as y}from"./YAxis-d41tlXcG.js";import{L as u}from"./Legend-DGxMkxUC.js";import{L as h}from"./Line-DXASgygX.js";import{T as g}from"./Tooltip-CzY0LXnS.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-DPkCh3vb.js";import"./resolveDefaultProps-DYYilsNf.js";import"./get-cmkoey9f.js";import"./axisSelectors-ByZTXujw.js";import"./redux-toolkit.esm-nqqMFDeZ.js";import"./index-lQ9q5kLV.js";import"./index-DFqMgF5o.js";import"./polarAxisSelectors-Cz3KeMLo.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-ClxiSEd_.js";import"./index-Br2H4P_V.js";import"./index-B1y26Eso.js";import"./renderedTicksSlice-EYL9Ghnn.js";import"./index-CzPF9jRb.js";import"./fillDefinitions-1PXV3F2C.js";import"./CartesianChart-BiMwy-Vl.js";import"./chartDataContext-Dh0kMZfM.js";import"./CategoricalChart-C747QVri.js";import"./CartesianAxis-D3oS1Rpw.js";import"./Layer-D8iz9DIZ.js";import"./Text-Cmeu-ARR.js";import"./ZIndexLayer-BUXhgq2j.js";import"./Label-BPPfrLQK.js";import"./types-jx6leKxW.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./Symbols-GbjClDzx.js";import"./symbol-C1dSnPg6.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-C45f9rXS.js";import"./uniqBy-uEPuJ8Zf.js";import"./iteratee-pXtvU3LM.js";import"./isArguments-D_mRQkS-.js";import"./getRadiusAndStrokeWidthFromDot--GsJJWGX.js";import"./Curve-CtL_P7_u.js";import"./step-CZIiDLUI.js";import"./useZoomAwareAnimation-D_zuSfcx.js";import"./dataEntryStyles-DKZoePGl.js";import"./ActivePoints-D3gGI0mI.js";import"./Dot-DRcnzIEh.js";import"./activeStyles-C0ZUBH63.js";import"./useAnimationId-CWdFf4Aj.js";import"./ErrorBarContext-BBt92v7D.js";import"./SetGraphicalItem-BMNCtgNE.js";import"./ActiveShapeUtils-CsRWPNO5.js";import"./useEffectiveDataKey-CkNkDFTM.js";import"./Cross-BGIRXhtE.js";import"./Rectangle-Bz_YR18k.js";import"./util-Dxo8gN5i.js";import"./Sector-MctjQI0P.js";const wt={component:n,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(n,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},xt=["ToggleBetweenDataKeys"];var a,i,m;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
