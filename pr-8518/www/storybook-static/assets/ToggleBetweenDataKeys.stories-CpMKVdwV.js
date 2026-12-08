import{r as p,R as t}from"./iframe-xDBaokCP.js";import{L as n}from"./LineChart-CKv7i3wm.js";import{R as s}from"./zIndexSlice-BrM1mO7F.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-50J1DzrB.js";import{X as d}from"./XAxis-DIameJdd.js";import{Y as y}from"./YAxis-BtnD0pdr.js";import{L as u}from"./Legend-xlATljG_.js";import{L as h}from"./Line-CislrlHb.js";import{T as g}from"./Tooltip-CcvZ_WCq.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-CFQwLCoz.js";import"./resolveDefaultProps-8__2qJ7N.js";import"./get-cmkoey9f.js";import"./axisSelectors-DFwpXvWA.js";import"./redux-toolkit.esm-BxZuSM33.js";import"./index-CSPAqILl.js";import"./index-lLFH5vYP.js";import"./polarAxisSelectors-y5vIoozE.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Umeuj8ys.js";import"./index-DUsveqUC.js";import"./index-B_Drr7Vk.js";import"./renderedTicksSlice-B5Qmdeme.js";import"./index-JA2y0-tk.js";import"./fillDefinitions-BVY1iMGE.js";import"./CartesianChart-DzXrqEz9.js";import"./chartDataContext-CYrRpDaa.js";import"./CategoricalChart-DYCc_6a4.js";import"./CartesianAxis-CTzruFJP.js";import"./Layer-Dm7-BIr7.js";import"./Text-CBcnwdOV.js";import"./ZIndexLayer-Dp1AD7sx.js";import"./Label-BDkBpRjV.js";import"./types-CwYUXJcI.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-x4-MlYZ7.js";import"./symbol-DaWlGG8K.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-5uhs3SNV.js";import"./uniqBy-Bsc-uHSd.js";import"./iteratee-B28bXiKO.js";import"./isArguments-Bym8ysrP.js";import"./getRadiusAndStrokeWidthFromDot-DQwZp6rz.js";import"./Curve-BMA4wWe-.js";import"./step-BqY7N9BB.js";import"./useZoomAwareAnimation-C3uV5GXl.js";import"./useAnimationId-CYcau3ig.js";import"./dataEntryStyles-BnI4doyJ.js";import"./ActivePoints-BDnieeeA.js";import"./Dot-J4eYK64f.js";import"./activeStyles-D8FynWSc.js";import"./ErrorBarContext-83UWue5C.js";import"./SetGraphicalItem-D_xU8PyW.js";import"./ActiveShapeUtils-ktgdE7WL.js";import"./useEffectiveDataKey-DxiYPFkw.js";import"./Cross-D9s7AbMX.js";import"./Rectangle-Bui4CZIZ.js";import"./util-Dxo8gN5i.js";import"./Sector-BC4zX1OK.js";const Lt={component:n,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(n,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},wt=["ToggleBetweenDataKeys"];var a,i,m;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
