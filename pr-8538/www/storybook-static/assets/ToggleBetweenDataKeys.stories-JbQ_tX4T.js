import{r as p,R as t}from"./iframe-BaWePghn.js";import{L as m}from"./LineChart-Dii7FqO-.js";import{R as s}from"./zIndexSlice-CfRO-S9Y.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-BYiJ6qbD.js";import{X as d}from"./XAxis-BdfL48BE.js";import{Y as y}from"./YAxis-BZteSVhp.js";import{L as u}from"./Legend-Bh9ROzIF.js";import{L as h}from"./Line-nNJ3tcP6.js";import{T as g}from"./Tooltip-BigEcp83.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-DbEoIF6y.js";import"./resolveDefaultProps-Bl-xNlGV.js";import"./get-DkFe6FfX.js";import"./axisSelectors-C4uEQ9w-.js";import"./redux-toolkit.esm-D5g7anCQ.js";import"./index-CjdXJ58J.js";import"./index-C71hoTzR.js";import"./polarAxisSelectors-D_klA-zj.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-XKtSshUy.js";import"./index-BLVCO4mk.js";import"./renderedTicksSlice-1xkMIEYJ.js";import"./index-B_K9MOrh.js";import"./fillDefinitions-DDK0n2TX.js";import"./CartesianChart-D5l2_28b.js";import"./chartDataContext-CQc3HbD0.js";import"./CategoricalChart-eBc3r1cd.js";import"./CartesianAxis-D8us7K50.js";import"./tags-1ets24TJ.js";import"./Layer-Do24uaVI.js";import"./Text-DXqqgCui.js";import"./ZIndexLayer-BQ3fltsE.js";import"./Label-DkpCiO6i.js";import"./types-CIqa_FxH.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-Mbb_aacj.js";import"./symbol-6Ae1__d4.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./getRadiusAndStrokeWidthFromDot-pHJWk54p.js";import"./Curve-4SUb7nw4.js";import"./step-BJ7kuN8L.js";import"./useAnimationId-DdX0TqDq.js";import"./dataEntryStyles-CF0PTCEp.js";import"./ActivePoints-B6_nm5F1.js";import"./Dot-BBss6VWu.js";import"./activeStyles-CZToLsx4.js";import"./ErrorBarContext-BCb_c76K.js";import"./SetGraphicalItem-DND1--Nu.js";import"./ActiveShapeUtils-BezdXoKb.js";import"./useEffectiveDataKey-C-mfynx5.js";import"./Cross-C0X1627J.js";import"./Rectangle-hF29T7o-.js";import"./util-Dxo8gN5i.js";import"./Sector-CYYCW9ZI.js";const Ct={component:m,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(m,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},Et=["ToggleBetweenDataKeys"];var a,i,n;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
