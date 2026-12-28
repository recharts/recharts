import{r as p,R as t}from"./iframe-CQXXqzwa.js";import{L as n}from"./LineChart-CPiNzq6e.js";import{R as s}from"./zIndexSlice-lnzk1ILe.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-DMyXy2oz.js";import{X as d}from"./XAxis-Dn7bkSW7.js";import{Y as y}from"./YAxis--4FFDwX5.js";import{L as u}from"./Legend--3yu6LTI.js";import{L as h}from"./Line-CtNGER7Q.js";import{T as g}from"./Tooltip-DfOwMR33.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-CMiHM1dI.js";import"./resolveDefaultProps-q0SdDpEG.js";import"./get-DkFe6FfX.js";import"./axisSelectors-C-nXOSPu.js";import"./redux-toolkit.esm-BNT7c9Gq.js";import"./index-DTvHnkQt.js";import"./index-CcbzFK7-.js";import"./viewport-BTG_4YTE.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-_jjfwnIf.js";import"./index-BvtCuH3q.js";import"./renderedTicksSlice-SKAV8i-0.js";import"./index-BALLTw0C.js";import"./fillDefinitions-BdvR8DCG.js";import"./CartesianChart-B0M7jLkX.js";import"./chartDataContext-_8IsapUA.js";import"./CategoricalChart-BFn3iog1.js";import"./getTicks-DEAj1IiR.js";import"./Text-DsTu2oSJ.js";import"./ZIndexLayer-CEhMjBSf.js";import"./CartesianAxis-DrMTWWc0.js";import"./tags-1ets24TJ.js";import"./Layer-DZvqIsgN.js";import"./Label-BzqK2Dyb.js";import"./types-D1mAjIQv.js";import"./zoomAnimationRegistry-CU_ZecTS.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-CXnjCosP.js";import"./symbol-B_4zssf9.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./once-Cymp7K-m.js";import"./Curve-G_CsdYUb.js";import"./step-CfNpsxTC.js";import"./useAnimationId-BMFN-XA3.js";import"./dataEntryStyles-BfNWHOC_.js";import"./ActivePoints-Cik-xDY8.js";import"./Dot-CdFgvBZi.js";import"./activeStyles-BvNIwNmA.js";import"./ErrorBarContext-BBIy98Ju.js";import"./SetGraphicalItem-Fc5D5hwr.js";import"./useIsDotOffScreen-DMSHIvlh.js";import"./ActiveShapeUtils-e2SovjuO.js";import"./useEffectiveDataKey-C7JyPgsU.js";import"./Cross-B8a0b32n.js";import"./Rectangle-VpLiqRoG.js";import"./util-Dxo8gN5i.js";import"./Sector-BEgCAGji.js";const wt={component:n,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(n,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},xt=["ToggleBetweenDataKeys"];var a,i,m;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
