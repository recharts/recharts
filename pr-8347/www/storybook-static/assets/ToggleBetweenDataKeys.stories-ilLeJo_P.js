import{r as p,R as t}from"./iframe-J-4ClwUK.js";import{L as n}from"./LineChart-C5bAZ8OI.js";import{R as s}from"./zIndexSlice-CwQiaR1h.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-DR2fchii.js";import{X as d}from"./XAxis-B7bGP9Fi.js";import{Y as y}from"./YAxis-pz4IXaY3.js";import{L as u}from"./Legend-DmtuN4r9.js";import{L as h}from"./Line-BCSoQPRR.js";import{T as g}from"./Tooltip-C6_L7dfL.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-ClKPYD9d.js";import"./resolveDefaultProps-BHoOmbHV.js";import"./get-CjriyByo.js";import"./axisSelectors-rqmL79Ja.js";import"./redux-toolkit.esm-CiCnDurc.js";import"./index-CbKDgKtz.js";import"./index-BFuodRwZ.js";import"./polarAxisSelectors-BRhxoweP.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DnGYl3-d.js";import"./index-DMuN7CeT.js";import"./index-nZGcz6aJ.js";import"./renderedTicksSlice-DYsXI6TU.js";import"./index-Mp1ixcps.js";import"./fillDefinitions-DittcQS6.js";import"./CartesianChart-BNl7-oj0.js";import"./chartDataContext-4D53O55z.js";import"./CategoricalChart-Beg5OUx2.js";import"./CartesianAxis-LS60JqxQ.js";import"./Layer-DF09xhci.js";import"./Text-DFqO7OcH.js";import"./ZIndexLayer-BV1Nibj0.js";import"./Label-CUC5p2EF.js";import"./types-BKREQDDY.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./Symbols-D-RXn51K.js";import"./symbol-DSD_Ky-L.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-DB9qf7jq.js";import"./uniqBy-BL73bwSZ.js";import"./iteratee-BMVN8-xH.js";import"./isArguments-yB-y1yaH.js";import"./getRadiusAndStrokeWidthFromDot-BDEV-IOS.js";import"./Curve-DkmJn-Z8.js";import"./step-D7E9c9EN.js";import"./dataEntryStyles-COt1_hxB.js";import"./ActivePoints-C2yR9GH0.js";import"./Dot-DV__w91_.js";import"./activeStyles-Blu-GUwl.js";import"./useAnimationId-tnbpkSUI.js";import"./ErrorBarContext-DUdysckz.js";import"./SetGraphicalItem-BqTmdPxr.js";import"./ActiveShapeUtils-u4IpRhOO.js";import"./useEffectiveDataKey-4cKohzl0.js";import"./Cross-DPX-rnKx.js";import"./Rectangle-DNYoX_AW.js";import"./util-Dxo8gN5i.js";import"./Sector-Dh1wsh4N.js";const Lt={component:n,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(n,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},wt=["ToggleBetweenDataKeys"];var a,i,m;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
