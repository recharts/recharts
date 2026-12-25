import{r as p,R as t}from"./iframe-E51vbfP9.js";import{L as m}from"./LineChart-JIoMBFk_.js";import{R as s}from"./zIndexSlice-SFaT65ei.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-D9hSW1y4.js";import{X as d}from"./XAxis-DbWRhFAp.js";import{Y as y}from"./YAxis-CNcIkmsw.js";import{L as u}from"./Legend-BSp7b4nX.js";import{L as h}from"./Line-C31X0DA_.js";import{T as g}from"./Tooltip-gN5JlOIh.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-D99ax1dw.js";import"./resolveDefaultProps-DQxkV0sb.js";import"./get-DkFe6FfX.js";import"./axisSelectors-yQwLODTD.js";import"./redux-toolkit.esm-CO9VV7At.js";import"./index-BrPAAOPQ.js";import"./index-DM_APMEu.js";import"./polarAxisSelectors-D6LkvJTn.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-zgrNKHyc.js";import"./index-Cu9yjZyk.js";import"./renderedTicksSlice-D4ahpKKQ.js";import"./index-B2pcP4T0.js";import"./fillDefinitions-CiJR3PP1.js";import"./CartesianChart-TTkFGTNs.js";import"./chartDataContext-C66o1TCB.js";import"./CategoricalChart-DEXy6CGJ.js";import"./CartesianAxis-Bs791PAo.js";import"./tags-1ets24TJ.js";import"./Layer-BCO5JkR1.js";import"./Text-DpteAe9c.js";import"./ZIndexLayer-sMKCwdrO.js";import"./Label-BIxT4xW_.js";import"./types-yVMC-jHe.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-CS__4un9.js";import"./symbol-19PweQod.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./once-Cymp7K-m.js";import"./Curve-BxAsDs1n.js";import"./step-DLKsbFHL.js";import"./useAnimationId-DRu2elF0.js";import"./dataEntryStyles-DFDKGMyT.js";import"./ActivePoints-B1pay3aX.js";import"./Dot-CDXRgZyq.js";import"./activeStyles-7gEmYaeG.js";import"./ErrorBarContext-J3HgA2Gj.js";import"./SetGraphicalItem-CYf63JyF.js";import"./useIsDotOffScreen-BL-Xd7-Z.js";import"./ActiveShapeUtils-BAydyLRw.js";import"./useEffectiveDataKey-DwaQ7jR4.js";import"./Cross-BI12DLj_.js";import"./Rectangle-DC4lgSC_.js";import"./util-Dxo8gN5i.js";import"./Sector-kFcUdeP1.js";const Et={component:m,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(m,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},Lt=["ToggleBetweenDataKeys"];var a,i,n;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
}`,...(n=(i=e.parameters)==null?void 0:i.docs)==null?void 0:n.source}}};export{e as ToggleBetweenDataKeys,Lt as __namedExportsOrder,Et as default};
