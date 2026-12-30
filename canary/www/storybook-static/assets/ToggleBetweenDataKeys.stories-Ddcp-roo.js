import{r as p,R as t}from"./iframe-FppEV80T.js";import{L as n}from"./LineChart-F0Jvp5cw.js";import{R as s}from"./zIndexSlice-4ODhhyqZ.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-D8NhUiBo.js";import{X as d}from"./XAxis-BlkSF5cB.js";import{Y as y}from"./YAxis-4-UfZbzR.js";import{L as u}from"./Legend-CVh8xzc-.js";import{L as h}from"./Line-BwehBRFg.js";import{T as g}from"./Tooltip-C4paNopq.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-BobSd1TD.js";import"./resolveDefaultProps-CHqAPZW0.js";import"./get-DkFe6FfX.js";import"./axisSelectors-BWQtFpeL.js";import"./redux-toolkit.esm-DV7o1pMv.js";import"./index-k-VVBh8x.js";import"./index-C5mFD7Tz.js";import"./viewport-B4aPPLXN.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-D1WhwLM0.js";import"./index-DLGoMHb1.js";import"./renderedTicksSlice--2WoD8On.js";import"./index-Dsx25XuI.js";import"./fillDefinitions-CHAbJleQ.js";import"./CartesianChart-OoZ4rzEB.js";import"./chartDataContext-DdpnJkT-.js";import"./CategoricalChart-DlNeZrN1.js";import"./getTicks-B6locHyC.js";import"./Text-CajZn3J_.js";import"./ZIndexLayer-CUOyFvzE.js";import"./CartesianAxis-VCXyr154.js";import"./tags-1ets24TJ.js";import"./Layer-DbycnmHj.js";import"./Label-Dslnqrll.js";import"./types-DckNDSfl.js";import"./zoomAnimationRegistry-Dd7GPkaX.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-c1-VNvia.js";import"./symbol-CAapQOfq.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./once-Cymp7K-m.js";import"./Curve-BkpinkXS.js";import"./step-Dc66dt-j.js";import"./useAnimationId-BWlOWJPD.js";import"./dataEntryStyles-CV1fx7B5.js";import"./ActivePoints-RB8qjm6G.js";import"./Dot-Cj14JMr4.js";import"./activeStyles-D35ap-91.js";import"./ErrorBarContext-zlGVc4JM.js";import"./SetGraphicalItem-0YXqP8N0.js";import"./useIsDotOffScreen-BBC0zDeQ.js";import"./ActiveShapeUtils-BN48Q5bY.js";import"./useEffectiveDataKey-CY-0So-4.js";import"./Cross-DIWJtuIf.js";import"./Rectangle-Ck2pfeeb.js";import"./util-Dxo8gN5i.js";import"./Sector-CyAVxSkT.js";const wt={component:n,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(n,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},xt=["ToggleBetweenDataKeys"];var a,i,m;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
