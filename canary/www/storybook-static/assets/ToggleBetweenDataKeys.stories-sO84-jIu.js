import{r as p,R as t}from"./iframe-eiwuS-G-.js";import{L as m}from"./LineChart-BW5I2Zt6.js";import{R as s}from"./zIndexSlice-K8lktIyL.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-Csd4xDms.js";import{X as d}from"./XAxis-COBp0ta6.js";import{Y as y}from"./YAxis-CS62Ub-o.js";import{L as u}from"./Legend-RxDW_iEB.js";import{L as h}from"./Line-vnM4xQ6x.js";import{T as g}from"./Tooltip-CEIJh3xH.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-CtOKEOJo.js";import"./resolveDefaultProps-wVhCKWfN.js";import"./get-DkFe6FfX.js";import"./axisSelectors-DNvo85Bi.js";import"./redux-toolkit.esm-fvDXqqBA.js";import"./index-Dpg0ZOZM.js";import"./index-DHPzZhU4.js";import"./polarAxisSelectors-CeD5BhBM.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-VDn1qscx.js";import"./index-D9cfwfgp.js";import"./renderedTicksSlice-DI5saaH-.js";import"./index-Ban1bYjp.js";import"./fillDefinitions-DmfJlNrY.js";import"./CartesianChart-DHFKT9fu.js";import"./chartDataContext-Z71RI9p3.js";import"./CategoricalChart-COQgXCrX.js";import"./CartesianAxis-Baknzsjc.js";import"./tags-1ets24TJ.js";import"./Layer-BJNg3O-f.js";import"./Text-DszJS5uA.js";import"./ZIndexLayer-B1R2P-kc.js";import"./Label-DE370Fx0.js";import"./types-CgxT86NL.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-5PpEwMt7.js";import"./symbol-DAYgarYJ.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./getRadiusAndStrokeWidthFromDot-1S2dA438.js";import"./Curve-1JPyLtxM.js";import"./step-CvTWWDZp.js";import"./useAnimationId-DtrrQbeZ.js";import"./dataEntryStyles-DOdTyVM5.js";import"./ActivePoints-904shHIT.js";import"./Dot-Dh68BpQZ.js";import"./activeStyles-DWfgxWxH.js";import"./ErrorBarContext-BADiBCbY.js";import"./SetGraphicalItem-BQJTn6Ww.js";import"./ActiveShapeUtils-BV0geR-4.js";import"./useEffectiveDataKey-DWX8YxUr.js";import"./Cross-CQBBNn7y.js";import"./Rectangle-Ch1UwM-V.js";import"./util-Dxo8gN5i.js";import"./Sector-CVrWVnZV.js";const Ct={component:m,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(m,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},Et=["ToggleBetweenDataKeys"];var a,i,n;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
