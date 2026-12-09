import{r as p,R as t}from"./iframe-CZ5xiJ6q.js";import{L as m}from"./LineChart-B7OR_laA.js";import{R as s}from"./zIndexSlice-C3eGtfxx.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-BE9FRyaz.js";import{X as d}from"./XAxis-CSOyFWhw.js";import{Y as y}from"./YAxis-BVhHZ0ij.js";import{L as u}from"./Legend-BKrAUahM.js";import{L as h}from"./Line-LAuNajJZ.js";import{T as g}from"./Tooltip-lpoKgEHa.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-CKtuQdxz.js";import"./resolveDefaultProps-BLnI4okZ.js";import"./get-DleaNqK5.js";import"./axisSelectors-j_EVqmfd.js";import"./redux-toolkit.esm-BHFXMNUl.js";import"./index-DIFZssaW.js";import"./index-DU5DqQLf.js";import"./polarAxisSelectors-BpGi8N47.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-DPNDjl_2.js";import"./index-CDdbeiXF.js";import"./renderedTicksSlice-Dqv5FLuD.js";import"./index-BUAGe03l.js";import"./fillDefinitions-DZsTLDIW.js";import"./CartesianChart-D2s_iE6p.js";import"./chartDataContext-o41BzgSr.js";import"./CategoricalChart--0jE4Mck.js";import"./CartesianAxis-Coqd12AB.js";import"./Layer-BxU8y9n8.js";import"./Text-Dj56mS2F.js";import"./ZIndexLayer-BDETzVAN.js";import"./Label-CPys_uBI.js";import"./types-RlU8NY48.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./tags-DEgQpUev.js";import"./Symbols--w_kSC-m.js";import"./symbol-DRvJpH-E.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./getRadiusAndStrokeWidthFromDot-CsELyo9y.js";import"./Curve-rJfCPYJO.js";import"./step-BCs0ZWKx.js";import"./useAnimationId-_8_cCcUM.js";import"./dataEntryStyles-BOmhksy-.js";import"./ActivePoints-B9n8DwM-.js";import"./Dot-6N7PbPQ_.js";import"./activeStyles-DHSbA_rm.js";import"./ErrorBarContext-C4TJBWQ1.js";import"./SetGraphicalItem-CsraHITA.js";import"./ActiveShapeUtils-CA9-QFn5.js";import"./useEffectiveDataKey-DF3aCD_X.js";import"./Cross-3r6W00pE.js";import"./Rectangle-CL4ofZH0.js";import"./util-Dxo8gN5i.js";import"./Sector-AxihIfba.js";const Ct={component:m,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(m,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},Et=["ToggleBetweenDataKeys"];var a,i,n;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
