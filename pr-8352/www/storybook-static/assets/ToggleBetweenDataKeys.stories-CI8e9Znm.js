import{r as p,R as t}from"./iframe-BteyQLLi.js";import{L as n}from"./LineChart-C2e1dKsA.js";import{R as s}from"./zIndexSlice-KkKnL4AF.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-CWOwK34P.js";import{X as d}from"./XAxis-CcICTY-P.js";import{Y as y}from"./YAxis-DCTgviED.js";import{L as u}from"./Legend-D8UPWho7.js";import{L as h}from"./Line-B13rlBzo.js";import{T as g}from"./Tooltip-bCqsVhMR.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-BCVUJ1Ld.js";import"./resolveDefaultProps-CbVM120X.js";import"./get-CjriyByo.js";import"./axisSelectors-tZD1Fyiq.js";import"./redux-toolkit.esm-BC0Iet69.js";import"./index-NV8ISt1_.js";import"./index-CU3k8B4e.js";import"./polarAxisSelectors-B3E7nJYn.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-CnlF9MPc.js";import"./index-D9Ez1F5t.js";import"./index-BNQl_BkX.js";import"./renderedTicksSlice-Ct3kA9Qg.js";import"./index-YGGrwK1E.js";import"./fillDefinitions-CIZnlsdk.js";import"./CartesianChart-DYNP8xwX.js";import"./chartDataContext-CSE6SNDv.js";import"./CategoricalChart-DfH_srEx.js";import"./CartesianAxis-Bv-19Z8H.js";import"./Layer-DXDxu31H.js";import"./Text-iIQ8Wuz4.js";import"./ZIndexLayer-Bn2Wo9Nw.js";import"./Label-5uPbcXt-.js";import"./types-By-Hwpik.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./Symbols-B46MYTU-.js";import"./symbol-jJ_GinOz.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-B7EsTKt1.js";import"./uniqBy-Cg9MyJi1.js";import"./iteratee-DPMDLG9T.js";import"./isArguments-yB-y1yaH.js";import"./getRadiusAndStrokeWidthFromDot-BaDWOdjl.js";import"./Curve-CowvgeZo.js";import"./step-DUam-rx5.js";import"./dataEntryStyles-BLtxkzVI.js";import"./ActivePoints-DaztyPz_.js";import"./Dot-C2HTeGKo.js";import"./activeStyles-wYrn7Ry-.js";import"./useAnimationId-dPNz-GFJ.js";import"./ErrorBarContext-BHAo7Qxr.js";import"./SetGraphicalItem-FW-A9RqM.js";import"./ActiveShapeUtils-CH6Io4qj.js";import"./useEffectiveDataKey-clWi7gnw.js";import"./Cross-Cfado8BR.js";import"./Rectangle-CAcsY1gG.js";import"./util-Dxo8gN5i.js";import"./Sector-m_IhrBSs.js";const Lt={component:n,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(n,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},wt=["ToggleBetweenDataKeys"];var a,i,m;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
