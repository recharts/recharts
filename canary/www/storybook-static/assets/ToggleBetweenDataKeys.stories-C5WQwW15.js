import{r as p,R as t}from"./iframe-DQOAmXcU.js";import{L as m}from"./LineChart-B1iWQUhi.js";import{R as s}from"./zIndexSlice-BHxdG0eD.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-DOBfZFQb.js";import{X as d}from"./XAxis-BrWJJEch.js";import{Y as y}from"./YAxis-CB9GEo66.js";import{L as u}from"./Legend-BrUmvPbw.js";import{L as h}from"./Line-Cz38aOy5.js";import{T as g}from"./Tooltip-B3VTeW_H.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-BEWF1752.js";import"./resolveDefaultProps-B36aOpjU.js";import"./get-DkFe6FfX.js";import"./axisSelectors-BT-_KfjJ.js";import"./redux-toolkit.esm-DHi559Pz.js";import"./index-Bzs-kuJs.js";import"./index-DCeX_EH2.js";import"./polarAxisSelectors-pHCjWMvw.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BRZIKywi.js";import"./index-Bn8UlDe2.js";import"./renderedTicksSlice-Nls2OtQr.js";import"./index-FMe3nULd.js";import"./fillDefinitions-CQt3Rc5G.js";import"./CartesianChart-0sc2YReA.js";import"./chartDataContext-CMgHhmbr.js";import"./CategoricalChart-BuZJy4dw.js";import"./CartesianAxis-BD7qqN2e.js";import"./tags-1ets24TJ.js";import"./Layer-BIWco3kD.js";import"./Text-Bl7kUhCJ.js";import"./ZIndexLayer-Bdn-CnyY.js";import"./Label-D0fHQ6cG.js";import"./types-BOdBD7e1.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-QNsmNUjk.js";import"./symbol-hvNUsktF.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./getRadiusAndStrokeWidthFromDot-Bn6FzhqG.js";import"./Curve-DreFIyA4.js";import"./step-BjBnqLFZ.js";import"./useAnimationId-D9ahEs-A.js";import"./dataEntryStyles-CQC13_2Y.js";import"./ActivePoints-C8I9oozQ.js";import"./Dot-B0H0K0ZE.js";import"./activeStyles-DLfxCB_O.js";import"./ErrorBarContext-CsSCJ5oZ.js";import"./SetGraphicalItem-DcgUhPHu.js";import"./ActiveShapeUtils-BFGOqC07.js";import"./useEffectiveDataKey-BOhWbaMf.js";import"./Cross-Cy4wWvCm.js";import"./Rectangle-D4XI6_r-.js";import"./util-Dxo8gN5i.js";import"./Sector-Dg4oi0SR.js";const Ct={component:m,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(m,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},Et=["ToggleBetweenDataKeys"];var a,i,n;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
