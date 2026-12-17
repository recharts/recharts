import{r as p,R as t}from"./iframe-DzGq_DUr.js";import{L as m}from"./LineChart-tCazlV5t.js";import{R as s}from"./zIndexSlice-D0SO8wn-.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-05j6O4VL.js";import{X as d}from"./XAxis-DF8-4Vg5.js";import{Y as y}from"./YAxis-ubeD7QrW.js";import{L as u}from"./Legend-yAoCSOh4.js";import{L as h}from"./Line-CljESJ2L.js";import{T as g}from"./Tooltip-JLKQwDYs.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-Ce8_1rUF.js";import"./resolveDefaultProps-BIviZX7W.js";import"./get-DkFe6FfX.js";import"./axisSelectors-0MwBcBSj.js";import"./redux-toolkit.esm-Bck64nYe.js";import"./index-BsBYsmoT.js";import"./index-GsOOv5F7.js";import"./polarAxisSelectors-CJ2j7UUg.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-D3oux8su.js";import"./index-B788UiK1.js";import"./renderedTicksSlice-BN7vor1p.js";import"./index-DipBnGfM.js";import"./fillDefinitions-DjR9qchy.js";import"./CartesianChart-Y3FLkjMh.js";import"./chartDataContext-D1JH_n6K.js";import"./CategoricalChart-DAJ9dhot.js";import"./CartesianAxis-Bq_06ov0.js";import"./tags-1ets24TJ.js";import"./Layer-CDn-xHBY.js";import"./Text-DjVHvhK4.js";import"./ZIndexLayer-Bl4d7DWe.js";import"./Label-DXeT-eqt.js";import"./types-BJ7ltILu.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-Bfrfaad6.js";import"./symbol-Bc-tfAm1.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./getMaxDotSize-fMLTzFJi.js";import"./dataEntryStyles-C_NhFzPC.js";import"./Curve-TDcXrb3W.js";import"./step-DvKIzDvM.js";import"./useAnimationId-ii_Rf6Nq.js";import"./ActivePoints-DrpggTYS.js";import"./Dot-MYxiD7km.js";import"./activeStyles-CLOM7r5U.js";import"./ErrorBarContext-D3RDTtB0.js";import"./SetGraphicalItem-LVqpeago.js";import"./ActiveShapeUtils-BGrMazsM.js";import"./useEffectiveDataKey-DUMFOcy8.js";import"./Cross-CbS3O-50.js";import"./Rectangle-CfPGZBBY.js";import"./util-Dxo8gN5i.js";import"./Sector-DbNlTj1Z.js";const Ct={component:m,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(m,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},Et=["ToggleBetweenDataKeys"];var a,i,n;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
