import{r as p,R as t}from"./iframe-DEas6fpS.js";import{L as m}from"./LineChart-Cl781S4U.js";import{R as s}from"./zIndexSlice-MWESn9F9.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-DEXm4m4T.js";import{X as d}from"./XAxis-xQGCAZMi.js";import{Y as y}from"./YAxis-CpP_0VCQ.js";import{L as u}from"./Legend-Bo4-XDWR.js";import{L as h}from"./Line-BRCYlnSd.js";import{T as g}from"./Tooltip-CLXMhqQC.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-JMLvsWU7.js";import"./resolveDefaultProps-F8NpnDfT.js";import"./get-DkFe6FfX.js";import"./axisSelectors-NbZ0EkNE.js";import"./redux-toolkit.esm-CLvJL74a.js";import"./index-BLOJjINQ.js";import"./index-CRUbp58Y.js";import"./polarAxisSelectors-BgFespJI.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-C6GwJ24H.js";import"./index-8YEN9l83.js";import"./renderedTicksSlice-DEEW7Ay9.js";import"./index-BcSQZI0w.js";import"./fillDefinitions-DtE_sLjz.js";import"./CartesianChart-Bj8A3B_5.js";import"./chartDataContext-DXdFnmu9.js";import"./CategoricalChart-DOA4oiwv.js";import"./CartesianAxis-BiopOSfW.js";import"./tags-1ets24TJ.js";import"./Layer-CSqO-U2P.js";import"./Text-BeNLb5cx.js";import"./ZIndexLayer-ndpfW6su.js";import"./Label-CH3KyuvF.js";import"./types-BYe0rVIi.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-Gur_Howp.js";import"./symbol-C5vU9y1j.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./getRadiusAndStrokeWidthFromDot-C6zsxAyz.js";import"./Curve-DDMZ7kik.js";import"./step-3CULmV0h.js";import"./useAnimationId-BAJiujkJ.js";import"./dataEntryStyles-E0swztJE.js";import"./ActivePoints-DHif6F6Q.js";import"./Dot-0GNSiwda.js";import"./activeStyles-yW4FInR4.js";import"./ErrorBarContext-OQb7SVK3.js";import"./SetGraphicalItem-BLCQsxdG.js";import"./ActiveShapeUtils-BA4f5oTZ.js";import"./useEffectiveDataKey-9KXZzITw.js";import"./Cross-CYaNOMtA.js";import"./Rectangle-DcGf56_K.js";import"./util-Dxo8gN5i.js";import"./Sector-C-MuFWDn.js";const Ct={component:m,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(m,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},Et=["ToggleBetweenDataKeys"];var a,i,n;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
