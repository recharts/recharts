import{r as p,R as t}from"./iframe-BCcMQ2ut.js";import{L as n}from"./LineChart-C48eg5CN.js";import{R as s}from"./zIndexSlice-CKP2AXoK.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-CCg9M6JK.js";import{X as d}from"./XAxis-oGEqo4VR.js";import{Y as y}from"./YAxis-BP5MsehX.js";import{L as u}from"./Legend-BqlROP8f.js";import{L as h}from"./Line-C7Gm9XiX.js";import{T as g}from"./Tooltip-CDNEWTLQ.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-D3D9jvoV.js";import"./resolveDefaultProps-s5EMRamN.js";import"./get-cmkoey9f.js";import"./axisSelectors-DO8mbJ09.js";import"./redux-toolkit.esm-XvsCHANl.js";import"./index-9hBEY6iv.js";import"./index-DRTutiaT.js";import"./polarAxisSelectors-DsIGwpU6.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DBPR8cjJ.js";import"./index-BRHeiuaX.js";import"./index-BnCsjHGj.js";import"./renderedTicksSlice-C3LtPu6t.js";import"./index-C_htcEGH.js";import"./fillDefinitions-DGSfGEXn.js";import"./CartesianChart-iSHm5RHX.js";import"./chartDataContext-D9ShQNMg.js";import"./CategoricalChart-C8PvlCxG.js";import"./CartesianAxis-CHl4tfY-.js";import"./Layer-M6kMUG6w.js";import"./Text-BknqEn0V.js";import"./ZIndexLayer-Rtkmg0Yb.js";import"./Label-BvBllC7r.js";import"./types-DNmG5TS0.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-BhOxj5Y_.js";import"./symbol-CoO-47gu.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-A5ePTigu.js";import"./uniqBy-Dx9jKnv0.js";import"./iteratee-CLKV9pXg.js";import"./isArguments-Chy6z13Y.js";import"./getRadiusAndStrokeWidthFromDot-B6RfUOYP.js";import"./Curve-BTkmkjs0.js";import"./step-C6lGbn7f.js";import"./useZoomAwareAnimation-W4jMN9uI.js";import"./useAnimationId-CKCGrFC0.js";import"./dataEntryStyles-DfMS6ADY.js";import"./ActivePoints-CZ3Hx9SF.js";import"./Dot-DS0Jq7c1.js";import"./activeStyles-DySUV1cl.js";import"./ErrorBarContext-DQd0vqSi.js";import"./SetGraphicalItem-BqtR8YcA.js";import"./ActiveShapeUtils-3KB1XQzG.js";import"./useEffectiveDataKey-CeHVfck6.js";import"./Cross-vZSRIk2q.js";import"./Rectangle-DQxg9vA4.js";import"./util-Dxo8gN5i.js";import"./Sector-AG1oSqdY.js";const Lt={component:n,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(n,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},wt=["ToggleBetweenDataKeys"];var a,i,m;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
