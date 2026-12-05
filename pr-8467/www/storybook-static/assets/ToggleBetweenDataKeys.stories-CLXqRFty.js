import{r as p,R as t}from"./iframe-BSTtRxJK.js";import{L as n}from"./LineChart-Di2pgwH5.js";import{R as s}from"./zIndexSlice-CV15-643.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-DgR8LMzE.js";import{X as d}from"./XAxis-DhuSp2wQ.js";import{Y as y}from"./YAxis-CJE9mxMX.js";import{L as u}from"./Legend-AVw0Gq4g.js";import{L as h}from"./Line-C_hGo77f.js";import{T as g}from"./Tooltip-BLGYqYrt.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-DfSP7r7W.js";import"./resolveDefaultProps-Bsg2pl_i.js";import"./get-cmkoey9f.js";import"./axisSelectors-3Y9VAkH9.js";import"./redux-toolkit.esm-dzKSh3dW.js";import"./index-9y9gPcP9.js";import"./index-C-7w-_xv.js";import"./polarAxisSelectors-BOQhpO9C.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Cql3Bal8.js";import"./index-B0mLPMVb.js";import"./index-L1W3Bqd8.js";import"./renderedTicksSlice-Bm4h7iVn.js";import"./index-CdLu5d9M.js";import"./fillDefinitions-ByXbX5oz.js";import"./CartesianChart-DCNX332J.js";import"./chartDataContext-ClipXWr2.js";import"./CategoricalChart-DFf3XETw.js";import"./CartesianAxis-C_HUNIWl.js";import"./Layer-e2Tqphby.js";import"./Text-CJFKIGoI.js";import"./ZIndexLayer-DhjW89O3.js";import"./Label-PQu3kGKW.js";import"./types-DCKKfpGp.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./Symbols-D47VVVWf.js";import"./symbol-Dxz2XT-Q.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-DfMO1QYw.js";import"./uniqBy-BGBiWBv6.js";import"./iteratee-CZjYdynw.js";import"./isArguments-D_mRQkS-.js";import"./getRadiusAndStrokeWidthFromDot-DjnlMfqc.js";import"./Curve-ac8Ef68o.js";import"./step-BiKxeMql.js";import"./useZoomAwareAnimation-CTVB9evx.js";import"./dataEntryStyles-D3QP5I66.js";import"./ActivePoints-BZylIgzc.js";import"./Dot-Ci0Wr1QO.js";import"./activeStyles-CWGQmOoE.js";import"./useAnimationId-DyDxsaAA.js";import"./ErrorBarContext-xj57Mlmk.js";import"./SetGraphicalItem-CrB0Z35Q.js";import"./ActiveShapeUtils-B2Wv0zhq.js";import"./useEffectiveDataKey-DCsLLHan.js";import"./Cross-BL-IYJV3.js";import"./Rectangle-ByRVBuDN.js";import"./util-Dxo8gN5i.js";import"./Sector-B7l9Ukuo.js";const wt={component:n,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(n,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},xt=["ToggleBetweenDataKeys"];var a,i,m;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
