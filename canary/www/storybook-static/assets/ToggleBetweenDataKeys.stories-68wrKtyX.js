import{r as p,R as t}from"./iframe-BfRGPKLQ.js";import{L as n}from"./LineChart-Czdpdtm2.js";import{R as s}from"./zIndexSlice-Bu-NM4GC.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-DQFH5u4A.js";import{X as d}from"./XAxis-TuDhkEOP.js";import{Y as y}from"./YAxis-C7vXWeFp.js";import{L as u}from"./Legend-DlgxLZmQ.js";import{L as h}from"./Line-PQSy_jin.js";import{T as g}from"./Tooltip-k2FrlzUt.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-BqMTOqeH.js";import"./resolveDefaultProps-C_Lgy1ay.js";import"./get-DkFe6FfX.js";import"./axisSelectors-Bsx-xvtO.js";import"./redux-toolkit.esm-CEzmXQei.js";import"./index-CFllRAwO.js";import"./index-B9s4mQUi.js";import"./viewport-2fOOKqPt.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-DSQj_q8-.js";import"./index-DlYgn_1-.js";import"./renderedTicksSlice-CNB3-SbT.js";import"./index-CWVZVKct.js";import"./fillDefinitions-Bmb-EJ1V.js";import"./CartesianChart-CjUVrEYX.js";import"./chartDataContext-CBqoVFju.js";import"./CategoricalChart-DQONQlFO.js";import"./getTicks-BwWk7RBL.js";import"./Text-BHdSde-d.js";import"./ZIndexLayer-CRyqotxg.js";import"./CartesianAxis-AdejfTf9.js";import"./tags-1ets24TJ.js";import"./Layer-Bz2xmqrs.js";import"./Label-C8AXV86s.js";import"./types-DyXSNauQ.js";import"./zoomAnimationRegistry-BRqCAX8H.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-7X4rGx3n.js";import"./symbol-Ryv2FHI8.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./once-Cymp7K-m.js";import"./Curve-Cn5AZNM2.js";import"./step-CNfiRDhP.js";import"./useAnimationId-CtIpsBFP.js";import"./dataEntryStyles-DQgJ28as.js";import"./ActivePoints-ETSTJXvS.js";import"./Dot-B0VqCr6n.js";import"./activeStyles-BihZL2yT.js";import"./ErrorBarContext-thBd6akJ.js";import"./SetGraphicalItem-kgAWV5vp.js";import"./useIsDotOffScreen-DhF9gnq8.js";import"./ActiveShapeUtils-D08k6JDk.js";import"./useEffectiveDataKey-B4YVjAgl.js";import"./Cross-i8PKlBwn.js";import"./Rectangle-D-DRlKka.js";import"./util-Dxo8gN5i.js";import"./Sector-g1KXo7a2.js";const wt={component:n,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(n,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},xt=["ToggleBetweenDataKeys"];var a,i,m;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
}`,...(m=(i=e.parameters)==null?void 0:i.docs)==null?void 0:m.source}}};export{e as ToggleBetweenDataKeys,xt as __namedExportsOrder,wt as default};
