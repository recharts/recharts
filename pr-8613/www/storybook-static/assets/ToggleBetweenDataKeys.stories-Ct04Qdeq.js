import{r as p,R as t}from"./iframe-BHU9HpEU.js";import{L as m}from"./LineChart-CyTZmd2g.js";import{R as s}from"./zIndexSlice-83DMiCtJ.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-DSrc4J4r.js";import{X as d}from"./XAxis-D7D4QOeK.js";import{Y as y}from"./YAxis-DAeo0rAn.js";import{L as u}from"./Legend-jZtxEhWo.js";import{L as h}from"./Line-CmnuSgi9.js";import{T as g}from"./Tooltip-DslBz30N.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-ChnVUSjw.js";import"./resolveDefaultProps-DqEqTYQF.js";import"./get-DkFe6FfX.js";import"./axisSelectors-UhIs8iZv.js";import"./redux-toolkit.esm-SxS6fDmV.js";import"./index-BlgD0HLw.js";import"./index-CnrO53Ku.js";import"./polarAxisSelectors-B0499V1F.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-8YxJ6YV1.js";import"./index-B527PBbr.js";import"./renderedTicksSlice-T8GFy8TI.js";import"./index-CFIF6jiC.js";import"./fillDefinitions-BzrR8W6V.js";import"./CartesianChart-CfFUgFxO.js";import"./chartDataContext-DeWWqLsi.js";import"./CategoricalChart-D3RZtzWg.js";import"./CartesianAxis-CDZx-FUI.js";import"./tags-1ets24TJ.js";import"./Layer-D6tehOYO.js";import"./Text-c_ZzMF0e.js";import"./ZIndexLayer-CCC2MQAZ.js";import"./Label-DeGry-jL.js";import"./types--LXKHvQ1.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-CZGAfAZy.js";import"./symbol-CuuFcES7.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./useIsDotOffScreen-C2dIsTJi.js";import"./dataEntryStyles-Br0l5907.js";import"./Curve-BKSw7W29.js";import"./step-CY9vd3_i.js";import"./useAnimationId-Br1JWR4Y.js";import"./ActivePoints-BGljpVqB.js";import"./Dot-CIjBc4oc.js";import"./activeStyles-LXcNGpcF.js";import"./ErrorBarContext-Ct0y-tfi.js";import"./SetGraphicalItem-DFhcugcD.js";import"./ActiveShapeUtils-CyXZvzBR.js";import"./useEffectiveDataKey-CcmjYb0s.js";import"./Cross-D3snSg7o.js";import"./Rectangle-haHW9hMN.js";import"./util-Dxo8gN5i.js";import"./Sector-BctO40mx.js";const Ct={component:m,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(m,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},Et=["ToggleBetweenDataKeys"];var a,i,n;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
