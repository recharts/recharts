import{r as p,R as t}from"./iframe-DY8fbp2p.js";import{L as n}from"./LineChart-B_58ycT6.js";import{R as s}from"./zIndexSlice-CHr80L-O.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-B7CLdd8O.js";import{X as d}from"./XAxis-D2_r9PW1.js";import{Y as y}from"./YAxis-BDw0UiMt.js";import{L as u}from"./Legend-B0b9-OF4.js";import{L as h}from"./Line-479r67oM.js";import{T as g}from"./Tooltip-ON3umdy4.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-Lok6rbgj.js";import"./resolveDefaultProps-B4imLoeP.js";import"./get-DkFe6FfX.js";import"./axisSelectors-CccJIVkF.js";import"./redux-toolkit.esm-jQWXNEll.js";import"./index-DrchQ3Ny.js";import"./index-BRw1wiJR.js";import"./viewport-CD191nBs.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-B0PfQ5ya.js";import"./index-B4lwobCe.js";import"./renderedTicksSlice-DJsKl0vq.js";import"./index-BFSlP9mQ.js";import"./fillDefinitions-B9ovOBWo.js";import"./CartesianChart-DVXcnvQw.js";import"./chartDataContext-Cs8YbyjY.js";import"./CategoricalChart-g0Lqq3jv.js";import"./getTicks-CDKheLE7.js";import"./Text-D8iXiSaA.js";import"./ZIndexLayer-BJL6Zq96.js";import"./CartesianAxis-DyyeKNrF.js";import"./tags-1ets24TJ.js";import"./Layer-CAatq6FV.js";import"./Label-Bvf4uzog.js";import"./types-DVDMjIIY.js";import"./zoomAnimationRegistry-4vcW5GDL.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-BUDBuxAH.js";import"./symbol-pD_qpC3d.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./once-Cymp7K-m.js";import"./Curve-D6N2FYXS.js";import"./step-BMoQwwm5.js";import"./useAnimationId-BoOnU-aw.js";import"./dataEntryStyles-CP6MVNAk.js";import"./ActivePoints-7LwRdVYY.js";import"./Dot-FjBQOG-p.js";import"./activeStyles-D0Trzsa_.js";import"./ErrorBarContext-DgOOTSXt.js";import"./SetGraphicalItem-CtG_j8Lq.js";import"./useIsDotOffScreen-DvzRMTAu.js";import"./ActiveShapeUtils-BuHVAYpD.js";import"./useEffectiveDataKey-BRNQHpBa.js";import"./Cross-YBIV9usj.js";import"./Rectangle-D5QkrNzV.js";import"./util-Dxo8gN5i.js";import"./Sector-DJYaz5H8.js";const wt={component:n,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(n,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},xt=["ToggleBetweenDataKeys"];var a,i,m;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
