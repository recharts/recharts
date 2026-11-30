import{r as p,R as t}from"./iframe-DCEFe9RD.js";import{L as n}from"./LineChart-CQHOPLOn.js";import{R as s}from"./zIndexSlice-BTJnuKlh.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-BW0SVqgg.js";import{X as d}from"./XAxis-Dh01aYO6.js";import{Y as y}from"./YAxis-i6QZatNN.js";import{L as u}from"./Legend-BNU0RAvZ.js";import{L as h}from"./Line-Ddx2qC7x.js";import{T as g}from"./Tooltip-B7vo3QN3.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-Bx6m789_.js";import"./resolveDefaultProps-BCJCHL4U.js";import"./get-CjriyByo.js";import"./axisSelectors-ASFTPRoA.js";import"./redux-toolkit.esm-C2CGH8IU.js";import"./index-C1wvelz1.js";import"./index-aLo4InKV.js";import"./polarAxisSelectors-B1VmFZi2.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-C46jlwvg.js";import"./index-Mq8agWn6.js";import"./index-CoBLRkhD.js";import"./renderedTicksSlice-D91fE4R5.js";import"./index-CqeH6OiF.js";import"./fillDefinitions-DLGVR6nu.js";import"./CartesianChart-D9GKGATX.js";import"./chartDataContext-DAWe3a3F.js";import"./CategoricalChart-JPwozMpJ.js";import"./CartesianAxis-r3vUqIgQ.js";import"./Layer-B8xs5iP8.js";import"./Text-JRGh9dBB.js";import"./ZIndexLayer-h_LpJE1w.js";import"./Label-2yaQ3wf-.js";import"./types-B_wT6B8A.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./Symbols-oKkoNcZl.js";import"./symbol-lgpNUWhc.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-BFoXKcmg.js";import"./uniqBy-DI99KRwV.js";import"./iteratee-Bh9sbruO.js";import"./isArguments-yB-y1yaH.js";import"./getRadiusAndStrokeWidthFromDot-Ca6Od5P0.js";import"./Curve-DqruI23d.js";import"./step--DuUXDhh.js";import"./dataEntryStyles-lOL7NVkJ.js";import"./ActivePoints-Dgmg1MDI.js";import"./Dot-BOjD-lCu.js";import"./activeStyles-DBmZ4PcW.js";import"./useAnimationId-CIU2VcQU.js";import"./ErrorBarContext-CZ9dHGO8.js";import"./SetGraphicalItem-9--k9baN.js";import"./ActiveShapeUtils-DZCKH5FD.js";import"./useEffectiveDataKey-B-c66m59.js";import"./Cross-Dt15IIa5.js";import"./Rectangle-BXz-FoHe.js";import"./util-Dxo8gN5i.js";import"./Sector-DC327ZBS.js";const Lt={component:n,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(n,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},wt=["ToggleBetweenDataKeys"];var a,i,m;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
}`,...(m=(i=e.parameters)==null?void 0:i.docs)==null?void 0:m.source}}};export{e as ToggleBetweenDataKeys,wt as __namedExportsOrder,Lt as default};
