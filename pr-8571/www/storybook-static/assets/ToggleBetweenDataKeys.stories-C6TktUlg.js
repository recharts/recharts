import{r as p,R as t}from"./iframe-SOmUiS_4.js";import{L as m}from"./LineChart-DEIZryeW.js";import{R as s}from"./zIndexSlice-BoyOteJG.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-DPEjNbT8.js";import{X as d}from"./XAxis-BL4ni-Eg.js";import{Y as y}from"./YAxis-C7l6zKhX.js";import{L as u}from"./Legend-PnjO-aAp.js";import{L as h}from"./Line--BIZTWPx.js";import{T as g}from"./Tooltip-DY9Yst9I.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-DxnFAvVf.js";import"./resolveDefaultProps-gFlQTkNy.js";import"./get-DkFe6FfX.js";import"./axisSelectors-CGGrnvMa.js";import"./redux-toolkit.esm-Ds4wsl0w.js";import"./index-DetEJWCz.js";import"./index-BPx-Vy7G.js";import"./polarAxisSelectors-CopwLb-N.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-Cym-5_Gb.js";import"./index-FuBW7uLg.js";import"./renderedTicksSlice-Dn4KgAOW.js";import"./index-CM7OXALZ.js";import"./fillDefinitions-pWzq3syx.js";import"./CartesianChart-ubI02mge.js";import"./chartDataContext-tmGKq8EH.js";import"./CategoricalChart-DoewSmnD.js";import"./CartesianAxis-BIhtQs-6.js";import"./tags-1ets24TJ.js";import"./Layer-BKWUMVlc.js";import"./Text-DjMren6O.js";import"./ZIndexLayer-Cu3ZyPxF.js";import"./Label-B3_vIMp5.js";import"./types-XYJ6NqPi.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-gH688tk6.js";import"./symbol-Cgh6FoKl.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./getRadiusAndStrokeWidthFromDot-CfMLbyye.js";import"./Curve-BS_Rx8f2.js";import"./step-MY92uwM-.js";import"./useAnimationId-Du-su0ej.js";import"./dataEntryStyles-Crwrn9Ud.js";import"./ActivePoints-BgzPm35O.js";import"./Dot-D0Olz8pG.js";import"./activeStyles-CXbHAgQl.js";import"./ErrorBarContext-DdYEpfmg.js";import"./SetGraphicalItem-D88lw2-7.js";import"./ActiveShapeUtils-DF6NooOx.js";import"./useEffectiveDataKey-BosvItZ-.js";import"./Cross-YhX5DUL1.js";import"./Rectangle-CGQthFEV.js";import"./util-Dxo8gN5i.js";import"./Sector-BOK9P8c_.js";const Ct={component:m,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(m,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},Et=["ToggleBetweenDataKeys"];var a,i,n;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
