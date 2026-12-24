import{r as p,R as t}from"./iframe-DHUvEfiU.js";import{L as m}from"./LineChart-BLFqCL1q.js";import{R as s}from"./zIndexSlice-CRUSiPpQ.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-CkGn_rOz.js";import{X as d}from"./XAxis-Dy7zlOTp.js";import{Y as y}from"./YAxis-6oz9ZbYn.js";import{L as u}from"./Legend-Dj5UscoQ.js";import{L as h}from"./Line-mB9P9btK.js";import{T as g}from"./Tooltip-DZwBm5aL.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-BMun2ap1.js";import"./resolveDefaultProps-C8OkRzg2.js";import"./get-DkFe6FfX.js";import"./axisSelectors-mr3hyeaa.js";import"./redux-toolkit.esm-BdAfaXNj.js";import"./index-DwqXiqkl.js";import"./index-C5rVnuy5.js";import"./polarAxisSelectors-rMhi08kN.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-z7jBZ-TX.js";import"./index-ByDW-Cwa.js";import"./renderedTicksSlice-CcH1j9ic.js";import"./index-Drzpzfib.js";import"./fillDefinitions-TrKvkIUK.js";import"./CartesianChart-CxrSXvz5.js";import"./chartDataContext-DP7Kv9zN.js";import"./CategoricalChart-DY0iXUSJ.js";import"./CartesianAxis-BXFWNciL.js";import"./tags-1ets24TJ.js";import"./Layer-te4AewE4.js";import"./Text-DbbZHWIu.js";import"./ZIndexLayer-BDJe76H1.js";import"./Label-xwopqwyP.js";import"./types-BWok7-0S.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-BzsZCxqZ.js";import"./symbol-CjbwcTmU.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./useIsDotOffScreen-D4A4-OZB.js";import"./dataEntryStyles-CgxNznDO.js";import"./Curve-BfgQBUjU.js";import"./step-CA1C_AjY.js";import"./useAnimationId-658BqWD4.js";import"./ActivePoints-SkALt7co.js";import"./Dot--1qR0idA.js";import"./activeStyles-CD0Y8TQR.js";import"./ErrorBarContext-mzc6OFv0.js";import"./SetGraphicalItem-B8sTIKyx.js";import"./ActiveShapeUtils-fYwl1kR1.js";import"./useEffectiveDataKey-C6dijrMU.js";import"./Cross-Cwb8dN7y.js";import"./Rectangle-9e86epNn.js";import"./util-Dxo8gN5i.js";import"./Sector-CNUdWKzD.js";const Ct={component:m,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(m,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},Et=["ToggleBetweenDataKeys"];var a,i,n;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
}`,...(n=(i=e.parameters)==null?void 0:i.docs)==null?void 0:n.source}}};export{e as ToggleBetweenDataKeys,Et as __namedExportsOrder,Ct as default};
