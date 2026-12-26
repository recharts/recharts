import{r as p,R as t}from"./iframe-DviogMKB.js";import{L as n}from"./LineChart-B-UDSpV4.js";import{R as s}from"./zIndexSlice-CIQJZycG.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-CYnIwgXG.js";import{X as d}from"./XAxis-CyqMskJ2.js";import{Y as y}from"./YAxis-tD2IcDN6.js";import{L as u}from"./Legend-DDQcXrK5.js";import{L as h}from"./Line-jI9xfCM3.js";import{T as g}from"./Tooltip-rfSSJYUV.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-CZC8uJbT.js";import"./resolveDefaultProps-BRcSfUcr.js";import"./get-DkFe6FfX.js";import"./axisSelectors-DUPglXWe.js";import"./redux-toolkit.esm-IfQmV3ys.js";import"./index-B7dkNW4a.js";import"./index-Cng6wJLI.js";import"./polarAxisSelectors-Crytrz71.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-DUNSEfKz.js";import"./index-Du-miC6E.js";import"./renderedTicksSlice-CppX5BDg.js";import"./index-B3AWg-XH.js";import"./fillDefinitions-CviWQqjX.js";import"./CartesianChart-B0OOKbgd.js";import"./chartDataContext-LrpNzvr0.js";import"./CategoricalChart-CIZZj6vw.js";import"./CartesianAxis-BYIFZmGs.js";import"./tags-1ets24TJ.js";import"./Layer-Uwi-NTLv.js";import"./Text-BEYxoemc.js";import"./ZIndexLayer-DlYBvHZG.js";import"./Label-FBpnB7C9.js";import"./types-s-_U5DNB.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-DNO41DWz.js";import"./symbol-q5dOZH7Y.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./once-Cymp7K-m.js";import"./Curve-DOZg8ibW.js";import"./step-IrKvWmt1.js";import"./zoomAnimationRegistry-BcCJqMm-.js";import"./useAnimationId-ZCVQOrEA.js";import"./dataEntryStyles-Dt_oDx4q.js";import"./ActivePoints-BPRR9hb0.js";import"./Dot-BjdQ2oVt.js";import"./activeStyles-C1Vtsj1f.js";import"./ErrorBarContext-CUXSQ41n.js";import"./SetGraphicalItem-D-xcRoO3.js";import"./useIsDotOffScreen-I3sCURGg.js";import"./ActiveShapeUtils-B4ns1LoB.js";import"./useEffectiveDataKey-cBmIT6dV.js";import"./Cross-Bf28DD_i.js";import"./Rectangle-CVuZxEJ0.js";import"./util-Dxo8gN5i.js";import"./Sector-DFlUd6Sz.js";const Lt={component:n,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(n,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},wt=["ToggleBetweenDataKeys"];var a,i,m;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
