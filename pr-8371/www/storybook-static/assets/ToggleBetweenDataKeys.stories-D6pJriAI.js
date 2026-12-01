import{r as p,R as t}from"./iframe-BDUySw3l.js";import{L as n}from"./LineChart-DhnG8DUD.js";import{R as s}from"./zIndexSlice-C_7lh4Wg.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-8bMMf-GT.js";import{X as d}from"./XAxis-CX-QUZ7Y.js";import{Y as y}from"./YAxis-7KxFopYN.js";import{L as u}from"./Legend-Cs5ZSzo0.js";import{L as h}from"./Line-BkKyCkxy.js";import{T as g}from"./Tooltip-B_Pt45iq.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-BKr-0e-0.js";import"./resolveDefaultProps-0ixHxf-H.js";import"./get-CjriyByo.js";import"./axisSelectors-CZ3mCvOT.js";import"./redux-toolkit.esm-Cuc3oFEO.js";import"./index-C3A0Hel3.js";import"./index-Bicijyr7.js";import"./polarAxisSelectors-DPMdXmRJ.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-BjeBO0kv.js";import"./index-TfJUFk4G.js";import"./index-CdtIHqi9.js";import"./renderedTicksSlice-DbsvDVCB.js";import"./index-CZ831hkK.js";import"./fillDefinitions-DlgJFpTY.js";import"./CartesianChart-B_S3e74e.js";import"./chartDataContext-Ce1u7xqP.js";import"./CategoricalChart-Kvl-3GNt.js";import"./CartesianAxis-CVT2cKtG.js";import"./Layer-DX0__FGy.js";import"./Text-COP-V1xI.js";import"./ZIndexLayer-C9j5wzfP.js";import"./Label-Cewph50D.js";import"./types-BcKpTTNY.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./Symbols-DzSUr-xx.js";import"./symbol-CUcg_d0w.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-BjERMMpr.js";import"./uniqBy-BLl_JSKT.js";import"./iteratee-D0sXUiy3.js";import"./isArguments-yB-y1yaH.js";import"./getRadiusAndStrokeWidthFromDot-BMinBdEQ.js";import"./Curve-BtBvSyLp.js";import"./step-D65avHj8.js";import"./useZoomAwareAnimation-BTL3x1QF.js";import"./dataEntryStyles-Bn22RWUr.js";import"./ActivePoints-BqkDH-Mz.js";import"./Dot-CwcBIEHO.js";import"./activeStyles-BBA4_076.js";import"./useAnimationId-CowmPo_3.js";import"./ErrorBarContext-BdXZMntr.js";import"./SetGraphicalItem-Dg2cDIj_.js";import"./ActiveShapeUtils-CYOwct-O.js";import"./useEffectiveDataKey-BAm2IhW-.js";import"./Cross-PDl3rvJt.js";import"./Rectangle-Cy8oPiiH.js";import"./util-Dxo8gN5i.js";import"./Sector-hMhEoBlV.js";const wt={component:n,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(n,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},xt=["ToggleBetweenDataKeys"];var a,i,m;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
